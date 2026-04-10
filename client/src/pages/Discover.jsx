import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import SneakerCard from '../components/sneaker/SneakerCard';
import { sneakers, getBrands, getPurposes } from '../data/sneakers';

const BRANDS = getBrands();
const CATEGORIES = getPurposes();

const Discover = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  
  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);
  
  // Filter States
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(150000);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  // Memoized Frontend Filtering
  const filteredSneakers = useMemo(() => {
    return sneakers.filter(sneaker => {
      // Search
      const matchesSearch = sneaker.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            sneaker.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Brand Filter
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(sneaker.brand);
      
      // Category Filter
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(sneaker.purpose);
      
      // Price Filter
      const matchesPrice = sneaker.price <= maxPrice;

      return matchesSearch && matchesBrand && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedBrands, selectedCategories, maxPrice]);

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
                className={`flex items-center gap-2 px-4 py-2 border rounded-full transition-colors text-sm font-medium whitespace-nowrap ${showFilters ? 'bg-primary/20 border-primary text-primary' : 'border-white/10 bg-white/5 hover:bg-white/10 text-white'}`}
              >
                <Filter className="w-4 h-4" /> Filters 
                {(selectedBrands.length + selectedCategories.length > 0) && (
                  <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-xs">
                    {selectedBrands.length + selectedCategories.length}
                  </span>
                )}
              </button>
            </div>
            
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-start gap-8">
        
        {/* Desktop Filter Sidebar */}
        <AnimatePresence>
          {(showFilters || window.innerWidth > 1024) && (
            <motion.aside 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:w-[280px] lg:shrink-0 overflow-y-auto max-h-[50vh] lg:max-h-[calc(100vh-160px)] relative lg:sticky top-auto lg:top-40 pr-0 lg:pr-4 hide-scrollbar mb-8 lg:mb-0 bg-dark/80 lg:bg-transparent p-4 lg:p-0 rounded-2xl lg:rounded-none z-20 shadow-xl lg:shadow-none border border-white/10 lg:border-none"
            >
              <div className="space-y-8">
                {/* Brand Filter */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 flex items-center justify-between">Brands</h3>
                  <div className="space-y-2">
                    {BRANDS.map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? 'bg-primary border-primary' : 'border-white/20 bg-dark group-hover:border-primary'}`}>
                          <input type="checkbox" className="opacity-0 absolute" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                          {selectedBrands.includes(brand) && <div className="w-2 h-2 rounded-sm bg-white" />}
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
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat} 
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${selectedCategories.includes(cat) ? 'bg-primary/20 border-primary text-primary' : 'border-white/10 text-muted hover:text-white hover:border-white/30 hover:bg-white/5'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] w-full bg-white/10" />

                {/* Price Range */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 flex justify-between">Max Price <span>₹{maxPrice.toLocaleString('en-IN')}</span></h3>
                  <div className="px-2">
                    <input 
                      type="range" 
                      className="w-full accent-primary h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" 
                      min="1000" 
                      max="150000" 
                      step="1000"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                    />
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
            <p className="text-sm text-muted animate-pulse">{filteredSneakers.length} Results</p>
          </div>

          {filteredSneakers.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
            >
              {filteredSneakers.map((sneaker) => (
                <SneakerCard key={sneaker.id} sneaker={sneaker} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-32 glass-card rounded-3xl flex flex-col items-center">
              <SlidersHorizontal className="w-16 h-16 text-white/20 mb-4" />
              <h2 className="text-xl font-bold mb-2">No sneakers found</h2>
              <p className="text-muted text-sm max-w-sm">We couldn't find any matches for your filters in our local database.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBrands([]);
                  setSelectedCategories([]);
                  setMaxPrice(150000);
                }}
                className="mt-6 px-6 py-2 rounded-full border border-white/20 hover:bg-white/5 transition-colors text-sm font-medium block"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Discover;
