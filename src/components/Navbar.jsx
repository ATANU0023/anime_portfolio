import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const THEMES = [
  { id: 'blood', label: 'White & Crimson', color: '#dc0e3c' },
  { id: 'aged', label: 'Aged Parchment', color: '#932517' },
  { id: 'indigo', label: 'Cream & Indigo', color: '#1f3fae' },
  { id: 'moss', label: 'Sage & Moss', color: '#33603b' },
];

export default function Navbar({
  theme = 'blood',
  onChangeTheme,
  motionEnabled = true,
  onToggleMotion,
  onOpenCV,
}) {
  const [isStuck, setIsStuck] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsStuck(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { no: '02', name: 'Work', href: '#work' },
    { no: '03', name: 'Stack', href: '#stack' },
    { no: '04', name: 'About', href: '#about' },
    { no: '05', name: 'Experience', href: '#experience' },
    { no: '06', name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[70] h-[var(--bar-h)] px-[var(--gut)] flex items-center gap-6 border-b-2 transition-colors duration-200 ${
          isStuck
            ? 'bg-[var(--paper)] text-[var(--ink)] border-[var(--ink)]'
            : 'bg-transparent text-white border-transparent'
        }`}
      >
        {/* Brand */}
        <a href="#hero" className="group inline-flex items-center gap-3 mr-auto">
          <span
            className={`brand-mark-clip grid place-items-center w-9 h-9 display text-lg transition-colors duration-200 ${
              isStuck
                ? 'bg-[var(--ink)] text-[var(--paper)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on-accent)]'
                : 'bg-white text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-white'
            }`}
          >
            AP
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
            {PORTFOLIO_DATA.personal.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative inline-flex items-baseline gap-1.5 py-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em]"
            >
              <span className="text-[10px] opacity-65">{link.no}</span>
              <span>{link.name}</span>
              <span
                className={`absolute bottom-1 left-0 right-0 h-[2px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  isStuck ? 'bg-[var(--accent)]' : 'bg-white'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Tools: Theme Dots + Motion Toggle */}
        <div className="hidden sm:inline-flex items-center gap-4">
          <div className="inline-flex items-center gap-1" role="group" aria-label="Color palette">
            {THEMES.map((t) => {
              const pressed = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeTheme && onChangeTheme(t.id)}
                  aria-pressed={pressed}
                  aria-label={t.label}
                  title={t.label}
                  className="relative w-5 h-5 cursor-pointer group"
                >
                  <span
                    style={{ backgroundColor: t.color }}
                    className="absolute inset-1 rounded-full transition-transform duration-200 group-hover:scale-125"
                  />
                  {pressed && (
                    <span className="absolute inset-0 rounded-full ring-[1.5px] ring-current" />
                  )}
                </button>
              );
            })}
          </div>

          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionEnabled}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap cursor-pointer"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  motionEnabled
                    ? isStuck
                      ? 'bg-[var(--accent)] animate-pulse'
                      : 'bg-[#4ade80] animate-pulse'
                    : 'border border-current bg-transparent'
                }`}
              />
              <span>Motion {motionEnabled ? 'on' : 'off'}</span>
            </button>
          )}

          {onOpenCV && (
            <button
              type="button"
              onClick={onOpenCV}
              className={`border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                isStuck
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] hover:border-[var(--accent)]'
                  : 'border-white/80 bg-white/10 text-white hover:bg-white hover:text-[#0a0a0a]'
              }`}
            >
              CV ↗
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
        >
          <span className="w-5 h-2 border-y-2 border-current" />
          <span>Menu</span>
        </button>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[95] bg-[var(--ink)] text-[var(--paper)] p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-current/20 pb-4">
              <span className="label">Navigation // Vol. 01</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="label border border-current/30 px-3 py-1.5"
              >
                Close ✕
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline gap-4 display text-4xl hover:text-[var(--accent-hi)] transition-colors"
                >
                  <span className="font-mono text-sm opacity-60">{link.no}</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </nav>

            <div className="border-t border-current/20 pt-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeTheme && onChangeTheme(t.id)}
                    aria-label={t.label}
                    className={`w-6 h-6 rounded-full border-2 ${
                      theme === t.id ? 'border-white scale-110' : 'border-transparent opacity-70'
                    }`}
                    style={{ backgroundColor: t.color }}
                  />
                ))}
              </div>
              {onOpenCV && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCV();
                  }}
                  className="label border border-current/40 px-3 py-1.5"
                >
                  View CV ↗
                </button>
              )}
              {onToggleMotion && (
                <button
                  type="button"
                  onClick={onToggleMotion}
                  className="label"
                >
                  Motion: {motionEnabled ? 'On' : 'Off'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
