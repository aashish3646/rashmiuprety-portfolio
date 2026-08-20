import { useState } from 'react';

import { motion } from 'framer-motion';

import FadeUp from '@components/common/FadeUp';
import SEO from '@components/common/SEO';
import PageWrapper from '@components/layout/PageWrapper';
import { Button, Card, Container, PageHeader } from '@components/ui';

const AVAILABILITY = [
  'Feature Film & Short Film',
  'Theatre Productions',
  'Street & Community Performance',
  'Mentoring & Workshops',
  'Cultural & Festival Projects',
  'National & International Collaborations',
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Connect with Rashmi Uprety for film castings, theatre collaborations, workshops, and creative artistic projects."
        url="/contact"
      />
      <PageWrapper>
        {/* ── PAGE HEADER ── */}
        <PageHeader
          eyebrow="Get in Touch"
          title="Contact"
          description="I welcome enquiries from creative teams, filmmakers, and storytellers who are seeking a committed, versatile, and emotionally intelligent performer."
        />

        {/* ── MAIN CONTENT ── */}
        <section className="section-padding bg-background">
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: info column */}
              <div className="space-y-8 lg:col-span-5">
                {/* Availability */}
                <FadeUp>
                  <div className="space-y-4">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                      Available For
                    </span>
                    <ul className="space-y-3">
                      {AVAILABILITY.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                          <span className="font-sans text-sm text-text-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>

                {/* Location */}
                <FadeUp delay={0.1}>
                  <Card
                    variant="default"
                    className="space-y-3 rounded-xl border border-border p-6 sm:p-7"
                  >
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      Location &amp; Reach
                    </span>
                    <p className="font-sans text-sm leading-relaxed text-text-secondary">
                      Based in <strong className="text-text-primary">Nepal</strong>
                      <br />
                      Open for national and regional projects across South Asia.
                      <br />
                      Open to international opportunities where travel is feasible.
                    </p>
                  </Card>
                </FadeUp>

                {/* Training credential */}
                <FadeUp delay={0.15}>
                  <Card
                    variant="default"
                    className="space-y-2 rounded-xl border border-border p-6 sm:p-7"
                  >
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      Training
                    </span>
                    <p className="font-sans text-sm text-text-secondary">
                      Kadam Theatre — Pioneer Batch, Damak, Nepal
                    </p>
                  </Card>
                </FadeUp>
              </div>

              {/* Right: form column */}
              <div className="lg:col-span-7">
                <FadeUp delay={0.1}>
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card
                        variant="default"
                        className="space-y-4 rounded-xl border border-border p-8 text-center sm:p-12"
                      >
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent text-accent">
                          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M5 13l4 4L19 7"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <h2 className="font-serif text-2xl font-light text-text-primary">
                          Message received
                        </h2>
                        <p className="font-sans text-sm text-text-secondary">
                          Thank you for reaching out. I&apos;ll get back to you shortly.
                        </p>
                      </Card>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-6 rounded-xl border border-border bg-surface p-6 sm:p-10 shadow-xs"
                    >
                      <h2 className="font-serif text-xl font-light text-text-primary sm:text-2xl">
                        Collaboration Enquiry
                      </h2>
                      {/* Name */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-text-muted"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Enter your name"
                          className="w-full rounded-lg border border-border bg-background px-4 py-3 font-sans text-sm text-text-primary transition-all duration-200 focus:border-accent focus:outline-none"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-text-muted"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="name@example.com"
                          className="w-full rounded-lg border border-border bg-background px-4 py-3 font-sans text-sm text-text-primary transition-all duration-200 focus:border-accent focus:outline-none"
                        />
                      </div>

                      {/* Project type */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-project"
                          className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-text-muted"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-project"
                          className="w-full cursor-pointer rounded-lg border border-border bg-background px-4 py-3 font-sans text-sm text-text-primary focus:border-accent focus:outline-none"
                        >
                          <option>Film / Cinema Casting</option>
                          <option>Theatre Production</option>
                          <option>Street / Community Performance</option>
                          <option>Mentoring &amp; Workshop</option>
                          <option>Festival / Cultural Project</option>
                          <option>General Collaboration</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-message"
                          className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-text-muted"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          required
                          placeholder="Tell me about your project or script..."
                          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 font-sans text-sm text-text-primary transition-all duration-200 focus:border-accent focus:outline-none"
                        />
                      </div>

                      <Button type="submit" variant="accent" size="lg" className="w-full">
                        Send Message
                      </Button>
                    </form>
                  )}
                </FadeUp>
              </div>
            </div>
          </Container>
        </section>
      </PageWrapper>
    </>
  );
}
