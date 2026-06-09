'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice, cn } from '@/utils';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { PRODUCT_GRADIENTS } from '@/lib/demoData';

function getItemGradient(productId: string, colorHex?: string): string {
  if (colorHex && colorHex !== '#FFFFF0' && colorHex !== '#FFFFFF') {
    const hex = colorHex;
    return `linear-gradient(145deg, ${hex}44 0%, ${hex}dd 100%)`;
  }
  const idx = parseInt(productId) % PRODUCT_GRADIENTS.length || 0;
  return PRODUCT_GRADIENTS[idx];
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const shipping = subtotal() > 150000 ? 0 : 9900;
  const tax = Math.round((subtotal() - couponDiscount) * 0.05);
  const total = subtotal() - couponDiscount + shipping + tax;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'WELCOME10') {
      const disc = Math.round(subtotal() * 0.1);
      setCouponDiscount(disc);
      setCouponApplied(true);
      toast.success(`Coupon applied! You save ${formatPrice(disc)}`);
    } else if (couponCode.toUpperCase() === 'JOY500') {
      const disc = Math.min(subtotal(), 50000);
      setCouponDiscount(disc);
      setCouponApplied(true);
      toast.success(`Coupon applied! ${formatPrice(disc)} Off`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fef7ff' }}>
        <div className="animate-spin rounded-full h-10 w-10 border-2" style={{ borderColor: '#e040a0', borderTopColor: 'transparent' }}></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center" style={{ background: '#fef7ff' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md px-6">
          <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-primary" strokeWidth={1.5} style={{ color: '#e040a0' }} />
          <h1 className="text-3xl font-bold" style={{ color: '#2e1a28' }}>Your Cart is Empty</h1>
          <p className="text-sm mt-3" style={{ color: '#604868' }}>Looks like you haven&apos;t added any joyful styles yet. Explore our collections to start glowing!</p>
          <Link href="/shop" className="mt-8 inline-block">
            <button
              className="bg-primary text-on-primary font-bold text-base py-3.5 px-8 rounded-full shadow-tint-primary bouncy-hover"
              style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
            >
              Start Shopping
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      <div className="container-luxury py-10 md:py-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3"
              style={{ background: '#ffd6ee', color: '#a02070' }}
            >
              🛍️ Shopping Bag
            </span>
            <h1 className="text-3xl md:text-4xl font-bold" style={{ color: '#2e1a28' }}>
              Your Joyful Cart
            </h1>
          </div>
          <button
            onClick={() => { clearCart(); toast.success('Cart cleared'); }}
            className="text-xs font-bold underline transition-colors"
            style={{ color: '#604868' }}
            onMouseEnter={e => e.currentTarget.style.color = '#e040a0'}
            onMouseLeave={e => e.currentTarget.style.color = '#604868'}
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {items.map((item, index) => (
              <motion.div
                key={`${item.product._id}-${item.variant.size}-${item.variant.color}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-[2rem] p-5 shadow-secondary flex flex-col sm:flex-row items-center gap-6 bouncy-hover relative overflow-hidden group border border-subtle"
                style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.08)' }}
              >
                {/* Product Image */}
                <Link href={`/product/${item.product.slug}`} className="shrink-0">
                  <div
                    className="w-28 h-36 rounded-2xl overflow-hidden relative flex items-center justify-center bg-beige"
                    style={{ background: getItemGradient(item.product._id, item.variant.colorHex) }}
                  >
                    {item.product.images && item.product.images[0]?.url ? (
                      <img
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl opacity-40">👗</span>
                    )}
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between w-full h-full py-1">
                  <div className="flex justify-between items-start w-full">
                    <div>
                      <Link href={`/product/${item.product.slug}`} className="text-xl font-bold hover:text-primary transition-colors line-clamp-1" style={{ color: '#2e1a28' }}>
                        {item.product.name}
                      </Link>
                      <p className="text-sm font-medium mt-1" style={{ color: '#604868' }}>
                        Size: <span className="font-bold text-[#2e1a28]">{item.variant.size}</span>
                        <span className="mx-2 text-outline-variant">|</span>
                        Color: <span className="font-bold text-[#2e1a28]">{item.variant.color}</span>
                        {item.product.fabric && (
                          <>
                            <span className="mx-2 text-outline-variant">|</span>
                            <span className="font-bold text-[#2e1a28]">{item.product.fabric}</span>
                          </>
                        )}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => { removeItem(item.product._id, item.variant.size, item.variant.color); toast.success('Removed from cart'); }}
                      className="text-[#e53e3e] hover:bg-[#ffe8e8] p-2 rounded-full transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center w-full mt-4">
                    {/* Stepper */}
                    <div className="bg-surface-container rounded-full flex items-center p-1 border border-subtle">
                      <button
                        onClick={() => updateQuantity(item.product._id, item.variant.size, item.variant.color, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary-container text-primary hover:text-[#e040a0] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-bold" style={{ color: '#2e1a28' }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product._id, item.variant.size, item.variant.color, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary-container text-primary hover:text-[#e040a0] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-2xl font-black" style={{ color: '#e040a0' }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-4">
            <div className="bg-surface-container-low rounded-[2rem] p-6 md:p-8 shadow-card sticky top-28 border border-subtle" style={{ background: '#fbf2fb' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#2e1a28' }}>Order Summary</h2>

              {/* Coupon Row */}
              <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                  <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#907898' }} />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="ENTER COUPON"
                    disabled={couponApplied}
                    className="w-full pl-10 pr-3 py-2.5 border border-outline rounded-full text-xs font-bold bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none disabled:opacity-50 text-[#2e1a28]"
                  />
                </div>
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponApplied || !couponCode}
                  className="px-5 py-2.5 font-bold text-xs rounded-full border transition-all disabled:opacity-40"
                  style={{
                    color: couponApplied ? '#2e1a28' : '#7c52aa',
                    borderColor: couponApplied ? '#dcc8e0' : '#7c52aa',
                    background: couponApplied ? '#eedcff' : '#fff'
                  }}
                >
                  {couponApplied ? 'Applied' : 'Apply'}
                </button>
              </div>

              {/* Pricing breakdown */}
              <div className="flex flex-col gap-4 mb-6 text-sm font-semibold" style={{ color: '#604868' }}>
                <div className="flex justify-between">
                  <span>Subtotal ({items.reduce((acc, curr) => acc + curr.quantity, 0)} items)</span>
                  <span className="font-bold" style={{ color: '#2e1a28' }}>{formatPrice(subtotal())}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between">
                    <span>Coupon Discount</span>
                    <span className="font-bold text-green-600">-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  {shipping === 0 ? (
                    <span className="font-bold" style={{ color: '#0096cc' }}>Free</span>
                  ) : (
                    <span className="font-bold" style={{ color: '#2e1a28' }}>{formatPrice(shipping)}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span className="font-bold" style={{ color: '#2e1a28' }}>{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="border-t border-dashed my-6" style={{ borderColor: '#dcc8e0' }}></div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold" style={{ color: '#2e1a28' }}>Total</span>
                <span className="text-3xl font-black" style={{ color: '#e040a0' }}>{formatPrice(total)}</span>
              </div>

              <div className="space-y-4">
                <Link href="/checkout" className="block">
                  <button
                    className="w-full bg-primary text-on-primary font-bold text-lg py-4 rounded-full shadow-tint-primary hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/shop" className="w-full flex items-center justify-center gap-2 font-bold transition-all py-2.5 rounded-full hover:bg-white" style={{ color: '#0096cc' }}>
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
