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

  const filteredProducts = DEMO_PRODUCTS.filter(p => {
    const matchesCategory = p.category.slug === slug;
    const slugifiedOccasions = p.occasion?.map(o => o.toLowerCase().replace(' ', '-')) || [];
    const matchesOccasion = slugifiedOccasions.includes(slug);
    const matchesTag = p.tags?.includes(slug);
    
    // Specials
    if (slug === 'new-arrivals') return p.isNewArrival;
    if (slug === 'best-sellers') return p.isBestSeller;
    
    return matchesCategory || matchesOccasion || matchesTag;
  });

  return (
    <div className="min-h-screen bg-ivory">
      <div className="py-12 md:py-16" style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}>
        <div className="container-luxury">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-accent text-xs uppercase tracking-[0.3em] text-[#e040a0]">Category</span>
            <h1 className="font-display text-4xl md:text-5xl text-[#2e1a28] mt-2 font-black">{categoryName}</h1>
            <p className="text-[#604868] font-body mt-2 font-bold">{filteredProducts.length} Joyful Styles</p>
          </motion.div>
        </div>
      </div>
      <div className="container-luxury py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-card px-4">
            <span className="text-5xl">🥺</span>
            <h3 className="text-xl font-bold mt-4 mb-2" style={{ color: '#2e1a28' }}>No matches found</h3>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
              We don't have any items under this category right now. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
