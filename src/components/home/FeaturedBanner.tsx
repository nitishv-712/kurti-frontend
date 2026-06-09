'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FeaturedBanner() {
  return (
    <section className="py-0" id="featured-banner">
      <div
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(46, 26, 40, 0.88), rgba(46, 26, 40, 0.78)), url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1920&h=800&q=80')`
        }}
      >

        <div className="container-luxury py-20 md:py-28 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="tag-premium text-gold-light">Limited Time</span>

              <h2 className="font-display text-[2.5rem] md:text-[4rem] lg:text-[5rem] text-ivory mt-5 leading-[0.95] tracking-[-0.02em]">
                The Festive
                <br />
                <span className="italic text-gold-light">Edit</span>
              </h2>

              <div className="divider-ornament mt-5 [&::before]:bg-gradient-to-r [&::before]:from-transparent [&::before]:to-gold/30 [&::after]:bg-gradient-to-r [&::after]:from-gold/30 [&::after]:to-transparent">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-light/60" />
              </div>

              <p className="mt-6 font-body text-ivory/45 text-[15px] max-w-lg mx-auto leading-relaxed">
                Curated pieces for your most cherished celebrations. 
                Up to 50% off on handpicked festive collections.
              </p>

              <div className="mt-10">
                <Link
                  href="/category/festive-wear"
                  className="group inline-flex items-center gap-3 font-accent text-[12px] tracking-[0.15em] uppercase text-ivory hover:text-gold-light transition-all duration-500 border border-ivory/20 hover:border-gold-light/40 px-8 py-4 rounded-sm"
                >
                  Shop the Collection
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
