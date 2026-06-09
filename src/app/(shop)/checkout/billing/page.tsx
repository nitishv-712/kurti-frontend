'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Landmark, Truck, ShieldAlert, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/utils';
import toast from 'react-hot-toast';

export default function BillingPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [billingSame, setBillingSame] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: '',
  });

  const shipping = subtotal() > 150000 ? 0 : 9900;
  const tax = Math.round(subtotal() * 0.05);
  const total = subtotal() + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      if (!cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.cardName) {
        toast.error('Please enter all card details');
        return;
      }
    }
    toast.success('Processing payment...');
    setTimeout(() => {
      // Create order id
      const orderId = 'KP-' + Math.floor(100000 + Math.random() * 900000);
      localStorage.setItem('last_order_id', orderId);
      clearCart();
      router.push('/checkout/order-success');
    }, 1500);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 16);
    // Format card number with spaces every 4 digits
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardDetails({ ...cardDetails, cardNumber: formatted });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    const formatted = value.length >= 2 ? `${value.slice(0, 2)}/${value.slice(2)}` : value;
    setCardDetails({ ...cardDetails, expiry: formatted });
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardDetails({ ...cardDetails, cvv: value });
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
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3/4 h-1 rounded-full -z-10" style={{ backgroundColor: '#e040a0' }}></div>
            
            {/* Step 1: Shipping */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold" style={{ backgroundColor: '#e040a0' }}>
                ✓
              </div>
              <span className="text-xs font-bold" style={{ color: '#e040a0' }}>Shipping</span>
            </div>
            
            {/* Step 2: Billing (Active) */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold shadow-lg scale-110" style={{ backgroundColor: '#e040a0', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.25)' }}>
                2
              </div>
              <span className="text-xs font-bold" style={{ color: '#e040a0' }}>Billing</span>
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
            
            {/* Billing Address Toggle */}
            <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-card border border-subtle" style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.08)' }}>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6" style={{ color: '#2e1a28' }}>
                <span className="material-symbols-outlined text-secondary text-2xl">location_on</span>
                Billing Address
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => setBillingSame(true)}
                  className="w-full flex items-center gap-4 p-4 rounded-full border-2 cursor-pointer transition-all text-left font-bold"
                  style={{
                    borderColor: billingSame ? '#e040a0' : '#dcc8e0',
                    backgroundColor: billingSame ? '#ffd6ee' : 'transparent',
                    color: billingSame ? '#a02070' : '#604868'
                  }}
                >
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: billingSame ? '#e040a0' : '#907898' }}>
                    {billingSame && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#e040a0' }}></div>}
                  </div>
                  <span>Same as Shipping Address</span>
                </button>
                
                <button
                  onClick={() => setBillingSame(false)}
                  className="w-full flex items-center gap-4 p-4 rounded-full border-2 cursor-pointer transition-all text-left font-bold"
                  style={{
                    borderColor: !billingSame ? '#e040a0' : '#dcc8e0',
                    backgroundColor: !billingSame ? '#ffd6ee' : 'transparent',
                    color: !billingSame ? '#a02070' : '#604868'
                  }}
                >
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: !billingSame ? '#e040a0' : '#907898' }}>
                    {!billingSame && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#e040a0' }}></div>}
                  </div>
                  <span>Use a different billing address</span>
                </button>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-card border border-subtle" style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.08)' }}>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6" style={{ color: '#2e1a28' }}>
                <span className="material-symbols-outlined text-tertiary text-2xl">payments</span>
                Payment Method
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {/* Method 1: Card */}
                <button
                  onClick={() => setPaymentMethod('card')}
                  className="flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 transition-all text-center bouncy-hover"
                  style={{
                    borderColor: paymentMethod === 'card' ? '#e040a0' : '#dcc8e0',
                    backgroundColor: paymentMethod === 'card' ? '#ffd6ee' : 'transparent',
                    color: paymentMethod === 'card' ? '#a02070' : '#604868'
                  }}
                >
                  <CreditCard className="w-8 h-8" />
                  <span className="font-bold text-sm">Credit/Debit Card</span>
                </button>
                
                {/* Method 2: UPI */}
                <button
                  onClick={() => setPaymentMethod('upi')}
                  className="flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 transition-all text-center bouncy-hover"
                  style={{
                    borderColor: paymentMethod === 'upi' ? '#e040a0' : '#dcc8e0',
                    backgroundColor: paymentMethod === 'upi' ? '#ffd6ee' : 'transparent',
                    color: paymentMethod === 'upi' ? '#a02070' : '#604868'
                  }}
                >
                  <Landmark className="w-8 h-8" />
                  <span className="font-bold text-sm">UPI / Net Banking</span>
                </button>
                
                {/* Method 3: COD */}
                <button
                  onClick={() => setPaymentMethod('cod')}
                  className="flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 transition-all text-center bouncy-hover"
                  style={{
                    borderColor: paymentMethod === 'cod' ? '#e040a0' : '#dcc8e0',
                    backgroundColor: paymentMethod === 'cod' ? '#ffd6ee' : 'transparent',
                    color: paymentMethod === 'cod' ? '#a02070' : '#604868'
                  }}
                >
                  <Truck className="w-8 h-8" />
                  <span className="font-bold text-sm">Cash on Delivery</span>
                </button>
              </div>

              {/* Card Details Form */}
              {paymentMethod === 'card' && (
                <div className="pt-6 border-t border-subtle space-y-4">
                  <div className="relative">
                    <input
                      className="w-full rounded-full border border-outline px-6 py-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-[#fbf2fb] text-[#2e1a28] font-bold"
                      placeholder="Card Number (0000 0000 0000 0000)"
                      type="text"
                      value={cardDetails.cardNumber}
                      onChange={handleCardNumberChange}
                    />
                    <CreditCard className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      className="w-full rounded-full border border-outline px-6 py-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-[#fbf2fb] text-[#2e1a28] font-bold"
                      placeholder="MM / YY"
                      type="text"
                      value={cardDetails.expiry}
                      onChange={handleExpiryChange}
                    />
                    <input
                      className="w-full rounded-full border border-outline px-6 py-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-[#fbf2fb] text-[#2e1a28] font-bold"
                      placeholder="CVV"
                      type="password"
                      maxLength={3}
                      value={cardDetails.cvv}
                      onChange={handleCvvChange}
                    />
                  </div>
                  
                  <input
                    className="w-full rounded-full border border-outline px-6 py-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-[#fbf2fb] text-[#2e1a28] font-bold"
                    placeholder="Name on Card"
                    type="text"
                    value={cardDetails.cardName}
                    onChange={e => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                  />
                </div>
              )}

              {/* UPI info */}
              {paymentMethod === 'upi' && (
                <div className="pt-6 border-t border-subtle text-center py-4 text-sm" style={{ color: '#604868' }}>
                  <p>You will be redirected to complete your payment using GPay, PhonePe, Paytm, or net banking on the next screen.</p>
                </div>
              )}

              {/* COD info */}
              {paymentMethod === 'cod' && (
                <div className="pt-6 border-t border-subtle text-center py-4 text-sm" style={{ color: '#604868' }}>
                  <p>Pay with cash, cards, or UPI directly to our delivery executive when your ethnic wear order arrives. ₹49 extra COD fee applies.</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => router.push('/checkout')}
                className="flex items-center gap-1.5 text-sm font-bold"
                style={{ color: '#7c52aa' }}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Shipping
              </button>
              
              <button
                onClick={handleSubmit}
                className="bg-primary text-on-primary font-bold text-lg rounded-full px-10 py-4 shadow-tint-primary bouncy-hover flex items-center gap-2"
                style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
              >
                Place Order — {formatPrice(total)}
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] p-8 shadow-card border border-subtle sticky top-24" style={{ background: '#ffd6ee', borderColor: '#ffd6ee' }}>
              <h3 className="text-2xl font-bold font-display mb-6" style={{ color: '#3d0028' }}>Order Summary</h3>
              
              {/* Summary Items */}
              <div className="space-y-4 mb-8">
                {items.map(item => (
                  <div key={`${item.product._id}-${item.variant.size}`} className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shadow-sm flex-shrink-0 flex items-center justify-center text-xl bg-beige">
                      {item.product.images && item.product.images[0]?.url ? (
                        <img
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>👗</span>
                      )}
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold" style={{ color: '#3d0028' }}>{item.product.name}</h4>
                      <p className="text-sm" style={{ color: '#a02070' }}>Size: {item.variant.size} | Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold" style={{ color: '#3d0028' }}>{formatPrice(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="border-t border-primary/20 pt-6 space-y-3 font-semibold" style={{ color: '#a02070' }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider" style={{ backgroundColor: '#0096cc', color: '#fff' }}>Free</span>
                  ) : (
                    <span>{formatPrice(shipping)}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (GST 5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                
                <div className="border-t border-primary/20 pt-4 mt-4 flex justify-between items-center">
                  <span className="text-xl font-bold" style={{ color: '#3d0028' }}>Total</span>
                  <span className="text-3xl font-black" style={{ color: '#e040a0' }}>{formatPrice(total)}</span>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-sm bg-white/50 py-3 rounded-full" style={{ color: '#a02070' }}>
                <span className="material-symbols-outlined text-lg">verified_user</span>
                <span>256-bit Secure Encryption</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
