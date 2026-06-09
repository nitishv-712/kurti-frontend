'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useSearchStore } from '@/store/useSearchStore';
import SearchOverlay from '../search/SearchOverlay';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Shop', href: '/shop', highlight: false },
  { name: 'New Arrivals', href: '/new-arrivals', highlight: true },
  { name: 'Best Sellers', href: '/best-sellers', highlight: false },
  { name: 'About', href: '/about', highlight: false },
  { name: 'Contact', href: '/contact', highlight: false },
];

const MOBILE_NAV = [
  { icon: 'home', label: 'Home', href: '/' },
  { icon: 'category', label: 'Collections', href: '/shop' },
  { icon: 'package_2', label: 'My Orders', href: '/orders' },
  { icon: 'favorite', label: 'Wishlist', href: '/wishlist' },
  { icon: 'person', label: 'My Account', href: '/dashboard' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const cartItemCount = useCartStore((s) => s.itemCount);
  const wishlistCount = useWishlistStore((s) => s.itemCount);
  const { openSearch, isOpen: isSearchOpen } = useSearchStore();

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Announcement Marquee */}
      <div
        className="overflow-hidden py-2 text-sm font-medium"
        style={{
          background: '#e040a0',
          color: '#ffffff',
          boxShadow: '0 4px 16px rgba(224,64,160,0.25)',
        }}
      >
        <div className="marquee-inner gap-8 px-4">
          {[
            '✨ Sparkle in style! Free shipping on orders over ₹1500',
            '🎉 Grab your festive favorites now!',
            '🌈 Joyful Pop Collection is LIVE!',
            '💖 New arrivals every week',
            '✨ Sparkle in style! Free shipping on orders over ₹1500',
            '🎉 Grab your festive favorites now!',
            '🌈 Joyful Pop Collection is LIVE!',
            '💖 New arrivals every week',
          ].map((t, i) => (
            <span key={i} className="mx-6 whitespace-nowrap">{t}</span>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className="sticky top-0 z-40 transition-all duration-300"
        style={{
          background: isScrolled ? 'rgba(254,247,255,0.92)' : '#fef7ff',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          boxShadow: isScrolled ? '0 4px 16px rgba(224,64,160,0.1)' : '0 1px 0 rgba(220,200,224,0.5)',
        }}
      >
        <nav className="container-luxury" aria-label="Main navigation">
          <div className="flex items-center justify-between h-[68px]">

            {/* Mobile hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-full transition-all hover:scale-105 active:scale-95"
              style={{ color: '#e040a0' }}
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>

            {/* Desktop nav links (left) */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 hover:scale-105"
                  style={{
                    color: link.highlight ? '#e040a0' : '#604868',
                    fontWeight: link.highlight ? 700 : 500,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = '#ffd6ee';
                    (e.currentTarget as HTMLElement).style.color = '#e040a0';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = link.highlight ? '#e040a0' : '#604868';
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Center: Logo */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 hover:scale-105 transition-transform duration-300 active:scale-95"
            >
              <span
                className="text-2xl font-black italic"
                style={{ color: '#e040a0' }}
              >
                Kurti Pajama
              </span>
            </Link>

            {/* Right: Action icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                id="search-toggle"
                onClick={openSearch}
                className="p-2.5 rounded-full transition-all hover:scale-105 active:scale-95"
                style={{ color: '#e040a0' }}
                aria-label="Search"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#ffd6ee'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                <span className="material-symbols-outlined">search</span>
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden sm:flex p-2.5 rounded-full transition-all hover:scale-105 active:scale-95 relative"
                style={{ color: '#e040a0' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#ffd6ee'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                aria-label="Wishlist"
              >
                <span className="material-symbols-outlined">favorite</span>
                {mounted && wishlistCount() > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 text-[10px] font-bold rounded-full flex items-center justify-center"
                    style={{ background: '#7c52aa', color: '#fff' }}
                  >
                    {wishlistCount()}
                  </span>
                )}
              </Link>

              {/* User */}
              <Link
                href="/dashboard"
                className="hidden sm:flex p-2.5 rounded-full transition-all hover:scale-105 active:scale-95"
                style={{ color: '#e040a0' }}
                aria-label="Account"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#ffd6ee'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                <span className="material-symbols-outlined">person</span>
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="flex p-2.5 rounded-full transition-all hover:scale-105 active:scale-95 relative"
                style={{ color: '#e040a0' }}
                aria-label="Cart"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#ffd6ee'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                <span className="material-symbols-outlined">shopping_cart</span>
                {mounted && cartItemCount() > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 text-[10px] font-bold rounded-full flex items-center justify-center"
                    style={{ background: '#e040a0', color: '#fff' }}
                  >
                    {cartItemCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(46,26,40,0.5)' }}
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-72 z-50 flex flex-col py-6 lg:hidden overflow-y-auto"
              style={{
                background: '#fef7ff',
                boxShadow: '4px 0 32px rgba(224,64,160,0.2)',
                borderRadius: '0 2rem 2rem 0',
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-pink-50 transition-colors"
                style={{ color: '#e040a0' }}
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <div className="px-6 mb-8 mt-12">
                <h2 className="text-xl font-black italic" style={{ color: '#e040a0' }}>
                  Hello, Sunshine! 👋
                </h2>
                <p className="text-sm mt-1" style={{ color: '#604868' }}>Ready to glow?</p>
              </div>

              <nav className="flex-1 px-4 flex flex-col gap-1">
                {MOBILE_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-full font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ color: '#604868' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = '#ffd6ee';
                      (e.currentTarget as HTMLElement).style.color = '#e040a0';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                      (e.currentTarget as HTMLElement).style.color = '#604868';
                    }}
                  >
                    <span className="material-symbols-outlined">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="px-6 mt-auto">
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center font-bold py-3 px-6 rounded-full transition-all hover:scale-105 active:scale-95"
                  style={{
                    background: '#e040a0',
                    color: '#ffffff',
                    boxShadow: '0 4px 16px rgba(224,64,160,0.35)',
                  }}
                >
                  Shop Now ✨
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && <SearchOverlay />}
      </AnimatePresence>
    </>
  );
}
