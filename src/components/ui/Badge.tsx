import { cn } from '@/utils';

interface BadgeProps {
  variant?: 'sale' | 'new' | 'trending' | 'soldOut' | 'bestSeller';
  children: React.ReactNode;
  className?: string;
}

const badgeVariants = {
  sale: 'bg-rose text-white',
  new: 'bg-gold text-white',
  trending: 'bg-charcoal text-ivory',
  soldOut: 'bg-warm-gray text-white',
  bestSeller: 'bg-soft-black text-gold-light',
};

export default function Badge({ variant = 'new', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-accent font-medium uppercase tracking-wider',
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
