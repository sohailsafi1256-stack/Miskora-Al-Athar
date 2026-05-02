import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-cream/80 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-charcoal hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Links - Left */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#collections" className="text-sm font-medium tracking-widest uppercase hover:text-gold transition-colors">Collections</a>
          <a href="#heritage" className="text-sm font-medium tracking-widest uppercase hover:text-gold transition-colors">Heritage</a>
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center">
          <h1 className="font-serif text-2xl lg:text-3xl tracking-tighter font-bold uppercase">
            Miskora <span className="text-gold">Al Athar</span>
          </h1>
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60 -mt-1">House of Fragrance</span>
        </div>

        {/* Navigation Links - Right */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#contact" className="text-sm font-medium tracking-widest uppercase hover:text-gold transition-colors">Contact</a>
          <div className="flex items-center space-x-4 ml-4">
            <button className="text-charcoal hover:text-gold transition-colors">
              <Search size={20} />
            </button>
            <button className="text-charcoal hover:text-gold transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </button>
          </div>
        </div>

        {/* Mobile Contact Icon */}
        <button className="lg:hidden text-charcoal hover:text-gold">
          <ShoppingBag size={22} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-cream shadow-xl border-t border-gold/10 p-8 flex flex-col space-y-6 lg:hidden"
          >
            <a href="#collections" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif tracking-widest uppercase text-center">Collections</a>
            <a href="#heritage" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif tracking-widest uppercase text-center">Heritage</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif tracking-widest uppercase text-center">Contact</a>
            <div className="flex justify-center space-x-8 pt-4">
              <Search size={24} className="text-gold" />
              <div className="relative">
                <ShoppingBag size={24} className="text-gold" />
                <span className="absolute -top-2 -right-2 bg-charcoal text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
