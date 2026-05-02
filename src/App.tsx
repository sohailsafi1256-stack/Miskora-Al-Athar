/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ScentNotes from './components/ScentNotes';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Heritage Preview */}
        <section className="py-24 px-6 bg-cream">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1200" 
                  alt="Ancient tradition" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-gold/20 hidden md:block"></div>
            </div>
            
            <div className="space-y-8">
              <span className="text-gold font-display text-xs tracking-[0.4em] uppercase">Established in 1994</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight">
                A Legacy of <br />
                <span className="italic font-normal">Pure Excellence</span>
              </h2>
              <p className="text-charcoal/60 leading-relaxed text-lg font-light">
                From the bustling souks of the East to the modern ateliers of Paris, Miskora Al Athar 
                has been synthesizing the world's most precious ingredients into olfactory masterpieces.
                Our commitment to purity ensures that every drop remains faithful to the heritage of scent.
              </p>
              <button className="px-8 py-3 border-b-2 border-gold text-charcoal font-bold tracking-[0.2em] uppercase text-xs hover:text-gold transition-colors">
                Read our story
              </button>
            </div>
          </div>
        </section>

        <ProductGrid />
        
        <ScentNotes />

        {/* Newsletter / CTA Section */}
        <section className="py-32 bg-cream overflow-hidden border-t border-charcoal/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
              Begin Your <br />
              <span className="gold-text italic">Olfactory Journey</span>
            </h2>
            <p className="text-charcoal/60 mb-12 text-lg">
              Join our exclusive inner circle and be the first to experience <br />
              new collection drops and limited edition blends.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-8 py-4 bg-white border border-charcoal/10 focus:outline-none focus:border-gold transition-colors uppercase tracking-widest text-xs"
              />
              <button className="px-10 py-4 bg-charcoal text-white font-bold uppercase tracking-widest text-xs hover:bg-gold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

