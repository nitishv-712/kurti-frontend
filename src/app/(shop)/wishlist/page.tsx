'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import Button from '@/components/ui/Button';
import { useWishlistStore } from '@/store/useWishlistStore';
import { DEMO_PRODUCTS } from '@/lib/demoData';

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const wishlistedProducts = DEMO_PRODUCTS.filter(p => items.includes(p._id));

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="animate-spin rounded-full h-10 w-10 border-2" style={{ borderColor: '#e040a0', borderTopColor: 'transparent' }}></div>
      </div>
    );
  }

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-ivory">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <Heart className="w-16 h-16 text-sand mx-auto mb-4" />
          <h1 className="font-display text-3xl text-soft-black">Your Wishlist is Empty</h1>
          <p className="text-warm-gray font-body mt-2">Save your favorite pieces for later.</p>
          <Link href="/shop" className="mt-6 inline-block">
            <Button variant="primary" size="lg">Explore Collection</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="container-luxury py-8 md:py-12">
        <h1 className="font-display text-3xl md:text-4xl text-soft-black mb-8">
          My Wishlist <span className="text-warm-gray font-heading text-xl">({wishlistedProducts.length})</span>
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {wishlistedProducts.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
