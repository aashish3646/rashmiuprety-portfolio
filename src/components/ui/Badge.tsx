import { cn } from '@utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'surface' | 'outline' | 'subtle';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

const VARIANT_CLASSES = {
  gold: 'border border-accent/30 bg-accent/10 text-accent',
  surface: 'border border-border bg-surface text-text-secondary',
  outline: 'border border-border-subtle bg-transparent text-text-muted',
  subtle: 'bg-surface-raised text-text-secondary',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
};

/**
 * Badge — Small pill for role tags, categories, metadata, and years.
 */
export default function Badge({
  variant = 'surface',
  size = 'md',
  icon,
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-sans font-medium tracking-widest uppercase',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}
