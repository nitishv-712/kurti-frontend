'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, LayoutGrid, ChevronDown, Check } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/demoData';
import { cn, SIZES, CATEGORIES } from '@/utils';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

const FABRICS = ['Cotton', 'Rayon', 'Silk Blend'];

export default function ShopPage() {
  const [showFilters, setShowFilters] = useState(true);
  const [gridCols, setGridCols] = useState(3);
  const [sort, setSort] = useState('newest');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [priceLimit, setPriceLimit] = useState(10000); // Set default price limit higher to show all sets too

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev =>
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleFabric = (fabric: string) => {
    setSelectedFabrics(prev =>
      prev.includes(fabric) ? prev.filter(f => f !== fabric) : [...prev, fabric]
    );
  };

  const filteredProducts = DEMO_PRODUCTS.filter(product => {
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category.slug)) {
      return false;
    }
    // Size filter (if product has variants with matching size)
    if (selectedSizes.length > 0) {
      const hasSize = product.variants.some(v => selectedSizes.includes(v.size));
      if (!hasSize) return false;
    }
    // Fabric filter (case-insensitive substring check)
    if (selectedFabrics.length > 0 && product.fabric) {
      const fabricName = product.fabric;
      const hasMatch = selectedFabrics.some(f => {
        const query = f.toLowerCase().replace(' blend', '');
        return fabricName.toLowerCase().includes(query);
      });
      if (!hasMatch) return false;
    }
    // Price filter (convert paise to rupees for comparison)
    const price = (product.salePrice || product.basePrice) / 100;
    if (price > priceLimit) return false;

    return true;
  });

  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      {/* Page Header */}
      <div className="py-12 md:py-16 text-center" style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <span
            className="inline-block text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 shadow-primary"
            style={{ background: '#e040a0', color: '#fff' }}
          >
            🌸 Joyful Collections
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ color: '#2e1a28' }}>
            Shop All Styles
          </h1>
          <p className="text-base" style={{ color: '#604868' }}>
            Browse through our cheerful range of handcrafted Kurtis, Pajamas, and Sets.
          </p>
        </div>
      </div>

      <div className="container-luxury py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-subtle">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 font-bold text-sm hover:scale-105 active:scale-95 transition-all"
            style={{ color: '#e040a0' }}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          <div className="flex items-center gap-4">
            {/* Grid Toggle */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => setGridCols(3)}
                className={cn('p-1.5 rounded-full transition-all hover:bg-pink-50', gridCols === 3 ? 'text-primary' : 'text-on-surface-variant')}
                style={gridCols === 3 ? { backgroundColor: '#ffd6ee' } : {}}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={cn('p-1.5 rounded-full transition-all hover:bg-pink-50', gridCols === 4 ? 'text-primary' : 'text-on-surface-variant')}
                style={gridCols === 4 ? { backgroundColor: '#ffd6ee' } : {}}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-white text-primary font-bold text-sm pl-4 pr-10 py-2 border-none rounded-full cursor-pointer outline-none shadow-sm focus:ring-2 focus:ring-primary"
                style={{ boxShadow: '0 4px 12px rgba(224, 64, 160, 0.1)' }}
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-64 shrink-0 p-6 rounded-2xl shadow-card h-fit sticky top-24"
              style={{ background: '#f8eef8' }}
            >
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2" style={{ color: '#e040a0' }}>
                <span className="material-symbols-outlined text-xl">tune</span> Filters
              </h2>

              <div className="space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="font-bold text-sm mb-3" style={{ color: '#7c52aa' }}>
                    Category
                  </h3>
                  <div className="space-y-2">
                    {CATEGORIES.slice(0, 5).map(cat => (
                      <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.slug)}
                          onChange={() => toggleCategory(cat.slug)}
                          className="form-checkbox text-primary rounded-md focus:ring-primary h-5 w-5 border-outline-variant transition-colors cursor-pointer"
                        />
                        <span className="text-sm font-medium transition-colors group-hover:text-primary" style={{ color: '#604868' }}>
                          {cat.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Limit Slider */}
                <div>
                  <h3 className="font-bold text-sm mb-3" style={{ color: '#7c52aa' }}>
                    Max Price
                  </h3>
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="500"
                    value={priceLimit}
                    onChange={(e) => setPriceLimit(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-bold mt-1.5" style={{ color: '#604868' }}>
                    <span>₹500</span>
                    <span style={{ color: '#e040a0' }}>₹{priceLimit.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Fabric Filter */}
                <div>
                  <h3 className="font-bold text-sm mb-3" style={{ color: '#7c52aa' }}>
                    Fabric
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {FABRICS.map(fabric => {
                      const isSelected = selectedFabrics.includes(fabric);
                      return (
                        <button
                          key={fabric}
                          onClick={() => toggleFabric(fabric)}
                          className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm bouncy-hover"
                          style={{
                            background: isSelected ? '#ffd6ee' : '#fff',
                            color: isSelected ? '#e040a0' : '#604868',
                            border: isSelected ? '1.5px solid #e040a0' : '1px solid #dcc8e0'
                          }}
                        >
                          {fabric}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <h3 className="font-bold text-sm mb-3" style={{ color: '#7c52aa' }}>
                    Size
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    {SIZES.slice(1, 5).map(size => {
                      const isSelected = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          onClick={() => toggleSize(size)}
                          className="p-2.5 rounded-xl text-xs font-black text-center transition-all bouncy-hover shadow-sm"
                          style={{
                            background: isSelected ? '#e040a0' : '#fff',
                            color: isSelected ? '#fff' : '#604868',
                            boxShadow: isSelected ? '0 4px 12px rgba(224, 64, 160, 0.25)' : 'none',
                          }}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSizes([]);
                  setSelectedFabrics([]);
                  setPriceLimit(10000);
                }}
                className="mt-6 w-full text-center text-xs font-bold transition-colors underline"
                style={{ color: '#604868' }}
                onMouseEnter={e => e.currentTarget.style.color = '#e040a0'}
                onMouseLeave={e => e.currentTarget.style.color = '#604868'}
              >
                Clear All Filters
              </button>
            </motion.aside>
          )}

          {/* Product Catalog */}
          <div className="flex-grow flex flex-col gap-6">
            <div className="flex justify-between items-center px-6 py-3.5 rounded-full shadow-card bg-surface-container-low" style={{ boxShadow: '0 4px 16px rgba(224, 64, 160, 0.08)' }}>
              <span className="text-sm font-bold" style={{ color: '#604868' }}>
                Showing {filteredProducts.length} Joyful Styles
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl shadow-card px-4">
                <span className="text-5xl">🥺</span>
                <h3 className="text-xl font-bold mt-4 mb-2" style={{ color: '#2e1a28' }}>No matches found</h3>
                <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
                  Try adjusting your filters or search terms to find your perfect joyful ethnic style.
                </p>
              </div>
            ) : (
              <div className={cn(
                'grid gap-4 md:gap-6',
                gridCols === 3 ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'
              )}>
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product._id} product={product} index={index} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
              <div className="flex justify-center mt-12 gap-2">
                <button
                  className="bg-white text-secondary h-10 w-10 rounded-full flex items-center justify-center hover:bg-primary-container hover:text-primary transition-all shadow-sm bouncy-hover"
                  style={{ border: '1px solid #dcc8e0' }}
                >
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <button
                  className="bg-primary text-on-primary h-10 w-10 rounded-full flex items-center justify-center font-bold shadow-md bouncy-hover"
                  style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 12px rgba(224, 64, 160, 0.3)' }}
                >
                  1
                </button>
                <button
                  className="bg-white text-secondary h-10 w-10 rounded-full flex items-center justify-center hover:bg-primary-container hover:text-primary transition-all shadow-sm font-bold bouncy-hover"
                  style={{ border: '1px solid #dcc8e0', color: '#7c52aa' }}
                >
                  2
                </button>
                <button
                  className="bg-white text-secondary h-10 w-10 rounded-full flex items-center justify-center hover:bg-primary-container hover:text-primary transition-all shadow-sm font-bold bouncy-hover"
                  style={{ border: '1px solid #dcc8e0', color: '#7c52aa' }}
                >
                  3
                </button>
                <button
                  className="bg-white text-secondary h-10 w-10 rounded-full flex items-center justify-center hover:bg-primary-container hover:text-primary transition-all shadow-sm bouncy-hover"
                  style={{ border: '1px solid #dcc8e0' }}
                >
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
