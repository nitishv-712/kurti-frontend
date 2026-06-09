'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  X,
  ChevronRight,
  ChevronDown,
  Heart,
  User,
  ShoppingBag,
  Phone,
  Mail,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '@/utils';

interface MobileNavProps {
  onClose: () => void;
}

const MENU_SECTIONS = [
  { name: 'New Arrivals', href: '/new-arrivals', highlight: true },
  { name: 'Best Sellers', href: '/best-sellers' },
  {
    name: 'Shop by Category',
    children: CATEGORIES.map((cat) => ({
      name: cat.name,
      href: `/category/${cat.slug}`,
      icon: cat.icon,
    })),
  },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Blog', href: '/blog' },
];

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const drawer = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 },
  },
  exit: {
    x: '-100%',
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 },
  },
};

export default function MobileNav({ onClose }: MobileNavProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (name: string) => {
    setExpandedSection(expandedSection === name ? null : name);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 lg:hidden"
      variants={backdrop}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-soft-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[85%] max-w-[380px] bg-ivory shadow-elevated flex flex-col"
        variants={drawer}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-sand/50">
          <div>
            <h2 className="font-display text-xl text-soft-black">
              Kurti Pajama
            </h2>
            <p className="text-[8px] font-accent uppercase tracking-[0.3em] text-gold">
              Luxury Ethnic Fashion
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-charcoal hover:text-gold transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2">
          {MENU_SECTIONS.map((section, index) => (
            <motion.div
              key={section.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {section.children ? (
                // Expandable section
                <div>
                  <button
                    onClick={() => toggleSection(section.name)}
                    className="w-full flex items-center justify-between px-5 py-3.5 font-accent text-sm tracking-wide text-charcoal hover:text-gold hover:bg-beige/50 transition-all"
                  >
                    {section.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        expandedSection === section.name ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedSection === section.name ? 'auto' : 0,
                      opacity: expandedSection === section.name ? 1 : 0,
                    }}
                    className="overflow-hidden bg-beige/30"
                  >
                    {section.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        onClick={onClose}
                        className="flex items-center gap-3 px-8 py-3 text-sm text-charcoal hover:text-gold hover:bg-beige/50 transition-all"
                      >
                        <span className="text-base">{child.icon}</span>
                        <span className="font-body">{child.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-auto text-warm-gray" />
                      </Link>
                    ))}
                  </motion.div>
                </div>
              ) : (
                // Regular link
                <Link
                  href={section.href!}
                  onClick={onClose}
                  className={`flex items-center justify-between px-5 py-3.5 font-accent text-sm tracking-wide transition-all ${
                    section.highlight
                      ? 'text-gold font-medium'
                      : 'text-charcoal hover:text-gold hover:bg-beige/50'
                  }`}
                >
                  {section.name}
                  <ChevronRight className="w-4 h-4 text-warm-gray" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="border-t border-sand/50 px-5 py-4 space-y-1">
          <Link
            href="/login"
            onClick={onClose}
            className="flex items-center gap-3 py-2.5 text-sm text-charcoal hover:text-gold transition-colors"
          >
            <User className="w-4 h-4" />
            <span className="font-accent">Account</span>
          </Link>
          <Link
            href="/wishlist"
            onClick={onClose}
            className="flex items-center gap-3 py-2.5 text-sm text-charcoal hover:text-gold transition-colors"
          >
            <Heart className="w-4 h-4" />
            <span className="font-accent">Wishlist</span>
          </Link>
          <Link
            href="/cart"
            onClick={onClose}
            className="flex items-center gap-3 py-2.5 text-sm text-charcoal hover:text-gold transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="font-accent">Cart</span>
          </Link>
        </div>

        {/* Contact Info */}
        <div className="border-t border-sand/50 px-5 py-4 bg-beige/30">
          <div className="flex items-center gap-2 text-xs text-warm-gray font-accent">
            <Phone className="w-3.5 h-3.5" />
            <span>+91 89297 25016</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-warm-gray font-accent mt-1.5">
            <Mail className="w-3.5 h-3.5" />
            <span>kurtipajama6@gmail.com</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
