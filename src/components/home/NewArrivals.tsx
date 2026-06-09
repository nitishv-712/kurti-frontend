'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/demoData';

export default function NewArrivals() {
  const products = DEMO_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);

  return (
    <section className="py-16 md:py-24 bg-white" id="new-arrivals">
      <div className="container-luxury">
        <SectionHeading
          subtitle="Just Dropped"
          title="New Arrivals"
          description="Be the first to explore our latest collection of handpicked ethnic designs"
          viewAllLink="/new-arrivals"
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
