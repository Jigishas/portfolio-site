import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Quote, Mail } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SectionJourney from './SectionJourney';
import { Button } from './ui/button';
import { recommendations } from '@/data/recommendations';

/* ------------------------------------------------------------------ */
/*  Recommendation card                                               */
/* ------------------------------------------------------------------ */
const RecommendationCard = ({ rec, index }) => {
  const pdfUrl = `/Recommendations/${encodeURIComponent(rec.file)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group relative h-full overflow-hidden rounded-xl border border-border/40 bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md">
        {/* Top accent line */}
        <div className="h-0.5 w-full bg-gradient-to-r from-primary via-secondary to-accent" />

        {/* Card content */}
        <div className="relative flex flex-col h-full p-5">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Quote className="h-5 w-5" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-primary/10 text-primary border-primary/30">
              <FileText className="h-2.5 w-2.5" /> Letter
            </span>
          </div>

          <h3 className="text-xs font-bold leading-snug text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {rec.title}
          </h3>

          <p className="text-[11px] font-medium text-muted-foreground mb-2">{rec.issuer}</p>

          <p className="text-[13px] text-muted-foreground leading-relaxed mb-6 flex-1">
            {rec.description}
          </p>

          {/* Spacer */}
          <div className="flex-1" />

          <div className="flex flex-col sm:flex-row items-center gap-2 pt-3 border-t border-border/20">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-1 text-xs"
            >
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full sm:w-auto"
                aria-label={`Open recommendation letter from ${rec.issuer}`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open letter
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Section                                                      */
/* ------------------------------------------------------------------ */
const Recommendations = () => {
  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="relative overflow-hidden py-16"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full bg-secondary/[0.04] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(var(--foreground) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.3) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <p className="eyebrow justify-center">
            <span>Recommendations</span>
          </p>

          <h2
            id="recommendations-heading"
            className="mt-6 text-[1.7rem] font-bold leading-[1.14] tracking-[-0.02em] sm:text-4xl md:text-[2.6rem]"
          >
            What others say
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Letters of recommendation from people I&rsquo;ve worked with.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-0.5 w-20 rounded-full bg-gradient-to-r from-primary via-secondary to-accent" />
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-4">
          {recommendations.map((rec, index) => (
            <RecommendationCard key={rec.id} rec={rec} index={index} />
          ))}
        </div>

        <SectionJourney
          label="Continue from recommendations"
          links={[
            { href: '#about', label: 'About Joseph' },
            { href: '#contact', label: 'Get in touch' },
            { href: '#top', label: 'Back to the overview' },
          ]}
        />
      </div>
    </section>
  );
};

export default Recommendations;
