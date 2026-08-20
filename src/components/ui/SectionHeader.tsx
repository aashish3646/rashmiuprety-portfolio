import { motion } from 'framer-motion';

import { fadeUpVariants, transitions } from '@lib/motion';
import { cn } from '@utils/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  hasDivider?: boolean;
}

/**
 * SectionHeader — Cinematic section header with eyebrow badge, serif title, and description.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  hasDivider = false,
}: SectionHeaderProps) {
  const alignmentClass =
    align === 'center'
      ? 'text-center mx-auto items-center'
      : align === 'right'
        ? 'text-right ml-auto items-end'
        : 'text-left items-start';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={fadeUpVariants}
      transition={transitions.base}
      className={cn('flex flex-col space-y-3 max-w-3xl', alignmentClass, className)}
    >
      {eyebrow && (
        <span
          className="text-xs font-semibold tracking-widest uppercase text-accent font-sans"
          style={{ letterSpacing: '0.2em' }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className="font-serif font-light text-text-primary tracking-tight"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.75rem, 4.5vw, 3rem)',
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'max-w-2xl font-sans text-sm leading-relaxed text-text-secondary sm:text-base',
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto',
          )}
        >
          {subtitle}
        </p>
      )}

      {hasDivider && <div className="w-12 h-px bg-accent/40 rounded-full" />}
    </motion.div>
  );
}
