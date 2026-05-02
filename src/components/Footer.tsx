import React from 'react';
import { Send, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="lg:col-span-1">
          <h2 className="font-serif text-2xl tracking-tighter font-bold uppercase mb-4">
            Miskora <span className="text-gold">Al Athar</span>
          </h2>
          <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
            Curated since 1994, our house specializes in the art of oriental fragrances. 
            Every bottle tells a story of heritage and luxury.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 border border-white/10 hover:border-gold transition-colors text-white/60 hover:text-gold">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 hover:border-gold transition-colors text-white/60 hover:text-gold">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 hover:border-gold transition-colors text-white/60 hover:text-gold">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-xs uppercase tracking-widest mb-6 text-gold">The House</h4>
          <ul className="space-y-4 text-sm text-white/60 font-light">
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Our Heritage</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Craftsmanship</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Showrooms</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-xs uppercase tracking-widest mb-6 text-gold">Client Service</h4>
          <ul className="space-y-4 text-sm text-white/60 font-light">
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Expert Consultation</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-xs uppercase tracking-widest mb-6 text-gold">Join the Atelier</h4>
          <p className="text-xs text-white/40 mb-4 leading-relaxed">
            Register to receive exclusive invitations and insights into our seasonal launches.
          </p>
          <form className="relative group">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors font-light"
            />
            <button className="absolute right-0 top-0 bottom-0 px-4 text-gold hover:text-white transition-colors">
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-widest text-white/40">
          &copy; 1994-2024 Miskora Al Athar. All Rights Reserved.
        </p>
        <div className="flex space-x-6 text-[10px] uppercase tracking-widest text-white/40">
          <a href="#" className="hover:text-gold transition-colors">Terms</a>
          <a href="#" className="hover:text-gold transition-colors">Privacy</a>
          <a href="#" className="hover:text-gold transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
