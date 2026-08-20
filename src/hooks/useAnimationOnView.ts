import { useEffect, useRef, useState } from 'react';

interface UseAnimationOnViewOptions {
  /** Trigger the animation once (default: true) */
  once?: boolean;
  /** Root margin for the intersection observer */
  rootMargin?: string;
  /** Threshold for the intersection observer */
  threshold?: number;
}

interface UseAnimationOnViewReturn<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  isInView: boolean;
  hasAnimated: boolean;
}

/**
 * Detects when an element enters the viewport.
 * Use with GSAP or Framer Motion (whichInView) to trigger entrance animations.
 *
 * @example
 * const { ref, isInView } = useAnimationOnView<HTMLDivElement>();
 * <motion.div ref={ref} animate={isInView ? 'visible' : 'hidden'} />
 */
export function useAnimationOnView<T extends HTMLElement = HTMLDivElement>({
  once = true,
  rootMargin = '0px 0px -80px 0px',
  threshold = 0.1,
}: UseAnimationOnViewOptions = {}): UseAnimationOnViewReturn<T> {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setHasAnimated(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, isInView, hasAnimated };
}
