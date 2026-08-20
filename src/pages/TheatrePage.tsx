import { motion } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Card, Container } from '@components/ui';
import { containerVariants, fadeUpVariants } from '@lib/motion';

import { portfolioData } from '@/data/portfolioData';

const { productions, featuredCharacters, images } = portfolioData;

const KADAM_INTRO = `Rashmi trained as part of Kadam Theatre's inaugural Pioneer Batch in Damak — a rigorous foundational programme covering voice modulation, stage presence, improvisation, ensemble work, set design, and stagecraft. Theatre is at the core of her artistic identity.`;

export default function TheatrePage() {
  return (
    <>
      <SEO
        title="Theatre"
        description="Rashmi Uprety's theatre work — Kadam Theatre Pioneer Batch, productions including Pratyansha, Malami, Taj Mahal Ka Tender, featured characters and performance approach."
        url="/theatre"
      />
      <PageWrapper>
        {/* ── HERO ── */}
        <section className="relative flex min-h-[55vh] lg:min-h-[65vh] flex-col justify-end bg-background overflow-hidden pb-10 pt-20 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <img
              src={images.stage}
              alt="Rashmi Uprety on stage"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(26,23,20,0.96) 0%, rgba(26,23,20,0.65) 50%, rgba(26,23,20,0.2) 100%)',
              }}
            />
          </motion.div>

          <div className="relative z-10 w-full">
            <Container>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="max-w-3xl space-y-4"
              >
                <motion.span
                  variants={fadeUpVariants}
                  className="block font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent"
                >
                  Stage Work
                </motion.span>
                <motion.h1
                  variants={fadeUpVariants}
                  className="font-serif font-light text-white"
                  style={{
                    fontSize: 'clamp(2.5rem, 6.5vw, 5rem)',
                    lineHeight: 1.05,
                    letterSpacing: '-0.025em',
                  }}
                >
                  Theatre
                </motion.h1>
                <motion.p
                  variants={fadeUpVariants}
                  className="max-w-2xl font-sans text-sm leading-relaxed text-white/90 sm:text-base md:text-lg"
                >
                  {KADAM_INTRO}
                </motion.p>
              </motion.div>
            </Container>
          </div>
        </section>

        {/* ── KADAM THEATRE HIGHLIGHT ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="editorial-grid">
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Training &amp; Institution
                  </span>
                </FadeUp>
              </div>

              <div className="editorial-grid__content max-w-3xl space-y-6">
                <FadeUp>
                  <Card
                    variant="default"
                    className="rounded-xl border border-border p-6 sm:p-8 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        Pioneer Batch
                      </span>
                      <span className="font-sans text-xs text-text-muted">Damak, Jhapa, Nepal</span>
                    </div>
                    <h2 className="font-serif text-2xl font-light text-text-primary sm:text-3xl">
                      Kadam Theatre
                    </h2>
                    <p className="font-sans text-sm leading-relaxed text-text-secondary sm:text-base">
                      Kadam Theatre is a prominent cultural and theatrical institution in eastern
                      Nepal, known for producing original Nepalese plays and training emerging stage
                      talent. As part of the inaugural Pioneer Batch, Rashmi underwent intensive
                      practical training across performance, voice modulation, improvisation, and
                      backend production.
                    </p>
                  </Card>
                </FadeUp>
              </div>
            </div>
          </Container>
        </section>

        <Container>
          <div className="border-t border-border" />
        </Container>

        {/* ── FEATURED CHARACTERS ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="editorial-grid">
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Key Roles
                  </span>
                </FadeUp>
              </div>

              <div className="editorial-grid__content max-w-3xl space-y-8">
                {featuredCharacters.map((char, idx) => (
                  <FadeUp key={char.characterName} delay={idx * 0.1}>
                    <div className="space-y-3 pb-8 border-b border-border last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl font-light text-text-primary sm:text-3xl">
                          {char.characterName} —{' '}
                          <em className="not-italic text-accent">{char.production}</em>
                        </h3>
                      </div>
                      {char.tags && char.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {char.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-sans text-xs uppercase tracking-[0.14em] text-accent font-medium"
                            >
                              {tag} &bull;
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="font-sans text-sm leading-relaxed text-text-secondary sm:text-base">
                        {char.description}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <Container>
          <div className="border-t border-border" />
        </Container>

        {/* ── ALL PRODUCTIONS ── */}
        <section className="section-padding bg-background-secondary">
          <Container>
            <div className="space-y-10 sm:space-y-12">
              <FadeUp>
                <div className="max-w-xl space-y-2">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Repertoire
                  </span>
                  <h2 className="font-serif text-3xl font-light tracking-tight text-text-primary sm:text-4xl">
                    Theatre Production History
                  </h2>
                </div>
              </FadeUp>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {productions.map((prod, idx) => (
                  <FadeUp key={prod.id} delay={idx * 0.08}>
                    <Card
                      variant="default"
                      className="flex h-full flex-col justify-between rounded-xl border border-border p-6 sm:p-8 space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-sans text-text-muted">
                          <span>{prod.venueOrFestival}</span>
                          {prod.location && <span>{prod.location}</span>}
                        </div>
                        <h3 className="font-serif text-2xl font-light text-text-primary">
                          {prod.title}
                        </h3>
                        <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                          {prod.role}
                        </p>
                        <p className="pt-2 font-sans text-sm leading-relaxed text-text-secondary">
                          {prod.description}
                        </p>
                      </div>
                    </Card>
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
