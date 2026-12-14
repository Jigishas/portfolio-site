import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

const SectionJourney = ({ label, links }) => (
  <nav
    aria-label={label}
    className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between"
  >
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle-foreground">
      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      Continue exploring
    </p>
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="group inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] px-3.5 text-[12px] font-medium text-muted-foreground transition-all duration-200 hover:border-white/20 hover:text-foreground"
        >
          {link.label}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  </nav>
);

export default SectionJourney;
