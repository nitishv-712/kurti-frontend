'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function EditorialSection() {
  return (
    <section className="py-20 md:py-32 overflow-hidden" id="editorial">
      <div className="container-luxury">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden relative rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1610030469957-c4e13e01bc6f?auto=format&fit=crop&w=600&h=800&q=80"
                alt="Artisan Craftsmanship"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#2e1a28]/40 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-5xl opacity-90">🪷</span>
                  <p className="font-display text-2xl md:text-3xl text-white/90 mt-4 italic font-medium">Heritage</p>
                  <p className="font-display text-2xl md:text-3xl text-white/95 font-semibold">Meets</p>
                  <p className="font-display text-2xl md:text-3xl text-white/90 italic font-medium">Modernity</p>
                </div>
              </div>
            </div>
            {/* Decorative frame offset */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="tag-premium text-gold">Our Story</span>

            <h2 className="font-display text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] text-soft-black mt-5 leading-[1.05] tracking-[-0.02em]">
              The Art of
              <br />
              <span className="text-gradient-gold italic">Indian Elegance</span>
            </h2>

            <div className="w-12 h-[1px] bg-gold/40 mt-6" />

            <p className="mt-6 font-body text-warm-gray leading-[1.8] text-[15px]">
              At Kurti Pajama, we believe ethnic fashion should feel effortless. Each
              piece in our collection is a celebration of India&apos;s rich textile
              heritage — reimagined with a modern, minimal aesthetic that speaks to
              today&apos;s woman.
            </p>
            <p className="mt-4 font-body text-warm-gray leading-[1.8] text-[15px]">
              From the hand-embroidered Chikankari of Lucknow to the vibrant Bandhani
              of Rajasthan, every garment tells a story of craftsmanship passed down
              through generations.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-sand/50 pt-8">
              {[
                { value: '500+', label: 'Unique Designs' },
                { value: '50k+', label: 'Happy Customers' },
                { value: '15+', label: 'States Served' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-[2rem] md:text-[2.5rem] text-gold font-light">{stat.value}</p>
                  <p className="tag-premium text-warm-gray mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 font-accent text-[11px] tracking-[0.15em] uppercase text-charcoal hover:text-gold transition-all duration-500"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                <span className="h-[1px] w-12 bg-charcoal/20 group-hover:w-20 group-hover:bg-gold transition-all duration-500" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
