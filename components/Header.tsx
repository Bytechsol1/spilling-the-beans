import React, { useState } from 'react';
import { Coffee, Menu as MenuIcon, X, MapPin } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-coffee-900 text-stone-50 shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <Coffee className="h-8 w-8 text-orange-400" />
          <span className="text-xl md:text-2xl font-bold font-serif tracking-wider">Spilling the Beans</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('menu')} className="hover:text-orange-300 transition-colors">Menu</button>
          <button onClick={() => scrollToSection('gallery')} className="hover:text-orange-300 transition-colors">Gallery</button>
          <button onClick={() => scrollToSection('reviews')} className="hover:text-orange-300 transition-colors">Reviews</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-orange-300 transition-colors">Contact</button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-2"
          >
            <MapPin size={16} /> Find Us
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-stone-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-coffee-800 border-t border-coffee-700">
          <div className="flex flex-col p-4 space-y-4">
            <button onClick={() => scrollToSection('menu')} className="text-left hover:text-orange-300">Menu</button>
            <button onClick={() => scrollToSection('gallery')} className="text-left hover:text-orange-300">Gallery</button>
            <button onClick={() => scrollToSection('reviews')} className="text-left hover:text-orange-300">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-left hover:text-orange-300">Contact</button>
          </div>
        </div>
      )}
    </header>
  );
};