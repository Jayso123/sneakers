import Sneaker from '../models/Sneaker.model.js';
import User from '../models/User.model.js';
import Interaction from '../models/Interaction.model.js';
import { cosineSimilarity } from '../utils/vectorMath.js';

// Simple in-memory cache map
const recommendationCache = new Map();

/**
 * finalScore = (contentScore × 0.35) + (collaborativeScore × 0.30) + 
 *              (popularityScore × 0.15) + (recencyBoost × 0.10) + (priceAffinityScore × 0.10)
 */

export const generateRecommendations = async (userId) => {
  // Check cache first
  if (recommendationCache.has(userId.toString())) {
    const cached = recommendationCache.get(userId.toString());
    // 1-hour TTL
    if (Date.now() - cached.timestamp < 3600000) {
      return cached.data;
    }
  }

  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  const interactions = await Interaction.find({ userId });
  const allSneakers = await Sneaker.find({});

  // Popularity-Based (cold start / fallback)
  if (interactions.length < 5) {
    const popular = [...allSneakers].sort((a, b) => {
      const aScore = (a.stats.likes * 0.6) + (a.rating.average * 0.4);
      const bScore = (b.stats.likes * 0.6) + (b.rating.average * 0.4);
      return bScore - aScore;
    }).slice(0, 20);
    return popular.map(sn => ({ sneaker: sn, reason: 'Trending for you' }));
  }

  // 1. Content-Based Score (Cosine similarity mapped to user's interaction vector)
  // Assuming user has a rich aiInteractionVector built incrementally
  let contentScores = new Map();
  if (user.aiInteractionVector && user.aiInteractionVector.length > 0) {
    for (const sn of allSneakers) {
      if (sn.featureVector && sn.featureVector.length === user.aiInteractionVector.length) {
        contentScores.set(sn._id.toString(), cosineSimilarity(user.aiInteractionVector, sn.featureVector));
      } else {
        contentScores.set(sn._id.toString(), 0);
      }
    }
  }

  // 2. Popularity Score setup
  let popularityScores = new Map();
  let maxPopularity = 1;
  for (const sn of allSneakers) {
    const pop = (sn.stats.likes * 0.6) + (sn.rating.average * 0.4);
    popularityScores.set(sn._id.toString(), pop);
    if (pop > maxPopularity) maxPopularity = pop;
  }

  // Calculate Average Spend (Price Affinity)
  let totalSpend = 0, spendCount = 0;
  interactions.forEach(i => {
    // simplified lookup
    const sn = allSneakers.find(s => s._id.toString() === i.sneakerId.toString());
    if (sn && (sn.price.current || sn.price.retail)) {
      totalSpend += (sn.price.current || sn.price.retail);
      spendCount++;
    }
  });
  const avgSpend = spendCount > 0 ? totalSpend / spendCount : 150;

  // Compute final scores
  const results = [];
  const now = new Date();

  for (const sn of allSneakers) {
    if (interactions.find(i => i.sneakerId.toString() === sn._id.toString() && ['view' /* if enough time */, 'like', 'wishlist'].includes(i.action))) {
      continue; // Skip already highly interacted to show fresh content
    }

    let cScore = contentScores.get(sn._id.toString()) || 0;
    
    // Normalize popularity
    let pScore = (popularityScores.get(sn._id.toString()) || 0) / maxPopularity;
    
    // Collaborative filtering placeholder (advanced KNN in a DB takes aggregations, simplified here)
    let colScore = 0.5; // Mock median score for collaborative

    // Price Affinity
    const price = sn.price.current || sn.price.retail || 0;
    let priceScore = 0;
    if (price >= avgSpend * 0.7 && price <= avgSpend * 1.3) priceScore = 1; // within 30%

    // Recency Boost
    let rBoost = 0;
    const daysSinceRelease = sn.releaseDate ? (now - new Date(sn.releaseDate)) / (1000 * 3600 * 24) : 999;
    if (daysSinceRelease <= 7) rBoost = 0.25;
    else if (daysSinceRelease <= 30) rBoost = 0.15;

    const finalScore = (cScore * 0.35) + (colScore * 0.30) + (pScore * 0.15) + (rBoost * 0.10) + (priceScore * 0.10);
    
    let reason = 'Recommended for you';
    if (rBoost >= 0.15) reason = 'New release — matches your style';
    else if (cScore > 0.8) reason = `Because you like ${sn.brand} sneakers`;
    else if (pScore > 0.8) reason = 'Trending right now';

    results.push({ sneaker: sn, score: finalScore, reason });
  }

  results.sort((a, b) => b.score - a.score);
  const top20 = results.slice(0, 20);

  recommendationCache.set(userId.toString(), {
    timestamp: Date.now(),
    data: top20
  });

  return top20;
};

export const invalidateCache = (userId) => {
  recommendationCache.delete(userId.toString());
};
