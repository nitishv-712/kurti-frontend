'use client';

import { motion } from 'framer-motion';
import { User, CreditCard, Settings, Truck, Sparkles, MessageSquare, ShieldCheck, Cookie, Share2, Mail, Phone, ArrowRight, Lock } from 'lucide-react';
import Link from 'next/link';

const COLLECT_ITEMS = [
  {
    icon: User,
    title: 'Account Information',
    desc: 'Your name, email address, phone number, and login credentials when you register a profile with us.',
    color: '#e040a0',
    bg: '#ffd6ee',
  },
  {
    icon: CreditCard,
    title: 'Transaction Details',
    desc: 'Shipping and billing addresses, and secure transaction tokens. We never store raw card numbers.',
    color: '#7c52aa',
    bg: '#eedcff',
  },
  {
    icon: Settings,
    title: 'Preferences & Device Logs',
    desc: 'Your wishlist choices, shopping bag items, search history, IP address, and browser settings.',
    color: '#0096cc',
    bg: '#c8eaff',
  }
];

const USE_ITEMS = [
  {
    icon: Truck,
    title: 'Order Processing',
    desc: 'To ship your Kurtis, Pajamas, and Sets, print labels, send tracking updates, and manage any returns.',
    color: '#0096cc',
    bg: '#c8eaff',
  },
  {
    icon: Sparkles,
    title: 'Shopping Experience',
    desc: 'To remember items in your cart, suggest sizes, and present customized ethnic collections you’ll love.',
    color: '#e040a0',
    bg: '#ffd6ee',
  },
  {
    icon: MessageSquare,
    title: 'Support & Updates',
    desc: 'To reply to your queries on WhatsApp, handle emails, and share occasional festive sales with your consent.',
    color: '#7c52aa',
    bg: '#eedcff',
  }
];

const THIRD_PARTIES = [
  {
    service: 'Payment Gateways',
    partners: 'Razorpay, Stripe',
    purpose: 'To process credit cards, UPI, and netbanking transactions via bank-grade end-to-end encryption.',
    color: '#e040a0',
  },
  {
    service: 'Delivery & Logistics',
    partners: 'BlueDart, Delhivery',
    purpose: 'To safely package and deliver your ordered apparel directly from our regional workshops to your door.',
    color: '#7c52aa',
  },
  {
    service: 'Analytics & Search',
    partners: 'Google Analytics',
    purpose: 'To understand how visitors navigate our site, which catalog pages load slowly, and how to improve speed.',
    color: '#0096cc',
  }
];

