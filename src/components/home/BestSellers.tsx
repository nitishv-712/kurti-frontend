'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/demoData';

export default function BestSellers() {
  const products = DEMO_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <section className="py-16 md:py-24 bg-beige/30" id="best-sellers">
      <div className="container-luxury">
        <SectionHeading
          subtitle="Most Loved"
          title="Best Sellers"
          description="Our customers' favorites — timeless pieces that everyone adores"
          viewAllLink="/best-sellers"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
