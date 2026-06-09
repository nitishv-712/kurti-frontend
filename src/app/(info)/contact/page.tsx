'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, ChevronDown, HelpCircle, Sparkles, Clock, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const FAQS = [
  {
    question: 'How long does shipping take?',
    answer: "Standard joy delivery usually takes 3-5 business days. If you're in a hurry for happiness, express shipping options are available at checkout!",
    color: '#e040a0',
  },
  {
    question: 'How do I know my size?',
    answer: "We celebrate all shapes! Check out our detailed sizing guide linked on every product page. If you're between sizes, we generally recommend sizing up for maximum coziness.",
    color: '#7c52aa',
  },
  {
    question: 'What is your return policy?',
    answer: 'Not totally thrilled? No worries! We accept returns on unworn, unwashed items within 30 days of delivery. Just visit our Returns portal to print a prepaid label.',
    color: '#0096cc',
  },
];

const LOCATIONS = [
  {
    city: 'New Delhi',
    type: 'Design HQ & Studio',
    address: 'A-24, Connaught Place, New Delhi, 110001',
    phone: '+91 11 4056 9292',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=300&h=200&q=80'
  },
  {
    city: 'Jaipur',
    type: 'Block-Print Workshop',
    address: 'Banganeri Lane, Sanganer Industrial Area, Jaipur, 302029',
    phone: '+91 141 2780 405',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=300&h=200&q=80'
  },
  {
    city: 'Lucknow',
    type: 'Chikankari Handcraft Center',
    address: 'Chowk Market, Near Bada Imambara, Lucknow, 226003',
    phone: '+91 522 4108 300',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&h=200&q=80'
  }
];

