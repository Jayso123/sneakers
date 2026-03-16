import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, History, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import SneakerCard from '../components/sneaker/SneakerCard';
import { getAIRecommendations } from '../lib/recommendationEngine';
import { sneakers } from '../data/sneakers';

const Recommendations = () => {
  const { user } = useAuthStore();
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Frontend-only AI Recommendation Execution
    const executeLocalAI = () => {
      setIsLoading(true);
      
      const storedDNA = localStorage.getItem('styleDna');
      
      setTimeout(() => { // Simulate calculating delay
        if (storedDNA) {
          const preferences = JSON.parse(storedDNA);
          const aiRecs = getAIRecommendations(preferences);
          setRecommendations(aiRecs);
        } else {
          // Fallback to top 4 most expensive/hyped items if no DNA is taken
          const trending = [...sneakers].sort((a,b) => b.marketPrice - a.marketPrice).slice(0, 4);
          setRecommendations(trending);
        }
        setIsLoading(false);
      }, 800);
    };

    executeLocalAI();
  }, [user]);

  if (!user && !isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-dark px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        <Sparkles className="w-16 h-16 text-primary mb-6 animate-pulse" />
        <h1 className="text-4xl font-display font-bold mb-4">Unlock AI Personalization</h1>
        <p className="text-muted text-lg max-w-md mb-8">
          Log in and take the Style DNA quiz to see sneakers curated specifically for your unique taste.
        </p>
        <Link to="/login" className="bg-primary px-8 py-3 rounded-full font-bold text-white hover:bg-neon-purple transition-colors">
          Log In to Continue
        </Link>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 mb-4 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Local AI Engine Active</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-2">For <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">{user?.name?.split(' ')[0] || 'You'}</span></h1>
            <p className="text-muted">AI-curated drops based on your Style DNA answers.</p>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium">
              <TrendingUp className="w-4 h-4 text-neon-blue" /> Trending Match
            </button>
            <Link to="/quiz" className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium">
              <History className="w-4 h-4 text-cyber-pink" /> Retake Quiz
            </Link>
          </div>
        </div>

        {/* Sneaker Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="glass-card h-[400px] rounded-2xl animate-pulse bg-white/5 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg]" />
              </div>
            ))}
          </div>
        ) : recommendations.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {recommendations.map((sneaker) => (
              <SneakerCard 
                key={sneaker.id} 
                sneaker={sneaker} 
                matchScore={sneaker.matchScore || 95} 
              />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted">No recommendations found. Try retaking the Quiz with wider preferences.</p>
            <Link to="/quiz" className="mt-4 inline-block bg-primary px-6 py-2 rounded-full font-bold text-white">Retake Quiz</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;
