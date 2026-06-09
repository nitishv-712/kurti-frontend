'use client';

import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/demoData';
import { CATEGORIES } from '@/utils';
import { motion } from 'framer-motion';
import { use } from 'react';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = CATEGORIES.find(c => c.slug === slug);
  const categoryName = category?.name || slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="min-h-screen bg-ivory">
      <div className="py-12 md:py-16" style={{ background: 'linear-gradient(135deg, #F5F0E8 0%, #E8DFD0 100%)' }}>
        <div className="container-luxury">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-accent text-xs uppercase tracking-[0.3em] text-gold">Category</span>
            <h1 className="font-display text-4xl md:text-5xl text-soft-black mt-2">{categoryName}</h1>
            <p className="text-warm-gray font-body mt-2">{DEMO_PRODUCTS.length} products</p>
          </motion.div>
        </div>
      </div>
      <div className="container-luxury py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {DEMO_PRODUCTS.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      </div>
    </div>
  );
}
