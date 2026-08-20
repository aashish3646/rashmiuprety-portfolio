import { forwardRef } from 'react';

import { cn } from '@utils/cn';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  clean?: boolean; // if true, omits vertical padding
}

/**
 * Container — Standardized responsive layout container.
 * Max-width: 1280px (max-w-7xl)
 * Padding: px-6 (24px) on mobile, sm:px-8 (32px), lg:px-12 (48px) on desktop.
 */
const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ as: Component = 'div', clean: _clean = false, children, className, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12', className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Container.displayName = 'Container';

export default Container;
