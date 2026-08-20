import { Link } from 'react-router-dom';

import FadeUp from '@components/common/FadeUp';
import HeroPhotoSlider from '@components/common/HeroPhotoSlider';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Button, Container } from '@components/ui';
import { ROUTES } from '@router/routes';

import { portfolioData } from '@/data/portfolioData';

/* ── static data ─────────────────────────────────────────────────── */

const HIGHLIGHTS = [
  { value: 'Kadam Theatre', label: 'Pioneer Batch · Damak, Nepal' },
  { value: 'Doksiri Festival', label: 'Assam, India — International' },
  { value: 'KIMFF', label: 'Gotham Theatre Showcase' },
  { value: 'BBA', label: 'Tribhuvan University' },
];

const PRODUCTIONS = [
  {
    index: '01',
    role: 'Senapati',
    production: 'Pratyansha',
    venue: 'Kadam Theatre',
    tag: 'Strong Female Lead',
    body: 'A commanding military leader demanding physical authority, strategic poise, and emotional gravitas — her most emblematic warrior role.',
  },
  {
    index: '02',
    role: 'Lead Performer',
    production: 'Malami',
    venue: 'Jorhat, Assam · India',
    tag: 'International Stage',
    body: 'Represented Nepalese theatre at the Doksiri International Festival — a landmark in cross-border cultural storytelling.',
  },
];

/* ── component ───────────────────────────────────────────────────── */

