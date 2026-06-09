'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Package, Heart, Settings, Search, User } from 'lucide-react';
import { cn } from '@/utils';

const SIDE_NAV_ITEMS = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: ShoppingBag, label: 'Collections', href: '/shop' },
  { icon: Package, label: 'My Orders', href: '/orders' },
  { icon: Heart, label: 'Wishlist', href: '/wishlist' },
  { icon: Settings, label: 'Settings', href: '/dashboard' },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: '#fef7ff' }}>
      
      {/* SideNavBar (Desktop Only) */}
      <aside
        className="hidden md:flex bg-white shadow-xl shadow-primary/5 fixed left-0 top-[72px] h-[calc(100vh-72px)] w-72 border-r border-subtle flex-col py-8 z-30"
      >
        <div className="px-6 mb-8 flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-primary-container"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSD7aGxOVNIycU2r2lISJngN1qXLzB2itUlXOR9aZiDry2aor22pkzY-YAaKbiFrqQy91gXGI5Ra5eMA9bVtQMWf6-oq9qAx4SwLE07QjxW80LFAvyE4Tx1oSYITDU1coxr5SWVgpsIEQggf2Oc19iksvESbTSFcX8ssfm6DagDP6xPqQZIb9Qe4fmU6L6uoOgvYeZvekhLofQ-8mr3Xrx3qh4U8ecChxxPjNXVk3I1upEVKfJ9vx4CdQ61R1ogC9ymVbZ3kX7gS7F')" }}
          />
          <div>
            <h3 className="font-bold text-base" style={{ color: '#2e1a28' }}>Hello, Sunshine!</h3>
            <p className="text-xs font-semibold" style={{ color: '#604868' }}>Ready to glow?</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5">
          {SIDE_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-full font-bold text-sm transition-all bouncy-hover",
                  isActive
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                )}
                style={{
                  backgroundColor: isActive ? '#ffd6ee' : 'transparent',
                  color: isActive ? '#e040a0' : '#604868'
                }}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-6 mt-auto">
          <Link href="/shop" className="block w-full">
            <button
              className="w-full bg-primary text-on-primary font-bold py-3.5 px-6 rounded-full shadow-tint-primary bouncy-hover active:scale-95 transition-all flex justify-center items-center gap-2"
              style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.25)' }}
            >
              Shop Now ✨
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow md:pl-72 flex flex-col min-h-screen">
        <div className="flex-1">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 flex justify-around items-center py-2 px-2 border-t border-subtle"
      >
        <Link href="/" className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors p-2">
          <Home className="w-5 h-5 text-outline" />
          <span className="text-[10px] font-bold" style={{ color: '#604868' }}>Home</span>
        </Link>
        <Link href="/shop" className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors p-2">
          <ShoppingBag className="w-5 h-5 text-outline" />
          <span className="text-[10px] font-bold" style={{ color: '#604868' }}>Shop</span>
        </Link>
        <Link href="/orders" className="flex flex-col items-center gap-0.5 p-2 relative">
          <Package className="w-5 h-5 text-primary" style={{ color: '#e040a0' }} />
          <span className="text-[10px] font-black" style={{ color: '#e040a0' }}>Orders</span>
        </Link>
        <Link href="/wishlist" className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors p-2">
          <Heart className="w-5 h-5 text-outline" />
          <span className="text-[10px] font-bold" style={{ color: '#604868' }}>Wishlist</span>
        </Link>
      </nav>
    </div>
  );
}
