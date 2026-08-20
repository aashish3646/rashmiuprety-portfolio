import { motion } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Badge, Card, Container, PageHeader } from '@components/ui';
import { containerVariants } from '@lib/motion';

import { portfolioData } from '@/data/portfolioData';

/**
 * AwardsPage / Recognition & Festivals
 */
export default function AwardsPage() {
  const { experience } = portfolioData;

  return (
    <>
      <SEO
        title="Festival & Recognition — Rashmi Uprety"
        description="International festival performance, awards, and artistic recognition of Rashmi Uprety."
        url="/awards"
      />
      <PageWrapper>
        <PageHeader
          centered
          eyebrow="Recognition & Exposure"
          title="Festival Highlights"
          description="Key international theatre festivals, film festival showcases, and community performance milestones."
        />

        <section className="section-padding bg-surface">
          <Container>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="mx-auto max-w-5xl space-y-6 sm:space-y-8"
            >
              {experience.festivalsAndInternational.map((item, idx) => (
                <FadeUp key={item.title} delay={idx * 0.08}>
                  <Card
                    variant="default"
                    hoverable
                    className="rounded-xl border border-border bg-background p-6 sm:p-8 space-y-3 shadow-xs transition-shadow duration-300 hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Badge variant="gold" size="sm">
                        {item.event}
                      </Badge>
                      <span className="text-xs text-text-muted font-sans">{item.location}</span>
                    </div>
                    <h3 className="text-2xl font-serif font-light text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm font-sans leading-relaxed text-text-secondary">
                      {item.significance}
                    </p>
                  </Card>
                </FadeUp>
              ))}
            </motion.div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
