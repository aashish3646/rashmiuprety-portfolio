import { useState, useEffect, useRef } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';

import Container from '@components/ui/Container';
import { getLenis } from '@lib/lenis';
import { ROUTES } from '@router/routes';
import { cn } from '@utils/cn';

const NAV_ITEMS = [
  { number: '01', label: 'About', href: ROUTES.ABOUT },
  { number: '02', label: 'Work', href: ROUTES.WORK },
  { number: '03', label: 'Theatre', href: ROUTES.THEATRE },
  { number: '04', label: 'Gallery', href: ROUTES.GALLERY },
  { number: '05', label: 'Awards', href: ROUTES.AWARDS },
  { number: '06', label: 'Showreel', href: ROUTES.SHOWREEL },
  { number: '07', label: 'Contact', href: ROUTES.CONTACT },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      const timer = setTimeout(() => closeButtonRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* ─── Main header bar ───────────────────────────────────────── */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[var(--z-sticky)]',
          'transition-[background-color,border-color,box-shadow] duration-300 ease-out',
          isScrolled
            ? [
                'border-b',
                'bg-white/96',
                'backdrop-blur-md',
                'shadow-[0_1px_0_rgba(26,23,20,0.06)]',
              ].join(' ')
            : 'border-b border-transparent bg-white/80',
        )}
        style={{ height: 'var(--header-height)' }}
      >
        <Container className="flex h-full items-center justify-between">
          {/* ── Logo ── */}
          <Link
            to={ROUTES.HOME}
            className="group flex shrink-0 items-center py-1 outline-none"
            aria-label="Rashmi Uprety — Home"
          >
            <span
              className="font-serif text-[1.15rem] font-light leading-none tracking-wide text-[var(--color-text-primary)] transition-opacity duration-200 group-hover:opacity-70 sm:text-xl md:text-[1.3rem]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Rashmi{' '}
              <em
                className="not-italic"
                style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}
              >
                Uprety
              </em>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden items-center gap-5 lg:flex lg:gap-8" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'relative inline-block py-2',
                    'font-sans text-[0.7rem] font-medium uppercase tracking-[0.15em]',
                    'transition-colors duration-200',
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 bottom-[2px] h-px"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ── Mobile menu button ── */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center lg:hidden',
              'rounded-none outline-none',
              'font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em]',
              'text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-text-primary)]',
            )}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-haspopup="dialog"
          >
            Menu
          </button>
        </Container>
      </header>

      {/* ─── Fullscreen mobile overlay ─────────────────────────────── */}
      <AnimatePresence mode="wait">
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-[var(--z-overlay)] flex flex-col bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            {/* Overlay top bar */}
            <div
              className="flex shrink-0 items-center justify-between px-5 sm:px-8"
              style={{
                height: 'var(--header-height)',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <Link
                to={ROUTES.HOME}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-[1.05rem] font-light tracking-wide text-[var(--color-text-primary)] outline-none sm:text-xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Rashmi <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Uprety</em>
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center',
                  '-mr-1 outline-none',
                  'font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em]',
                  'text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-text-primary)]',
                )}
                aria-label="Close navigation menu"
              >
                Close
              </button>
            </div>

            {/* Nav items — vertically centred, scrollable on tiny screens */}
            <nav
              className="flex flex-1 flex-col justify-center overflow-y-auto px-5 py-6 sm:px-8"
              aria-label="Mobile navigation"
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <NavLink
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="group flex items-center gap-4 py-3 outline-none"
                      >
                        {/* Number */}
                        <span
                          className="w-7 shrink-0 font-sans text-[0.6rem] tabular-nums transition-colors duration-200"
                          style={{
                            color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
                          }}
                        >
                          {item.number}
                        </span>

                        {/* Label */}
                        <span
                          className="font-serif leading-none transition-colors duration-200"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.7rem, 6.5vw, 2.8rem)',
                            fontWeight: 300,
                            fontStyle: isActive ? 'italic' : 'normal',
                            color: isActive ? 'var(--color-accent)' : 'var(--color-text-primary)',
                          }}
                        >
                          {item.label}
                        </span>
                      </NavLink>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Overlay bottom bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="shrink-0 px-5 pb-6 pt-4 sm:px-8"
              style={{ borderTop: '1px solid var(--color-border)' }}
            >
              <p
                className="font-sans text-[0.65rem] uppercase tracking-[0.18em]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Actor&nbsp;&bull;&nbsp;Theatre Artist&nbsp;&bull;&nbsp;Cultural Practitioner
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
