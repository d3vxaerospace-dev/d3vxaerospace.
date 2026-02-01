
import React, { useEffect } from 'react';
import { gsap } from 'gsap';

export const Contact: React.FC = () => {
  useEffect(() => {
    gsap.from(".contact-reveal", {
      opacity: 0,
      y: 20,
      duration: 1.2,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-container",
        start: "top 80%",
      }
    });
  }, []);

  return (
    <div className="contact-container min-h-screen flex flex-col items-center justify-center px-6 py-32">
      <div className="text-center mb-16 max-w-2xl">
        <div className="contact-reveal text-xs tracking-[0.5em] uppercase text-white/30 mb-6 font-display">Connectivity</div>
        <h2 className="contact-reveal font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6">Get In Touch</h2>
        <p className="contact-reveal text-gray-400 font-light tracking-wide leading-relaxed">
          Ready to elevate your project? Reach out to us for collaborations, inquiries, or technical support.
        </p>
      </div>

      <div className="contact-reveal w-full max-w-xl glass p-10 md:p-16 rounded-[40px] border border-white/5 text-center shadow-2xl shadow-black/50">
        <div className="text-xs tracking-[0.4em] uppercase text-white/30 mb-4 font-display">Direct Communication</div>
        <a 
          href="mailto:d3vxaerospace@gmail.com" 
          className="font-display text-xl md:text-2xl font-light text-white/80 hover:text-white transition-colors duration-300 block mb-12"
        >
          d3vxaerospace@gmail.com
        </a>

        <form
          action="https://formspree.io/f/mqelkobo"
          method="POST"
          className="space-y-6 text-left"
        >
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2 font-display">Full Name</label>
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 focus:border-white/30 transition-all outline-none text-sm font-light tracking-wide text-white"
            />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2 font-display">Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="email@example.com" 
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 focus:border-white/30 transition-all outline-none text-sm font-light tracking-wide text-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2 font-display">Message</label>
            <textarea 
              name="message"
              placeholder="How can we help you?" 
              rows={4}
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 focus:border-white/30 transition-all outline-none text-sm font-light tracking-wide text-white resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full mt-8 py-5 bg-white text-black rounded-full text-[11px] font-bold tracking-[0.3em] uppercase hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-white/10 font-display"
          >
            Send Inquiry
          </button>
        </form>
      </div>
      
      <div className="contact-reveal mt-20 text-center">
        <p className="text-white/10 text-[9px] uppercase tracking-[0.6em]">Aesthetics • Engineering • Innovation</p>
      </div>
    </div>
  );
};
