import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile, navLinks, socials } from '@/data/site';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-soft">
      <div className="page-shell py-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#top" className="text-sm font-semibold text-foreground">
              {profile.name}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Software engineer focused on backend systems, product delivery and data infrastructure.
            </p>
          </div>

          <nav aria-label="Footer portfolio" className="flex flex-wrap gap-x-5 gap-y-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle-foreground">
              © {year} {profile.name}
            </p>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle-foreground transition-colors hover:text-foreground"
              >
                {social.short}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 self-start text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:self-auto"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
