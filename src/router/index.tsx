import { lazy, Suspense } from 'react';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import ErrorBoundary from '@components/common/ErrorBoundary';
import LoadingScreen from '@components/common/LoadingScreen';
import RootLayout from '@layouts/RootLayout';

import { ROUTES } from './routes';

// ── Lazy-loaded pages ────────────────────────────────────────────
const HomePage = lazy(() => import('@pages/HomePage'));
const AboutPage = lazy(() => import('@pages/AboutPage'));
const WorkPage = lazy(() => import('@pages/WorkPage'));
const TheatrePage = lazy(() => import('@pages/TheatrePage'));
const GalleryPage = lazy(() => import('@pages/GalleryPage'));
const ShowreelPage = lazy(() => import('@pages/ShowreelPage'));
const AwardsPage = lazy(() => import('@pages/AwardsPage'));
const ContactPage = lazy(() => import('@pages/ContactPage'));
const NotFoundPage = lazy(() => import('@pages/NotFoundPage'));

// ── Page suspense wrapper ─────────────────────────────────────────
function SuspensePage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingScreen variant="page" />}>{children}</Suspense>;
}

// ── Route tree ────────────────────────────────────────────────────
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: (
          <SuspensePage>
            <HomePage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.ABOUT,
        element: (
          <SuspensePage>
            <AboutPage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.WORK,
        element: (
          <SuspensePage>
            <WorkPage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.THEATRE,
        element: (
          <SuspensePage>
            <TheatrePage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.GALLERY,
        element: (
          <SuspensePage>
            <GalleryPage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.SHOWREEL,
        element: (
          <SuspensePage>
            <ShowreelPage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.AWARDS,
        element: (
          <SuspensePage>
            <AwardsPage />
          </SuspensePage>
        ),
      },
      {
        path: ROUTES.CONTACT,
        element: (
          <SuspensePage>
            <ContactPage />
          </SuspensePage>
        ),
      },
      {
        path: '*',
        element: (
          <SuspensePage>
            <NotFoundPage />
          </SuspensePage>
        ),
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
