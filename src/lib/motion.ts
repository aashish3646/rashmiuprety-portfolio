/**
 * Framer Motion shared variants
 * Centralized animation presets used across components.
 * Keeps animation behaviour consistent and easy to update.
 */
import type { Variants } from 'framer-motion';

// ── Container variants (stagger children) ──────────────────────
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const containerVariantsSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

// ── Fade Up (the primary content reveal) ───────────────────────
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1], // expo.out
    },
  },
};

// ── Fade In ─────────────────────────────────────────────────────
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

// ── Fade Down ───────────────────────────────────────────────────
export const fadeDownVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Slide In from Left ──────────────────────────────────────────
export const slideInLeftVariants: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Slide In from Right ─────────────────────────────────────────
export const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Scale In ─────────────────────────────────────────────────────
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Page Transition ──────────────────────────────────────────────
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};

// ── Loading Screen ───────────────────────────────────────────────
export const loadingVariants: Variants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 1 },
  exit: {
    scaleY: 0,
    transition: { duration: 0.8, ease: [0.87, 0, 0.13, 1] },
  },
};

// ── Hover / Tap ──────────────────────────────────────────────────
export const tapScale = { scale: 0.97 };
export const hoverLift = { y: -4 };
export const hoverScale = { scale: 1.03 };

// ── Default transition presets ───────────────────────────────────
export const transitions = {
  fast: { duration: 0.15 },
  base: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  slow: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  springBouncy: { type: 'spring', stiffness: 400, damping: 20 },
} as const;
