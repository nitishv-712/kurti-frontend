'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin } from 'lucide-react';
import Link from 'next/link';
import { formatPrice } from '@/utils';
import { useCartStore } from '@/store/useCartStore';

const PRODUCT_GRADIENTS = [
  'linear-gradient(135deg, #ffd6ee 0%, #f0a0cc 100%)',
  'linear-gradient(135deg, #eedcff 0%, #c8a8e8 100%)',
  'linear-gradient(135deg, #c8eaff 0%, #80d0f0 100%)',
];

function getItemGradient(productId: string, colorHex?: string): string {
  if (colorHex && colorHex !== '#FFFFF0' && colorHex !== '#FFFFFF') {
    return `linear-gradient(145deg, ${colorHex}44 0%, ${colorHex}dd 100%)`;
  }
  const idx = parseInt(productId) % PRODUCT_GRADIENTS.length || 0;
  return PRODUCT_GRADIENTS[idx];
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal } = useCartStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    pincode: '',
  });

  const shipping = subtotal() > 150000 ? 0 : 9900;
  const tax = Math.round(subtotal() * 0.05);
  const total = subtotal() + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address1 || !formData.city || !formData.pincode) {
      alert('Please fill in all required fields');
      return;
    }
    // Save address info to localStorage or state if needed
    localStorage.setItem('shipping_address', JSON.stringify(formData));
    router.push('/checkout/billing');
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fef7ff' }}>
        <div className="animate-spin rounded-full h-10 w-10 border-2" style={{ borderColor: '#e040a0', borderTopColor: 'transparent' }}></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      <div className="container-luxury py-10 md:py-16 max-w-7xl">
        
        {/* Progress Stepper */}
        <div className="w-full max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-surface-container-highest rounded-full -z-10" style={{ backgroundColor: '#ece2ec' }}></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/4 h-1 rounded-full -z-10" style={{ backgroundColor: '#e040a0' }}></div>
            
            {/* Step 1: Shipping (Active) */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold shadow-lg scale-110" style={{ backgroundColor: '#e040a0', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.25)' }}>
                1
              </div>
              <span className="text-xs font-bold" style={{ color: '#e040a0' }}>Shipping</span>
            </div>
            
            {/* Step 2: Billing */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#f2e8f2', color: '#604868' }}>
                2
              </div>
              <span className="text-xs font-bold" style={{ color: '#604868' }}>Billing</span>
            </div>
            
            {/* Step 3: Success */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#f2e8f2', color: '#604868' }}>
                3
              </div>
              <span className="text-xs font-bold" style={{ color: '#604868' }}>Confirmation</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column: Form */}
          <div className="lg:w-2/3 space-y-8">
            <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-card border border-subtle hover:shadow-elevated transition-all duration-500" style={{ boxShadow: '0 4px 16px rgba(224, 64, 160, 0.08)' }}>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-2.5" style={{ color: '#2e1a28' }}>
                <MapPin className="w-7 h-7 text-primary" style={{ color: '#e040a0' }} />
                Shipping Details
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="fullName">Full Name *</label>
                    <input
                      required
                      className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                      style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                      id="fullName"
                      placeholder="Jane Doe"
                      type="text"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="phone">Phone Number *</label>
                    <input
                      required
                      className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                      style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
                {/* Address Line 1 */}
                <div className="space-y-2">
                  <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="address1">Address Line 1 *</label>
                  <input
                    required
                    className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                    style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                    id="address1"
                    placeholder="House/Flat No., Building, Street"
                    type="text"
                    value={formData.address1}
                    onChange={e => setFormData({ ...formData, address1: e.target.value })}
                  />
                </div>
                {/* Address Line 2 */}
                <div className="space-y-2">
                  <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="address2">Address Line 2 (Optional)</label>
                  <input
                    className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                    style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                    id="address2"
                    placeholder="Landmark, Apartment name"
                    type="text"
                    value={formData.address2}
                    onChange={e => setFormData({ ...formData, address2: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* City */}
                  <div className="space-y-2">
                    <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="city">City *</label>
                    <input
                      required
                      className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                      style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                      id="city"
                      placeholder="Delhi"
                      type="text"
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  {/* Pincode */}
                  <div className="space-y-2">
                    <label className="block text-sm font-bold ml-2" style={{ color: '#604868' }} htmlFor="pincode">Pincode *</label>
                    <input
                      required
                      className="w-full rounded-full border-2 px-6 py-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/20 text-[#2e1a28]"
                      style={{ backgroundColor: '#fbf2fb', borderColor: '#dcc8e0' }}
                      id="pincode"
                      placeholder="XXXXXX"
                      type="text"
                      value={formData.pincode}
                      onChange={e => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                    />
                  </div>
                </div>
                
                {/* CTA */}
                <div className="pt-6 flex justify-end">
                  <button
                    className="bg-primary text-on-primary font-bold text-lg rounded-full px-10 py-4 shadow-tint-primary hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2"
                    style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
                    type="submit"
                  >
                    Continue to Billing
                    <ArrowLeft className="w-5 h-5 rotate-180" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-subtle sticky top-32" style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.08)' }}>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: '#2e1a28' }}>
                <span className="material-symbols-outlined text-secondary text-2xl">receipt_long</span>
                Order Summary
              </h3>
              
              {/* Items List */}
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                {items.map(item => (
                  <div key={`${item.product._id}-${item.variant.size}`} className="flex gap-4 items-center bg-surface-container-low p-3 rounded-2xl" style={{ backgroundColor: '#fbf2fb' }}>
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-cover bg-center shrink-0 relative flex items-center justify-center bg-beige" style={{ background: getItemGradient(item.product._id, item.variant.colorHex) }}>
                      {item.product.images && item.product.images[0]?.url ? (
                        <img
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl opacity-40">👗</span>
                      )}
                      <div className="absolute -top-1.5 -right-1.5 bg-secondary text-white text-xs font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center shadow-md" style={{ backgroundColor: '#7c52aa' }}>
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-sm line-clamp-1" style={{ color: '#2e1a28' }}>{item.product.name}</h4>
                      <p className="text-xs" style={{ color: '#604868' }}>Size: {item.variant.size}</p>
                    </div>
                    <div className="font-bold text-sm" style={{ color: '#e040a0' }}>{formatPrice(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>

              {/* Pricing breakdown */}
              <div className="space-y-4 border-t border-subtle pt-6 text-sm font-semibold" style={{ color: '#604868' }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span style={{ color: '#2e1a28' }}>{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider" style={{ backgroundColor: '#c8eaff', color: '#005580' }}>Free</span>
                  ) : (
                    <span style={{ color: '#2e1a28' }}>{formatPrice(shipping)}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (GST 5%)</span>
                  <span style={{ color: '#2e1a28' }}>{formatPrice(tax)}</span>
                </div>
                
                <div className="border-t border-subtle pt-4 mt-4">
                  <div className="flex justify-between items-end">
                    <span className="text-lg font-bold" style={{ color: '#2e1a28' }}>Total</span>
                    <span className="text-3xl font-black" style={{ color: '#e040a0' }}>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
