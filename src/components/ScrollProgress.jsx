import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'hero', label: '01 // INTRO' },
  { id: 'work', label: '02 // SELECTED WORK' },
  { id: 'stack', label: '03 // TECH STACK' },
  { id: 'about', label: '04 // ABOUT ME' },
  { id: 'experience', label: '05 // EXPERIENCE' },
  { id: 'contact', label: '06 // CONTACT' },
];

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0].label);

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveChapter(CHAPTERS[i].label);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 z-[80] h-[3px] bg-[var(--accent)]"
      />

      {/* Left Editorial Chapter Rail */}
      <div
        className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 pointer-events-none select-none mix-blend-difference text-white"
        aria-hidden="true"
      >
        <div className="relative h-28 w-[2px] bg-white/25 overflow-hidden">
          <motion.div
            style={{ scaleY, transformOrigin: '50% 0%' }}
            className="h-full w-full bg-white"
          />
        </div>
        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] [writing-mode:vertical-rl] rotate-180 opacity-80">
          {activeChapter}
        </span>
      </div>
    </>
  );
}
