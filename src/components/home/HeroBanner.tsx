'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/demoData';

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative w-full h-[90vh] md:h-[95vh] overflow-hidden" id="hero-banner">
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={slide.id}
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: slide.textColor === 'text-ivory'
              ? `linear-gradient(to right, rgba(20, 20, 20, 0.75) 0%, rgba(20, 20, 20, 0.45) 60%, rgba(20, 20, 20, 0.2) 100%), url('${(slide as any).image}')`
              : `linear-gradient(to right, rgba(254, 247, 255, 0.88) 0%, rgba(254, 247, 255, 0.5) 60%, rgba(254, 247, 255, 0.1) 100%), url('${(slide as any).image}')`
          }}
        >
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

          <div className="container-luxury h-full flex items-center">
            <div className="max-w-2xl relative z-10">
              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`h-[1px] mb-6 ${slide.textColor === 'text-ivory' ? 'bg-gold-light' : 'bg-gold'}`}
              />

              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className={`tag-premium block mb-4 ${
                  slide.textColor === 'text-ivory' ? 'text-gold-light' : 'text-gold'
                }`}
              >
                Kurti Pajama — Est. 2025
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display text-[3.2rem] md:text-[5rem] lg:text-[6.5rem] leading-[0.92] tracking-[-0.02em] whitespace-pre-line ${slide.textColor}`}
              >
                {slide.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className={`mt-6 font-body text-[15px] md:text-base max-w-md leading-relaxed ${
                  slide.textColor === 'text-ivory' ? 'text-ivory/60' : 'text-warm-gray'
                }`}
              >
                {slide.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="mt-10"
              >
                <Link
                  href={slide.link}
                  className={`group inline-flex items-center gap-3 font-accent text-sm tracking-[0.12em] uppercase transition-all duration-500 ${
                    slide.textColor === 'text-ivory' ? 'text-ivory hover:text-gold-light' : 'text-soft-black hover:text-gold'
                  }`}
                >
                  {slide.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  <span className={`h-[1px] w-12 transition-all duration-500 group-hover:w-20 ${
                    slide.textColor === 'text-ivory' ? 'bg-ivory/40 group-hover:bg-gold-light' : 'bg-charcoal/30 group-hover:bg-gold'
                  }`} />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Minimal navigation dots — bottom left */}
      <div className="absolute bottom-10 left-6 md:left-10 z-10 flex items-center gap-2">
        <span className="text-[11px] font-accent tracking-wider text-warm-gray/60">
          {String(current + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-1.5">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`transition-all duration-700 rounded-full ${
                i === current ? 'w-8 h-[3px] bg-gold' : 'w-3 h-[3px] bg-warm-gray/30 hover:bg-warm-gray/60'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <span className="text-[11px] font-accent tracking-wider text-warm-gray/40">
          / {String(HERO_SLIDES.length).padStart(2, '0')}
        </span>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 right-6 md:right-10 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-accent tracking-[0.2em] uppercase text-warm-gray/40 [writing-mode:vertical-lr]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-warm-gray/20"
        />
      </motion.div>
    </section>
  );
}
