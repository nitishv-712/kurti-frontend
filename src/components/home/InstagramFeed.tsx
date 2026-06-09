'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const INSTA_IMAGES = [
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1610030470296-6e93eb5d73fa?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1610030470243-c0d16cf2987a?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&h=400&q=80',
];

export default function InstagramFeed() {
  return (
    <section className="py-16 md:py-24 bg-white" id="instagram-feed">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-accent text-xs uppercase tracking-[0.3em] text-gold">
            Follow Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl text-soft-black mt-2">
            @kurtipajama
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {INSTA_IMAGES.map((image, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/kurtipajama6"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative aspect-square rounded-xl overflow-hidden bg-beige"
            >
              <img
                src={image}
                alt={`Instagram Post ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
