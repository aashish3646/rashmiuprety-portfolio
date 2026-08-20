import { cn } from '@utils/cn';

interface ImageOverlayProps {
  type?: 'bottom' | 'full' | 'radial' | 'hover';
  children?: React.ReactNode;
  className?: string;
}

/**
 * ImageOverlay — Subtle cinematic dark overlay layer for photos and video frames.
 */
export default function ImageOverlay({ type = 'bottom', children, className }: ImageOverlayProps) {
  const overlayClasses = {
    bottom: 'bg-gradient-to-t from-background/90 via-background/40 to-transparent',
    full: 'bg-background/60 backdrop-blur-[2px]',
    radial:
      'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/40 to-background/90',
    hover:
      'bg-background/80 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity duration-300',
  };

  return (
    <div
      className={cn(
        'absolute inset-0 flex flex-col justify-end p-6 transition-all duration-300',
        overlayClasses[type],
        className,
      )}
    >
      {children}
    </div>
  );
}
