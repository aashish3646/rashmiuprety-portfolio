import { forwardRef } from 'react';

import { motion } from 'framer-motion';

import { tapScale, transitions } from '@lib/motion';
import { cn } from '@utils/cn';

import type { ButtonSize, ButtonVariant } from '@/types/index';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  asChild?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--color-text-primary)',
    color: 'var(--color-text-inverse)',
    border: '1px solid var(--color-text-primary)',
  },
  secondary: {
    backgroundColor: 'var(--color-surface-raised)',
    color: 'var(--color-text-primary)',
    border: '1px solid var(--color-border)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-secondary)',
    border: 'none',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-primary)',
    border: '1px solid var(--color-border-accent)',
  },
  accent: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-text-inverse)',
    border: '1px solid var(--color-accent)',
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[0.7rem] font-medium tracking-[0.14em]',
  md: 'px-6 py-2.5 text-[0.75rem] font-medium tracking-[0.14em]',
  lg: 'px-8 py-3.5 text-xs font-semibold tracking-[0.16em]',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <motion.button
        ref={ref}
        whileTap={isDisabled ? undefined : tapScale}
        transition={transitions.fast}
        className={cn(
          'inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm',
          'uppercase transition-all duration-200 hover:opacity-90 active:opacity-95',
          'focus-visible:outline-2 focus-visible:outline-offset-2',
          isDisabled && 'cursor-not-allowed opacity-50',
          SIZE_CLASSES[size],
          className,
        )}
        style={{
          fontFamily: 'var(--font-sans)',
          ...VARIANT_STYLES[variant],
        }}
        disabled={isDisabled}
        aria-busy={isLoading}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {isLoading ? (
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-t-transparent"
            style={{ borderColor: 'currentColor' }}
            aria-hidden="true"
          />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
