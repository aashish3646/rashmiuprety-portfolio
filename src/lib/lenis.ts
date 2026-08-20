/**
 * Lenis Smooth Scroll Singleton
 * Creates and manages a single Lenis instance for the entire application.
 * Integrated with GSAP ticker for precise, synchronized scroll animations.
 */
import Lenis from 'lenis';

import { gsap } from './gsap';

let lenisInstance: Lenis | null = null;

/**
 * Initialize Lenis smooth scroll.
 * Should be called once in RootLayout on mount.
 */
export function initLenis(): Lenis {
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 2,
    infinite: false,
  });

  // Sync Lenis with GSAP ticker for perfect animation integration
  gsap.ticker.add((time: number) => {
    lenisInstance?.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

/**
 * Get the current Lenis instance (or null if not initialized).
 */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Destroy the Lenis instance and clean up.
 * Call on app unmount or route changes if needed.
 */
export function destroyLenis(): void {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

/**
 * Scroll to a target element or position.
 */
export function scrollTo(
  target: string | number | HTMLElement,
  options?: Record<string, unknown>,
): void {
  lenisInstance?.scrollTo(target as string, options);
}
