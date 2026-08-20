import { HelmetProvider } from 'react-helmet-async';

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Providers
 * Central wrapper for all context providers.
 * Add new providers here (e.g., ThemeProvider, QueryClientProvider) without touching App.tsx.
 *
 * Order matters — providers are nested from outermost to innermost:
 * HelmetProvider → (future: QueryClient) → (future: ThemeProvider) → children
 */
export default function Providers({ children }: ProvidersProps) {
  return <HelmetProvider>{children}</HelmetProvider>;
}
