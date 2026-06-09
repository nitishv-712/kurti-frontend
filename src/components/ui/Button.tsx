'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils';
import { type ReactNode, type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
}

const variants = {
  primary: 'bg-gold text-white hover:bg-gold-dark btn-gold-shine shadow-sm',
  secondary: 'bg-transparent border border-gold/60 text-gold hover:bg-gold hover:text-white hover:border-gold',
  ghost: 'bg-transparent text-charcoal hover:text-gold',
  dark: 'bg-soft-black text-ivory hover:bg-charcoal',
};

const sizes = {
  sm: 'px-5 py-2 text-[11px]',
  md: 'px-7 py-3 text-[12px]',
  lg: 'px-10 py-4 text-[13px]',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.015 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.985 }}
      className={cn(
        'font-accent font-medium tracking-[0.1em] uppercase rounded-sm transition-all duration-500 inline-flex items-center justify-center gap-2.5 cursor-pointer',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        (disabled || isLoading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || isLoading}
      {...(props as object)}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  );
}
