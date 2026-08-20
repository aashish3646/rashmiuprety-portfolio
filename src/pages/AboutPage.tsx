import { motion } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Card, Container } from '@components/ui';
import { containerVariants, fadeUpVariants } from '@lib/motion';

import { portfolioData } from '@/data/portfolioData';

const { personalInfo, images, experience, workshops } = portfolioData;

const SKILLS = {
  Acting: [
    'Screen & Stage Acting',
    'Character Development',
    'Dialogue Delivery',
    'Emotional Expression',
    'Improvisation',
    'Voice & Expression Modulation',
    'Body Language & Movement',
  ],
  'Theatre Practice': [
    'Theatre Performance',
    'Props Management',
    'Costume Coordination',
    'Set Design & Execution',
    'Production Support',
    'Stage Management Assistance',
  ],
  'Mentoring & Collaboration': [
    'Public Speaking',
    'Team Leadership & Teamwork',
    'Student Mentoring',
    'Workshop Facilitation',
  ],
};

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About"
        description="Rashmi Uprety is a Nepalese actor, theatre artist, and cultural practitioner trained through Kadam Theatre. Learn about her background, training, and artistic identity."
        url="/about"
      />
      <PageWrapper>
        {/* ── HERO PORTRAIT ── */}
        <section className="relative flex min-h-[65vh] lg:min-h-[75vh] flex-col justify-end bg-background overflow-hidden pb-10 pt-20 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-32">
          {/* Full-bleed portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <img
              src={images.portrait}
              alt="Rashmi Uprety — professional portrait"
              className="h-full w-full object-cover object-top"
            />
            {/* Gradient overlay — smooth vignette & heavy bottom gradient */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(26,23,20,0.96) 0%, rgba(26,23,20,0.65) 45%, rgba(26,23,20,0.2) 100%)',
              }}
            />
          </motion.div>

          {/* Hero text anchored to bottom */}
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
                  Actor &bull; Theatre Artist &bull; Cultural Practitioner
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
                  Rashmi
                  <br />
                  <em className="not-italic text-accent">Uprety</em>
                </motion.h1>
                <motion.p
                  variants={fadeUpVariants}
                  className="max-w-xl font-serif text-base italic leading-relaxed text-white/90 sm:text-lg"
                >
                  {personalInfo.tagline}
                </motion.p>
              </motion.div>
            </Container>
          </div>
        </section>

        {/* ── ABOUT THE ARTIST ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="editorial-grid">
              {/* Section label */}
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    About the Artist
                  </span>
                </FadeUp>
              </div>

              {/* Bio paragraphs */}
              <div className="editorial-grid__content max-w-3xl space-y-6">
                {personalInfo.bioParagraphs.map((para, idx) => (
                  <FadeUp key={idx} delay={idx * 0.1}>
                    <p className="font-sans text-base leading-relaxed text-text-secondary sm:text-lg">
                      {para}
                    </p>
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ── THIN DIVIDER ── */}
        <Container>
          <div className="border-t border-border" />
        </Container>

        {/* ── TRAINING & EDUCATION (editorial timeline) ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="editorial-grid">
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Training &amp; Education
                  </span>
                </FadeUp>
              </div>

              <div className="editorial-grid__content max-w-3xl space-y-0">
                {/* Timeline item 1 */}
                <FadeUp>
                  <div className="flex gap-6 py-8 border-b border-border sm:gap-8 sm:py-10">
                    <div className="pt-1.5 flex-shrink-0">
                      <div className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-light text-text-primary">
                        {personalInfo.theatreBackground.theatre}
                      </h3>
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                        {personalInfo.theatreBackground.batch}
                      </p>
                      <p className="font-sans text-xs text-text-muted">
                        {personalInfo.theatreBackground.location}
                      </p>
                      <p className="pt-2 font-sans text-sm leading-relaxed text-text-secondary sm:text-base">
                        {workshops[1].description}
                      </p>
                    </div>
                  </div>
                </FadeUp>

                {/* Timeline item 2 — Classical Dance */}
                <FadeUp delay={0.1}>
                  <div className="flex gap-6 py-8 border-b border-border sm:gap-8 sm:py-10">
                    <div className="pt-1.5 flex-shrink-0">
                      <div className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-light text-text-primary">
                        {workshops[0].title}
                      </h3>
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                        {workshops[0].organizer}
                      </p>
                      <p className="pt-2 font-sans text-sm leading-relaxed text-text-secondary sm:text-base">
                        {workshops[0].description}
                      </p>
                    </div>
                  </div>
                </FadeUp>

                {/* Timeline item 3 — Education */}
                <FadeUp delay={0.2}>
                  <div className="flex gap-6 py-8 sm:gap-8 sm:py-10">
                    <div className="pt-1.5 flex-shrink-0">
                      <div className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-light text-text-primary">
                        {personalInfo.education.degree}
                      </h3>
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                        {personalInfo.education.institution}
                      </p>
                      <p className="font-sans text-xs text-text-muted">
                        {personalInfo.education.university}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </Container>
        </section>

        {/* ── THIN DIVIDER ── */}
        <Container>
          <div className="border-t border-border" />
        </Container>

        {/* ── SKILLS ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="editorial-grid">
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Skills &amp; Practice
                  </span>
                </FadeUp>
              </div>

              <div className="editorial-grid__content grid gap-8 sm:grid-cols-3 sm:gap-10">
                {Object.entries(SKILLS).map(([groupName, items], gIdx) => (
                  <FadeUp key={groupName} delay={gIdx * 0.1}>
                    <div className="space-y-4">
                      <h3 className="border-b border-border pb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {groupName}
                      </h3>
                      <ul className="space-y-2.5">
                        {items.map((skill) => (
                          <li
                            key={skill}
                            className="font-sans text-sm leading-snug text-text-secondary"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ── ARTISTIC FOCUS ── */}
        <section className="section-padding border-t border-border bg-background-secondary">
          <Container>
            <div className="space-y-10 sm:space-y-12">
              <FadeUp>
                <div className="max-w-xl space-y-2">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Artistic Focus
                  </span>
                  <h2 className="font-serif text-3xl font-light tracking-tight text-text-primary sm:text-4xl">
                    What drives the work
                  </h2>
                </div>
              </FadeUp>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {personalInfo.actingFocus.map((focus, idx) => (
                  <FadeUp key={idx} delay={idx * 0.06}>
                    <Card variant="default" className="rounded-lg border border-border px-6 py-5">
                      <span className="font-serif text-base font-light text-text-primary">
                        {focus}
                      </span>
                    </Card>
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ── MENTORSHIP ── */}
        <section className="section-padding border-t border-border bg-background">
          <Container>
            <div className="editorial-grid">
              <div className="editorial-grid__label">
                <FadeUp>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Mentorship
                  </span>
                </FadeUp>
              </div>
              <div className="editorial-grid__content max-w-3xl">
                <FadeUp>
                  <Card
                    variant="default"
                    className="rounded-xl p-6 sm:p-10 space-y-4 border border-border"
                  >
                    <h3 className="font-serif text-2xl font-light text-text-primary">
                      {experience.mentorship.institution}
                    </h3>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {experience.mentorship.role}
                    </p>
                    <p className="font-sans text-sm leading-relaxed text-text-secondary sm:text-base">
                      {experience.mentorship.description}
                    </p>
                  </Card>
                </FadeUp>
              </div>
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
