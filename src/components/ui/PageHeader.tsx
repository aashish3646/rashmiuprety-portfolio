import { motion } from 'framer-motion';

import Container from '@components/ui/Container';
import { fadeUpVariants, containerVariants } from '@lib/motion';
import { cn } from '@utils/cn';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

/**
 * PageHeader — Shared internal page header layout.
 * Sits below the fixed header (PageWrapper handles offset); no extra top padding.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn('page-header-band border-b border-border bg-background', className)}>
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className={cn('space-y-4', centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl')}
        >
          {eyebrow && (
            <motion.span
              variants={fadeUpVariants}
              className="block font-sans text-xs font-semibold uppercase tracking-widest text-accent"
              style={{ letterSpacing: '0.22em' }}
            >
              {eyebrow}
            </motion.span>
          )}

          <motion.h1
            variants={fadeUpVariants}
            className="font-serif font-light text-text-primary"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              variants={fadeUpVariants}
              className={cn(
                'max-w-2xl font-sans text-base leading-relaxed text-text-secondary sm:text-lg',
                centered && 'mx-auto',
              )}
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
