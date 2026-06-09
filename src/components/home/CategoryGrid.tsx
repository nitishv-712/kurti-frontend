'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CATEGORIES } from '@/utils';

const CATEGORY_GRADIENTS = [
  'from-emerald-800 to-emerald-600',
  'from-amber-700 to-amber-500',
  'from-blue-900 to-blue-700',
  'from-pink-700 to-pink-500',
  'from-purple-800 to-purple-600',
  'from-teal-700 to-teal-500',
  'from-red-800 to-red-600',
  'from-yellow-700 to-yellow-500',
  'from-rose-700 to-rose-500',
  'from-indigo-700 to-indigo-500',
];

export default function CategoryGrid() {
  return (
    <section className="py-16 md:py-24 bg-white" id="category-grid">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="font-accent text-xs uppercase tracking-[0.3em] text-gold">
            Explore
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-soft-black mt-2">
            Shop by Category
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-5 gap-4">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <Link href={`/category/${cat.slug}`} className="group block">
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  className={`relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br ${CATEGORY_GRADIENTS[index]} shadow-card`}
                >
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-4xl mb-3">{cat.icon}</span>
                    <h3 className="font-heading text-lg text-white/95 leading-tight">
                      {cat.name}
                    </h3>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                  {/* Bottom Shine */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold/0 group-hover:bg-gold/60 transition-all duration-500" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          {CATEGORIES.map((cat, index) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="shrink-0 w-32">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br ${CATEGORY_GRADIENTS[index]} flex flex-col items-center justify-center p-3 text-center`}
              >
                <span className="text-3xl mb-2">{cat.icon}</span>
                <h3 className="font-heading text-sm text-white/95">{cat.name}</h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
