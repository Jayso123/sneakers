import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleField from '../components/three/ParticleField';
import HeroSneaker from '../components/three/HeroSneaker';
import NeuralNetViz from '../components/three/NeuralNetViz';
import SneakerCard from '../components/sneaker/SneakerCard';
import { ArrowRight, Sparkles, SlidersHorizontal, Cpu, Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// Mock data for display
const mockSneakers = [
  { id: 1, name: 'Air Max Pulse', brand: 'Nike', purpose: 'lifestyle', segment: 'streetwear', price: 15000, image: '/images/sneakers/1.png', colors: ['#ffffff', '#000000'] },
  { id: 2, name: 'UltraBoost Light', brand: 'Adidas', purpose: 'running', segment: 'performance', price: 19000, image: '/images/sneakers/2.png', colors: ['#000000', '#ff0000'] },
  { id: 3, name: '990v6 Core', brand: 'New Balance', purpose: 'lifestyle', segment: 'classic', price: 20000, image: '/images/sneakers/3.png', colors: ['#808080', '#ffffff'] },
  { id: 4, name: 'XT-6 Advanced', brand: 'Salomon', purpose: 'trail', segment: 'outdoor', price: 21000, image: '/images/sneakers/4.png', colors: ['#000000', '#556b2f'] },
  { id: 5, name: 'Gel-Kayano 30', brand: 'Asics', purpose: 'running', segment: 'performance', price: 16000, image: '/images/sneakers/5.png', colors: ['#0000ff', '#ffffff'] },
];

const Landing = () => {
  const [isHoveringCanvas, setIsHoveringCanvas] = useState(false);
  const containerRef = useRef();

  useEffect(() => {
    // GSAP ScrollTrigger for section titles
    gsap.utils.toArray('.section-title').forEach(title => {
      gsap.fromTo(title, 
        { clipPath: 'inset(0 100% 0 0)' },
        { 
          clipPath: 'inset(0 0% 0 0)', 
          duration: 0.8, 
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: title,
            start: 'top 85%',
          }
        }
      );
    });

    // Stagger cards
    gsap.utils.toArray('.stagger-cards').forEach(container => {
      gsap.fromTo(container.children,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
          }
        }
      );
    });
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-dark">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
      <div className="absolute top-[40%] left-[-20%] w-[600px] h-[600px] bg-neon-blue/15 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />

      {/* Hero Section */}
      <section ref={containerRef} className="relative min-h-screen flex items-center pt-24 lg:pt-20 pb-12 lg:pb-0">
        {/* Full-screen 3D Background */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
            <ParticleField count={700} />
          </Canvas>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col items-start pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wide">AI-Powered Sneaker Discovery</span>
            </motion.div>

            <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-6">
              <div className="overflow-hidden">
                <motion.span 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="block"
                >Discover Your</motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="block"
                >Perfect Sneaker</motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="block text-gradient pb-2"
                >with AI.</motion.span>
              </div>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg text-muted max-w-lg mb-10 leading-relaxed"
            >
              AI-powered sneaker recommendations tailored to your personal style, browsing behavior, and sneaker culture.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link to="/quiz" className="group relative px-6 py-3 md:px-8 md:py-4 bg-primary rounded-full hover:bg-neon-purple text-white font-bold md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] flex items-center gap-2 overflow-hidden">
                <span className="relative z-10">Get Started</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <Link to="/discover" className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/20 hover:border-primary/50 text-white font-medium md:text-lg transition-colors hover:bg-white/5 flex items-center gap-2 group">
                Explore Sneakers
                <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="mt-12 flex items-center gap-3"
            >
              <div className="flex text-yellow-500">
                {[1,2,3,4,5].map(i => <span key={i}>★</span>)}
              </div>
              <p className="text-sm text-muted">Trusted by 50,000+ sneakerheads worldwide</p>
            </motion.div>
          </div>

          {/* Right Content - 3D Viewer */}
          <div className="lg:col-span-6 h-[300px] md:h-[500px] lg:h-[700px] w-full relative pointer-events-auto"
               onMouseEnter={() => setIsHoveringCanvas(true)}
               onMouseLeave={() => setIsHoveringCanvas(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, type: 'spring' }}
              className="w-full h-full"
            >
              <Canvas camera={{ position: [0, 1, 6], fov: 45 }} dpr={[1, 2]}>
                <Suspense fallback={null}>
                  <HeroSneaker isHovered={isHoveringCanvas} />
                </Suspense>
              </Canvas>
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-12 border-y border-white/5 bg-surface relative overflow-hidden top-20">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-surface to-transparent z-10" />
        
        <div className="flex space-x-16 animate-marquee">
          {['Nike', 'Adidas', 'Jordan', 'New Balance', 'Asics', 'Puma', 'Reebok', 'Salomon', 'On Running', 'Converse', 'Dior', 'Vans'].map((brand, i) => (
            <span key={i} className="text-3xl font-display font-bold text-white/20 whitespace-nowrap uppercase tracking-widest">{brand}</span>
          ))}
          {/* Duplicate for infinite loop */}
          {['Nike', 'Adidas', 'Jordan', 'New Balance', 'Asics', 'Puma', 'Reebok', 'Salomon', 'On Running', 'Converse', 'Dior', 'Vans'].map((brand, i) => (
            <span key={`dup-${i}`} className="text-3xl font-display font-bold text-white/20 whitespace-nowrap uppercase tracking-widest">{brand}</span>
          ))}
        </div>
      </section>
      
      {/* Section 3: How AI Works */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="section-title text-3xl md:text-5xl font-display font-bold mb-6">How SneakAI Learns <span className="text-primary">You</span></h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Our hybrid recommendation engine combines collaborative filtering with content-based analysis to find the exact silhouettes you'll love.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-cards relative">
            
            {/* Connection Line */}
            <div className="hidden md:block absolute top-[20%] left-[20%] right-[20%] z-[-1] opacity-50">
              <NeuralNetViz />
            </div>

            <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <SlidersHorizontal className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-subheading">Tell Us Your Style</h3>
              <p className="text-muted text-sm">Take the 60-second quiz to establish your baseline preferences, favorite brands, and colorways.</p>
            </div>

            <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-neon-blue/20 transition-all duration-300">
                <Cpu className="w-8 h-8 text-white group-hover:text-neon-blue transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-subheading">AI Learns & Matches</h3>
              <p className="text-muted text-sm">Our vector engine analyzes your behavior and maps it against 10,000+ data points across the culture.</p>
            </div>

            <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-cyber-pink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-cyber-pink/20 transition-all duration-300">
                <Fingerprint className="w-8 h-8 text-white group-hover:text-cyber-pink transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-subheading">Discover Perfect Pairs</h3>
              <p className="text-muted text-sm">Get real-time, highly personalized recommendations with an exact match percentage score.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Featured Assortment */}
      <section className="py-24 bg-surface/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
          <div>
            <h2 className="section-title text-3xl md:text-4xl font-display font-bold mb-4">Curated <span className="text-neon-blue">Assortment</span></h2>
            <p className="text-muted">The best sneakers on the market today.</p>
          </div>
          <Link to="/discover" className="text-primary hover:text-white font-medium flex items-center gap-2 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 stagger-cards">
            {mockSneakers.map((sneaker, i) => (
              <div key={sneaker.id} className="w-full">
                <SneakerCard sneaker={sneaker} matchScore={98 - (i * 3)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Style Quiz Teaser */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-neon-blue/30 z-0" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 z-[1]" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-6 drop-shadow-lg">Discover Your Sneaker DNA</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">Create your unique profile in 60 seconds and instantly unlock a customized feed of sneakers you'll obsess over.</p>
          
          <Link to="/quiz" className="inline-block px-8 py-4 md:px-10 md:py-5 bg-white text-dark rounded-full font-bold text-lg md:text-xl hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Take the 60-Second Quiz →
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Landing;
