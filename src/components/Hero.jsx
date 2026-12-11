import React, { useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SakugaButton from './sakuga/SakugaButton';
import ParticleCloak from './ParticleCloak';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const DesktopPC3D = lazy(() => import('./DesktopPC3D'));

const MARQUEE_ITEMS = [
  'Node.js',
  'Express.js',
  'MongoDB',
  'TypeScript',
  'REST APIs',
  'AI Workflows',
  'React.js',
  'Next.js',
  'Docker',
  'PostgreSQL',
  'Hono.js',
  'NestJS',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero({ onOpenCV, onModelProgress, onModelLoaded }) {
  const heroRef = useRef(null);
  const [waveTick, setWaveTick] = useState(0);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax transforms
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const nameParts = PORTFOLIO_DATA.personal.name.split(' ');
  const firstName = nameParts[0] || 'ATANU';
  const lastName = nameParts.slice(1).join(' ') || 'PRAMANIK';

  return (
    <>
      <section
        ref={heroRef}
        id="hero"
        className="relative isolate min-h-[100svh] bg-[var(--accent)] text-white px-[var(--gut)] pt-[calc(var(--bar-h)+2.5rem)] pb-[clamp(3.5rem,7svh,5.5rem)] flex items-center overflow-hidden cursor-none"
      >
        {/* Interactive Particle Cloak Background (Parts on pointer, Lissajous drift at rest) */}
        <ParticleCloak hostRef={heroRef} />

        {/* Subtle Gradient-Clipped Editorial Watermark Revealed Beneath the Cloak */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none opacity-[0.14]"
          aria-hidden="true"
        >
          <div className="text-center px-6">
            <p className="display text-[clamp(3.5rem,11vw,9.5rem)] leading-none tracking-tight bg-gradient-to-r from-white via-white/80 to-white/30 bg-clip-text text-transparent">
              SYSTEM ARCHITECT
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/75 mt-2">
              DISTRIBUTED BACKENDS · AI WORKFLOWS · VOL. 01
            </p>
          </div>
        </div>

        {/* Light Radial Luminance Glow (Vibrant, Not Dark/Muddy) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 45%, rgba(255,255,255,0.14) 0%, transparent 52%), linear-gradient(125deg, rgba(10,10,10,0.22) 0%, transparent 55%, rgba(10,10,10,0.24) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Main 2-Column Hero Grid */}
        <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">

          {/* LEFT COLUMN: Display Typography, Lede, CTAs & Metadata */}
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-7 will-change-transform"
          >
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                CH. 01 // INTRODUCTION
              </span>
              <span className="hidden sm:inline-block w-8 h-[2px] bg-white" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/90">
                {PORTFOLIO_DATA.personal.title} · {PORTFOLIO_DATA.personal.location}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              onMouseEnter={() => setWaveTick((t) => t + 1)}
              className="display text-[clamp(4.25rem,11vw,9.25rem)] leading-[0.89] tracking-tight text-white select-none cursor-default"
            >
              <span className="block">
                {firstName.split('').map((ch, i) => (
                  <motion.span
                    key={`f-${i}-${waveTick}`}
                    className="inline-block"
                    initial={waveTick > 0 ? { y: 0, rotate: 0 } : false}
                    animate={
                      waveTick > 0
                        ? { y: [0, -10, 0], rotate: [0, -3, 0] }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{
                      duration: 0.42,
                      delay: i * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <span className="block outline-text-paper">
                {lastName.split('').map((ch, i) => (
                  <motion.span
                    key={`l-${i}-${waveTick}`}
                    className="inline-block"
                    initial={waveTick > 0 ? { y: 0, rotate: 0 } : false}
                    animate={
                      waveTick > 0
                        ? { y: [0, -10, 0], rotate: [0, 3, 0] }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: (firstName.length + i) * 0.032,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-sans text-[clamp(1.2rem,2vw,1.75rem)] font-medium leading-[1.28] text-white max-w-[32ch]"
            >
              {PORTFOLIO_DATA.personal.heroQuote}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a href="#work" className="inline-block">
                <SakugaButton size="md" variant="paper" soundType="slash">
                  View Selected Work →
                </SakugaButton>
              </a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-editorial btn-editorial--ghost-light"
              >
                <span>Start a Project</span>
              </motion.a>

              {onOpenCV && (
                <motion.button
                  type="button"
                  onClick={onOpenCV}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-editorial btn-editorial--ghost-light cursor-pointer"
                >
                  <span>Resume / CV ↗</span>
                </motion.button>
              )}
            </motion.div>

            <motion.dl
              variants={itemVariants}
              className="font-mono text-xs leading-relaxed text-white space-y-2 border-t border-white/30 pt-5 max-w-xl"
            >
              <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                <dt className="uppercase tracking-[0.12em] text-white/75 font-semibold">Guild</dt>
                <dd className="font-semibold">Backend Developer @ CBMO AI</dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                <dt className="uppercase tracking-[0.12em] text-white/75 font-semibold">Stack</dt>
                <dd className="font-semibold">Node.js · Express · MongoDB · AI Workflows</dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                <dt className="uppercase tracking-[0.12em] text-white/75 font-semibold">Status</dt>
                <dd className="font-semibold">Available for hire · 2+ Years Exp</dd>
              </div>
            </motion.dl>
          </motion.div>

          {/* RIGHT COLUMN: Rotating Mandala + Interactive 3D Editorial Volume Cover */}
          <motion.div
            style={{ y: rightCardY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center py-2 lg:-mr-10"
          >
            {/* Rotating Concentric Calligraphy Mandala Behind Card */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
              aria-hidden="true"
            >
              <motion.svg
                viewBox="0 0 400 400"
                className="w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] lg:w-[660px] lg:h-[660px] opacity-35"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, ease: 'linear', duration: 55 }}
              >
                <circle cx="200" cy="200" r="186" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="6 6" />
                <circle cx="200" cy="200" r="152" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="200" cy="200" r="118" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="10 5" />
                <defs>
                  <path id="heroRing1" d="M 200,200 m -164,0 a 164,164 0 1,1 328,0 a 164,164 0 1,1 -328,0" />
                  <path id="heroRing2" d="M 200,200 m -128,0 a 128,128 0 1,1 256,0 a 128,128 0 1,1 -256,0" />
                </defs>
                <text fill="white" fontSize="13" fontWeight="800" letterSpacing="5" className="font-jp">
                  <textPath href="#heroRing1">
                    領域展開 • 電脳無双 • 奥義開眼 • 限界突破 • 系統稼働 • 構造美 •
                  </textPath>
                </text>
                <text fill="white" fontSize="10" fontWeight="700" letterSpacing="6" className="font-mono">
                  <textPath href="#heroRing2">
                    NODE.JS • EXPRESS • MONGODB • AI WORKFLOWS • REST APIS •
                  </textPath>
                </text>
              </motion.svg>
            </div>

            {/* Interactive 3D Desktop PC Model */}
            <div className="relative z-10 w-full">
              <Suspense
                fallback={
                  <div className="h-[440px] sm:h-[560px] lg:h-[680px] flex items-center justify-center">
                    <span className="border border-white/40 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white">
                      Loading 3D Rig...
                    </span>
                  </div>
                }
              >
                <DesktopPC3D onProgress={onModelProgress} onLoaded={onModelLoaded} />
              </Suspense>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Crisscrossing Dual-Ribbon Editorial Marquee (Seamless Split Seam) */}
      <div
        className="relative z-20 py-9 sm:py-11 overflow-hidden select-none pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, var(--accent) 50%, var(--paper) 50%)',
        }}
      >
        {/* Back Dark Ribbon (angled up, scrolling right) */}
        <div className="w-[106%] -ml-[3%] -rotate-[1.6deg] bg-[#161513] text-[#f5f3ee] border-y-2 border-[var(--ink)] py-4 sm:py-5 shadow-md">
          <motion.div
            className="flex w-max items-center gap-7 whitespace-nowrap display text-2xl sm:text-3xl tracking-wide"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="flex items-center gap-7">
                <span>{item}</span>
                <span className="text-[var(--accent-hi)] text-sm">✦</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Front Paper Ribbon (angled down, scrolling left) */}
        <div className="w-[106%] -ml-[3%] -mt-9 sm:-mt-11 rotate-[1.6deg] bg-[var(--paper)] text-[var(--ink)] border-y-2 border-[var(--ink)] py-4 sm:py-5 shadow-md">
          <motion.div
            className="flex w-max items-center gap-7 whitespace-nowrap display text-2xl sm:text-3xl tracking-wide"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 26 }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="flex items-center gap-7">
                <span>{item}</span>
                <span className="text-[var(--accent)] text-sm">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
