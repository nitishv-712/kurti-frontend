'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

const FOOTER_LINKS = {
  shop: {
    title: 'Shop',
    color: '#e040a0',
    links: [
      { name: 'New Arrivals', href: '/new-arrivals' },
      { name: 'Best Sellers', href: '/best-sellers' },
      { name: 'Kurtis', href: '/category/kurtis' },
      { name: 'Pajamas', href: '/category/pajamas' },
      { name: 'Matching Sets', href: '/category/matching-sets' },
      { name: 'Festive Wear', href: '/category/festive-wear' },
    ],
  },
  help: {
    title: 'Support',
    color: '#7c52aa',
    links: [
      { name: 'Track Your Order', href: '/order-tracking' },
      { name: 'Shipping Info', href: '/privacy-policy' },
      { name: 'Returns & Exchanges', href: '/return-policy' },
      { name: 'FAQs', href: '/contact' },
      { name: 'Size Guide', href: '/shop' },
    ],
  },
  company: {
    title: 'Legal',
    color: '#0096cc',
    links: [
      { name: 'About Our Artisans', href: '/about' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Stories of Joy', href: '/blog' },
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/privacy-policy' },
    ],
  },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer
      style={{
        background: '#fbf2fb',
        borderTop: '1px solid #ece2ec',
        borderRadius: '3rem 3rem 0 0',
        boxShadow: '0 -4px 24px rgba(224,64,160,0.06)',
      }}
    >
      {/* Main Footer Grid */}
      <div className="container-luxury py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-black italic" style={{ color: '#e040a0' }}>
                Kurti Pajama
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#604868' }}>
              Vibrant, joyful ethnic wear designed to make you pop. Spread the Joy! ✨
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm" style={{ color: '#604868' }}>
              <a href="tel:+918929725016" className="flex items-center gap-2 hover:text-[#e040a0] transition-colors">
                <span className="material-symbols-outlined text-base">call</span>
                +91 89297 25016
              </a>
              <a href="mailto:kurtipajama6@gmail.com" className="flex items-center gap-2 hover:text-[#e040a0] transition-colors">
                <span className="material-symbols-outlined text-base">mail</span>
                kurtipajama6@gmail.com
              </a>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">location_on</span>
                New Delhi, India
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com/kurtipajama"
                target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                style={{ background: '#ffd6ee', color: '#e040a0', boxShadow: '0 4px 12px rgba(224,64,160,0.2)' }}
                aria-label="Instagram"
              >
                <span className="material-symbols-outlined text-lg">photo_camera</span>
              </a>
              <a
                href="https://youtube.com/@kurtipajama"
                target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                style={{ background: '#eedcff', color: '#7c52aa', boxShadow: '0 4px 12px rgba(124,82,170,0.2)' }}
                aria-label="YouTube"
              >
                <span className="material-symbols-outlined text-lg">play_circle</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(FOOTER_LINKS).map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-base mb-5" style={{ color: section.color }}>
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm transition-all hover:translate-x-1 inline-block duration-200"
                      style={{ color: '#604868' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = section.color}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#604868'}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="mt-12 rounded-2xl p-8"
          style={{ background: '#ffd6ee' }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold" style={{ color: '#2e1a28' }}>
                ✨ Stay in the Joy Loop
              </h3>
              <p className="text-sm mt-1" style={{ color: '#604868' }}>
                Exclusive drops, early sale access & styling inspo straight to your inbox.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto max-w-sm gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-5 py-3 text-sm outline-none"
                style={{
                  background: '#fff',
                  border: '2px solid #f0a0cc',
                  borderRight: 'none',
                  borderRadius: '9999px 0 0 9999px',
                  color: '#2e1a28',
                  fontFamily: 'inherit',
                }}
                required
              />
              <button
                type="submit"
                className="px-6 py-3 font-bold text-sm transition-all hover:brightness-110 active:scale-95"
                style={{
                  background: '#e040a0',
                  color: '#fff',
                  borderRadius: '0 9999px 9999px 0',
                  whiteSpace: 'nowrap',
                  fontFamily: 'inherit',
                }}
              >
                {isSubscribed ? '✓ Subscribed!' : 'Subscribe →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid #ece2ec' }}>
        <div className="container-luxury py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: '#907898' }}>
            © {new Date().getFullYear()} Kurti Pajama. Spread the Joy. 💖
          </p>
          <div className="flex items-center gap-3 text-xs" style={{ color: '#907898' }}>
            <span>💳 Visa</span>
            <span>•</span>
            <span>Mastercard</span>
            <span>•</span>
            <span>UPI</span>
            <span>•</span>
            <span>COD</span>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/918929725016?text=Hi%20Kurti%20Pajama!%20I%20need%20help%20with..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 text-white rounded-full shadow-lg flex items-center justify-center"
        style={{ background: '#25D366' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>
    </footer>
  );
}
