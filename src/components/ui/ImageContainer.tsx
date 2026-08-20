import { useState, forwardRef } from 'react';

import { motion } from 'framer-motion';

import { cn } from '@utils/cn';

export type ImageAspectRatio =
  'square' | 'portrait' | 'editorial' | 'cinema' | 'landscape' | 'auto';

interface ImageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspectRatio?: ImageAspectRatio;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  hoverScale?: boolean;
  border?: boolean;
  caption?: string;
}

const ASPECT_RATIO_CLASSES: Record<ImageAspectRatio, string> = {
  square: 'aspect-[1/1]',
  portrait: 'aspect-[3/4]',
  editorial: 'aspect-[4/5]',
  cinema: 'aspect-[16/9]',
  landscape: 'aspect-[3/2]',
  auto: '',
};

/**
 * ImageContainer — Reusable photographic container with aspect ratio control,
 * blur loading state, thin borders, and optional hover zoom.
 */
const ImageContainer = forwardRef<HTMLDivElement, ImageContainerProps>(
  (
    {
      src,
      alt,
      aspectRatio = 'editorial',
      objectFit = 'cover',
      objectPosition = 'center',
      hoverScale = true,
      border = true,
      caption,
      className,
      ...props
    },
    ref,
  ) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
      <figure className="group flex flex-col space-y-2">
        <div
          ref={ref}
          className={cn(
            'relative overflow-hidden rounded-xl bg-surface transition-all duration-500',
            border && 'border border-border',
            ASPECT_RATIO_CLASSES[aspectRatio],
            className,
          )}
          {...props}
        >
          {/* Skeleton overlay before image load */}
          {!isLoaded && (
            <div className="absolute inset-0 animate-pulse bg-surface-raised" aria-hidden="true" />
          )}

          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={cn(
              'h-full w-full transition-all duration-700 ease-out',
              isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm',
              hoverScale && 'group-hover:scale-105',
            )}
            style={{
              objectFit,
              objectPosition,
            }}
          />

          {/* Subtly darkened bottom shadow gradient for contrast */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        {caption && (
          <figcaption className="text-xs text-text-muted font-sans tracking-wide">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  },
);

ImageContainer.displayName = 'ImageContainer';
export default ImageContainer;
