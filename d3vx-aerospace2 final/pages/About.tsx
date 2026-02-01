
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".about-fade-in", {
        scrollTrigger: {
          trigger: ".about-container",
          start: "top 90%",
        },
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
      });

      // Leadership Tiers Animation
      gsap.from(".leadership-tier", {
        scrollTrigger: {
          trigger: ".leadership-section",
          start: "top 90%",
        },
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });

      // Team Grid Animation
      gsap.from(".member-card", {
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 95%",
        },
        opacity: 0,
        y: 15,
        duration: 0.6,
        stagger: 0.03,
        ease: "power1.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const teamMembers = [
    "Kunal Mehta", "Vikram Dash", "Rahul Malhotra", 
    "Siddharth Sharma", "Aman Singh", "Nikhil Chatterjee",
    "Deepak Mishra", "Saurabh Jain", "Manish Pandey", 
    "Ankit Mahanty", "Harsh Vardhan", "Puneet Bansal"
  ];

  return (
    <div ref={containerRef} className="about-container max-w-7xl mx-auto px-6 py-20 md:py-32 bg-[#050505] relative">
      
      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="about-fade-in text-[10px] tracking-[0.6em] uppercase text-gray-400 font-bold mb-4 font-display">Corporate Structure</div>
        <h2 className="about-fade-in font-display text-4xl md:text-7xl font-bold tracking-tighter mb-6 text-white leading-tight">About Us</h2>
        <div className="about-fade-in h-[1px] w-24 bg-white/20 mx-auto mb-8"></div>
        <p className="about-fade-in text-gray-300 max-w-3xl mx-auto font-light leading-relaxed text-sm md:text-base">
          D3VX Aerospace operates on a foundation of professional accountability and engineering excellence. 
          Our organization is structured to facilitate rapid innovation and mission-critical reliability.
        </p>
      </div>

      {/* Leadership Section */}
      <div className="leadership-section space-y-6 mb-24 relative z-10">
        
        {/* Top Leadership (CEO) */}
        <div className="leadership-tier flex justify-center">
          <div className="w-full max-w-2xl glass p-8 md:p-12 rounded-[32px] border border-white/10 text-center shadow-xl transition-all duration-700 hover:bg-white/[0.06] group">
            <div className="text-white/60 text-[9px] tracking-[0.4em] uppercase font-bold mb-4 font-display">Leadership</div>
            <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mb-2">Debadutta Dash</h3>
            <p className="text-white/90 text-[10px] md:text-xs uppercase tracking-[0.3em] font-light">Founder & Chief Executive Officer (CEO)</p>
            <div className="w-12 h-[1px] bg-white/40 mx-auto mt-6 group-hover:w-20 transition-all duration-500"></div>
          </div>
        </div>

        {/* Executive & Management Tier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Executive Team (CTO) */}
          <div className="leadership-tier glass p-8 md:p-10 rounded-[24px] border border-white/10 text-center transition-all duration-700 hover:bg-white/[0.06] group">
            <div className="text-white/50 text-[9px] tracking-[0.4em] uppercase font-bold mb-3 font-display">Executive Team</div>
            <h4 className="font-display text-xl md:text-2xl font-bold tracking-tight text-white mb-2 group-hover:scale-[1.02] transition-transform duration-500">Sashwat Mishra</h4>
            <p className="text-white/80 text-[9px] uppercase tracking-[0.2em] font-light">Co-Founder & CTO</p>
          </div>

          {/* Management (GM) */}
          <div className="leadership-tier glass p-8 md:p-10 rounded-[24px] border border-white/10 text-center transition-all duration-700 hover:bg-white/[0.06] group">
            <div className="text-white/50 text-[9px] tracking-[0.4em] uppercase font-bold mb-3 font-display">Management</div>
            <h4 className="font-display text-xl md:text-2xl font-bold tracking-tight text-white mb-2 group-hover:scale-[1.02] transition-transform duration-500">Ayush Kumar Pandey</h4>
            <p className="text-white/80 text-[9px] uppercase tracking-[0.2em] font-light">General Manager</p>
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block px-6 py-2 rounded-full border border-white/20 bg-white/[0.05] mb-4">
            <h3 className="font-display text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-white">The Collective</h3>
          </div>
          <p className="text-gray-400 text-[9px] uppercase tracking-[0.3em] font-semibold">Engineering & Innovation Team</p>
        </div>

        <div className="team-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {teamMembers.map((name, i) => (
            <div 
              key={i} 
              className="member-card glass py-8 px-4 rounded-xl border border-white/10 text-center group transition-all duration-500 hover:border-white/30 hover:bg-white/[0.08] will-change-transform"
            >
              <h4 className="text-white font-bold text-xs md:text-sm tracking-[0.1em] uppercase transition-colors duration-300 mb-1">
                {name}
              </h4>
              <p className="text-[8px] uppercase tracking-[0.15em] text-white/50 font-bold group-hover:text-white transition-colors">Engineering Staff</p>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate Certification Footer */}
      <div className="mt-32 text-center border-t border-white/5 pt-12 relative z-10">
        <p className="text-white/30 text-[9px] font-bold uppercase tracking-[1em] select-none">
          D3VX Aerospace Engineering Collective • 2025
        </p>
      </div>
    </div>
  );
};
