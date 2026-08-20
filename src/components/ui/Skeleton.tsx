import { cn } from '@utils/cn';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'card' | 'avatar' | 'rect';
}

/**
 * Skeleton — Minimal animated shimmer placeholder for loading states.
 */
export default function Skeleton({ variant = 'rect', className, ...props }: SkeletonProps) {
  const variantClasses = {
    text: 'h-4 w-full rounded',
    card: 'h-64 w-full rounded-2xl',
    avatar: 'h-12 w-12 rounded-full',
    rect: 'h-32 w-full rounded-xl',
  };

  return (
    <div
      className={cn('animate-pulse bg-surface-raised/80', variantClasses[variant], className)}
      {...props}
    />
  );
}
