
import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/60 backdrop-blur-xl py-4 border-b border-black/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <Logo className="w-8 h-8 transition-transform group-hover:rotate-12" />
          <div className="flex flex-col -space-y-1">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-black">DigitalSwift</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-black/30">Hub / 2025</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-12 font-bold text-[10px] uppercase tracking-[0.25em]">
          <a href="#" className="hover:text-black/40 transition-colors">Vision</a>
          <a href="#benefits" className="hover:text-black/40 transition-colors">Program</a>
          <a href="#faq" className="hover:text-black/40 transition-colors">Advisor</a>
          <a href="#apply" className="px-6 py-2.5 border border-black hover:bg-black hover:text-white transition-all rounded-full">
            Apply Now
          </a>
        </div>

        <button className="md:hidden text-xl">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
