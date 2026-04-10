import { useState, useEffect, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Heart, Share2, Rss, ArrowLeft, Mouse } from 'lucide-react';
import HeroSneaker from '../components/three/HeroSneaker';
import { toast } from 'sonner';
import { sneakers } from '../data/sneakers';

const SneakerDetail = () => {
  const { slug } = useParams();
  const [sneaker, setSneaker] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  
  const IN_STOCK_SIZES = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'];

  useEffect(() => {
    // Find sneaker from local data
    const fetchSneaker = () => {
      setIsLoading(true);
      const found = sneakers.find(s => s.slug === slug || s.id === slug);
      
      setTimeout(() => {
        if (found) {
          setSneaker(found);
        }
        setIsLoading(false);
      }, 400); // Small delay to simulate load and run animations
    };
    
    fetchSneaker();
  }, [slug]);

  if (isLoading) {
    return <div className="min-h-screen bg-dark pt-20 flex justify-center items-center"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>;
  }

  if (!sneaker) {
    return (
      <div className="min-h-screen bg-dark pt-32 pb-20 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-4">Sneaker Not Found</h1>
        <p className="text-muted mb-8">We couldn't find the sneaker you're looking for in our local database.</p>
        <Link to="/discover" className="bg-primary px-6 py-3 rounded-full font-bold text-white">Return to Discover</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Actions */}
        <div className="flex justify-between items-center py-6 mb-4">
          <Link to="/discover" className="flex items-center gap-2 text-muted hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Discover
          </Link>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-muted hover:text-white transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-2 text-muted hover:text-cyber-pink transition-colors">
              <Heart className="w-4 h-4" /> Save
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: 3D Viewer or Image */}
          <div className="relative h-[350px] md:h-[500px] lg:h-[700px] glass-card rounded-3xl overflow-hidden cursor-move flex items-center justify-center p-8 bg-gradient-to-br from-surface to-dark/50">
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              <div className="bg-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 uppercase tracking-widest text-white/70">
                {sneaker.brand}
              </div>
            </div>

            {/* If we had specific 3D models per shoe we'd use Canvas. For now, rely on high-res local image to match "real" data request */}
            <motion.img 
              initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 20 }}
              src={sneaker.image} 
              alt={sneaker.name} 
              className="w-full h-full object-cover rounded-2xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-0" 
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-dark/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-muted flex items-center gap-2 shadow-xl">
               Real Product View 
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col py-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-2">{sneaker.name}</h1>
              <p className="text-2xl font-mono text-neon-blue mb-6">₹{sneaker.price.toLocaleString('en-IN')}</p>
              
              <p className="text-muted leading-relaxed mb-8">
                {sneaker.description}
              </p>

              <div className="h-[1px] w-full bg-white/10 mb-8" />

              {/* Colorways */}
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-3">Colorway: <span className="text-white normal-case">{sneaker.colorway}</span></h3>
                <div className="flex gap-3">
                  {sneaker.colors.map((c, i) => (
                    <button 
                      key={i}
                      className={`w-10 h-10 rounded-full border-2 border-white/20 transition-all hover:scale-110`}
                      style={{ backgroundColor: c, border: c.toLowerCase() === 'white' ? '1px solid #ccc' : undefined }}
                      title={c}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-10">
                <div className="flex justify-between items-end mb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80">Select Size (US)</h3>
                  <button className="text-xs text-muted underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {IN_STOCK_SIZES.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-xl border font-mono text-sm transition-all ${
                        selectedSize === size 
                          ? 'border-primary bg-primary/10 text-primary scale-95' 
                          : 'border-white/10 bg-white/5 text-white/80 hover:border-white/30 hover:bg-white/10'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-10">
                <button 
                  onClick={() => {
                    if(!selectedSize) return toast.error("Please select a size first");
                    toast.success(`${sneaker.name} added to cart!`);
                  }}
                  className="flex-1 bg-white text-dark font-bold text-lg py-4 rounded-2xl hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={() => toast.success("Price alert set! You'll be notified of drops.")}
                  className="px-6 py-4 rounded-2xl border border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center group text-muted hover:text-white"
                >
                  <Rss className="w-5 h-5 group-hover:text-neon-blue transition-colors mr-2" /> Track Drop
                </button>
              </div>

              {/* Meta details */}
              <div className="bg-surface border border-white/5 rounded-2xl p-6">
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div>
                    <span className="text-muted block mb-1">Release Year</span>
                    <span className="font-medium">{sneaker.releaseYear}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Segment</span>
                    <span className="font-medium capitalize">{sneaker.purpose} • {sneaker.segment}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Market Resale Price</span>
                    <span className="font-mono text-red-500 font-bold">₹{sneaker.marketPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Retail Price</span>
                    <span className="font-mono">₹{sneaker.price.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SneakerDetail;
