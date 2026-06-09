'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, ShoppingBag, Star, Minus, Plus, ChevronRight, Truck, RotateCcw, Shield } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProductCard from '@/components/ui/ProductCard';
import { DEMO_PRODUCTS, PRODUCT_GRADIENTS } from '@/lib/demoData';
import { formatPrice, calcDiscount, cn, SIZES } from '@/utils';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import toast from 'react-hot-toast';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = DEMO_PRODUCTS.find(p => p.slug === slug) || DEMO_PRODUCTS[0];
  const productIndex = DEMO_PRODUCTS.findIndex(p => p._id === product._id);
  const productGradient = PRODUCT_GRADIENTS[productIndex >= 0 ? productIndex % PRODUCT_GRADIENTS.length : 0];
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<string | null>('details');
  const [pincode, setPincode] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState(false);

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product._id);
  const discount = product.salePrice ? calcDiscount(product.basePrice, product.salePrice) : 0;
  
  // Extract unique colors
  const uniqueVariants = [...new Map(product.variants.map(v => [v.color, v])).values()];
  const selectedColor = uniqueVariants[selectedColorIndex]?.color || uniqueVariants[0]?.color;
  const selectedColorHex = uniqueVariants[selectedColorIndex]?.colorHex || uniqueVariants[0]?.colorHex;

  const relatedProducts = DEMO_PRODUCTS.filter(p => p._id !== product._id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    const variant = product.variants.find(v => v.size === selectedSize && v.color === selectedColor);
    const finalVariant = variant || product.variants.find(v => v.size === selectedSize) || product.variants[0];
    
    addItem(product, { 
      size: selectedSize, 
      color: finalVariant.color, 
      colorHex: finalVariant.colorHex 
    }, quantity);
    toast.success('Added to Bag! 🎉');
  };

  const checkPincode = () => {
    if (pincode.length === 6 && /^\d+$/.test(pincode)) {
      setPincodeChecked(true);
      toast.success('Delivery is available at your location! 🚚');
    } else {
      toast.error('Please enter a valid 6-digit pincode');
    }
  };

  const TABS = [
    {
      id: 'details',
      title: 'Product Details',
      content: (
        <div className="text-on-surface-variant font-body text-sm space-y-1.5">
          <p>{product.description}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 pt-3 border-t border-subtle">
            <div><strong>Fabric:</strong> {product.fabric}</div>
            <div><strong>Occasion:</strong> {product.occasion?.join(', ')}</div>
            <div><strong>Style:</strong> Handcrafted Ethnic Set</div>
            <div><strong>Fit:</strong> Comfortable / Regular</div>
          </div>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Delivery',
      content: (
        <div className="text-on-surface-variant font-body text-sm space-y-1.5">
          <p>• Free shipping on orders above ₹1,500</p>
          <p>• Standard delivery: 4-6 business days</p>
          <p>• Cash on Delivery (COD) available</p>
        </div>
      ),
    },
    {
      id: 'returns',
      title: 'Returns & Exchange',
      content: (
        <div className="text-on-surface-variant font-body text-sm space-y-1.5">
          <p>• 7-day hassle-free return or exchange</p>
          <p>• Product tags must remain intact and unworn</p>
          <p>• Refund credited directly to bank account / UPI</p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      {/* Breadcrumbs */}
      <div className="container-luxury py-4">
        <nav className="flex items-center gap-1.5 text-xs font-bold" style={{ color: '#604868' }}>
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-outline" />
          <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5 text-outline" />
          <span className="text-primary font-black">{product.name}</span>
        </nav>
      </div>

      {/* Main product area */}
      <div className="container-luxury pb-16">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          
          {/* Left: Image gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-4"
          >
            <div
              className="rounded-3xl overflow-hidden aspect-product relative bouncy-hover shadow-tint-primary cursor-zoom-in group bg-beige"
              style={{
                background: selectedColorHex ? `linear-gradient(135deg, ${selectedColorHex}22 0%, ${selectedColorHex}55 100%)` : productGradient
              }}
            >
              {product.images && product.images[activeImageIndex]?.url ? (
                <img
                  src={product.images[activeImageIndex].url}
                  alt={product.images[activeImageIndex].alt || product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-7xl select-none opacity-30">
                  👗✨
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4 z-10">
                  <Badge variant="sale">-{discount}% Off</Badge>
                </div>
              )}
              
              {/* Wishlist Heart */}
              <button
                onClick={() => {
                  toggleItem(product._id);
                  toast.success(isWishlisted ? 'Removed from Wishlist' : 'Added to Wishlist! 💖');
                }}
                className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full hover:scale-110 active:scale-95 transition-all text-primary"
                style={{ boxShadow: '0 4px 12px rgba(224, 64, 160, 0.15)' }}
              >
                <Heart className={cn('w-5 h-5', isWishlisted && 'fill-current')} />
              </button>
            </div>

            {/* Thumbnail Image List */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className="shrink-0 w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all bouncy-hover bg-beige relative"
                    style={{
                      borderColor: activeImageIndex === i ? '#e040a0' : 'transparent',
                    }}
                  >
                    <img
                      src={img.url}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div>
              <div
                className="inline-block px-3.5 py-1 rounded-full text-xs font-bold mb-3 uppercase tracking-wider shadow-sm"
                style={{ background: '#ffd6ee', color: '#a02070' }}
              >
                {product.isBestSeller ? '🔥 Bestseller' : '✨ Joyful Choice'}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight" style={{ color: '#2e1a28' }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex text-tertiary">
                  {[...Array(5)].map((_, i) => {
                    const avg = product.ratingSummary.average;
                    const fill = i < Math.floor(avg);
                    return (
                      <Star
                        key={i}
                        className={cn('w-4 h-4', fill ? 'fill-current text-primary' : 'text-outline-variant')}
                        style={fill ? { color: '#e040a0' } : {}}
                      />
                    );
                  })}
                </div>
                <span className="text-sm font-bold" style={{ color: '#604868' }}>
                  ({product.ratingSummary.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-3xl font-black" style={{ color: '#e040a0' }}>
                  {formatPrice(product.salePrice || product.basePrice)}
                </span>
                {product.salePrice && (
                  <>
                    <span className="text-lg line-through text-outline">
                      {formatPrice(product.basePrice)}
                    </span>
                    <span className="text-sm font-bold" style={{ color: '#7c52aa' }}>
                      ({discount}% Off)
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs font-bold mt-1.5" style={{ color: '#604868' }}>Inclusive of all taxes</p>
            </div>

            <p className="text-base leading-relaxed" style={{ color: '#604868' }}>
              {product.description}
            </p>

            {/* Selectors */}
            <div className="space-y-6">
              {/* Sizes */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-base" style={{ color: '#2e1a28' }}>Select Size</h3>
                  <button className="text-sm font-bold hover:underline" style={{ color: '#0096cc' }}>Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.slice(1, 6).map(size => {
                    const variant = product.variants.find(v => v.size === size && v.color === selectedColor);
                    const inStock = variant ? variant.stock > 0 : true;
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => inStock && setSelectedSize(size)}
                        disabled={!inStock}
                        className="h-11 w-11 rounded-full font-black text-xs transition-all bouncy-hover shadow-sm flex items-center justify-center"
                        style={{
                          background: isSelected ? '#e040a0' : inStock ? '#fff' : '#f8eef8',
                          color: isSelected ? '#fff' : inStock ? '#604868' : '#dcc8e0',
                          border: isSelected ? '2px solid #e040a0' : '2px solid #dcc8e0',
                          opacity: inStock ? 1 : 0.4,
                          cursor: inStock ? 'pointer' : 'not-allowed',
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Selectors */}
              {uniqueVariants.length > 1 && (
                <div>
                  <h3 className="font-bold text-base mb-3" style={{ color: '#2e1a28' }}>
                    Color: <span className="font-medium" style={{ color: '#604868' }}>{selectedColor}</span>
                  </h3>
                  <div className="flex gap-3">
                    {uniqueVariants.map((v, i) => {
                      const isSelected = selectedColorIndex === i;
                      return (
                        <button
                          key={v.color}
                          onClick={() => setSelectedColorIndex(i)}
                          className="w-10 h-10 rounded-full transition-all bouncy-hover"
                          style={{
                            backgroundColor: v.colorHex,
                            border: isSelected ? '4px solid #ffd6ee' : '1px solid #dcc8e0',
                            boxShadow: isSelected ? '0 0 0 2px #e040a0' : 'none'
                          }}
                          title={v.color}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div>
                <h3 className="font-bold text-base mb-3" style={{ color: '#2e1a28' }}>Quantity</h3>
                <div className="flex items-center border border-outline rounded-full w-fit bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-[#e040a0] hover:scale-110 active:scale-95 transition-all"
                  >
                    <Minus className="w-4 h-4 font-black" />
                  </button>
                  <span className="px-4 py-2 font-bold text-sm min-w-[3rem] text-center" style={{ color: '#2e1a28' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 text-[#e040a0] hover:scale-110 active:scale-95 transition-all"
                  >
                    <Plus className="w-4 h-4 font-black" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-2">
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-primary text-on-primary rounded-full py-4 px-8 font-bold text-base flex items-center justify-center gap-2 shadow-tint-primary bouncy-hover"
                style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Bag
              </button>
            </div>

            {/* Delivery Check */}
            <div className="p-5 rounded-2xl border border-subtle" style={{ background: '#fbf2fb' }}>
              <h3 className="font-bold text-sm mb-2" style={{ color: '#2e1a28' }}>Check Delivery Estimate</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setPincodeChecked(false);
                  }}
                  placeholder="Enter 6-digit pincode"
                  className="flex-1 px-4 py-2.5 text-sm border border-outline rounded-full outline-none focus:ring-2 focus:ring-primary bg-white text-[#2e1a28]"
                />
                <button
                  onClick={checkPincode}
                  className="px-5 py-2.5 font-bold text-xs rounded-full border border-primary text-primary transition-all hover:bg-primary-fixed bouncy-hover"
                  style={{ color: '#e040a0', borderColor: '#e040a0' }}
                >
                  Check
                </button>
              </div>
              {pincodeChecked && (
                <p className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1">
                  <span>✓</span> Usually delivers within 3-5 days
                </p>
              )}
            </div>

            {/* Trust Banners */}
            <div className="flex gap-6 justify-between text-xs font-bold p-4 bg-surface-container-low rounded-2xl" style={{ color: '#604868' }}>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-primary" style={{ color: '#e040a0' }} />
                Free Shipping
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-secondary" style={{ color: '#7c52aa' }} />
                7-Day Returns
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-tertiary" style={{ color: '#0096cc' }} />
                Secure Payments
              </div>
            </div>

            {/* Accordion Tabs */}
            <div className="border-t border-subtle mt-4">
              {TABS.map(tab => (
                <div key={tab.id} className="border-b border-subtle">
                  <button
                    onClick={() => setActiveTab(activeTab === tab.id ? null : tab.id)}
                    className="w-full flex items-center justify-between py-4 font-bold text-sm hover:text-primary transition-all"
                    style={{ color: '#2e1a28' }}
                  >
                    {tab.title}
                    <ChevronRight className={cn('w-4 h-4 transition-transform text-outline', activeTab === tab.id && 'rotate-90')} />
                  </button>
                  {activeTab === tab.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="pb-4"
                    >
                      {tab.content}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

          </motion.div>
        </div>

        {/* You Might Also Love */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2" style={{ color: '#2e1a28' }}>
              ✨ Complete the Look
            </h2>
            <p className="text-sm font-medium" style={{ color: '#604868' }}>Perfect combinations that match this outfit</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
