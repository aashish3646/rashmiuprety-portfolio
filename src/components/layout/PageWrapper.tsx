import { motion } from 'framer-motion';

import { pageVariants } from '@lib/motion';
import { cn } from '@utils/cn';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * PageWrapper
 * Wraps each page with Framer Motion page transition animation.
 * Offsets content below the fixed header via CSS variable.
 */
export default function PageWrapper({ children, className = '' }: PageWrapperProps) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={cn('header-offset', className)}
    >
      {children}
    </motion.div>
  );
}
