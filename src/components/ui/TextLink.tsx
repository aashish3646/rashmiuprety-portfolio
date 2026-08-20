import { forwardRef } from 'react';

import { Link } from 'react-router-dom';

import { cn } from '@utils/cn';

interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  active?: boolean;
  underlineClass?: string;
}

/**
 * TextLink — Editorial link component with thin underline hover state.
 */
const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  (
    { href, external = false, active = false, children, className, underlineClass, ...props },
    ref,
  ) => {
    const isExternal = external || href.startsWith('http://') || href.startsWith('https://');

    const content = (
      <span className="relative inline-flex items-center gap-1">
        {children}
        <span
          className={cn(
            'absolute -bottom-1 left-0 h-[1px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100',
            active ? 'scale-x-100 bg-accent' : 'bg-accent',
            underlineClass,
          )}
        />
        {isExternal && (
          <svg
            className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
            />
          </svg>
        )}
      </span>
    );

    if (isExternal) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'group inline-flex items-center text-xs tracking-widest uppercase transition-colors duration-300',
            active ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
            className,
          )}
          {...props}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        ref={ref}
        to={href}
        className={cn(
          'group inline-flex items-center text-xs tracking-widest uppercase transition-colors duration-300',
          active ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
          className,
        )}
        {...props}
      >
        {content}
      </Link>
    );
  },
);

TextLink.displayName = 'TextLink';
export default TextLink;
