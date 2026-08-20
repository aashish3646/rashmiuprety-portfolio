import { AppRouter } from '@router/index';

import Providers from './providers';

/**
 * App
 * Root application component.
 * Wraps the router with all global providers.
 */
export default function App() {
  return (
    <Providers>
      <AppRouter />
    </Providers>
  );
}
