import React from 'react';
import { motion } from 'motion/react';
import { Star, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-4">
          <button className="bg-white text-charcoal px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-colors flex items-center gap-2">
            <Plus size={16} /> Add to Cart
          </button>
          <button className="bg-charcoal text-white px-6 py-3 text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white hover:text-charcoal transition-colors">
            View Details
          </button>
        </div>

        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-gold text-charcoal text-[10px] font-bold uppercase tracking-widest px-3 py-1">
            Editor's Choice
          </span>
        )}
      </div>

      <div className="flex justify-between items-start mb-1">
        <div>
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold mb-1 block">
            {product.category}
          </span>
          <h3 className="font-serif text-xl tracking-tight leading-tight group-hover:text-gold transition-colors">
            {product.name}
          </h3>
        </div>
        <span className="font-display font-medium text-lg leading-tight">
          ${product.price}
        </span>
      </div>

      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={12} 
            className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-gray-300'} 
          />
        ))}
        <span className="text-[10px] text-charcoal/50 font-medium ml-1">({product.reviewsCount})</span>
      </div>
      
      <div className="flex gap-2">
        {product.topNotes.slice(0, 2).map((note, idx) => (
          <span key={idx} className="text-[9px] uppercase tracking-tighter text-charcoal/40 px-2 py-0.5 border border-charcoal/10 rounded-full">
            {note}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
