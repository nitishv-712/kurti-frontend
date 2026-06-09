'use client';

import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ArrowRight, Clock, RefreshCw, AlertTriangle, Mail, Phone, Info } from 'lucide-react';
import Link from 'next/link';

const CONDITIONS = [
  'Product must be unused, unwashed, and in its original pristine condition.',
  'All brand tags, price tags, and labels must be completely intact and attached.',
  'Items must be returned inside their original box/packaging to prevent damage.',
  'You must provide the purchase invoice or proof of order ID.'
];

const STEPS = [
  {
    num: '01',
    title: 'Initiate Request',
    desc: 'Email us at kurtipajama6@gmail.com or call +91 89297 25016 with your order ID within 7 days of receipt.',
    color: '#e040a0',
  },
  {
    num: '02',
    title: 'Reverse Pickup',
    desc: 'Our logistics partners will coordinate a convenient, free reverse pickup from your delivery address.',
    color: '#7c52aa',
  },
  {
    num: '03',
    title: 'Artisan Inspection',
    desc: 'Once the items arrive back at our Jaipur/Lucknow studios, they undergo a quality inspection.',
    color: '#0096cc',
  },
  {
    num: '04',
    title: 'Refund Approved',
    desc: 'Upon successful inspection, your full refund or size exchange is immediately authorized.',
    color: '#e040a0',
  }
];

export default function ReturnPolicyContent() {
  return (
    <div className="min-h-screen pb-16" style={{ background: '#fef7ff' }}>
      
      {/* SECTION 1: Hero Header */}
      <header className="relative w-full py-16 md:py-24 text-center max-w-4xl mx-auto flex flex-col items-center px-6">
        <span className="inline-block px-4.5 py-1.5 mb-6 rounded-full bg-[#ffd6ee] text-[#a02070] font-black text-xs uppercase tracking-wider shadow-sm bouncy-hover">
          Easy Policy ✨
        </span>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-[#e040a0]">
          Hassle-Free Returns
        </h1>
        <p className="text-base md:text-lg font-bold max-w-2xl mx-auto text-[#604868]">
          We want you to love your hand-crafted ethnic clothing. If something is not completely perfect, we make returns and exchanges as simple as possible.
        </p>
      </header>

      {/* SECTION 2: Easy 7-Day Window */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-[#dcc8e0]/30 shadow-card relative overflow-hidden bouncy-hover">
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#eedcff] opacity-40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <span className="inline-block px-3 py-1 rounded-full bg-[#ffd6ee] text-[#e040a0] text-xs font-black uppercase tracking-wider mb-4">
                01. Timing
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-[#2e1a28] mb-4">
                Easy 7-Day Return & Exchange Window
              </h2>
              <p className="text-sm font-semibold leading-relaxed text-[#604868]">
                We support returns and size/color exchanges within exactly 7 calendar days of your order shipment delivery. Returns initiated after this 7-day period will not be eligible for a refund.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center">
              <div className="w-32 h-32 rounded-full bg-[#ffd6ee] text-[#e040a0] flex flex-col items-center justify-center shadow-md">
                <Calendar className="w-10 h-10 mb-1" />
                <span className="text-sm font-black">7 DAYS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Return Conditions Checklist */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 mb-24 shadow-sm">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#eedcff] text-[#7c52aa] font-black text-xs uppercase tracking-wider shadow-sm">
              02. Conditions
            </span>
            <h2 className="text-3xl font-black text-[#2e1a28]">Eligibility Conditions</h2>
            <p className="text-sm font-semibold mt-2 text-[#604868]">To ensure fair trade and hygiene, items must meet the following guidelines:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            {CONDITIONS.map((cond, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#fef7ff] rounded-[1.5rem] p-6 border border-[#dcc8e0]/25 shadow-sm flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 shrink-0 text-[#0096cc] mt-0.5" />
                <p className="text-sm font-semibold leading-relaxed text-[#604868]">{cond}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Step-by-Step Return Process */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#c8eaff] text-[#0096cc] font-black text-xs uppercase tracking-wider shadow-sm">
            03. Timeline
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#2e1a28]">How to Return Your Items</h2>
          <p className="text-sm font-semibold mt-2 text-[#604868]">Four simple steps to reverse your order and request refund credit.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-6 border border-[#dcc8e0]/30 shadow-card relative bouncy-hover"
            >
              <div 
                className="absolute -top-4 left-6 px-3 py-1 rounded-full font-black text-xs text-white"
                style={{ backgroundColor: step.color }}
              >
                STEP {step.num}
              </div>
              <h3 className="text-lg font-black mt-4 mb-2 text-[#2e1a28]">{step.title}</h3>
              <p className="text-xs font-semibold leading-relaxed text-[#604868]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Refund Processing Timeline */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 mb-24 shadow-sm">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-36 h-36 rounded-[2.5rem] bg-[#c8eaff] border border-[#0096cc]/20 flex flex-col items-center justify-center relative bouncy-hover shadow-sm">
                <Clock className="w-14 h-14 text-[#0096cc] mb-1" />
                <span className="text-xs font-black text-[#0096cc]">5-7 DAYS</span>
              </div>
            </div>
            
            <div className="md:col-span-8">
              <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#c8eaff] text-[#0096cc] font-black text-xs uppercase tracking-wider shadow-sm">
                04. Refund
              </span>
              <h2 className="text-3xl font-black text-[#2e1a28] mb-4">Refund Timelines</h2>
              <p className="text-sm font-semibold leading-relaxed text-[#604868]">
                Refunds are processed within 5 to 7 business days after we receive the returned items at our warehouse and complete our inspection. The amount is refunded back directly to your original payment method (bank account, credit card, or UPI source).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Size/Color Exchanges */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="bg-[#eedcff]/30 rounded-[2.5rem] border border-[#eedcff] p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#c8eaff] opacity-40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 text-center lg:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#7c52aa] text-xs font-black uppercase tracking-wider mb-3">
                05. Exchange
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#2e1a28] mb-4">
                Exchanging for the Perfect Fit
              </h2>
              <p className="text-sm font-semibold leading-relaxed text-[#604868] max-w-2xl">
                Need a different size or color? We offer complimentary exchanges subject to current collection availability. Contact our team within 7 days, and we will place the exchange item on hold and dispatch it once your return collection is picked up.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-24 h-24 rounded-full bg-white text-[#7c52aa] flex items-center justify-center shadow-md animate-pulse">
                <RefreshCw className="w-10 h-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Non-Returnables & Help Helpline */}
      <section className="max-w-6xl mx-auto px-6">
        <div 
          className="rounded-[2.5rem] p-8 md:p-12 text-center flex flex-col items-center gap-6 shadow-card"
          style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#e040a0] font-black text-xs uppercase tracking-wider shadow-sm flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[#e040a0]" /> 06. Warning & Help
          </span>
          <h2 className="text-3xl md:text-4xl font-black max-w-lg leading-tight text-[#2e1a28]">
            Non-Returnables & Helpline
          </h2>
          <p className="font-semibold text-sm max-w-md text-[#604868]">
            For hygiene reasons, innerwear, sarees, custom-tailored apparel, and accessories are strictly non-returnable. If you need any policy clarification, our support line is here.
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
              Back to Collections
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}
