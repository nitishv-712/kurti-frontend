'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CATEGORIES } from '@/utils';

const MEGA_MENU_SECTIONS = [
  {
    title: 'Categories',
    links: CATEGORIES.slice(0, 5).map((cat) => ({
      name: cat.name,
      href: `/category/${cat.slug}`,
    })),
  },
  {
    title: 'Collections',
    links: [
      { name: 'New Arrivals', href: '/new-arrivals' },
      { name: 'Best Sellers', href: '/best-sellers' },
      { name: 'Festive Collection', href: '/category/festive-wear' },
      { name: 'Daily Essentials', href: '/category/daily-wear' },
      { name: 'Plus Size', href: '/category/plus-size' },
    ],
  },
  {
    title: 'More',
    links: CATEGORIES.slice(5).map((cat) => ({
      name: cat.name,
      href: `/category/${cat.slug}`,
    })),
  },
];

interface MegaMenuProps {
  onClose: () => void;
}

export default function MegaMenu({ onClose }: MegaMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[700px] bg-white shadow-elevated rounded-b-xl border border-sand/50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="grid grid-cols-3 gap-0">
        {MEGA_MENU_SECTIONS.map((section, sectionIndex) => (
          <div
            key={section.title}
            className={cn(
              'p-6',
              sectionIndex < MEGA_MENU_SECTIONS.length - 1 && 'border-r border-sand/40'
            )}
          >
            <h3 className="font-accent text-xs uppercase tracking-[0.2em] text-gold mb-4 font-medium">
              {section.title}
            </h3>
            <ul className="space-y-2.5">
              {section.links.map((link, linkIndex) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: linkIndex * 0.03 + sectionIndex * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block font-body text-sm text-charcoal hover:text-gold hover:pl-1 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="px-6 py-4 bg-beige/50 border-t border-sand/40">
        <Link
          href="/shop"
          onClick={onClose}
          className="flex items-center justify-between group"
        >
          <div>
            <p className="font-heading text-lg text-soft-black group-hover:text-gold transition-colors">
              Explore the Full Collection
            </p>
            <p className="text-xs text-warm-gray font-accent">
              Discover 500+ styles across all categories
            </p>
          </div>
          <motion.span
            className="text-gold font-accent text-sm"
            whileHover={{ x: 4 }}
          >
            Shop All →
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
