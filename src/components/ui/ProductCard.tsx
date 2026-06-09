'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice, calcDiscount, cn } from '@/utils';
import Badge from './Badge';
import type { Product } from '@/types';
import { PRODUCT_GRADIENTS } from '@/lib/demoData';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'compact' | 'large';
}

export default function ProductCard({ product, index = 0, variant = 'default' }: ProductCardProps) {
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const isWishlisted = isInWishlist(product._id);
  const discount = product.salePrice ? calcDiscount(product.basePrice, product.salePrice) : 0;
  const gradientIndex = parseInt(product._id) % PRODUCT_GRADIENTS.length || index % PRODUCT_GRADIENTS.length;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.variants.length > 0) {
      addItem(product, {
        size: product.variants[0].size,
        color: product.variants[0].color,
        colorHex: product.variants[0].colorHex,
      });
      toast.success(`Added to cart`);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product._id);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="product-card-hover overflow-hidden bg-white">
          {/* Image Container */}
          <div className="relative aspect-product overflow-hidden bg-beige">
            {/* Gradient Placeholder */}
            <div
              className="absolute inset-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              style={{ background: PRODUCT_GRADIENTS[gradientIndex] }}
            />

            {product.images && product.images[0]?.url ? (
              <>
                <img
                  src={product.images[0].url}
                  alt={product.images[0].alt || product.name}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]",
                    product.images[1]?.url && "group-hover:opacity-0"
                  )}
                  loading="lazy"
                />
                {product.images[1]?.url && (
                  <img
                    src={product.images[1].url}
                    alt={product.images[1].alt || `${product.name} - Alternate View`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                )}
              </>
            ) : (
              /* Product Name Overlay */
              <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-black/40 to-transparent">
                <p className="text-white/80 font-heading text-lg leading-tight drop-shadow-md">
                  {product.name}
                </p>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.isNewArrival && <Badge variant="new">New</Badge>}
              {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
              {product.isBestSeller && <Badge variant="bestSeller">Best Seller</Badge>}
            </div>

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className={cn(
                'absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
                isWishlisted
                  ? 'bg-rose text-white'
                  : 'bg-white/70 backdrop-blur-sm text-charcoal hover:bg-white hover:text-rose'
              )}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={cn('w-3.5 h-3.5', isWishlisted && 'fill-current')} />
            </motion.button>

            {/* Quick Add — slides up on hover */}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <button
                onClick={handleAddToCart}
                className="w-full bg-soft-black/90 backdrop-blur-sm text-ivory font-accent text-[11px] tracking-[0.12em] uppercase py-3.5 flex items-center justify-center gap-2 hover:bg-soft-black transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Quick Add
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="px-1 pt-4 pb-2">
            {/* Category */}
            <p className="font-accent text-[10px] uppercase tracking-[0.15em] text-warm-gray/70 mb-1.5">
              {product.category.name}
              {product.fabric && <span> · {product.fabric}</span>}
            </p>

            {/* Name */}
            <h3 className="font-heading text-[1.1rem] text-soft-black group-hover:text-gold transition-colors duration-400 leading-snug line-clamp-1">
              {product.name}
            </h3>

            {/* Price + Rating Row */}
            <div className="flex items-center justify-between mt-2.5">
              <div className="flex items-baseline gap-2">
                <span className="font-accent font-semibold text-[14px] text-charcoal">
                  {formatPrice(product.salePrice || product.basePrice)}
                </span>
                {product.salePrice && (
                  <span className="font-accent text-[12px] text-warm-gray/60 line-through">
                    {formatPrice(product.basePrice)}
                  </span>
                )}
                {discount > 0 && (
                  <span className="font-accent text-[11px] text-rose font-medium">
                    {discount}% off
                  </span>
                )}
              </div>

              {product.ratingSummary.count > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-gold fill-gold" />
                  <span className="text-[11px] text-warm-gray font-accent">
                    {product.ratingSummary.average}
                  </span>
                </div>
              )}
            </div>

            {/* Color Swatches */}
            {product.variants.length > 1 && (
              <div className="flex items-center gap-1.5 mt-3">
                {[...new Map(product.variants.map(v => [v.colorHex, v])).values()].slice(0, 5).map((v) => (
                  <div
                    key={v.colorHex}
                    className="w-3.5 h-3.5 rounded-full border border-sand/60 transition-transform duration-300 hover:scale-125"
                    style={{ backgroundColor: v.colorHex }}
                    title={v.color}
                  />
                ))}
                {[...new Map(product.variants.map(v => [v.colorHex, v])).values()].length > 5 && (
                  <span className="text-[10px] text-warm-gray/60 font-accent ml-0.5">
                    +{[...new Map(product.variants.map(v => [v.colorHex, v])).values()].length - 5}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
