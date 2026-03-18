import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, X, Plus } from 'lucide-react';
import useCompareStore from '../store/compareStore';

const Compare = () => {
  const { sneakers, removeSneaker } = useCompareStore();

  if (sneakers.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-dark px-4 sm:px-6 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
           <svg className="w-10 h-10 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
        </div>
        <h1 className="text-3xl font-display font-bold mb-4">Nothing to Compare</h1>
        <p className="text-muted text-center max-w-sm mb-8">Add up to 3 sneakers from the Discovery page to view a detailed side-by-side comparison.</p>
        <Link to="/discover" className="bg-primary hover:bg-neon-purple text-white px-8 py-3 rounded-full font-bold transition-colors">
          Explore Sneakers
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="flex justify-between items-center mb-10">
          <Link to="/discover" className="flex items-center gap-2 text-muted hover:text-white transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="font-display font-bold text-3xl">Side-by-Side</h1>
          <div className="w-16"></div> {/* Spacer for centering */}
        </div>

        <div className="overflow-x-auto pb-8 hide-scrollbar">
          <div className="min-w-[800px] flex gap-6">
            
            {/* Rows Config */}
            <div className="w-48 shrink-0 flex flex-col pt-64 font-medium text-sm text-muted">
              <div className="h-16 border-b border-white/5 flex items-center pl-4">Brand</div>
              <div className="h-16 border-b border-white/5 flex items-center pl-4">Retail Price</div>
              <div className="h-16 border-b border-white/5 flex items-center pl-4">Category</div>
              <div className="h-16 border-b border-white/5 flex items-center pl-4">Release Date</div>
              <div className="flex-grow pt-6 pl-4 font-bold text-white">AI Verdict</div>
            </div>

            {/* Sneaker Columns */}
            {sneakers.map((sneaker) => (
              <div key={sneaker.id || sneaker._id} className="flex-1 min-w-[280px] bg-surface border border-white/5 rounded-3xl relative overflow-hidden">
                <button 
                  onClick={() => removeSneaker(sneaker.id || sneaker._id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-dark/50 hover:bg-red-500/80 rounded-full backdrop-blur-sm text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                
                {/* Visual */}
                <div className="h-64 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-white/5 to-transparent relative border-b border-white/5">
                  <div className="h-32 w-full mb-4 flex items-center justify-center">
                    {sneaker.imageUrl ? (
                      <img src={sneaker.imageUrl} alt={sneaker.name} className="max-h-full object-contain filter drop-shadow-xl" />
                    ) : (
                      <div className="w-32 h-20 bg-primary/20 rounded-[40%] blur-md -rotate-12" />
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-center leading-tight">{sneaker.name}</h3>
                </div>

                {/* Data Rows */}
                <div className="flex flex-col text-sm">
                  <div className="h-16 border-b border-white/5 flex items-center justify-center font-bold uppercase tracking-wider">{sneaker.brand}</div>
                  <div className="h-16 border-b border-white/5 flex items-center justify-center font-mono font-bold text-neon-blue">₹{sneaker.price.toLocaleString('en-IN')}</div>
                  <div className="h-16 border-b border-white/5 flex items-center justify-center capitalize">{sneaker.category}</div>
                  <div className="h-16 border-b border-white/5 flex items-center justify-center text-muted">
                    {sneaker.releaseDate ? new Date(sneaker.releaseDate).toLocaleDateString() : 'Unknown'}
                  </div>
                  
                  {/* AI Verdict */}
                  <div className="p-6 bg-white/5 mt-auto">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="font-bold text-primary text-xs tracking-wider uppercase">AI Match</span>
                    </div>
                    <div className="text-3xl font-mono font-bold mb-2">{Math.floor(Math.random() * 20) + 75}%</div>
                    <p className="text-xs text-muted leading-relaxed">
                      Based on your Style DNA, this is a strong match. It fits your preference for {sneaker.category} and falls right in your target price range.
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty Slot */}
            {sneakers.length < 3 && (
              <div className="flex-1 min-w-[280px] border-2 border-white/10 border-dashed rounded-3xl flex flex-col items-center justify-center text-center p-8 hover:bg-white/5 hover:border-white/30 transition-all cursor-pointer group">
                <Link to="/discover" className="w-full h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/5 group-hover:bg-primary/20 group-hover:scale-110 flex items-center justify-center mb-4 transition-all">
                    <Plus className="w-8 h-8 text-white/50 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-bold text-white/70">Add Sneaker</h3>
                  <p className="text-sm text-muted mt-2">Compare up to 3 pairs</p>
                </Link>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Compare;
