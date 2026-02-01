
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".services-header-fade", {
        scrollTrigger: {
          trigger: ".services-container",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out"
      });

      // Service Cards Animation
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 90%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const futureServices = [
    { 
      title: "Custom Frame & Structural Design", 
      desc: "Lightweight, durable drone frame design using advanced materials and aerodynamic principles." 
    },
    { 
      title: "Custom Payload Integration", 
      desc: "Specialized sensor and camera mounting solutions." 
    },
    { 
      title: "ASwarm & Cooperative Drone Systems", 
      desc: "Design and testing of coordinated multi-drone systems for research, surveillance, and distributed tasks." 
    },
    { 
      title: "Kamikaze Drone", 
      desc: "A single use unmanned aerial platform that combines surveillance and terminal phase engagement in one system." 
    }
  ];

  return (
    <div ref={containerRef} className="services-container max-w-7xl mx-auto px-6 py-20 md:py-32 bg-[#050505] relative">
      
      {/* Section Header */}
      <div className="mb-16 md:mb-20 relative z-10">
        <div className="services-header-fade text-[10px] tracking-[0.5em] uppercase text-gray-400 font-bold mb-6 font-display">Our Capabilities</div>
        <h2 className="services-header-fade font-display text-4xl md:text-7xl font-bold tracking-tighter text-white mb-6">Future Services</h2>
        <div className="services-header-fade h-[1px] w-24 bg-white/20 mb-8"></div>
        <p className="services-header-fade text-gray-300 max-w-2xl font-light leading-relaxed text-sm md:text-lg">
          Pushing the boundaries of unmanned aviation through precision engineering and specialized aerial solutions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
        {futureServices.map((service, i) => (
          <div 
            key={i} 
            className="service-card group glass p-10 md:p-12 rounded-[32px] border border-white/10 hover:border-white/30 hover:bg-white/[0.08] transition-all duration-700 h-full flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="w-12 h-[1px] bg-white/50 mb-8 group-hover:w-20 group-hover:bg-white transition-all duration-700" />
              <h3 className="text-white text-xl md:text-2xl font-bold mb-4 tracking-tight leading-tight group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-200 text-sm leading-relaxed font-light group-hover:text-white transition-colors duration-500">
                {service.desc}
              </p>
            </div>
            
            <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-8">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 group-hover:text-white transition-colors duration-500">
                Coming Soon
              </span>
              <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
         <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-white/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
};
