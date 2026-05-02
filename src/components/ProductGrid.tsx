import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from './ProductCard';
import { Category } from '../types';

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="collections" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <span className="text-gold font-display text-xs tracking-[0.3em] uppercase mb-3 block italic">The Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
            Discover Your <br />
            Signature Scents
          </h2>
        </div>

        <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value as Category)}
              className={`px-6 py-2 text-[11px] font-bold tracking-widest uppercase transition-all border ${
                activeCategory === cat.value 
                ? 'bg-charcoal text-white border-charcoal' 
                : 'bg-transparent text-charcoal border-charcoal/10 hover:border-gold hover:text-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
