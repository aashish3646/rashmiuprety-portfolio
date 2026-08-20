import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  /** 'full' = app launch screen, 'page' = per-page suspense fallback */
  variant?: 'full' | 'page';
  isVisible?: boolean;
}

/**
 * LoadingScreen
 * - 'full': Full-screen curtain used on initial app load.
 * - 'page': Minimal inline spinner used while lazy page chunks load.
 */
export default function LoadingScreen({ variant = 'full', isVisible = true }: LoadingScreenProps) {
  if (variant === 'page') {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        aria-label="Loading page..."
        role="status"
      >
        <div className="flex flex-col items-center gap-6">
          {/* Spinning accent ring */}
          <div
            className="h-10 w-10 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: 'var(--color-accent)' }}
          />
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)' }}
          >
            Loading…
          </p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--color-background)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] } }}
          aria-label="Loading Rashmi Uprety's website"
          role="status"
        >
          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
            }}
            className="flex flex-col items-center gap-8"
          >
            <p
              className="text-6xl tracking-widest"
              style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}
            >
              R<span style={{ color: 'var(--color-accent)' }}>U</span>
            </p>

            {/* Progress bar */}
            <motion.div
              className="h-px"
              style={{ backgroundColor: 'var(--color-border)' }}
              initial={{ width: 0 }}
              animate={{
                width: 64,
                transition: { duration: 1.2, delay: 0.4, ease: [0.87, 0, 0.13, 1] },
              }}
            >
              <motion.div
                className="h-full"
                style={{ backgroundColor: 'var(--color-accent)' }}
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{
                  scaleX: 1,
                  transition: { duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] },
                }}
              />
            </motion.div>

            <p
              className="text-xs tracking-widest uppercase"
              style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)' }}
            >
              Rashmi Uprety
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
