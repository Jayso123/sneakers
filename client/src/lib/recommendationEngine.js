import { sneakers } from '../data/sneakers';

/**
 * Frontend "AI" Recommendation Engine
 * Simulates an intelligent scoring algorithm based on user inputs.
 * 
 * @param {Object} preferences - The user's preferences from the Quiz
 * @param {Array<string>} preferences.styles - e.g., ['Minimalist', 'Chunky']
 * @param {string} preferences.purpose - e.g., 'Everyday Wear' (maps to Lifestyle), 'Running'
 * @param {number} preferences.budget - e.g., 200
 * @param {Array<string>} preferences.colors - e.g., ['White', 'Black']
 * @returns {Array} - Top 3-5 recommended sneakers sorted by match score
 */
export const getAIRecommendations = (preferences) => {
  if (!preferences) return [];

  // Map quiz choices to our dataset attributes
  const targetPurpose = (() => {
    switch (preferences.purpose) {
      case 'Running & Training': return 'Running';
      case 'Basketball & Hoops': return 'Basketball';
      default: return 'Lifestyle';
    }
  })();

  const preferHighTop = preferences.styles.includes('High-top');
  const preferLowTop = preferences.styles.includes('Low-top');
  const targetColors = preferences.colors.map(c => c.toLowerCase());
  const maxBudget = preferences.budget || 500;

  // Score each sneaker
  const scoredSneakers = sneakers.map(sneaker => {
    let score = 0;
    const maxScore = 100;

    // 1. Purpose Match (+40 points)
    if (sneaker.purpose === targetPurpose) {
      score += 40;
    } else if (sneaker.purpose === 'Lifestyle' && targetPurpose === 'Running') {
      score += 10; // some lifestyle shoes are okay for walking
    }

    // 2. Budget Match (+20 points) - Penalize drastically if over budget
    const priceToConsider = sneaker.marketPrice; // Use resale market price to be realistic
    if (priceToConsider <= maxBudget) {
      score += 20;
    } else if (priceToConsider <= maxBudget * 1.1) {
      score += 5; // close to budget
    } else {
      score -= 30; // completely out of budget
    }

    // 3. Style/Segment Match (+20 points)
    if (preferHighTop && sneaker.segment === 'High-top') score += 20;
    if (preferLowTop && sneaker.segment === 'Low-top') score += 20;

    // 4. Color Match (+20 points)
    const shoeColors = sneaker.colors.map(c => c.toLowerCase());
    const matchedColors = shoeColors.filter(c => targetColors.includes(c));
    if (matchedColors.length > 0) {
      score += 20 * (matchedColors.length / shoeColors.length); // pro-rated color match
    }

    // Cap score at 100 and floor at 0
    score = Math.max(0, Math.min(score, maxScore));

    return { ...sneaker, matchScore: Math.round(score) };
  });

  // Sort by score descending and return top 4
  return scoredSneakers
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);
};
