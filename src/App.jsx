import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import GlobalAnimeBackdrop from './components/GlobalAnimeBackdrop';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuestLog from './components/QuestLog';
import JutsuTree from './components/JutsuTree';
import CharacterSheet from './components/CharacterSheet';
import StoryArc from './components/StoryArc';
import GuildHall from './components/GuildHall';
import Footer from './components/Footer';

export default function App() {
  const [toastMessage, setToastMessage] = useState(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [cvOpen, setCvOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ap-theme') || 'blood';
    }
    return 'blood';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ap-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!cvOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setCvOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cvOpen]);

  // Lenis buttery-smooth inertia scrolling
  useEffect(() => {
    if (!motionEnabled) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [motionEnabled]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2800);
  };

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <div className="relative min-h-screen bg-[var(--paper)] text-[var(--ink)]">
        {/* Subtle Paper Grain */}
        <GlobalAnimeBackdrop />

        {/* Left Chapter Progress Rail */}
        <ScrollProgress />

        {/* Editorial Topbar with 4 Theme Dots, Motion Toggle & CV */}
        <Navbar
          theme={theme}
          onChangeTheme={setTheme}
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((prev) => !prev)}
          onOpenCV={() => setCvOpen(true)}
        />

        {/* Editorial Volume Chapters */}
        <main>
          <Hero onOpenCV={() => setCvOpen(true)} />
          <QuestLog />
          <JutsuTree />
          <CharacterSheet />
          <StoryArc />
          <GuildHall showToast={showToast} onOpenCV={() => setCvOpen(true)} />
        </main>

        {/* Colophon Footer */}
        <Footer />

        {/* Clean Editorial Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed bottom-6 right-6 z-50 border-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider shadow-[4px_4px_0px_var(--accent)]"
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editorial CV / Resume Viewer Modal */}
        <AnimatePresence>
          {cvOpen && (
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
              onClick={() => setCvOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl h-[88vh] border-2 border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] flex flex-col shadow-[10px_10px_0px_var(--accent)]"
              >
                {/* Modal Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink)] bg-[var(--paper-2)] px-4 sm:px-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-[var(--ink)] text-[var(--paper)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                      RESUME // PDF
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      Atanu Pramanik — Curriculum Vitae
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <a
                      href="/assets/ATANU_PRAMANIK_CV.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[var(--ink)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
                    >
                      New Tab ↗
                    </a>
                    <a
                      href="/assets/ATANU_PRAMANIK_CV.pdf"
                      download="ATANU_PRAMANIK_CV.pdf"
                      className="bg-[var(--accent)] text-[var(--on-accent)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      Download ↓
                    </a>
                    <button
                      type="button"
                      onClick={() => setCvOpen(false)}
                      className="border border-[var(--ink)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors cursor-pointer"
                    >
                      ESC ✕
                    </button>
                  </div>
                </div>

                {/* Embedded PDF Preview */}
                <div className="flex-1 bg-zinc-900">
                  <iframe
                    src="/assets/ATANU_PRAMANIK_CV.pdf"
                    title="Atanu Pramanik CV"
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
