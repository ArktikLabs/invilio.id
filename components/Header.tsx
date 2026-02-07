import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToEarlyAccess = () => {
    document.getElementById('early-access')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Logo className={isScrolled ? 'scale-90 transition-transform' : ''} />
        
        <button 
          onClick={scrollToEarlyAccess}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            isScrolled 
              ? 'bg-rose-500 text-white hover:bg-rose-600' 
              : 'bg-white text-stone-900 hover:bg-stone-50 shadow-sm'
          }`}
        >
          Daftar Gratis
        </button>
      </div>
    </header>
  );
};