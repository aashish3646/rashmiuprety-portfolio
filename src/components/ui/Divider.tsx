import { cn } from '@utils/cn';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'subtle' | 'accent' | 'default';
  label?: string;
  className?: string;
}

/**
 * Divider — Thin line divider component.
 */
export default function Divider({
  orientation = 'horizontal',
  variant = 'default',
  label,
  className,
}: DividerProps) {
  const borderColors = {
    subtle: 'border-border-subtle',
    default: 'border-border',
    accent: 'border-border-accent',
  };

  if (orientation === 'vertical') {
    return <div className={cn('h-full w-[1px] border-r', borderColors[variant], className)} />;
  }

  if (label) {
    return (
      <div className={cn('relative flex items-center justify-center my-8', className)}>
        <div className={cn('w-full border-t', borderColors[variant])} />
        <span className="absolute bg-background px-4 text-xs tracking-widest uppercase text-text-muted font-sans">
          {label}
        </span>
      </div>
    );
  }

  return <hr className={cn('w-full border-t my-8', borderColors[variant], className)} />;
}
