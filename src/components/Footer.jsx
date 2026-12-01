import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="on-ink py-12 px-[var(--gut)]">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Colophon Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/20 pb-6">
          <div className="flex items-center gap-3">
            <span className="brand-mark-clip grid place-items-center w-9 h-9 bg-[var(--paper)] text-[var(--ink)] display text-lg">
              AP
            </span>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
                Volume 01 Complete
              </p>
              <p className="font-mono text-[11px] opacity-65">
                {PORTFOLIO_DATA.personal.name} · Backend &amp; AI Systems
              </p>
            </div>
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.16em] opacity-70">
            End of Volume 01
          </span>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs opacity-80">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name} · Editorial Portfolio
          </span>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-hi)] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-hi)] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={PORTFOLIO_DATA.personal.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-hi)] transition-colors"
            >
              X ↗
            </a>
            <a
              href={PORTFOLIO_DATA.personal.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-hi)] transition-colors"
            >
              Facebook ↗
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[var(--accent-hi)] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
