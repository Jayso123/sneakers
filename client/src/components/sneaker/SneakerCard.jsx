import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SneakerCard = ({ sneaker, matchScore }) => {
  const cardRef = useRef(null);
  
  // 3D Hover Effect setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="glass-card rounded-2xl p-4 flex flex-col relative group hover:neon-shadow transition-all duration-300 w-full max-w-[320px] mx-auto cursor-pointer"
    >
      {/* Badges */}
      <div className="flex justify-between items-start z-10 mb-2 relative" style={{ transform: "translateZ(30px)" }}>
        {matchScore ? (
          <div className="bg-primary/20 border border-primary/50 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {matchScore}% Match
          </div>
        ) : (
          <div className="bg-white/10 text-white/70 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            {sneaker.brand}
          </div>
        )}
        
        <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-cyber-pink transition-colors">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Image Container */}
      <div className="relative h-48 w-full mb-4 flex items-center justify-center transform-style-3d overflow-visible" style={{ transform: "translateZ(50px)" }}>
        {sneaker.image ? (
          <img 
            src={sneaker.image} 
            alt={sneaker.name} 
            className="w-full h-full object-cover rounded-xl filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500 ease-out"
          />
        ) : (
          // Placeholder Mock
          <div className="w-40 h-24 bg-gradient-to-r from-primary/40 to-neon-blue/40 rounded-[40%] blur-md flex items-center justify-center -rotate-12 group-hover:rotate-0 transition-transform duration-500">
            <div className="text-white/20 select-none -rotate-12 text-sm">No Image</div>
          </div>
        )}
        
        {/* Quick View Overlay on Hover */}
        <div className="absolute inset-0 bg-dark/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center gap-4">
          <Link to={`/sneaker/${sneaker.slug || sneaker.id}`} className="bg-white text-dark px-4 py-2 rounded-full font-bold text-sm hover:bg-primary hover:text-white transition-colors flex items-center gap-2 shadow-xl">
            View <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-grow relative" style={{ transform: "translateZ(20px)" }}>
        <h3 className="font-display font-bold text-lg leading-tight mb-1 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all line-clamp-2">
          {sneaker.name}
        </h3>
        <p className="text-sm text-muted capitalize mb-3">
          {sneaker.purpose} • {sneaker.segment}
        </p>
        
        <div className="mt-auto flex justify-between items-end">
          <span className="font-mono font-bold text-xl text-white">
            ₹{sneaker.price.toLocaleString('en-IN')}
          </span>
          
          <div className="flex gap-1 justify-end">
            {sneaker.colors?.slice(0, 3).map((c, i) => (
              <span key={i} className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: c, 
                // fix for white color blending in
                border: c.toLowerCase() === 'white' ? '1px solid #ccc' : undefined
               }} title={c} />
            ))}
            {sneaker.colors?.length > 3 && <span className="text-xs text-muted ml-1 pt-1">+{sneaker.colors.length - 3}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SneakerCard;
