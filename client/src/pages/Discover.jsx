import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import SneakerCard from '../components/sneaker/SneakerCard';
import api from '../lib/api';

const BRANDS = ['Nike', 'Adidas', 'Jordan', 'New Balance', 'Asics', 'Puma', 'Salomon'];

const Discover = () => {
  const [sneakers, setSneakers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchSneakers = async () => {
      try {
        // Debounce search mapping to endpoint
        const res = await api.get(`/sneakers?keyword=${searchQuery}`);
        if(res.data.sneakers && res.data.sneakers.length > 0) {
          setSneakers(res.data.sneakers);
        } else {
          const mocks = [
            { _id: '1', name: 'Air Max Pulse', brand: 'Nike', category: 'lifestyle', price: 150, imageUrl: '/images/sneakers/1.png' },
            { _id: '2', name: 'UltraBoost Light', brand: 'Adidas', category: 'running', price: 190, imageUrl: '/images/sneakers/2.png' },
            { _id: '3', name: '990v6 Core', brand: 'New Balance', category: 'lifestyle', price: 200, imageUrl: '/images/sneakers/3.png' },
            { _id: '4', name: 'XT-6 Advanced', brand: 'Salomon', category: 'trail', price: 210, imageUrl: '/images/sneakers/4.png' },
            { _id: '5', name: 'Gel-Kayano 30', brand: 'Asics', category: 'running', price: 160, imageUrl: '/images/sneakers/5.png' },
          ];
          setSneakers(mocks.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.brand.toLowerCase().includes(searchQuery.toLowerCase())));
        }
      } catch (error) {
        console.error("Failed to fetch sneakers", error);
        // Fallback to mocks
        const mocks = [
          { _id: '1', name: 'Air Max Pulse', brand: 'Nike', category: 'lifestyle', price: 150, imageUrl: '/images/sneakers/1.png' },
          { _id: '2', name: 'UltraBoost Light', brand: 'Adidas', category: 'running', price: 190, imageUrl: '/images/sneakers/2.png' },
          { _id: '3', name: '990v6 Core', brand: 'New Balance', category: 'lifestyle', price: 200, imageUrl: '/images/sneakers/3.png' },
          { _id: '4', name: 'XT-6 Advanced', brand: 'Salomon', category: 'trail', price: 210, imageUrl: '/images/sneakers/4.png' },
          { _id: '5', name: 'Gel-Kayano 30', brand: 'Asics', category: 'running', price: 160, imageUrl: '/images/sneakers/5.png' },
        ];
        setSneakers(mocks.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.brand.toLowerCase().includes(searchQuery.toLowerCase())));
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchSneakers();
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="min-h-screen pt-20 bg-dark">
      {/* Search Header */}
      <div className="border-b border-white/5 bg-surface/50 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            <div className="relative w-full max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-white/40" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-white/10 rounded-full leading-5 bg-dark/50 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all sm:text-sm"
                placeholder="Search sneakers, brands, or colorways..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium whitespace-nowrap"
              >
                <Filter className="w-4 h-4" /> Filters
              </button>
              
              <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block"></div>
              
              <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/10 text-white">Trending</button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium text-white/60 hover:text-white transition-colors">New</button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium text-white/60 hover:text-white transition-colors">Price</button>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-start gap-8">
        
        {/* Desktop Filter Sidebar */}
        <AnimatePresence>
          {(showFilters || window.innerWidth > 1024) && (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="hidden lg:block shrink-0 overflow-y-auto max-h-[calc(100vh-160px)] sticky top-40 pr-4 hide-scrollbar"
            >
              <div className="space-y-8">
                {/* Brand Filter */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 flex items-center justify-between">Brands <ChevronDown className="w-4 h-4" /></h3>
                  <div className="space-y-2">
                    {BRANDS.map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 rounded border border-white/20 bg-dark group-hover:border-primary flex items-center justify-center transition-colors">
                          <input type="checkbox" className="opacity-0 absolute" />
                          <div className="w-3 h-3 rounded-sm bg-primary scale-0 transition-transform" />
                        </div>
                        <span className="text-sm text-white/80 group-hover:text-white transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] w-full bg-white/10" />

                {/* Categories */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Lifestyle', 'Running', 'Basketball', 'Skate'].map(cat => (
                      <button key={cat} className="px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium text-muted hover:text-white hover:border-white/30 hover:bg-white/5 transition-colors">
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] w-full bg-white/10" />

                {/* Price Range */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 flex justify-between">Price <span>$0 - $500+</span></h3>
                  <div className="px-2">
                    <input type="range" className="w-full accent-primary h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" min="0" max="1000" />
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Sneaker Grid */}
        <main className="flex-1 w-full relative">
          <div className="flex justify-between items-center mb-6">
            <h1 className="font-display font-bold text-3xl">Explore</h1>
            <p className="text-sm text-muted">{sneakers.length} Results</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="glass-card h-[380px] rounded-2xl animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg]" />
                </div>
              ))}
            </div>
          ) : sneakers.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
            >
              {sneakers.map((sneaker) => (
                <SneakerCard key={sneaker._id} sneaker={sneaker} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-32 glass-card rounded-3xl flex flex-col items-center">
              <SlidersHorizontal className="w-16 h-16 text-white/20 mb-4" />
              <h2 className="text-xl font-bold mb-2">No sneakers found</h2>
              <p className="text-muted text-sm max-w-sm">We couldn't find any exact matches for your filters. Try removing some filters or adjusting your search.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 px-6 py-2 rounded-full border border-white/20 hover:bg-white/5 transition-colors text-sm font-medium"
              >
                Clear Search
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Discover;
