import { Link } from 'react-router-dom';

import SEO from '@components/common/SEO';
import { Button } from '@components/ui';
import { ROUTES } from '@router/routes';

/**
 * NotFoundPage — 404
 * Does NOT use PageWrapper to avoid the standard layout offset.
 */
export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" noIndex />
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
        <p
          className="select-none text-[12rem] leading-none text-text-primary opacity-10 font-serif"
          aria-hidden="true"
        >
          404
        </p>

        <div className="relative z-10 -mt-12 flex flex-col items-center gap-6">
          <span
            className="text-xs font-sans font-semibold uppercase tracking-widest text-accent"
            style={{ letterSpacing: '0.2em' }}
          >
            Page Not Found
          </span>

          <h1 className="text-4xl font-serif font-light text-text-primary md:text-5xl">
            This scene doesn&apos;t exist
          </h1>

          <p className="max-w-sm text-base font-sans text-text-secondary">
            The page you&apos;re looking for has moved, been deleted, or never existed.
          </p>

          <Link to={ROUTES.HOME} className="mt-4">
            <Button
              variant="outline"
              size="md"
              className="border-accent text-accent hover:bg-accent-subtle"
            >
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
