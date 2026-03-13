import { useState, useEffect, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Heart, Share2, Rss, ArrowLeft, Mouse } from 'lucide-react';
import HeroSneaker from '../components/three/HeroSneaker';
import { toast } from 'sonner';

const SneakerDetail = () => {
  const { slug } = useParams();
  const [sneaker, setSneaker] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    // Mock Fetch
    const fetchSneaker = async () => {
      try {
        // const res = await api.get(`/sneakers/slug/${slug}`);
        // setSneaker(res.data);
        
        // Mock data fallback
        setTimeout(() => {
          setSneaker({
            id: slug,
            name: 'Air Max Pulse Premium',
            brand: 'Nike',
            price: 180,
            category: 'lifestyle',
            releaseDate: '2025-06-12',
            description: 'The Air Max Pulse pulls inspiration from the London music scene, bringing an underground touch to the iconic Air Max line. Its textile-wrapped midsole and vacuum-sealed accents keep it looking fresh and clean.',
            colors: [{ name: 'Phantom', hex: '#F0EBE1' }, { name: 'Black', hex: '#000000' }],
            sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
            imageUrl: '/images/sneakers/1.png'
          });
          setIsLoading(false);
        }, 500);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    fetchSneaker();
  }, [slug]);

  if (isLoading) {
    return <div className="min-h-screen bg-dark pt-20 flex justify-center items-center"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>;
  }

  if (!sneaker) {
    return <div className="min-h-screen bg-dark pt-20 flex justify-center items-center">Sneaker not found</div>;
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
          {/* Left: 3D Viewer */}
          <div className="relative h-[500px] lg:h-[700px] glass-card rounded-3xl overflow-hidden cursor-move">
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              <div className="bg-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 uppercase tracking-widest text-white/70">
                {sneaker.brand}
              </div>
              <div className="bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-primary/30 uppercase tracking-widest text-primary flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Just Dropped
              </div>
            </div>

            <Canvas camera={{ position: [0, 1, 5], fov: 45 }} dpr={[1, 2]}>
              <Suspense fallback={null}>
                {/* Reusing existing HeroSneaker for standard view */}
                <HeroSneaker isHovered={false} /> 
              </Suspense>
            </Canvas>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-dark/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-muted flex items-center gap-2 shadow-xl">
              <Mouse className="w-4 h-4" /> Drag to rotate • Scroll to zoom
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col py-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="font-display font-bold text-4xl lg:text-5xl mb-2">{sneaker.name}</h1>
              <p className="text-2xl font-mono text-neon-blue mb-6">${sneaker.price}</p>
              
              <p className="text-muted leading-relaxed mb-8">
                {sneaker.description}
              </p>

              <div className="h-[1px] w-full bg-white/10 mb-8" />

              {/* Colorways */}
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-3">Colorway: {sneaker.colors[0]?.name}</h3>
                <div className="flex gap-3">
                  {sneaker.colors.map((c, i) => (
                    <button 
                      key={i}
                      className={`w-10 h-10 rounded-full border-2 ${i === 0 ? 'border-primary' : 'border-transparent'} transition-all`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-10">
                <div className="flex justify-between items-end mb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/80">Select Size</h3>
                  <button className="text-xs text-muted underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {sneaker.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-xl border font-mono text-sm transition-all ${
                        selectedSize === size 
                          ? 'border-primary bg-primary/10 text-primary' 
                          : 'border-white/10 bg-white/5 text-white/80 hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-10">
                <button className="flex-1 bg-white text-dark font-bold text-lg py-4 rounded-2xl hover:bg-gray-200 transition-colors">
                  Add to Cart
                </button>
                <button className="px-6 py-4 rounded-2xl border border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center group text-muted hover:text-white">
                  <Rss className="w-5 h-5 group-hover:text-neon-blue transition-colors mr-2" /> Track Price
                </button>
              </div>

              {/* Meta details */}
              <div className="bg-surface border border-white/5 rounded-2xl p-6">
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div>
                    <span className="text-muted block mb-1">Release Date</span>
                    <span className="font-medium">{new Date(sneaker.releaseDate).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Category</span>
                    <span className="font-medium capitalize">{sneaker.category}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Style Code</span>
                    <span className="font-mono">DZ3544-001</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-1">Retail Price</span>
                    <span className="font-mono">${sneaker.price}</span>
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
