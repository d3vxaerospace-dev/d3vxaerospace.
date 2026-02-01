
import React, { useEffect, useRef } from 'react';
// Added gsap import to fix 'Cannot find name' error
import { gsap } from 'gsap';

export const Background: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const blobs = containerRef.current.querySelectorAll('.blob');
    
    blobs.forEach((blob, i) => {
      gsap.to(blob, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        duration: 10 + i * 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // Light sweeps animation
    gsap.to(".light-sweep", {
        left: "100%",
        duration: 8,
        repeat: -1,
        ease: "none",
        stagger: 4
    });

  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050505]">
      {/* Foggy Gradients */}
      <div className="blob absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-zinc-900 rounded-full blur-[120px] opacity-30" />
      <div className="blob absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-zinc-800 rounded-full blur-[100px] opacity-20" />
      <div className="blob absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-neutral-900 rounded-full blur-[120px] opacity-20" />

      {/* Light Sweeps */}
      <div className="light-sweep absolute top-0 left-[-50%] w-[100%] h-full bg-gradient-to-r from-transparent via-white/[0.02] to-transparent skew-x-[-20deg]" />
      
      {/* Mesh/Grid Background (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#fff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
    </div>
  );
};
