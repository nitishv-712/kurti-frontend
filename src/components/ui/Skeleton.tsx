import { cn } from '@/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'image' | 'card' | 'product';
}

export default function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  if (variant === 'product') {
    return (
      <div className="space-y-3">
        <div className={cn('skeleton aspect-product w-full rounded-xl', className)} />
        <div className="space-y-2 px-1">
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-5 w-3/4 rounded" />
          <div className="skeleton h-4 w-1/3 rounded" />
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('skeleton rounded-xl h-48 w-full', className)} />
    );
  }

  if (variant === 'image') {
    return (
      <div className={cn('skeleton aspect-square w-full rounded-xl', className)} />
    );
  }

  return <div className={cn('skeleton h-4 w-full rounded', className)} />;
}
