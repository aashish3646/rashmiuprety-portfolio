import { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Badge, Container, FilterPills, PageHeader } from '@components/ui';

import { portfolioData } from '@/data/portfolioData';

type GalleryCategory = 'all' | 'editorial' | 'film' | 'event' | 'personal';

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  all: 'All',
  editorial: 'Editorial',
  film: 'Film & Screen',
  event: 'Stage & Event',
  personal: 'Personal',
};

export default function GalleryPage() {
  const { images } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCaption, setSelectedCaption] = useState<string>('');

  const categories = Object.keys(CATEGORY_LABELS) as GalleryCategory[];

  const filterOptions = categories.map((cat) => ({
    label: CATEGORY_LABELS[cat],
    value: cat,
  }));

  const filtered =
    activeCategory === 'all'
      ? images.gallery
      : images.gallery.filter((img) => img.category === activeCategory);

  function openLightbox(src: string, caption: string) {
    setSelectedImage(src);
    setSelectedCaption(caption);
  }

  return (
    <>
      <SEO
        title="Gallery"
        description="Explore Rashmi Uprety's visual portfolio — portraits, theatre stills, editorial photography, and event highlights."
        url="/gallery"
      />
      <PageWrapper>
        <PageHeader
          eyebrow="Visual Portfolio"
          title="Gallery"
          description="Portraits, theatrical documentation, editorial photography, and performance stills."
        />

        <section className="section-padding-sm bg-background">
          <Container>
            <FilterPills
              options={filterOptions}
              active={activeCategory}
              onChange={setActiveCategory}
              className="mb-10 sm:mb-12"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6"
              >
                {filtered.map((img, idx) => (
                  <FadeUp key={img.id} delay={idx * 0.04}>
                    <button
                      type="button"
                      onClick={() => openLightbox(img.src, img.caption)}
                      className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-xl border border-border text-left shadow-xs transition-all duration-500 hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 sm:p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="space-y-2">
                          <Badge variant="gold" size="sm" className="bg-accent/20 text-accent">
                            {CATEGORY_LABELS[img.category as GalleryCategory] ?? img.category}
                          </Badge>
                          <p className="font-serif text-sm font-light text-white">{img.caption}</p>
                        </div>
                      </div>
                    </button>
                  </FadeUp>
                ))}
              </motion.div>
            </AnimatePresence>
          </Container>
        </section>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              role="button"
              tabIndex={0}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedImage(null)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === 'Escape') && setSelectedImage(null)}
              className="fixed inset-0 z-[var(--z-modal)] flex cursor-pointer items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage}
                  alt={selectedCaption}
                  className="max-h-[85vh] w-auto object-contain"
                />
                {selectedCaption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-6 py-4">
                    <p className="font-serif text-sm font-light text-white">{selectedCaption}</p>
                  </div>
                )}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/80 p-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-black"
                  aria-label="Close image"
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </PageWrapper>
    </>
  );
}
