import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, History, TrendingUp } from 'lucide-react';
import useAuthStore from '../store/authStore';
import SneakerCard from '../components/sneaker/SneakerCard';
import api from '../lib/api';

const Recommendations = () => {
  const { user } = useAuthStore();
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        if (user) {
          const res = await api.get('/recommendations');
          setRecommendations(res.data.recommendations || []);
        } else {
          // Fallback to trending if not logged in
          const res = await api.get('/sneakers/trending');
          if(res.data.sneakers && res.data.sneakers.length > 0) {
            setRecommendations(res.data.sneakers);
          } else {
            setRecommendations([
              { _id: '1', name: 'Air Max Pulse', brand: 'Nike', category: 'lifestyle', price: 150, imageUrl: '/images/sneakers/1.png' },
              { _id: '2', name: 'UltraBoost Light', brand: 'Adidas', category: 'running', price: 190, imageUrl: '/images/sneakers/2.png' },
              { _id: '3', name: '990v6 Core', brand: 'New Balance', category: 'lifestyle', price: 200, imageUrl: '/images/sneakers/3.png' },
              { _id: '4', name: 'XT-6 Advanced', brand: 'Salomon', category: 'trail', price: 210, imageUrl: '/images/sneakers/4.png' },
            ]);
          }
        }
      } catch (error) {
        console.error("Failed to fetch recommendations", error);
        setRecommendations([
          { _id: '1', name: 'Air Max Pulse', brand: 'Nike', category: 'lifestyle', price: 150, imageUrl: '/images/sneakers/1.png' },
          { _id: '2', name: 'UltraBoost Light', brand: 'Adidas', category: 'running', price: 190, imageUrl: '/images/sneakers/2.png' },
          { _id: '3', name: '990v6 Core', brand: 'New Balance', category: 'lifestyle', price: 200, imageUrl: '/images/sneakers/3.png' },
          { _id: '4', name: 'XT-6 Advanced', brand: 'Salomon', category: 'trail', price: 210, imageUrl: '/images/sneakers/4.png' },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecommendations();
  }, [user]);

  if (!user && !isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-dark px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        <Sparkles className="w-16 h-16 text-primary mb-6 animate-pulse" />
        <h1 className="text-4xl font-display font-bold mb-4">Unlock AI Personalization</h1>
        <p className="text-muted text-lg max-w-md mb-8">
          Log in and take the Style DNA quiz to see sneakers curated specifically for your unique taste.
        </p>
        <button className="bg-primary px-8 py-3 rounded-full font-bold text-white hover:bg-neon-purple transition-colors">
          Log In to Continue
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-dark relative">
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-40 right-10 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Style DNA Active</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-2">For <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">{user?.name?.split(' ')[0] || 'You'}</span></h1>
            <p className="text-muted">AI-curated drops based on your browsing habits and preferences.</p>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium">
              <TrendingUp className="w-4 h-4 text-neon-blue" /> Trending Match
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium">
              <History className="w-4 h-4 text-cyber-pink" /> Based on History
            </button>
          </div>
        </div>

        {/* Sneaker Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="glass-card h-[400px] rounded-2xl animate-pulse bg-white/5" />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {recommendations.map((rec, i) => (
              <SneakerCard 
                key={rec.sneakerId?._id || rec._id} 
                sneaker={rec.sneakerId || rec} 
                matchScore={rec.score ? Math.round(rec.score * 100) : 95 - (i * 2)} 
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;
