
import React, { useEffect, useRef, useState } from 'react';
import { Page } from '../App';

interface NavbarProps {
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const navRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<Page>('home');

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        if (window.scrollY > 50) {
          navRef.current.classList.add('glass', 'py-4');
          navRef.current.classList.remove('py-8');
        } else {
          navRef.current.classList.remove('glass', 'py-4');
          navRef.current.classList.add('py-8');
        }
      }

      const sections: Page[] = ['home', 'projects', 'about', 'services', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Projects', value: 'projects' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500 py-8 px-6 md:px-12 flex justify-between items-center"
    >
      <div 
        className="font-display text-xl md:text-2xl font-bold tracking-[-0.05em] cursor-pointer hover:opacity-70 transition-opacity"
        onClick={() => onNavigate('home')}
      >
        <span className="text-white">D3VX</span> <span className="font-light text-gray-400">AEROSPACE</span>
      </div>
      
      <div className="flex gap-6 md:gap-10">
        {navItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onNavigate(item.value)}
            className={`text-xs md:text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:text-white relative pb-1 font-light ${
              activeSection === item.value ? 'text-white' : 'text-gray-500'
            }`}
          >
            {item.label}
            {activeSection === item.value && (
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};
