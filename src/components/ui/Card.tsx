import { forwardRef } from 'react';

import { motion } from 'framer-motion';

import { hoverLift, transitions } from '@lib/motion';
import { cn } from '@utils/cn';

import type { CardVariant } from '@/types/index';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
}

const VARIANT_STYLES: Record<CardVariant, React.CSSProperties> = {
  default: {
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
  },
  elevated: {
    backgroundColor: 'var(--color-surface-raised)',
    border: '1px solid var(--color-border)',
    boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
  },
  bordered: {
    backgroundColor: 'transparent',
    border: '1px solid var(--color-border)',
  },
  glass: {
    backgroundColor: 'rgba(28, 28, 28, 0.7)',
    backdropFilter: 'blur(16px)',
    border: '1px solid var(--color-border)',
  },
};

/**
 * Card — flexible container component.
 * Supports 4 visual variants and optional hover lift animation.
 *
 * @example
 * <Card variant="glass" hoverable>
 *   <FilmPoster film={film} />
 * </Card>
 */
const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', hoverable = false, children, className, ...props }, ref) => {
    if (hoverable) {
      return (
        <motion.div
          ref={ref}
          whileHover={hoverLift}
          transition={transitions.base}
          className={cn('overflow-hidden', className)}
          style={VARIANT_STYLES[variant]}
          {...(props as React.ComponentProps<typeof motion.div>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn('overflow-hidden', className)}
        style={VARIANT_STYLES[variant]}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';
export default Card;
