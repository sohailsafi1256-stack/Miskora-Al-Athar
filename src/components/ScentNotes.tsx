import React from 'react';
import { motion } from 'motion/react';
import { Wind, Flower2, TreePine } from 'lucide-react';

export default function ScentNotes() {
  const steps = [
    {
      title: 'Top Notes',
      icon: <Wind size={32} className="text-gold" />,
      description: 'The initial impression. Volatile and light, these scents fade after 15 minutes, introducing the fragrance story.',
      examples: 'Citrus, Herbs, Light Fruits'
    },
    {
      title: 'Heart Notes',
      icon: <Flower2 size={32} className="text-gold" />,
      description: 'The core character. These emerge as the top notes fade, making up the majority of the scent experience.',
      examples: 'Rose, Lavender, Jasmine, Spices'
    },
    {
      title: 'Base Notes',
      icon: <TreePine size={32} className="text-gold" />,
      description: 'The lasting legacy. Deep and resonant, these anchor the fragrance and linger on the skin for hours.',
      examples: 'Oud, Sandalwood, Musk, Amber'
    }
  ];

  return (
    <section className="bg-charcoal py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 italic">The Anatomy of Fragrance</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto opacity-50"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group flex flex-col items-center text-center p-8 border border-white/5 hover:border-gold/30 transition-all cursor-default"
            >
              <div className="mb-6 p-4 rounded-full bg-white/5 group-hover:bg-gold/10 transition-colors">
                {step.icon}
              </div>
              <h3 className="text-white font-serif text-2xl mb-4">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">{step.description}</p>
              <div className="mt-auto pt-6 border-t border-white/10 w-full">
                <span className="text-gold text-[10px] uppercase tracking-[0.2em] font-bold">Common Notes</span>
                <p className="text-white text-xs mt-2">{step.examples}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
