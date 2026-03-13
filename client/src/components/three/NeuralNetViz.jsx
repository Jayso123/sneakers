import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NeuralNetViz = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const paths = svgRef.current.querySelectorAll('.connection');
    const nodes = svgRef.current.querySelectorAll('.node');

    // Reset
    gsap.set(paths, { strokeDasharray: 1000, strokeDashoffset: 1000 });
    gsap.set(nodes, { scale: 0, opacity: 0, transformOrigin: 'center' });

    // Animate
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: svgRef.current,
        start: 'top 80%',
        once: true,
      }
    });

    tl.to(nodes, {
      scale: 1,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    })
    .to(paths, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.inOut',
      stagger: 0.1
    }, '-=0.5');

  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 400 200" className="w-full h-auto drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]">
      {/* Connections Layer */}
      <g stroke="#7C3AED" strokeWidth="2" fill="none" opacity="0.6">
        <path className="connection" d="M50,100 C150,50 250,150 350,100" />
        <path className="connection" d="M50,100 C150,150 250,50 350,100" />
        <path className="connection" d="M150,50 C200,100 250,150 350,100" />
        <path className="connection" d="M150,150 C200,100 250,50 350,100" />
      </g>
      
      {/* Glowing Paths Overlay */}
      <g stroke="#F472B6" strokeWidth="4" fill="none" opacity="0.8" className="mix-blend-screen">
        <path className="connection" d="M50,100 C150,50 250,150 350,100" />
      </g>

      {/* Nodes Layer */}
      <g fill="#0E0E1C" stroke="#7C3AED" strokeWidth="3">
        {/* Input Node */}
        <circle className="node" cx="50" cy="100" r="12" />
        
        {/* Hidden Layer Nodes */}
        <circle className="node" cx="150" cy="50" r="10" stroke="#F472B6" />
        <circle className="node" cx="150" cy="150" r="10" stroke="#F472B6" />
        
        <circle className="node" cx="250" cy="50" r="10" stroke="#3B82F6" />
        <circle className="node" cx="250" cy="150" r="10" stroke="#3B82F6" />
        <circle className="node" cx="200" cy="100" r="14" stroke="#7C3AED" fill="#7C3AED" opacity="0.2" />

        {/* Output Node */}
        <circle className="node" cx="350" cy="100" r="16" stroke="#10B981" />
      </g>
    </svg>
  );
};

export default NeuralNetViz;
