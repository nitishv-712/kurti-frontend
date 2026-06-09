'use client';

import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/demoData';
import { motion } from 'framer-motion';

export default function BestSellersPage() {
  const products = DEMO_PRODUCTS.filter(p => p.isBestSeller);
  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-beige/50 py-12 md:py-16"><div className="container-luxury">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="font-accent text-xs uppercase tracking-[0.3em] text-gold">Most Loved</span>
          <h1 className="font-display text-4xl md:text-5xl text-soft-black mt-2">Best Sellers</h1>
          <p className="text-warm-gray font-body mt-2">{products.length} customer favorites</p>
        </motion.div>
      </div></div>
      <div className="container-luxury py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      </div>
    </div>
  );
}
