'use client';

import { useEffect, useState } from 'react';
import Link from 'next/navigation';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ChevronRight, Gift } from 'lucide-react';
import { formatDate } from '@/utils';
import toast from 'react-hot-toast';

export default function OrderSuccessPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState('KP-89103');
  const [shippingAddress, setShippingAddress] = useState<any>(null);

  useEffect(() => {
    const savedId = localStorage.getItem('last_order_id');
    if (savedId) {
      setOrderId(savedId);
    }
    const savedAddress = localStorage.getItem('shipping_address');
    if (savedAddress) {
      setShippingAddress(JSON.parse(savedAddress));
    }
  }, []);

  const estDeliveryDate = new Date();
  estDeliveryDate.setDate(estDeliveryDate.getDate() + 5);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#fef7ff' }}>
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full space-y-8 bg-white p-8 md:p-12 rounded-[2rem] border border-subtle text-center" style={{ boxShadow: '0 4px 24px rgba(224, 64, 160, 0.15)' }}>
          
          {/* Celebratory Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary-fixed text-primary candy-bouncy-hover mx-auto mb-6" style={{ backgroundColor: '#ffd6ee', color: '#e040a0' }}>
              <CheckCircle2 className="w-16 h-16" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: '#e040a0' }}>
              Yay! Your Joy is on its way!
            </h1>
            <p className="text-lg font-medium max-w-lg mx-auto" style={{ color: '#604868' }}>
              Thank you for shopping with us! Your order <span className="font-black text-secondary" style={{ color: '#7c52aa' }}>#{orderId}</span> has been placed successfully.
            </p>
          </div>

          {/* Order Details Summary Card */}
          <div className="rounded-3xl p-6 space-y-6 mt-8 border border-subtle text-left" style={{ backgroundColor: '#f8eef8' }}>
            <div className="flex items-center justify-between pb-4 border-b border-subtle">
              <h2 className="text-xl font-bold font-headline" style={{ color: '#2e1a28' }}>Order Summary</h2>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ backgroundColor: '#eedcff', color: '#7c52aa' }}>
                Est. Delivery: {formatDate(estDeliveryDate.toISOString()).split(',')[0]}
              </span>
            </div>

            {/* Delivery Address */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#604868' }}>Delivery Address</h3>
              {shippingAddress ? (
                <p className="text-sm font-semibold" style={{ color: '#2e1a28' }}>
                  {shippingAddress.fullName}<br />
                  {shippingAddress.address1}{shippingAddress.address2 ? `, ${shippingAddress.address2}` : ''}<br />
                  {shippingAddress.city}, {shippingAddress.pincode}<br />
                  Phone: {shippingAddress.phone}
                </p>
              ) : (
                <p className="text-sm font-semibold" style={{ color: '#2e1a28' }}>
                  Aisha Sharma<br />
                  123 Joyful Lane, Apt 4B<br />
                  Sunnyville, CA 90210
                </p>
              )}
            </div>

            {/* Gift Details */}
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-subtle">
              <Gift className="w-6 h-6 text-primary shrink-0" style={{ color: '#e040a0' }} />
              <div>
                <h4 className="text-sm font-bold" style={{ color: '#2e1a28' }}>Free Gift Included!</h4>
                <p className="text-xs text-on-surface-variant" style={{ color: '#604868' }}>We&apos;ve added a matching ethnic handmade hair scrunchie to your order as a token of joy! 🌸</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={() => router.push('/orders')}
              className="bg-primary text-on-primary font-bold rounded-full px-8 py-4 candy-bouncy-hover candy-shadow candy-shadow-hover active:scale-95 transition-all duration-150"
              style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}
            >
              Track Your Order
            </button>
            <button
              onClick={() => router.push('/shop')}
              className="bg-secondary-container text-on-secondary-container font-bold rounded-full px-8 py-4 candy-bouncy-hover active:scale-95 transition-all duration-150"
              style={{ background: '#eedcff', color: '#2e2040' }}
            >
              Keep Shopping
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
