'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Package, ChevronRight, ShoppingBag, Eye, Truck } from 'lucide-react';
import { formatPrice, formatDate, cn } from '@/utils';

const TABS = ['all', 'processing', 'shipped', 'delivered'] as const;

const MOCK_ORDERS = [
  {
    id: 'KP-89245',
    date: '2023-10-24',
    items: 2,
    total: 845000,
    status: 'processing',
    products: ['Floral Summer Kurti Set — Hot Pink', 'Cotton Matching Pants'],
    description: 'Floral Summer Kurti Set - Hot Pink + 1 more item',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'KP-89102',
    date: '2023-10-18',
    items: 1,
    total: 1200000,
    status: 'shipped',
    products: ['Midnight Cloud Silk Pajama Set'],
    description: 'Midnight Cloud Silk Pajama Set',
    image: 'https://images.unsplash.com/photo-1610030469639-654c6de98877?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'KP-89099',
    date: '2023-10-10',
    items: 3,
    total: 450000,
    status: 'delivered',
    products: ['Classic Tunic — Ocean Blue', 'Handmade Hair Scrunchies (Pack of 2)', 'Beaded Anklets'],
    description: 'Classic Tunic — Ocean Blue + 2 more items',
    image: 'https://images.unsplash.com/photo-1610030470296-6e93eb5d73fa?auto=format&fit=crop&w=400&h=400&q=80',
  },
];

const statusBadgeColors: Record<string, { bg: string; text: string }> = {
  processing: { bg: '#ffd6ee', text: '#e040a0' },
  shipped: { bg: '#eedcff', text: '#7c52aa' },
  delivered: { bg: '#c8eaff', text: '#0096cc' },
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('all');

  const filtered =
    activeTab === 'all'
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      
      {/* Page Header */}
      <section className="px-6 py-10 md:px-12 md:py-16" style={{ background: '#fef7ff' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight" style={{ color: '#2e1a28' }}>
              My Orders
            </h1>
            <p className="text-base" style={{ color: '#604868' }}>
              Track, manage, and review your joyous purchases.
            </p>
          </div>
          
          {/* Filter Pills */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 w-full md:w-auto scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-2.5 rounded-full font-bold text-sm capitalize whitespace-nowrap transition-all hover:scale-105 active:scale-95 shadow-sm"
                style={{
                  background: activeTab === tab ? '#e040a0' : '#f8eef8',
                  color: activeTab === tab ? '#fff' : '#604868',
                  boxShadow: activeTab === tab ? '0 4px 12px rgba(224, 64, 160, 0.25)' : 'none'
                }}
              >
                {tab === 'all' ? 'All Orders' : tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Orders List Content */}
      <section className="px-6 py-8 md:px-12 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-white rounded-[2rem] border border-subtle p-8"
              style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.04)' }}
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#f8eef8' }}>
                <Package className="w-10 h-10 text-outline" style={{ color: '#907898' }} />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#2e1a28' }}>No orders found</h3>
              <p className="text-sm max-w-sm mx-auto mb-6" style={{ color: '#604868' }}>
                You haven&apos;t placed any orders with this status yet. Find your next favorite outfit!
              </p>
              <Link href="/shop">
                <button
                  className="bg-primary text-on-primary font-bold text-sm rounded-full py-3 px-6 shadow-tint-primary bouncy-hover active:scale-95 transition-all flex items-center gap-2 mx-auto"
                  style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.25)' }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Browse Shop
                </button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {filtered.map((order) => (
                <article
                  key={order.id}
                  className="bg-white rounded-[2rem] p-5 md:p-6 border border-subtle shadow-card flex flex-col lg:flex-row gap-6 relative overflow-hidden group bouncy-hover"
                  style={{ boxShadow: '0 8px 24px rgba(124, 82, 170, 0.06)' }}
                >
                  {/* Status Strip Decorator */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 group-hover:w-2"
                    style={{ backgroundColor: statusBadgeColors[order.status]?.text || '#e040a0' }}
                  />

                  {/* Thumbnail */}
                  <div className="w-full lg:w-44 h-44 rounded-2xl overflow-hidden bg-cover bg-center shrink-0 relative flex items-center justify-center bg-beige">
                    {order.image ? (
                      <img
                        src={order.image}
                        alt={order.description}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    ) : (
                      <span className="text-4xl opacity-40">👗</span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-xl font-bold font-headline" style={{ color: '#2e1a28' }}>{order.id}</h3>
                            <span
                              className="px-3.5 py-1 text-xs font-black rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
                              style={{
                                background: statusBadgeColors[order.status]?.bg || '#ffd6ee',
                                color: statusBadgeColors[order.status]?.text || '#e040a0'
                              }}
                            >
                              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: statusBadgeColors[order.status]?.text }} />
                              {order.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold mt-1" style={{ color: '#604868' }}>Ordered on {formatDate(order.date)}</p>
                        </div>
                        <div className="text-left lg:text-right">
                          <p className="text-2xl font-black" style={{ color: '#e040a0' }}>{formatPrice(order.total)}</p>
                          <p className="text-xs font-bold" style={{ color: '#604868' }}>{order.items} {order.items === 1 ? 'Item' : 'Items'}</p>
                        </div>
                      </div>

                      <div className="my-4" style={{ color: '#2e1a28' }}>
                        <p className="font-bold text-base line-clamp-1">{order.description}</p>
                        <p className="text-xs font-medium mt-1 line-clamp-1" style={{ color: '#604868' }}>
                          Items: {order.products.join(', ')}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-subtle">
                      <Link href={`/order-tracking/${order.id}`} className="flex-1 md:flex-none">
                        <button
                          className="w-full px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          style={{ background: '#f8eef8', color: '#7c52aa' }}
                        >
                          <Eye className="w-4 h-4" />
                          Order Details
                        </button>
                      </Link>
                      
                      <Link href={`/order-tracking/${order.id}`} className="flex-1 md:flex-none">
                        <button
                          className="w-full px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-1.5 shadow-md hover:scale-105 active:scale-95"
                          style={{ background: '#eedcff', color: '#7c52aa' }}
                        >
                          <Truck className="w-4 h-4" />
                          Track Status
                        </button>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
