import { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Badge, Card, Container, FilterPills, PageHeader, SectionHeader } from '@components/ui';

import { portfolioData } from '@/data/portfolioData';

const { productions, images } = portfolioData;

type Category = 'All' | 'Theatre' | 'Community';

const PRODUCTION_CATEGORIES: Record<string, Category> = {
  'prod-1': 'Theatre',
  'prod-2': 'Theatre',
  'prod-3': 'Theatre',
  'prod-4': 'Theatre',
  'prod-5': 'Community',
};

const PRODUCTION_IMAGES: Record<string, string> = {
  'prod-1': images.gallery[3].src,
  'prod-2': images.gallery[8].src,
  'prod-3': images.gallery[4].src,
  'prod-4': images.gallery[9].src,
  'prod-5': images.gallery[2].src,
};

const FILTER_TABS: { label: string; value: Category }[] = [
  { label: 'All', value: 'All' },
  { label: 'Theatre', value: 'Theatre' },
  { label: 'Community', value: 'Community' },
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');

  const filtered =
    activeFilter === 'All'
      ? productions
      : productions.filter((p) => PRODUCTION_CATEGORIES[p.id] === activeFilter);

  return (
    <>
      <SEO
        title="Selected Work"
        description="Theatre productions and performance work by Rashmi Uprety — including Pratyansha, Malami, Taj Mahal Ka Tender, Sathru, and community performance projects."
        url="/work"
      />
      <PageWrapper>
        <PageHeader
          eyebrow="Portfolio"
          title="Work"
          description="Selected stage and community performances across theatre, festival, and cultural contexts."
        />

        <section className="section-padding-sm bg-background">
          <Container>
            <FilterPills
              options={FILTER_TABS}
              active={activeFilter}
              onChange={setActiveFilter}
              className="mb-10 sm:mb-12"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-6 sm:gap-8 md:grid-cols-2"
              >
                {filtered.map((prod, idx) => (
                  <FadeUp key={prod.id} delay={idx * 0.07}>
                    <Card
                      variant="default"
                      hoverable
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden bg-surface-raised">
                        <img
                          src={PRODUCTION_IMAGES[prod.id]}
                          alt={`${prod.title} — ${prod.role}`}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <Badge variant="gold" size="sm">
                            {PRODUCTION_CATEGORIES[prod.id]}
                          </Badge>
                          {prod.isInternational && (
                            <Badge variant="gold" size="sm" className="bg-accent text-text-inverse">
                              International
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between space-y-3 p-6 sm:p-7">
                        <div className="space-y-2">
                          <h2 className="font-serif text-2xl font-light text-text-primary">
                            {prod.title}
                          </h2>
                          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                            {prod.role}
                          </p>
                          <p className="font-sans text-xs text-text-muted">
                            {prod.venueOrFestival}
                            {prod.location ? ` · ${prod.location}` : ''}
                          </p>
                        </div>
                        {prod.description && (
                          <p className="pt-2 font-sans text-sm leading-relaxed text-text-secondary">
                            {prod.description}
                          </p>
                        )}
                      </div>
                    </Card>
                  </FadeUp>
                ))}
              </motion.div>
            </AnimatePresence>
          </Container>
        </section>

        <section className="section-padding border-t border-border bg-background-secondary">
          <Container>
            <SectionHeader
              eyebrow="Festival & International"
              title="Beyond the stage"
              subtitle="International festival appearances and cross-cultural performance milestones."
              className="mb-10 sm:mb-12"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {portfolioData.experience.festivalsAndInternational.map((item, idx) => (
                <FadeUp key={item.title} delay={idx * 0.08}>
                  <Card
                    variant="default"
                    hoverable
                    className="h-full space-y-3 rounded-xl border border-border p-6 sm:p-7"
                  >
                    <h3 className="font-serif text-xl font-light text-text-primary">
                      {item.title}
                    </h3>
                    <Badge variant="gold" size="sm">
                      {item.event}
                    </Badge>
                    <p className="font-sans text-xs text-text-muted">{item.location}</p>
                    <p className="font-sans text-sm leading-relaxed text-text-secondary">
                      {item.significance}
                    </p>
                  </Card>
                </FadeUp>
              ))}
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