export default function HomePage() {
  const { images } = portfolioData;

  return (
    <>
      <SEO
        title="Rashmi Uprety — Actor, Theatre Artist & Cultural Practitioner"
        description="Official portfolio of Rashmi Uprety — Actor, Theatre Artist, and Creative Force. Explore her performances, plays, and background."
        url="/"
        type="profile"
      />
      <PageWrapper>
        {/* ══════════════════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="relative flex min-h-[100svh] flex-col lg:flex-row"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          {/* Mobile-only: photo at top, full width, cinematic 4:5 crop */}
          <div
            className="relative w-full shrink-0 overflow-hidden lg:hidden"
            style={{ aspectRatio: '4/5' }}
          >
            <HeroPhotoSlider images={images.gallery} fill />
          </div>

          {/* ── Left: text block ────────────────────────────────────── */}
          <div
            className="
              flex flex-1 flex-col justify-center
              px-5 py-10
              sm:px-8 sm:py-14
              lg:w-[48%] lg:shrink-0 lg:py-16
              lg:pl-12 lg:pr-12 xl:pl-16 xl:pr-16
            "
          >
            <FadeUp>
              <div className="space-y-6 max-w-xl">
                {/* Eyebrow */}
                <p
                  className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Actor · Theatre Artist · Cultural Practitioner
                </p>

                {/* Name — headline */}
                <h1
                  className="font-serif font-light tracking-tight"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(3rem, 6.5vw, 5.5rem)',
                    lineHeight: 1.05,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  Rashmi
                  <br />
                  <em
                    style={{
                      fontStyle: 'italic',
                      fontWeight: 400,
                      color: 'var(--color-accent)',
                    }}
                  >
                    Uprety
                  </em>
                </h1>

                {/* Thin rule */}
                <div
                  className="w-12"
                  style={{ height: 1, backgroundColor: 'var(--color-border)' }}
                  aria-hidden="true"
                />

                {/* Bio — open prose, no card border */}
                <div
                  className="space-y-3 font-sans text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  <p>
                    Actress and theatre practitioner trained at Kadam Theatre&apos;s pioneer batch
                    in Damak, Nepal. Performing across national and international stages with a
                    focus on strong female characters, warrior roles, and emotionally layered
                    portrayals.
                  </p>
                  <p>Available for collaboration in stage, screen, and cultural productions.</p>
                </div>

                {/* CTAs */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link to={ROUTES.ABOUT}>
                    <Button variant="primary" size="md">
                      Biography
                    </Button>
                  </Link>
                  <Link to={ROUTES.THEATRE}>
                    <Button variant="outline" size="md">
                      Theatre Work
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* ── Right: full-height cinematic photo — desktop only ───── */}
          <div className="relative hidden flex-1 overflow-hidden lg:block">
            <HeroPhotoSlider images={images.gallery} fill />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            HIGHLIGHTS STRIP
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="border-y"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <Container clean>
            <div
              className="grid grid-cols-2 md:grid-cols-4"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {HIGHLIGHTS.map(({ value, label }, i) => (
                <FadeUp key={value} delay={i * 0.05}>
                  <div
                    className="px-6 py-9 sm:px-8 sm:py-10"
                    style={{
                      borderRight:
                        i < HIGHLIGHTS.length - 1 ? '1px solid var(--color-border)' : undefined,
                      borderBottom: i < 2 ? '1px solid var(--color-border)' : undefined,
                    }}
                  >
                    <p
                      className="font-serif font-light leading-snug"
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1rem, 2.2vw, 1.35rem)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {value}
                    </p>
                    <p
                      className="mt-1.5 font-sans text-[0.6rem] uppercase tracking-[0.18em]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {label}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </Container>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            SELECTED PRODUCTIONS — editorial list style
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-12 sm:py-16 lg:py-20"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          <Container>
            {/* Section head */}
            <div
              className="mb-8 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div>
                <p
                  className="mb-1.5 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Stage &amp; Screen
                </p>
                <h2
                  className="font-serif font-light leading-tight"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  Selected Productions
                </h2>
              </div>
              <Link
                to={ROUTES.WORK}
                className="shrink-0 font-sans text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-60"
                style={{ color: 'var(--color-accent)' }}
              >
                Full experience →
              </Link>
            </div>

            {/* Production rows */}
            <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {PRODUCTIONS.map((p, i) => (
                <FadeUp key={p.index} delay={i * 0.07}>
                  <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-8 sm:py-8">
                    {/* Index number */}
                    <div className="hidden sm:col-span-1 sm:flex sm:pt-1">
                      <span
                        className="font-mono text-[0.58rem] tabular-nums"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {p.index}
                      </span>
                    </div>

                    {/* Main info */}
                    <div className="sm:col-span-8">
                      <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span
                          className="font-serif font-light leading-none"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                            color: 'var(--color-text-primary)',
                          }}
                        >
                          {p.role}
                        </span>
                        <span
                          className="font-serif italic font-light"
                          style={{
                            fontSize: 'clamp(0.9rem, 1.8vw, 1.15rem)',
                            color: 'var(--color-text-muted)',
                          }}
                        >
                          in {p.production}
                        </span>
                      </div>
                      <p
                        className="max-w-lg font-sans text-[0.82rem] leading-[1.7]"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {p.body}
                      </p>
                    </div>

                    {/* Venue + tag */}
                    <div className="sm:col-span-3 sm:text-right">
                      <p
                        className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.16em]"
                        style={{ color: 'var(--color-accent)' }}
                      >
                        {p.tag}
                      </p>
                      <p
                        className="mt-1 font-sans text-[0.72rem]"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {p.venue}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </Container>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            GALLERY — asymmetric editorial grid
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="border-t py-12 sm:py-16 lg:py-20"
          style={{
            backgroundColor: 'var(--color-background-secondary)',
            borderColor: 'var(--color-border)',
          }}
        >
          <Container>
            {/* Section head */}
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="mb-1.5 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Visual Gallery
                </p>
                <h2
                  className="font-serif font-light leading-tight"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  Portraits &amp; Stage Stills
                </h2>
              </div>
              <Link
                to={ROUTES.GALLERY}
                className="shrink-0 font-sans text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-60"
                style={{ color: 'var(--color-accent)' }}
              >
                Full gallery →
              </Link>
            </div>

            {/* ── Mobile: 2-col equal grid ─────────────────────────── */}
            <div className="grid grid-cols-2 gap-2.5 md:hidden">
              {images.gallery.slice(0, 4).map((img, idx) => (
                <FadeUp key={img.id} delay={idx * 0.05}>
                  <div
                    className="group relative overflow-hidden"
                    style={{ aspectRatio: '3/4', borderRadius: 2 }}
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* ── Desktop: asymmetric editorial grid ───────────────── */}
            <div className="hidden md:flex md:h-[460px] lg:h-[520px] md:gap-3 lg:gap-4">
              {/* Large left portrait */}
              <FadeUp className="w-[38%] shrink-0">
                <div className="group relative h-full overflow-hidden" style={{ borderRadius: 2 }}>
                  <img
                    src={images.gallery[0].src}
                    alt={images.gallery[0].caption}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="eager"
                  />
                </div>
              </FadeUp>

              {/* Right: stacked 2×2 */}
              <div className="flex flex-1 flex-col gap-3 lg:gap-4">
                <div className="flex flex-1 gap-3 lg:gap-4">
                  <FadeUp delay={0.06} className="flex-1">
                    <div
                      className="group relative h-full overflow-hidden"
                      style={{ borderRadius: 2 }}
                    >
                      <img
                        src={images.gallery[1].src}
                        alt={images.gallery[1].caption}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                  </FadeUp>
                  <FadeUp delay={0.1} className="flex-1">
                    <div
                      className="group relative h-full overflow-hidden"
                      style={{ borderRadius: 2 }}
                    >
                      <img
                        src={images.gallery[2].src}
                        alt={images.gallery[2].caption}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                  </FadeUp>
                </div>
                <div className="flex flex-1 gap-3 lg:gap-4">
                  <FadeUp delay={0.12} className="flex-1">
                    <div
                      className="group relative h-full overflow-hidden"
                      style={{ borderRadius: 2 }}
                    >
                      <img
                        src={images.gallery[3].src}
                        alt={images.gallery[3].caption}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                  </FadeUp>
                  <FadeUp delay={0.15} className="flex-1">
                    <div
                      className="group relative h-full overflow-hidden"
                      style={{ borderRadius: 2 }}
                    >
                      <img
                        src={images.gallery[4]?.src ?? images.gallery[0].src}
                        alt={images.gallery[4]?.caption ?? ''}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                  </FadeUp>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