export default function PrivacyPolicyContent() {
  return (
    <div className="min-h-screen pb-16" style={{ background: '#fef7ff' }}>
      
      {/* SECTION 1: Hero Header */}
      <header className="relative w-full py-16 md:py-24 text-center max-w-4xl mx-auto flex flex-col items-center px-6">
        <span className="inline-block px-4.5 py-1.5 mb-6 rounded-full bg-[#ffd6ee] text-[#a02070] font-black text-xs uppercase tracking-wider shadow-sm bouncy-hover">
          Data Trust ✨
        </span>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-[#e040a0]">
          Privacy & Data Security
        </h1>
        <p className="text-base md:text-lg font-bold max-w-2xl mx-auto text-[#604868]">
          We protect your personal information with the same care, honesty, and love we put into our hand-crafted ethnic collections.
        </p>
      </header>

      {/* SECTION 2: Information We Collect */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#eedcff] text-[#7c52aa] font-black text-xs uppercase tracking-wider shadow-sm">
            01. Collection
          </span>
          <h2 className="text-3xl font-black text-[#2e1a28]">Information We Collect</h2>
          <p className="text-sm font-semibold mt-2 text-[#604868]">Only the essentials required to stitch a perfect shopping journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COLLECT_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2rem] p-8 border border-[#dcc8e0]/30 shadow-card bouncy-hover"
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm"
                  style={{ backgroundColor: item.bg, color: item.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black mb-3 text-[#2e1a28]">{item.title}</h3>
                <p className="text-sm font-semibold leading-relaxed text-[#604868]">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: How We Use Your Data */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 mb-24 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#c8eaff] text-[#0096cc] font-black text-xs uppercase tracking-wider shadow-sm">
              02. Utilization
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#2e1a28]">How We Use Your Data</h2>
            <p className="text-sm font-semibold mt-2 text-[#604868]">To process orders smoothly and personalize your shopping experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#fef7ff] rounded-[2rem] p-8 border border-[#dcc8e0]/30 shadow-sm bouncy-hover"
                >
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black mb-3 text-[#2e1a28]">{item.title}</h3>
                  <p className="text-sm font-semibold leading-relaxed text-[#604868]">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Data Protection & Security */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="bg-[#ffd6ee]/30 rounded-[2.5rem] border border-[#ffd6ee] p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#eedcff] opacity-40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-24 h-24 rounded-full bg-white text-[#e040a0] flex items-center justify-center shadow-md animate-pulse-pink">
                <ShieldCheck className="w-12 h-12" />
              </div>
            </div>
            
            <div className="lg:col-span-8 text-center lg:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#e040a0] text-xs font-black uppercase tracking-wider mb-3">
                03. Security
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#2e1a28] mb-4">
                Bank-Grade Data Protection
              </h2>
              <p className="text-sm font-semibold leading-relaxed text-[#604868] max-w-2xl">
                We implement industry-standard security practices, including full SSL encryption over all pages, tokenized checkouts, and recurring audits. Your transaction data passes directly to payment gateways via HTTPS protocols and is never logged on our servers.
              </p>
              <div className="flex gap-4 mt-6 items-center justify-center lg:justify-start">
                <span className="flex items-center gap-1.5 text-xs font-black text-[#7c52aa]">
                  <Lock className="w-4 h-4" /> SSL ENCRYPTED
                </span>
                <span className="text-xs font-black text-[#907898]">|</span>
                <span className="flex items-center gap-1.5 text-xs font-black text-[#7c52aa]">
                  🛡️ 100% SECURE GATEWAYS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Cookie Usage & Tracking */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 mb-24 shadow-sm">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#eedcff] text-[#7c52aa] font-black text-xs uppercase tracking-wider shadow-sm">
                04. Cookies
              </span>
              <h2 className="text-3xl font-black text-[#2e1a28] mb-4">Cookie Usage & Tracking</h2>
              <p className="text-sm font-semibold leading-relaxed text-[#604868]">
                We use small text files (cookies) to save items in your shopping bag, preserve products you add to your wishlist, and analyze site metrics. These cookies do not identify you personally. You can choose to restrict or completely disable cookies in your web browser, though some interactive shop features may cease to load.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center">
              <div className="w-40 h-40 rounded-[2.5rem] bg-[#fbf2fb] border border-[#dcc8e0]/40 flex items-center justify-center relative bouncy-hover shadow-sm">
                <div className="absolute top-4 right-4 text-xs font-black text-[#e040a0]">OK</div>
                <Cookie className="w-16 h-16 text-[#7c52aa]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Third-Party Integrations */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#c8eaff] text-[#0096cc] font-black text-xs uppercase tracking-wider shadow-sm">
            05. Partners
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#2e1a28]">Third-Party Integrations</h2>
          <p className="text-sm font-semibold mt-2 text-[#604868]">We share your data only with trusted specialists to fulfill your orders.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {THIRD_PARTIES.map((partner, i) => (
            <motion.div
              key={partner.service}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-8 border border-[#dcc8e0]/30 shadow-card bouncy-hover flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#eedcff] text-[#7c52aa]">
                  {partner.service}
                </span>
                <h3 className="text-xl font-black mt-5 mb-2 text-[#2e1a28]">{partner.partners}</h3>
                <p className="text-sm font-semibold leading-relaxed text-[#604868]">{partner.purpose}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#dcc8e0]/20 flex items-center gap-2 text-xs font-black text-[#0096cc]">
                <Share2 className="w-4 h-4" /> SECURE INTEGRATION
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 7: User Data Rights & Support Inquiry */}
      <section className="max-w-6xl mx-auto px-6">
        <div 
          className="rounded-[2.5rem] p-8 md:p-12 text-center flex flex-col items-center gap-6 shadow-card"
          style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#e040a0] font-black text-xs uppercase tracking-wider shadow-sm">
            06. Control
          </span>
          <h2 className="text-3xl md:text-4xl font-black max-w-lg leading-tight text-[#2e1a28]">
            Your Rights & Data Control
          </h2>
          <p className="font-semibold text-sm max-w-md text-[#604868]">
            You have the complete right to request access to, correction of, or permanent deletion of your customer information.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 mt-4 justify-center items-center text-sm font-black text-[#2e1a28]">
            <a href="mailto:kurtipajama6@gmail.com" className="flex items-center gap-2 hover:underline decoration-2 underline-offset-4">
              <Mail className="w-5 h-5 text-[#e040a0]" />
              kurtipajama6@gmail.com
            </a>
            <span className="hidden sm:inline text-[#907898] font-bold">|</span>
            <a href="tel:+918929725016" className="flex items-center gap-2 hover:underline decoration-2 underline-offset-4">
              <Phone className="w-5 h-5 text-[#7c52aa]" />
              +91 89297 25016
            </a>
          </div>
          <Link href="/shop" className="mt-4">
            <button className="bg-[#e040a0] text-white font-bold text-base py-4 px-8 rounded-full shadow-[0_4px_16px_rgba(224,64,160,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ease-out flex items-center gap-2">
              Back to Shopping
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}
