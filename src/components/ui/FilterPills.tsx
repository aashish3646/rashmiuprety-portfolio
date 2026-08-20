import { cn } from '@utils/cn';

interface FilterPillsProps<T extends string> {
  options: { label: string; value: T }[];
  active: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * FilterPills — Shared pill-style filter tabs for gallery and work grids.
 */
export default function FilterPills<T extends string>({
  options,
  active,
  onChange,
  className,
}: FilterPillsProps<T>) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {options.map((option) => {
        const isActive = active === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'cursor-pointer rounded-full px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-300',
              isActive
                ? 'border border-accent bg-accent text-text-inverse'
                : 'border border-border bg-surface text-text-secondary hover:border-accent/40 hover:text-text-primary',
            )}
            style={{ letterSpacing: '0.16em' }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
