import { Component, type ErrorInfo, type ReactNode } from 'react';

import { Link } from 'react-router-dom';

import { ROUTES } from '@router/routes';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * ErrorBoundary
 * Catches uncaught React render errors and displays a graceful fallback.
 * Must be a class component — React does not support functional error boundaries yet.
 */
export default class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary] Caught error:', error, info.componentStack);
  }

  public render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        {/* Accent line */}
        <div className="mb-12 h-px w-16" style={{ backgroundColor: 'var(--color-accent)' }} />

        <p
          className="mb-4 text-xs tracking-widest uppercase"
          style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-sans)' }}
        >
          Unexpected Error
        </p>

        <h1
          className="mb-6 text-4xl md:text-5xl"
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}
        >
          Something went wrong
        </h1>

        <p
          className="mb-12 max-w-md text-base"
          style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}
        >
          We encountered an unexpected error. Please try refreshing the page, or return home.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-8 py-3 text-sm tracking-widest uppercase transition-opacity hover:opacity-80"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-text-inverse)',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.1em',
            }}
          >
            Try Again
          </button>
          <Link
            to={ROUTES.HOME}
            className="px-8 py-3 text-sm tracking-widest uppercase transition-opacity hover:opacity-80"
            style={{
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.1em',
            }}
          >
            Go Home
          </Link>
        </div>

        {import.meta.env.DEV && this.state.error && (
          <pre
            className="mt-12 max-w-lg overflow-auto rounded p-4 text-left text-xs"
            style={{
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-error)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {this.state.error.toString()}
          </pre>
        )}
      </div>
    );
  }
}
