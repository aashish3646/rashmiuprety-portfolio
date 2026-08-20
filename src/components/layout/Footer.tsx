import { Link } from 'react-router-dom';

import Container from '@components/ui/Container';
import { ROUTES } from '@router/routes';

const NAV_LINKS = [
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Work', href: ROUTES.WORK },
  { label: 'Theatre', href: ROUTES.THEATRE },
  { label: 'Gallery', href: ROUTES.GALLERY },
  { label: 'Awards', href: ROUTES.AWARDS },
  { label: 'Showreel', href: ROUTES.SHOWREEL },
  { label: 'Contact', href: ROUTES.CONTACT },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-background-secondary)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <Container className="py-14 sm:py-16 lg:py-20">
        {/* ─── Top block ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand col */}
          <div className="md:col-span-5 lg:col-span-6">
            <Link
              to={ROUTES.HOME}
              className="group inline-block outline-none"
              aria-label="Rashmi Uprety — Home"
            >
              <span
                className="font-serif text-2xl font-light leading-tight tracking-wide text-[var(--color-text-primary)] transition-opacity duration-200 group-hover:opacity-70 sm:text-3xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Rashmi <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Uprety</em>
              </span>
            </Link>

            {/* Tagline */}
            <p
              className="mt-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-accent)' }}
            >
              Actor&nbsp;&bull;&nbsp;Theatre Artist&nbsp;&bull;&nbsp;Cultural Practitioner
            </p>

            {/* Bio line */}
            <p
              className="mt-4 max-w-xs font-sans text-[0.82rem] leading-relaxed sm:max-w-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Actor and theatre practitioner trained at Kadam Theatre, Damak. Performing across
              national and international stages in Nepal and beyond.
            </p>
          </div>

          {/* Nav col */}
          <div className="md:col-span-7 lg:col-span-6">
            <p
              className="mb-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Pages
            </p>

            <nav
              className="grid grid-cols-2 gap-x-6 gap-y-0 sm:grid-cols-3"
              aria-label="Footer navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block py-[0.55rem] font-sans text-[0.75rem] font-medium uppercase tracking-[0.12em] transition-colors duration-200 hover:text-[var(--color-accent)]"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* ─── Divider ────────────────────────────────────────────── */}
        <div
          className="my-10"
          style={{ borderTop: '1px solid var(--color-border)' }}
          aria-hidden="true"
        />

        {/* ─── Bottom bar ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[0.72rem]" style={{ color: 'var(--color-text-muted)' }}>
            &copy; {year} Rashmi Uprety. All rights reserved.
          </p>
          <p className="font-sans text-[0.72rem]" style={{ color: 'var(--color-text-muted)' }}>
            Kathmandu &amp; Damak, Nepal
          </p>
        </div>
      </Container>
    </footer>
  );
}
