'use client';

import HeroBanner from '@/components/home/HeroBanner';
import CategoryGrid from '@/components/home/CategoryGrid';
import NewArrivals from '@/components/home/NewArrivals';
import EditorialSection from '@/components/home/EditorialSection';
import FeaturedBanner from '@/components/home/FeaturedBanner';
import BestSellers from '@/components/home/BestSellers';
import Testimonials from '@/components/home/Testimonials';
import InstagramFeed from '@/components/home/InstagramFeed';
import NewsletterSignup from '@/components/home/NewsletterSignup';

function TrustBadges() {
  const badges = [
    { icon: '🧵', label: 'Handcrafted', detail: 'By skilled artisans' },
    { icon: '🚚', label: 'Free Shipping', detail: 'Orders above ₹1,500' },
    { icon: '↩️', label: 'Easy Returns', detail: '7-day hassle-free' },
    { icon: '🔒', label: 'Secure Payments', detail: '100% protected' },
  ];

  return (
    <section className="py-10 px-4" style={{ background: '#ffd6ee' }}>
      <div className="container-luxury">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge) => (
            <div key={badge.label} className="text-center bouncy-hover">
              <span className="text-3xl">{badge.icon}</span>
              <p className="font-bold text-sm mt-2" style={{ color: '#2e1a28' }}>{badge.label}</p>
              <p className="text-xs mt-0.5" style={{ color: '#604868' }}>{badge.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <TrustBadges />
      <CategoryGrid />
      <NewArrivals />
      <EditorialSection />
      <FeaturedBanner />
      <BestSellers />
      <Testimonials />
      <InstagramFeed />
      <NewsletterSignup />
    </>
  );
}
