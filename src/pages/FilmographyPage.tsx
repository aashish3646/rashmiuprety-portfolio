import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Card, Container, PageHeader, SectionHeader } from '@components/ui';

import { portfolioData } from '@/data/portfolioData';

/**
 * FilmographyPage / Theatre Productions
 * Displays plays, roles (Senapati, Jayamaya, etc.), international festivals, and street drama.
 */
export default function FilmographyPage() {
  const { productions, featuredCharacters } = portfolioData;

  return (
    <>
      <SEO
        title="Theatre & Performances — Rashmi Uprety"
        description="Explore the theatre productions, roles, street drama, and international performances of Rashmi Uprety."
        url="/filmography"
      />
      <PageWrapper>
        {/* HEADER */}
        <PageHeader
          centered
          eyebrow="Acting & Theatre Experience"
          title="Plays & Character Works"
          description="From commanding lead roles on national stages to international theatre festivals and social awareness street drama."
        />

        {/* FEATURED CHARACTERS SPOTLIGHT */}
        <section className="section-padding bg-surface border-b border-border">
          <Container>
            <div className="space-y-8 sm:space-y-10">
              <SectionHeader eyebrow="Character Explorations" title="Highlighted Roles" />

              <div className="grid gap-6 md:grid-cols-2">
                {featuredCharacters.map((char, idx) => (
                  <Card
                    key={idx}
                    variant="default"
                    className="rounded-xl border border-border bg-background p-6 sm:p-8 space-y-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {char.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-serif font-light text-text-primary">
                      {char.characterName}{' '}
                      <span className="text-sm font-normal text-text-muted">
                        in {char.production}
                      </span>
                    </h3>
                    <p className="text-sm font-sans leading-relaxed text-text-secondary">
                      {char.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* PRODUCTIONS LIST */}
        <section className="section-padding bg-background">
          <Container>
            <div className="space-y-8 sm:space-y-10">
              <SectionHeader eyebrow="Stage Credit History" title="Theatre Productions" />

              <div className="space-y-6">
                {productions.map((prod) => (
                  <Card
                    key={prod.id}
                    variant="default"
                    className="rounded-xl border border-border bg-surface p-6 sm:p-8 transition-all duration-300 hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-serif font-light text-text-primary">
                          {prod.title}
                        </h3>
                        {prod.isInternational && (
                          <span className="rounded-full bg-accent text-white px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                            International Showcase
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Role: {prod.role}
                      </p>
                      <p className="text-sm font-sans leading-relaxed text-text-secondary">
                        {prod.description}
                      </p>
                    </div>

                    <div className="text-left md:text-right border-t md:border-t-0 border-border pt-4 md:pt-0">
                      <p className="text-xs font-semibold text-text-primary">
                        {prod.venueOrFestival}
                      </p>
                      {prod.location && <p className="text-xs text-text-muted">{prod.location}</p>}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
