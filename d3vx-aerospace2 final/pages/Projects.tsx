
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const p1Url = "https://media.discordapp.net/attachments/1369256677177823285/1467249582881636392/p1.png?ex=697fb228&is=697e60a8&hm=8e3787755bc61db6070c034f6b8e2f002118ca8306509ada52d1e36daadaf872&=&format=webp&quality=lossless&width=1284&height=856";
  const p2Url = "https://media.discordapp.net/attachments/1369256677177823285/1467249582432850180/p2.jpg?ex=697fb228&is=697e60a8&hm=654960e3a8086d29ed027b13f56c6b57a9077bbe12271b94a637280cddc19dac&=&format=webp";
  const p3Url = "https://cdn.discordapp.com/attachments/1369256677177823285/1467253122266038477/unnamed_7.jpg?ex=697fb574&is=697e63f4&hm=a6cb6418d52209e21e30896399555e13b83b2b19e62327d3d5e37d8e115e218d&";

  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.play().catch(() => {});
    }

    gsap.from(".project-header", {
      scrollTrigger: {
        trigger: ".project-header",
        start: "top 85%",
      },
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(".spec-item", {
      scrollTrigger: {
        trigger: ".specs-container",
        start: "top 80%",
      },
      opacity: 0,
      x: -20,
      duration: 0.8,
      stagger: 0.05,
      ease: "power2.out"
    });

    gsap.from(".project-media", {
      scrollTrigger: {
        trigger: ".project-media",
        start: "top 80%",
      },
      opacity: 0,
      scale: 0.98,
      duration: 1.5,
      ease: "power2.out",
      stagger: 0.3
    });

  }, []);

  const specs = [
    { label: "Drone Type", value: "Cinewhoop FPV" },
    { label: "Frame", value: "Carbon fiber, ducted design" },
    { label: "Prop Size", value: "3 inch (ducted)" },
    { label: "Motors", value: "High efficiency brushless motors" },
    { label: "Flight Controller", value: "Gyro stabilized FPV controller" },
    { label: "Camera", value: "Wide angle FPV support" },
    { label: "Battery", value: "2000mah LiPo" },
    { label: "Flight Time", value: "14-16 minutes" },
    { label: "Use Case", value: "Indoor cinematography" },
  ];

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 py-32">
      <div className="project-header mb-16">
        <div className="text-xs tracking-[0.5em] uppercase text-white/30 mb-6 font-display">Portfolio</div>
        <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tighter mb-6">D3VX1.0 FPV Drone</h2>
        <p className="text-gray-400 text-lg max-w-2xl leading-relaxed font-light">
          A compact cinematic FPV drone engineered for smooth, controlled flight in tight spaces. 
          Delivering stable, vibration-free footage while flying safely close to people and objects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-32">
        <div className="specs-container relative pl-8">
          <div className="tech-line absolute left-0 top-0 w-[1px] h-full bg-white/20" />
          <h3 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-10 font-display">Technical Specifications</h3>
          <div className="grid grid-cols-1 gap-8">
            {specs.map((spec, i) => (
              <div key={i} className="spec-item group">
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 group-hover:text-white transition-colors duration-500 font-display">
                  {spec.label}
                </div>
                <div className="text-lg font-light tracking-wide text-white/90">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <div className="project-media rounded-2xl overflow-hidden glass border border-white/5 aspect-square bg-zinc-900 shadow-2xl">
            <img 
              src={p1Url} 
              alt="Cinewhoop Drone Prototype" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="project-media rounded-2xl overflow-hidden glass border border-white/5 aspect-video bg-zinc-900 shadow-2xl">
            <img 
              src={p3Url} 
              alt="FPV Drone Detail" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>
      </div>
      
      <div className="project-media w-full h-[60vh] rounded-3xl overflow-hidden glass border border-white/5 relative bg-zinc-900 mb-20">
        <img 
          src={p2Url} 
          alt="Technical Drawing" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 font-display">Precision Engineering</p>
            <h4 className="font-display text-2xl font-light">Carbon Fiber Chassis Design</h4>
        </div>
      </div>
    </div>
  );
};
