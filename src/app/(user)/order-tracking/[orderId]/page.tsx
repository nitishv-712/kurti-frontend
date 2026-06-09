'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Check, Calendar, Truck, Info, MapPin, Headphones, Home, ChevronRight, Package, Sparkles } from 'lucide-react';
import { formatPrice, cn, formatDate } from '@/utils';

const MOCK_ORDERS: Record<string, {
  orderId: string;
  date: string;
  status: 'placed' | 'confirmed' | 'processing' | 'shipped' | 'delivered';
  total: number;
  carrier: string;
  trackingNumber: string;
  estimatedDelivery: string;
  items: Array<{
    name: string;
    qty: number;
    price: number;
    image: string;
    color: string;
    size: string;
  }>;
  shippingAddress: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
}> = {
  'KP-89245': {
    orderId: 'KP-89245',
    date: '2023-10-24',
    status: 'processing',
    total: 845000,
    carrier: 'Delhivery',
    trackingNumber: 'DEL-89245-PENDING',
    estimatedDelivery: 'Oct 30, 2023',
    items: [
      { name: 'Floral Summer Kurti Set — Hot Pink', qty: 1, price: 595000, image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&h=400&q=80', color: 'Hot Pink', size: 'S' },
      { name: 'Cotton Matching Pants', qty: 1, price: 250000, image: 'https://images.unsplash.com/photo-1610030469688-662ebcaeb5f0?auto=format&fit=crop&w=400&h=400&q=80', color: 'White', size: 'S' },
    ],
    shippingAddress: {
      name: 'Priya Sharma',
      line1: 'Flat 302, Green Valley Apartments',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001',
    },
  },
  'KP-89102': {
    orderId: 'KP-89102',
    date: '2023-10-18',
    status: 'shipped',
    total: 1200000,
    carrier: 'Delhivery',
    trackingNumber: 'KP123456789',
    estimatedDelivery: 'Oct 28, 2023',
    items: [
      { name: 'Midnight Cloud Silk Pajama Set', qty: 1, price: 1200000, image: 'https://images.unsplash.com/photo-1610030469639-654c6de98877?auto=format&fit=crop&w=400&h=400&q=80', color: 'Dark Blue', size: 'M' },
    ],
    shippingAddress: {
      name: 'Jane Doe',
      line1: '123 Joyful Avenue',
      line2: 'Suite 404, Pop District',
      city: 'San Francisco',
      state: 'CA',
      pincode: '94110',
    },
  },
  'KP-89099': {
    orderId: 'KP-89099',
    date: '2023-10-10',
    status: 'delivered',
    total: 450000,
    carrier: 'Delhivery',
    trackingNumber: 'DEL-89099-DELIV',
    estimatedDelivery: 'Oct 15, 2023',
    items: [
      { name: 'Classic Tunic — Ocean Blue', qty: 1, price: 300000, image: 'https://images.unsplash.com/photo-1610030470296-6e93eb5d73fa?auto=format&fit=crop&w=400&h=400&q=80', color: 'Ocean Blue', size: 'M' },
      { name: 'Handmade Hair Scrunchies (Pack of 2)', qty: 1, price: 100000, image: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=400&h=400&q=80', color: 'Assorted', size: 'Free Size' },
      { name: 'Beaded Anklets', qty: 1, price: 50000, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&h=400&q=80', color: 'Gold', size: 'Free Size' },
    ],
    shippingAddress: {
      name: 'Priya Sharma',
      line1: 'Flat 302, Green Valley Apartments',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001',
    },
  },
};

const STEPPER_STEPS = [
  { key: 'placed', label: 'Order Placed', icon: Check },
  { key: 'confirmed', label: 'Confirmed', icon: Check },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Home },
];

export default function OrderTrackingPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const order = MOCK_ORDERS[orderId] || MOCK_ORDERS['KP-89102'];

  const statusIndex = STEPPER_STEPS.findIndex(s => s.key === order.status);
  const progressPercent = (statusIndex / (STEPPER_STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen py-8 px-6 md:px-12 md:py-12" style={{ background: '#fef7ff' }}>
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center text-sm font-bold gap-2" style={{ color: '#604868' }}>
          <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
            <Home className="w-4 h-4 text-[#e040a0]" />
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#907898]" />
          <Link href="/orders" className="hover:text-primary transition-colors">My Orders</Link>
          <ChevronRight className="w-4 h-4 text-[#907898]" />
          <span className="bg-[#ffd6ee] text-[#e040a0] px-3.5 py-1 rounded-full font-black text-xs">
            Track Order {order.orderId}
          </span>
        </nav>

        {/* Order Summary Header */}
        <header className="bg-white rounded-[2rem] p-6 md:p-8 shadow-[0_8px_32px_rgba(124,82,170,0.06)] border border-[#dcc8e0]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2" style={{ color: '#2e1a28' }}>
              Order {order.orderId}
            </h1>
            <p className="font-semibold flex items-center gap-2" style={{ color: '#604868' }}>
              <Calendar className="w-4 h-4 text-[#7c52aa]" />
              Placed on {formatDate(order.date)}
            </p>
          </div>
          <div className="bg-[#eedcff] text-[#7c52aa] px-6 py-4 rounded-2xl flex flex-col items-start md:items-end">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Total</span>
            <span className="text-2xl font-black" style={{ color: '#7c52aa' }}>{formatPrice(order.total)}</span>
          </div>
        </header>

        {/* Visual Tracking Stepper */}
        <section className="bg-white rounded-[2rem] p-8 shadow-[0_8px_32px_rgba(224,64,160,0.06)] border border-[#dcc8e0]/30 overflow-hidden relative">
          <h2 className="text-xl font-bold mb-12 flex items-center gap-2" style={{ color: '#2e1a28' }}>
            <Truck className="w-5 h-5 text-[#e040a0]" />
            Delivery Status
          </h2>

          <div className="relative flex flex-col md:flex-row justify-between items-center max-w-4xl mx-auto gap-8 md:gap-0">
            {/* Progress Line Background (Desktop) */}
            <div className="absolute top-6 left-0 w-full h-2 bg-[#f8eef8] rounded-full z-0 hidden md:block" />
            
            {/* Progress Line Active (Desktop) */}
            <div 
              className="absolute top-6 left-0 h-2 bg-[#e040a0] rounded-full z-0 hidden md:block origin-left transition-all duration-1000 ease-out" 
              style={{ 
                width: `${progressPercent}%`,
                boxShadow: '0 0 10px rgba(224, 64, 160, 0.5)' 
              }} 
            />

            {/* Steps */}
            {STEPPER_STEPS.map((step, index) => {
              const isCompleted = index < statusIndex;
              const isActive = index === statusIndex;
              const isPending = index > statusIndex;
              const StepIcon = step.icon;

              return (
                <div key={step.key} className={cn("relative z-10 flex flex-col items-center gap-3", isPending && "opacity-50")}>
                  {isActive ? (
                    <div className="w-16 h-16 rounded-full bg-[#0096cc] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,150,204,0.4)] border-4 border-white relative animate-bounce" style={{ animationDuration: '2s' }}>
                      <StepIcon className="w-6 h-6" />
                      <span className="absolute w-full h-full rounded-full border-2 border-[#0096cc] animate-ping opacity-50" />
                    </div>
                  ) : isCompleted ? (
                    <div className="w-12 h-12 rounded-full bg-[#e040a0] text-white flex items-center justify-center shadow-[0_4px_16px_rgba(224,64,160,0.3)]">
                      <Check className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#f8eef8] text-[#604868] flex items-center justify-center border-2 border-[#dcc8e0]">
                      <StepIcon className="w-5 h-5" />
                    </div>
                  )}
                  
                  {isActive ? (
                    <span className="font-black text-[#0096cc] text-sm text-center bg-[#c8eaff] px-3 py-1 rounded-full">
                      {step.label}
                    </span>
                  ) : (
                    <span className={cn("text-xs text-center", isCompleted ? "font-bold text-[#e040a0]" : "font-medium text-[#604868]")}>
                      {step.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bento Grid for Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Shipment Details Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-white to-[#f8eef8] rounded-[2rem] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,150,204,0.04)] border border-[#dcc8e0]/30 flex flex-col justify-center gap-6">
            <h3 className="text-lg font-bold flex items-center gap-2" style={{ color: '#2e1a28' }}>
              <Info className="w-5 h-5 text-[#0096cc]" />
              Shipment Info
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-[#dcc8e0]/40 shadow-sm flex flex-col justify-between">
                <p className="text-[10px] font-black uppercase tracking-wider mb-1" style={{ color: '#604868' }}>Carrier</p>
                <p className="text-lg font-black text-[#e040a0] flex items-center gap-2">
                  {order.carrier}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#dcc8e0]/40 shadow-sm flex flex-col justify-between">
                <p className="text-[10px] font-black uppercase tracking-wider mb-1" style={{ color: '#604868' }}>Tracking Number</p>
                <p className="text-base font-bold font-mono text-[#2e1a28] tracking-tight">{order.trackingNumber}</p>
              </div>
              <div className="bg-[#c8eaff] rounded-2xl p-4 border border-[#0096cc]/20 shadow-sm flex flex-col justify-between">
                <p className="text-[10px] font-black text-[#005580] uppercase tracking-wider mb-1">Est. Delivery</p>
                <p className="text-lg font-black text-[#005580]">{order.estimatedDelivery}</p>
              </div>
            </div>
          </div>

          {/* Item Snapshot */}
          <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_32px_rgba(224,64,160,0.04)] border border-[#dcc8e0]/30 flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-wider" style={{ color: '#604868' }}>Item Snapshot</h3>
            <div className="flex flex-col gap-4 overflow-y-auto max-h-[180px] pr-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#ffd6ee] flex items-center justify-center shadow-sm border border-[#dcc8e0]/20 shrink-0 overflow-hidden relative bg-beige">
                    {item.image && item.image.startsWith('http') ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">{item.image}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-bold leading-tight text-sm mb-1 line-clamp-2" style={{ color: '#2e1a28' }}>{item.name}</p>
                    <div className="flex gap-2">
                      <span className="inline-block bg-[#eedcff] text-[#7c52aa] text-[10px] font-black px-2 py-0.5 rounded-full">Qty: {item.qty}</span>
                      <span className="inline-block bg-[#f8eef8] text-[#604868] text-[10px] font-bold px-2 py-0.5 rounded-full">{item.size}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_32px_rgba(124,82,170,0.04)] border border-[#dcc8e0]/30 flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#604868' }}>
              <MapPin className="w-4 h-4 text-[#7c52aa]" />
              Delivery Address
            </h3>
            <address className="not-italic font-bold leading-relaxed bg-[#fef7ff] rounded-2xl p-4 border border-[#dcc8e0]/50 text-[#2e1a28] text-sm">
              <strong className="block text-[#e040a0] mb-1 text-base">{order.shippingAddress.name}</strong>
              {order.shippingAddress.line1}<br />
              {order.shippingAddress.line2 && <>{order.shippingAddress.line2}<br /></>}
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </address>
          </div>

          {/* Support CTA */}
          <div className="md:col-span-2 bg-[#ffd6ee] rounded-[2rem] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_8px_32px_rgba(224,64,160,0.1)] relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#e040a0] rounded-full opacity-10 mix-blend-multiply" />
            <div className="absolute right-20 -bottom-10 w-24 h-24 bg-[#0096cc] rounded-full opacity-10 mix-blend-multiply" />
            
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="text-xl font-black mb-1 flex items-center justify-center sm:justify-start gap-1.5" style={{ color: '#a02070' }}>
                Need help with delivery? <Sparkles className="w-4 h-4 text-[#e040a0]" />
              </h3>
              <p className="text-sm font-semibold" style={{ color: '#604868' }}>Our support team is ready to assist you 24/7.</p>
            </div>
            
            <Link href="/contact" className="relative z-10 block w-full sm:w-auto">
              <button className="w-full bg-[#e040a0] text-white font-bold py-4 px-6 rounded-full shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-105 hover:shadow-[0_8px_24px_rgba(224,64,160,0.35)] active:scale-95 transition-all duration-300 ease-out flex items-center justify-center gap-2 whitespace-nowrap">
                <Headphones className="w-5 h-5" />
                Contact Support
              </button>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

