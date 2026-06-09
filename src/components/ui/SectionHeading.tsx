'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/utils';

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  viewAllLink?: string;
  viewAllText?: string;
  align?: 'center' | 'left';
  className?: string;
  dark?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  viewAllLink,
  viewAllText = 'View All',
  align = 'center',
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'mb-10 md:mb-14',
        align === 'center' && 'text-center',
        className
      )}
    >
      {subtitle && (
        <span className={cn(
          'tag-premium block mb-3',
          dark ? 'text-gold-light' : 'text-gold'
        )}>
          {subtitle}
        </span>
      )}
      <div className={cn(
        'flex items-end justify-between gap-4',
        align === 'center' && 'justify-center'
      )}>
        <div>
          <h2 className={cn(
            'font-heading text-[1.75rem] md:text-[2.5rem] lg:text-[3rem] leading-[1.1] font-normal tracking-[-0.01em]',
            dark ? 'text-ivory' : 'text-soft-black'
          )}>
            {title}
          </h2>
          {align === 'center' && (
            <div className="divider-ornament mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
            </div>
          )}
        </div>
        {viewAllLink && align !== 'center' && (
          <Link
            href={viewAllLink}
            className="group font-accent text-[11px] tracking-[0.15em] uppercase text-gold hover:text-gold-dark transition-colors shrink-0 flex items-center gap-2"
          >
            {viewAllText}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
      {description && (
        <p className={cn(
          'mt-4 font-body text-[14px] md:text-[15px] max-w-xl leading-relaxed',
          align === 'center' && 'mx-auto',
          dark ? 'text-ivory/50' : 'text-warm-gray'
        )}>
          {description}
        </p>
      )}
      {viewAllLink && align === 'center' && (
        <Link
          href={viewAllLink}
          className="group inline-flex items-center gap-2 mt-5 font-accent text-[11px] tracking-[0.15em] uppercase text-gold hover:text-gold-dark transition-colors"
        >
          {viewAllText}
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1" />
        </Link>
      )}
    </motion.div>
  );
}