const TRUST_BADGES = [
  { icon: Shield, title: 'Secure Mailbox', desc: 'All inquiries encrypted.' },
  { icon: Clock, title: '24/7 Response Time', desc: 'Average response under 12 hours.' },
  { icon: Sparkles, title: 'Artisan Connected', desc: 'Inquiries routed directly to regional lead.' }
];

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen pb-16" style={{ background: '#fef7ff' }}>
      
      {/* SECTION 1: Hero Header */}
      <section className="px-6 py-16 md:py-24 text-center max-w-3xl mx-auto flex flex-col items-center">
        <span className="inline-block px-4.5 py-1.5 mb-6 rounded-full bg-[#ffd6ee] text-[#a02070] font-black text-xs uppercase tracking-wider shadow-sm bouncy-hover">
          Say Hello ✨
        </span>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight" style={{ color: '#e040a0' }}>
          We’re here to spread the joy!
        </h1>
        <p className="text-base md:text-lg font-bold" style={{ color: '#604868' }}>
          Got a question about an order, need sizing help, or just want to share some love? Drop us a line below.
        </p>
      </section>

      {/* SECTION 2: Message Form */}
      {/* SECTION 3: Contact Details cards */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
        
        {/* Contact Form Card */}
        <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-[#dcc8e0]/30 shadow-[0_8px_32px_rgba(224,64,160,0.06)] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#ffd6ee] opacity-30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#eedcff] opacity-30 rounded-full blur-2xl pointer-events-none" />
          
          <h2 className="text-2xl font-black mb-8 relative z-10" style={{ color: '#2e1a28' }}>
            Send us a message
          </h2>

          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs font-black mb-2 ml-4" style={{ color: '#604868' }}>Your Name</label>
                <input 
                  required
                  className="w-full bg-[#fef7ff] border border-[#dcc8e0] text-[#2e1a28] rounded-full px-6 py-4 focus:outline-none focus:ring-4 focus:ring-[#e040a0]/20 focus:border-[#e040a0] transition-all shadow-sm font-bold text-sm" 
                  placeholder="Joyful Sender" 
                  type="text" 
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs font-black mb-2 ml-4" style={{ color: '#604868' }}>Email Address</label>
                <input 
                  required
                  className="w-full bg-[#fef7ff] border border-[#dcc8e0] text-[#2e1a28] rounded-full px-6 py-4 focus:outline-none focus:ring-4 focus:ring-[#e040a0]/20 focus:border-[#e040a0] transition-all shadow-sm font-bold text-sm" 
                  placeholder="hello@example.com" 
                  type="email" 
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-black mb-2 ml-4" style={{ color: '#604868' }}>Subject</label>
              <div className="relative">
                <select className="w-full bg-[#fef7ff] border border-[#dcc8e0] text-[#2e1a28] rounded-full px-6 py-4 appearance-none focus:outline-none focus:ring-4 focus:ring-[#e040a0]/20 focus:border-[#e040a0] transition-all shadow-sm pr-12 font-bold text-sm">
                  <option>Order Inquiry</option>
                  <option>Sizing Help</option>
                  <option>Returns & Exchanges</option>
                  <option>General Love</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-[#604868] pointer-events-none w-5 h-5" />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-black mb-2 ml-4" style={{ color: '#604868' }}>Your Message</label>
              <textarea 
                required
                className="w-full bg-[#fef7ff] border border-[#dcc8e0] text-[#2e1a28] rounded-[2rem] px-6 py-4 focus:outline-none focus:ring-4 focus:ring-[#e040a0]/20 focus:border-[#e040a0] transition-all shadow-sm resize-none font-bold text-sm" 
                placeholder="How can we bring a smile to your face today?" 
                rows={4}
              />
            </div>

            <AnimatePresence>
              {formSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#c8eaff] text-[#005580] p-4 rounded-2xl font-bold text-sm text-center"
                >
                  🎉 Message sent! We&apos;ll get back to you with joy soon.
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit" 
              className="w-full bg-[#e040a0] text-white font-bold text-lg rounded-full py-4 px-8 shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ease-out flex items-center justify-center gap-2 mt-4"
            >
              <span>Send Message</span>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="flex flex-col justify-center gap-8">
          
          {/* Email Us */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_32px_rgba(124,82,170,0.04)] border border-[#dcc8e0]/30 bouncy-hover flex items-start gap-6 group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-[#eedcff] text-[#7c52aa] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-black mb-2" style={{ color: '#2e1a28' }}>Email Us</h3>
              <p className="font-semibold text-sm mb-2" style={{ color: '#604868' }}>We usually reply within 24 hours.</p>
              <a href="mailto:kurtipajama6@gmail.com" className="text-[#7c52aa] font-black text-lg hover:underline decoration-2 underline-offset-4">
                kurtipajama6@gmail.com
              </a>
            </div>
          </div>

          {/* Call/WhatsApp Us */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_32px_rgba(0,150,204,0.04)] border border-[#dcc8e0]/30 bouncy-hover flex items-start gap-6 group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-[#c8eaff] text-[#0096cc] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-black mb-2" style={{ color: '#2e1a28' }}>Call or WhatsApp</h3>
              <p className="font-semibold text-sm mb-2" style={{ color: '#604868' }}>Mon-Sat, 10am - 7pm IST</p>
              <a href="https://wa.me/918929725016" target="_blank" rel="noopener noreferrer" className="text-[#0096cc] font-black text-lg hover:underline decoration-2 underline-offset-4">
                +91 89297 25016
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_32px_rgba(224,64,160,0.04)] border border-[#dcc8e0]/30 bouncy-hover flex flex-col gap-4">
            <h3 className="text-xl font-black" style={{ color: '#2e1a28' }}>Let&apos;s be social</h3>
            <p className="font-semibold text-sm" style={{ color: '#604868' }}>Follow our colorful journey online.</p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 rounded-full bg-[#ffd6ee] text-[#e040a0] flex items-center justify-center hover:bg-[#e040a0] hover:text-white transition-colors duration-300 shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-12 h-12 rounded-full bg-[#ffd6ee] text-[#e040a0] flex items-center justify-center hover:bg-[#e040a0] hover:text-white transition-colors duration-300 shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-12 h-12 rounded-full bg-[#ffd6ee] text-[#e040a0] flex items-center justify-center hover:bg-[#e040a0] hover:text-white transition-colors duration-300 shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.4 7.63 11.16-.1-.95-.2-2.4.04-3.43.22-.93 1.4-5.93 1.4-5.93s-.36-.72-.36-1.77c0-1.66.96-2.9 2.18-2.9 1.03 0 1.52.77 1.52 1.7 0 1.03-.66 2.57-1 4a1.54 1.54 0 0 0 1.5 1.86c1.8 0 3.18-1.9 3.18-4.65 0-2.43-1.75-4.13-4.24-4.13-2.89 0-4.6 2.17-4.6 4.42 0 .87.34 1.8.76 2.3.08.1.1.16.06.3l-.29 1.18c-.05.2-.16.24-.37.15-1.4-.65-2.28-2.7-2.28-4.35 0-3.55 2.58-6.8 7.43-6.8 3.9 0 6.93 2.78 6.93 6.5 0 3.88-2.45 7-5.85 7-1.14 0-2.22-.6-2.58-1.3l-.7 2.67c-.25.97-.93 2.18-1.39 2.9A12 12 0 1 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: Workshop Locations Section */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 mb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#eedcff] text-[#7c52aa] font-black text-xs uppercase tracking-wider shadow-sm">
              Our Offices & Studios
            </span>
            <h2 className="text-3xl md:text-4xl font-black mt-2" style={{ color: '#2e1a28' }}>Workshop & Studio Locations</h2>
            <p className="text-sm font-semibold mt-2" style={{ color: '#604868' }}>Where the ideas bloom and the looms weave.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOCATIONS.map((loc) => (
              <div key={loc.city} className="bg-[#fef7ff] rounded-[2rem] border border-[#dcc8e0]/30 overflow-hidden shadow-sm bouncy-hover">
                <div className="h-48 w-full overflow-hidden">
                  <img src={loc.image} alt={loc.type} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#ffd6ee] text-[#e040a0]">
                    {loc.type}
                  </span>
                  <h3 className="text-xl font-black mt-4" style={{ color: '#2e1a28' }}>{loc.city}</h3>
                  <p className="text-sm font-semibold mt-2 leading-relaxed" style={{ color: '#604868' }}>{loc.address}</p>
                  <p className="text-xs font-black mt-4" style={{ color: '#7c52aa' }}>📞 {loc.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Social Integration / Support Badges */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="bg-[#ffd6ee]/30 rounded-[2.5rem] border border-[#ffd6ee] p-8 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRUST_BADGES.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-white shadow-sm text-primary" style={{ color: '#e040a0' }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black" style={{ color: '#2e1a28' }}>{b.title}</h3>
                    <p className="text-sm font-semibold mt-1 leading-relaxed" style={{ color: '#604868' }}>{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black mb-4 flex items-center justify-center gap-2" style={{ color: '#7c52aa' }}>
            <HelpCircle className="w-8 h-8 text-[#7c52aa]" />
            Frequently Asked Joy
          </h2>
          <p className="font-semibold text-sm" style={{ color: '#604868' }}>Quick answers to keep you smiling.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index} 
                className="bg-white rounded-[1.5rem] p-2 shadow-sm border border-[#dcc8e0]/20 hover:shadow-md transition-all"
              >
                <button 
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex justify-between items-center p-4 text-left font-black text-lg focus:outline-none rounded-2xl hover:bg-[#fef7ff] transition-colors"
                  style={{ color: '#2e1a28' }}
                >
                  <span className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 shrink-0" style={{ color: faq.color }} />
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-[#604868]" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 pt-2 font-semibold text-sm leading-relaxed text-[#604868]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: Keep Shopping CTA Banner */}
      <section className="max-w-6xl mx-auto px-6">
        <div 
          className="rounded-[2.5rem] p-8 md:p-12 text-center flex flex-col items-center gap-6 shadow-card"
          style={{ background: 'linear-gradient(135deg, #ffd6ee 0%, #eedcff 50%, #c8eaff 100%)' }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#e040a0] font-black text-xs uppercase tracking-wider shadow-sm">
            Discover Style
          </span>
          <h2 className="text-3xl md:text-4xl font-black max-w-lg leading-tight" style={{ color: '#2e1a28' }}>
            Ready to find your perfect joyful ethnic style?
          </h2>
          <p className="font-semibold text-sm max-w-sm" style={{ color: '#604868' }}>
            Check out our latest arrivals and bestseller suits hand-woven with pure love.
          </p>
          <Link href="/shop" className="mt-4">
            <button className="bg-primary text-on-primary font-bold text-base py-4 px-8 rounded-full shadow-tint-primary bouncy-hover flex items-center gap-2" style={{ background: '#e040a0', color: '#fff', boxShadow: '0 4px 16px rgba(224, 64, 160, 0.3)' }}>
              Explore Collections
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}
