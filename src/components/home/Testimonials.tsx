'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { TESTIMONIALS } from '@/lib/demoData';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const testimonial = TESTIMONIALS[current];

  return (
    <section className="py-20 md:py-28 bg-cream/50" id="testimonials">
      <div className="container-luxury">
        <SectionHeading
          subtitle="Testimonials"
          title="What Our Customers Say"
        />

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold/30 mx-auto mb-6 rotate-180" />

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < testimonial.rating ? 'text-gold fill-gold' : 'text-sand'
                    }`}
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-heading text-xl md:text-2xl lg:text-[1.7rem] text-charcoal leading-[1.5] italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-8">
                <div className="w-8 h-[1px] bg-gold/30 mx-auto mb-4" />
                <p className="font-accent text-[12px] tracking-[0.12em] uppercase text-charcoal font-medium">
                  {testimonial.name}
                </p>
                <p className="text-[12px] text-warm-gray font-body mt-1">
                  {testimonial.location} — {testimonial.product}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === current ? 'w-6 h-[3px] bg-gold' : 'w-2 h-[3px] bg-sand hover:bg-warm-gray/40'
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
