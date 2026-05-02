import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Perfume" 
          className="w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-display text-sm tracking-[0.4em] uppercase mb-4 block">Crafting Ethereal Legacies</span>
          <h1 className="font-serif text-5xl md:text-8xl text-white font-bold leading-tight mb-8">
            The Soul of <br />
            <span className="italic gold-text">Oriental Scent</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg md:text-xl font-light mb-12 leading-relaxed">
            Miskora Al Athar invites you to experience the finest perfumes and concentrated oils, 
            where tradition meets contemporary luxury.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gold text-charcoal font-bold tracking-widest uppercase text-sm hover:bg-gold-light transition-colors flex items-center gap-3 group"
            >
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-10 py-4 border border-white/30 text-white font-bold tracking-widest uppercase text-sm hover:bg-white/10 transition-colors"
            >
              Our Heritage
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden xl:block">
        <div className="flex flex-col gap-4">
          <div className="w-[1px] h-20 bg-gold/50"></div>
          <span className="text-gold/50 text-[10px] uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">EST. 1994</span>
        </div>
      </div>
      
      <div className="absolute bottom-10 right-10">
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-[1px] h-10 bg-white/20"></div>
        </motion.div>
      </div>
    </section>
  )
}
