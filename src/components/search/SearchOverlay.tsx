'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X, ArrowRight, TrendingUp, Clock } from 'lucide-react';
import { useSearchStore } from '@/store/useSearchStore';
import Link from 'next/link';

const TRENDING_SEARCHES = [
  'Chanderi Silk Kurta',
  'Festive Anarkali',
  'Cotton Suit Set',
  'Bandhani Saree',
  'Co-ord Set',
  'Plus Size Kurti',
];

const POPULAR_CATEGORIES = [
  { name: 'Kurtis', href: '/category/kurtis' },
  { name: 'Suit Sets', href: '/category/suit-sets' },
  { name: 'Sarees', href: '/category/sarees' },
  { name: 'Festive Wear', href: '/category/festive-wear' },
];

export default function SearchOverlay() {
  const { closeSearch, query, setQuery, recentSearches, addRecentSearch, clearRecentSearches } =
    useSearchStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    // Focus input after animation
    const timer = setTimeout(() => {
      inputRef.current?.focus();
      setIsAnimating(false);
    }, 300);

    // Lock scroll
    document.body.style.overflow = 'hidden';

    // Close on escape
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [closeSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query);
      closeSearch();
      // Navigate to search results
      window.location.href = `/shop?search=${encodeURIComponent(query)}`;
    }
  };

  const handleQuickSearch = (term: string) => {
    addRecentSearch(term);
    closeSearch();
    window.location.href = `/shop?search=${encodeURIComponent(term)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-ivory/98 backdrop-blur-xl"
    >
      <div className="container-luxury max-w-3xl mx-auto pt-8 md:pt-20 px-4">
        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 0.2 }}
          onClick={closeSearch}
          className="absolute top-6 right-6 p-2 text-charcoal hover:text-gold transition-colors"
          aria-label="Close search"
        >
          <X className="w-6 h-6" />
        </motion.button>

        {/* Search Input */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          onSubmit={handleSearch}
          className="relative"
        >
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-warm-gray" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for kurtis, sarees, suit sets..."
            className="w-full pl-10 pr-12 py-4 bg-transparent border-b-2 border-sand focus:border-gold text-xl md:text-2xl font-heading text-soft-black placeholder:text-warm-gray/50 outline-none transition-colors"
          />
          {query && (
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-gold hover:text-gold-dark transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </motion.form>

        {/* Recent Searches */}
        {!query && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-accent text-xs uppercase tracking-[0.2em] text-warm-gray flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                Recent Searches
              </h3>
              <button
                onClick={clearRecentSearches}
                className="text-xs text-warm-gray hover:text-gold transition-colors font-accent"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => handleQuickSearch(term)}
                  className="px-4 py-2 bg-beige/70 hover:bg-sand/70 rounded-full text-sm font-body text-charcoal hover:text-gold transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Trending Searches */}
        {!query && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <h3 className="font-accent text-xs uppercase tracking-[0.2em] text-warm-gray flex items-center gap-2 mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              Trending Searches
            </h3>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => handleQuickSearch(term)}
                  className="px-4 py-2 border border-sand hover:border-gold rounded-full text-sm font-body text-charcoal hover:text-gold transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Popular Categories */}
        {!query && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <h3 className="font-accent text-xs uppercase tracking-[0.2em] text-warm-gray mb-4">
              Popular Categories
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {POPULAR_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  onClick={closeSearch}
                  className="group flex items-center justify-between px-5 py-4 bg-beige/40 hover:bg-beige rounded-xl transition-all"
                >
                  <span className="font-heading text-lg text-charcoal group-hover:text-gold transition-colors">
                    {cat.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-warm-gray group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
