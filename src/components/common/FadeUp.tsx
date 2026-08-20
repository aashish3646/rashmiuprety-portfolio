import { motion } from 'framer-motion';

import { fadeUpVariants, transitions } from '@lib/motion';
import { cn } from '@utils/cn';

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * FadeUp — Reusable scroll-triggered entrance animation wrapper.
 */
export default function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeUpVariants}
      transition={{ ...transitions.base, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
