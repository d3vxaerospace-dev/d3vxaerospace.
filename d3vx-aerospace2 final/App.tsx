
import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Background } from './components/Background';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

export type Page = 'home' | 'about' | 'projects' | 'services' | 'contact';

const App: React.FC = () => {
  const handlePageChange = (newPage: Page) => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: `#${newPage}`, offsetY: 80 },
      ease: "power4.inOut"
    });
  };

  useEffect(() => {
    // Initial entrance animation for the entire content stack
    gsap.fromTo(".section-container", 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, stagger: 0.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black scroll-smooth">
      <Background />
      <Navbar onNavigate={handlePageChange} />
      
      <main className="relative z-10">
        <section id="home" className="section-container min-h-screen">
          <Home onNavigate={handlePageChange} />
        </section>
        
        <section id="projects" className="section-container min-h-screen border-t border-white/5">
          <Projects />
        </section>

        <section id="about" className="section-container min-h-screen border-t border-white/5">
          <About />
        </section>

        <section id="services" className="section-container min-h-screen border-t border-white/5">
          <Services />
        </section>

        <section id="contact" className="section-container min-h-screen border-t border-white/5">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center border-t border-white/5 bg-black/50 backdrop-blur-md">
        <div className="text-[10px] uppercase tracking-[0.5em] text-white/20">
          © 2025 D3VX Aerospace. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
