
import React, { useEffect, useRef } from 'react';
import { Page } from '../App';
import { gsap } from 'gsap';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const gifUrl = "https://media.discordapp.net/attachments/896743687483170836/1467363521816694998/g_intro_1.gif?ex=69801c45&is=697ecac5&hm=367522b14dded732c712c6ff7364aa568026238b04bf73b2dafe45bcecb96ab5&=";

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(headlineRef.current, 
      { opacity: 0, y: 50, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.8, ease: "power4.out" }
    )
    .fromTo(".subheadline", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=1.2"
    )
    .fromTo(".video-frame", 
      { opacity: 0, scale: 0.95, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: "power2.out" },
      "-=0.8"
    )
    .fromTo(".cta-buttons", 
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=1"
    );

    const buttons = document.querySelectorAll('.premium-btn');
    buttons.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.05, boxShadow: "0 0 30px rgba(255,255,255,0.1)", duration: 0.3 });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, boxShadow: "0 0 0px rgba(255,255,255,0)", duration: 0.3 });
      });
    });

    gsap.to(".scroll-indicator", {
      y: 10,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "sine.inOut"
    });
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-24 pb-20">
      <div className="text-center max-w-7xl z-20">
        <h1 
          ref={headlineRef}
          className="font-display text-5xl md:text-8xl lg:text-9xl font-bold tracking-[-0.05em] mb-4 selection:bg-white selection:text-black whitespace-nowrap leading-none text-white"
        >
          D3VX <span className="opacity-80">Aerospace</span>
        </h1>
        <p className="subheadline text-gray-300 text-xs md:text-base tracking-[0.8em] font-light mb-12 uppercase opacity-60">
          Advanced Drone Engineering & Aerospace Innovation
        </p>

        <div className="video-frame relative w-full aspect-video md:max-w-6xl mx-auto rounded-[2rem] overflow-hidden glass shadow-2xl mb-16 border border-white/10 group bg-black">
          <img 
            src={gifUrl} 
            alt="D3VX Aerospace Introduction" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-40 pointer-events-none" />
        </div>

        <div className="cta-buttons flex flex-wrap justify-center gap-6">
          <button 
            onClick={() => onNavigate('projects')}
            className="premium-btn px-14 py-5 bg-white text-black rounded-full text-[11px] font-bold tracking-[0.3em] uppercase transition-all"
          >
            Explore Projects
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="premium-btn px-14 py-5 glass border border-white/20 rounded-full text-[11px] font-bold tracking-[0.3em] uppercase transition-all text-white"
          >
            Contact Us
          </button>
        </div>
      </div>

      <div 
        className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity"
        onClick={() => onNavigate('projects')}
      >
        <span className="text-[8px] uppercase tracking-[0.4em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </div>
  );
};
