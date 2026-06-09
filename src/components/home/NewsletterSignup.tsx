'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-beige/40" id="newsletter">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="tag-premium text-gold">Newsletter</span>
          
          <h2 className="font-display text-[2rem] md:text-[3rem] text-soft-black mt-4 leading-[1.1]">
            Join the <span className="italic">Inner Circle</span>
          </h2>

          <p className="mt-4 text-warm-gray text-[14px] font-body max-w-md mx-auto">
            Be the first to discover new collections, exclusive offers, and styling inspiration.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white border border-sand focus:border-gold px-5 py-3.5 text-[13px] font-body text-charcoal placeholder:text-warm-gray/50 focus:outline-none transition-colors rounded-sm"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-soft-black text-ivory px-6 flex items-center gap-2 font-accent text-[11px] tracking-[0.12em] uppercase hover:bg-charcoal transition-colors rounded-sm"
              >
                {isSubscribed ? (
                  <Check className="w-4 h-4 text-gold-light" />
                ) : (
                  <>
                    Join
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </motion.button>
            </div>
            <p className="mt-3 text-[11px] text-warm-gray/60 font-body">
              No spam, ever. Unsubscribe anytime.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
