'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, Heart, MapPin, User, LogOut, ChevronRight } from 'lucide-react';

const MENU_ITEMS = [
  { icon: Package, name: 'My Orders', href: '/orders', desc: 'Check order status & history' },
  { icon: Heart, name: 'Wishlist', href: '/wishlist', desc: 'View your saved favorites' },
  { icon: MapPin, name: 'Addresses', href: '#', desc: 'Manage delivery addresses' },
  { icon: User, name: 'Profile Details', href: '#', desc: 'Edit personal information' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen" style={{ background: '#fef7ff' }}>
      
      {/* Welcome Banner */}
      <div className="py-12 text-center md:text-left" style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}>
        <div className="container-luxury max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-white shadow-md relative overflow-hidden" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSD7aGxOVNIycU2r2lISJngN1qXLzB2itUlXOR9aZiDry2aor22pkzY-YAaKbiFrqQy91gXGI5Ra5eMA9bVtQMWf6-oq9qAx4SwLE07QjxW80LFAvyE4Tx1oSYITDU1coxr5SWVgpsIEQggf2Oc19iksvESbTSFcX8ssfm6DagDP6xPqQZIb9Qe4fmU6L6uoOgvYeZvekhLofQ-8mr3Xrx3qh4U8ecChxxPjNXVk3I1upEVKfJ9vx4CdQ61R1ogC9ymVbZ3kX7gS7F')" }}></div>
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2"
              style={{ background: '#e040a0', color: '#fff' }}
            >
              👋 Hello, Sunshine!
            </span>
            <h1 className="text-4xl font-black" style={{ color: '#2e1a28' }}>
              Welcome, Priya!
            </h1>
            <p className="text-sm font-medium mt-1" style={{ color: '#604868' }}>Ready to glow today?</p>
          </div>
        </div>
      </div>

      <div className="container-luxury py-8 md:py-12 max-w-5xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Orders', value: '12', color: '#e040a0', bg: '#ffd6ee' },
            { label: 'Wishlist Items', value: '5', color: '#7c52aa', bg: '#eedcff' },
            { label: 'Reward Points', value: '450', color: '#0096cc', bg: '#c8eaff' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl p-6 text-center bouncy-hover shadow-sm border border-subtle bg-white"
            >
              <p className="text-4xl font-black" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-xs font-black uppercase tracking-wider mt-2.5" style={{ color: '#604868' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {MENU_ITEMS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className="flex items-center gap-4 p-5 bg-white rounded-3xl border border-subtle transition-all shadow-sm bouncy-hover group"
                style={{ boxShadow: '0 4px 16px rgba(124, 82, 170, 0.04)' }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-primary"
                  style={{ background: '#ffd6ee', color: '#e040a0' }}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-base group-hover:text-primary transition-colors" style={{ color: '#2e1a28' }}>{item.name}</p>
                  <p className="text-xs font-semibold" style={{ color: '#604868' }}>{item.desc}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-outline transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: '#2e1a28' }}>
            <span className="material-symbols-outlined text-secondary">receipt_long</span>
            Recent Orders
          </h2>
          <div className="space-y-4">
            {[
              { id: 'KP-89245', date: 'October 24, 2023', status: 'Delivered', statusVal: 'delivered', total: '₹8,450', color: '#0096cc', bg: '#c8eaff' },
              { id: 'KP-89102', date: 'October 18, 2023', status: 'Shipped', statusVal: 'shipped', total: '₹12,000', color: '#7c52aa', bg: '#eedcff' },
              { id: 'KP-89099', date: 'October 10, 2023', status: 'Processing', statusVal: 'processing', total: '₹4,500', color: '#e040a0', bg: '#ffd6ee' },
            ].map(order => (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 shadow-sm border border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bouncy-hover"
              >
                <div>
                  <p className="font-bold text-lg" style={{ color: '#2e1a28' }}>{order.id}</p>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: '#604868' }}>{order.date}</p>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <span
                    className="px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded-full"
                    style={{ background: order.bg, color: order.color }}
                  >
                    {order.status}
                  </span>
                  <span className="font-black text-lg" style={{ color: '#2e1a28' }}>{order.total}</span>
                  <Link href={`/order-tracking/${order.id}`} className="text-sm font-black underline" style={{ color: '#0096cc' }}>
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center md:text-left">
          <button className="inline-flex items-center gap-2 text-red-600 font-bold text-sm px-6 py-2.5 rounded-full hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
