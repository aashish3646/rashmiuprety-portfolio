import { createElement, forwardRef } from 'react';

import { cn } from '@utils/cn';

import type { TypographyVariant } from '@/types/index';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: React.ElementType;
  color?: 'primary' | 'secondary' | 'muted' | 'accent' | 'inverse';
}

const VARIANT_TAG: Record<TypographyVariant, React.ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  lead: 'p',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  overline: 'span',
  metadata: 'span',
  mono: 'code',
};

const VARIANT_STYLES: Record<TypographyVariant, React.CSSProperties> = {
  display: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
    fontWeight: 300,
    lineHeight: 0.95,
    letterSpacing: '-0.03em',
  },
  h1: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(2.75rem, 7vw, 5.5rem)',
    fontWeight: 300,
    lineHeight: 1.05,
    letterSpacing: '-0.02em',
  },
  h2: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(2rem, 5vw, 3.75rem)',
    fontWeight: 300,
    lineHeight: 1.1,
    letterSpacing: '-0.01em',
  },
  h3: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
    fontWeight: 400,
    lineHeight: 1.2,
  },
  h4: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.25rem, 2.5vw, 1.875rem)',
    fontWeight: 400,
    lineHeight: 1.3,
  },
  h5: { fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 },
  h6: { fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 600, lineHeight: 1.5 },
  lead: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
    fontWeight: 300,
    lineHeight: 1.8,
    color: 'var(--color-text-secondary)',
  },
  body: { fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 400, lineHeight: 1.7 },
  'body-sm': {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.875rem',
    fontWeight: 400,
    lineHeight: 1.6,
  },
  caption: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.75rem',
    fontWeight: 400,
    lineHeight: 1.5,
    color: 'var(--color-text-muted)',
  },
  overline: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
  },
  metadata: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.75rem',
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--color-accent)',
  },
  mono: { fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.6 },
};

const COLOR_VARS: Record<NonNullable<TypographyProps['color']>, string> = {
  primary: 'var(--color-text-primary)',
  secondary: 'var(--color-text-secondary)',
  muted: 'var(--color-text-muted)',
  accent: 'var(--color-accent)',
  inverse: 'var(--color-text-inverse)',
};

/**
 * Typography — type-safe, design-system-aware text component.
 *
 * @example
 * <Typography variant="h1">Rashmi Uprety</Typography>
 * <Typography variant="overline" color="accent">Actress</Typography>
 * <Typography variant="lead" color="secondary">Award-winning actress…</Typography>
 */
const Typography = forwardRef<HTMLElement, TypographyProps>(
  ({ variant = 'body', as, color = 'primary', children, className, style, ...props }, ref) => {
    const tag = as ?? VARIANT_TAG[variant];

    return createElement(
      tag,
      {
        ref,
        className: cn(className),
        style: {
          color: COLOR_VARS[color],
          ...VARIANT_STYLES[variant],
          ...style,
        },
        ...props,
      },
      children,
    );
  },
);

Typography.displayName = 'Typography';
export default Typography;
