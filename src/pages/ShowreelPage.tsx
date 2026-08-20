import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Button, Card, Container, PageHeader, SectionHeader } from '@components/ui';
import { fadeUpVariants } from '@lib/motion';
import { ROUTES } from '@router/routes';

const HIGHLIGHTS = [
  {
    title: 'Theatre Performances',
    body: 'Stage excerpts from Pratyansha, Malami, and Taj Mahal Ka Tender — showcasing character range and physical presence.',
  },
  {
    title: 'Character Work',
    body: 'Close-up character studies — from the commanding Senapati in Pratyansha to subtle emotional work in ensemble roles.',
  },
  {
    title: 'International Stage',
    body: 'Footage from the Doksiri Festival, Jorhat (Assam, India) — representing Nepalese theatre on an international platform.',
  },
];

export default function ShowreelPage() {
  return (
    <>
      <SEO
        title="Showreel"
        description="Watch Rashmi Uprety's acting showreel — a curated selection of her most compelling theatre and screen performances."
        url="/showreel"
      />
      <PageWrapper>
        <PageHeader
          centered
          eyebrow="In Motion"
          title="Showreel"
          description="A curated selection of Rashmi Uprety's most compelling performances — from Kadam Theatre stage productions to character-driven screen work."
        />

        <section className="section-padding-sm bg-background">
          <Container>
            <FadeUp>
              <div className="mx-auto max-w-2xl space-y-8 text-center">
                <div className="flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-accent text-accent shadow-accent">
                    <svg
                      className="ml-1 h-7 w-7 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xl font-serif italic text-text-secondary">
                    Showreel currently in preparation.
                  </p>
                  <p className="mx-auto max-w-lg text-sm font-sans leading-relaxed text-text-muted">
                    Video highlights will be available here shortly. In the meantime, explore stage
                    work and get in touch for casting inquiries.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Link to={ROUTES.WORK}>
                    <Button variant="secondary" size="md">
                      View Stage Work
                    </Button>
                  </Link>
                  <Link to={ROUTES.CONTACT}>
                    <Button variant="primary" size="md">
                      Get in Touch
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeUp>
          </Container>
        </section>

        <section className="section-padding border-t border-border bg-background-secondary">
          <Container>
            <div className="space-y-12">
              <SectionHeader
                eyebrow="Highlights"
                title="What you'll see"
                align="center"
                className="mx-auto"
              />

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {HIGHLIGHTS.map((item, idx) => (
                  <FadeUp key={item.title} delay={idx * 0.08}>
                    <Card
                      variant="default"
                      hoverable
                      className="h-full space-y-3 rounded-xl border border-border p-6 sm:p-7"
                    >
                      <motion.h3
                        variants={fadeUpVariants}
                        className="text-lg font-serif font-light text-text-primary"
                      >
                        {item.title}
                      </motion.h3>
                      <p className="text-sm font-sans leading-relaxed text-text-secondary">
                        {item.body}
                      </p>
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
