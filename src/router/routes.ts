/**
 * Route path constants
 * Single source of truth for all route paths.
 * Use these constants in <Link>, navigate(), and useMatch().
 */
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  WORK: '/work',
  FILMOGRAPHY: '/work',
  THEATRE: '/theatre',
  GALLERY: '/gallery',
  SHOWREEL: '/showreel',
  AWARDS: '/awards',
  CONTACT: '/contact',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
