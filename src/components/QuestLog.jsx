import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import SakugaButton from './sakuga/SakugaButton';
import { sakugaSound } from './sakuga/SakugaSound';
import ScrollReveal from './ScrollReveal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CASE_PIPELINE = {
  'cbmo-ai': [
    { step: '01', title: 'INGEST', desc: 'High-throughput REST API gateways validate campaign payloads & triggers' },
    { step: '02', title: 'ORCHESTRATE', desc: 'Asynchronous job queues & MongoDB aggregations process marketing workflows' },
    { step: '03', title: 'SCALE', desc: 'Fault-recovered microservices deliver 99.9% uptime under daily concurrency' },
  ],
  beeyouniq: [
    { step: '01', title: 'SYNTHESIZE', desc: 'Real-time AI content generation & interactive document versioning' },
    { step: '02', title: 'REFINE', desc: 'Rate-limited editorial APIs manage drafts, webhooks & release queues' },
    { step: '03', title: 'PUBLISH', desc: 'Automated multi-channel pipelines distribute across marketing platforms' },
  ],
  'job-hunt-mcp': [
    { step: '01', title: 'AUTH', desc: 'GitHub OAuth 2.1 & KV state issue per-user tokens for any MCP client' },
    { step: '02', title: 'ORCHESTRATE', desc: 'Adzuna job search & Groq LLM power resume & interview prep tools' },
    { step: '03', title: 'PERSIST', desc: 'Cloudflare D1 isolates saved job applications per authenticated user' },
  ],
  atenix: [
    { step: '01', title: 'EXTRACT', desc: 'Mozilla Readability parses active webpage DOM cleanly in real time' },
    { step: '02', title: 'QUERY', desc: 'Context-aware WXT extension streams hints & architectural guidance' },
    { step: '03', title: 'SYNC', desc: 'Supabase serverless backend persists user history across Edge & Chrome' },
  ],
  'price-app': [
    { step: '01', title: 'SCRAPE', desc: 'Resilient headless scrapers monitor e-commerce product pages 24/7' },
    { step: '02', title: 'TRACK', desc: 'Scheduled cron daemons detect drops & store historical MongoDB snapshots' },
    { step: '03', title: 'ALERT', desc: 'Transactional Nodemailer pipelines dispatch instant price-drop emails' },
  ],
  'house-price-prediction': [
    { step: '01', title: 'PREPROCESS', desc: 'Feature engineering & normalization on California housing datasets' },
    { step: '02', title: 'TRAIN', desc: 'Cross-validated Scikit-Learn linear regression valuation engine' },
    { step: '03', title: 'DEPLOY', desc: 'Dockerized inference runtime ensures reproducible predictions anywhere' },
  ],
};

export default function QuestLog() {
  const [activeCaseId, setActiveCaseId] = useState(null);
  const [wipeState, setWipeState] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [hoveredShelfId, setHoveredShelfId] = useState(null);
  const [shelfHovered, setShelfHovered] = useState(false);
  const [rowHovered, setRowHovered] = useState(false);

  const sectionRef = useRef(null);
  const rowsWrapRef = useRef(null);
  const shelfWrapRef = useRef(null);
  const wipeTimerRef = useRef([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headerX = useTransform(scrollYProgress, [0, 0.35], [-28, 0]);

  // Floating "CASE STUDY" cursor for the 2-col project cards
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const cardSpringX = useSpring(cardMouseX, { stiffness: 320, damping: 28 });
  const cardSpringY = useSpring(cardMouseY, { stiffness: 320, damping: 28 });

  // Floating "PULL" cursor for the 3D book shelf
  const shelfMouseX = useMotionValue(0);
  const shelfMouseY = useMotionValue(0);
  const shelfSpringX = useSpring(shelfMouseX, { stiffness: 320, damping: 28 });
  const shelfSpringY = useSpring(shelfMouseY, { stiffness: 320, damping: 28 });

  // Floating "OPEN" cursor for the bottom shelf rows
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28 });

  const projects = PORTFOLIO_DATA.projects;
  const activeIndex = projects.findIndex((p) => p.id === activeCaseId);
  const activeProject = activeIndex !== -1 ? projects[activeIndex] : null;
  const nextProject = activeIndex !== -1 ? projects[(activeIndex + 1) % projects.length] : null;
  const nextNum = activeIndex !== -1 ? String(((activeIndex + 1) % projects.length) + 1).padStart(2, '0') : '01';

  // Lock body scroll & support Escape key when full-page case study is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      const onKey = (e) => {
        if (e.key === 'Escape') setActiveCaseId(null);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [activeProject]);

  useEffect(() => {
    return () => {
      wipeTimerRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const openCaseStudy = (id) => {
    const idx = projects.findIndex((p) => p.id === id);
    const proj = projects[idx];
    if (!proj) return;

    wipeTimerRef.current.forEach((t) => clearTimeout(t));
    wipeTimerRef.current = [];

    sakugaSound.playImpact();
    setWipeState({
      num: String(idx + 1).padStart(2, '0'),
      title: proj.title,
      badge: proj.badge,
    });

    const t1 = setTimeout(() => {
      sakugaSound.playSlash();
      setActiveCaseId(id);
    }, 260);

    const t2 = setTimeout(() => {
      setWipeState(null);
    }, 640);

    wipeTimerRef.current = [t1, t2];
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardMouseX.set(e.clientX - rect.left - 38);
    cardMouseY.set(e.clientY - rect.top - 38);
  };

  const handleShelfMouseMove = (e) => {
    if (!shelfWrapRef.current) return;
    const rect = shelfWrapRef.current.getBoundingClientRect();
    shelfMouseX.set(e.clientX - rect.left - 32);
    shelfMouseY.set(e.clientY - rect.top - 32);
  };

  const handleRowsMouseMove = (e) => {
    if (!rowsWrapRef.current) return;
    const rect = rowsWrapRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - 34);
    mouseY.set(e.clientY - rect.top - 34);
  };

  return (
    <section ref={sectionRef} id="work" className="on-paper border-b-2 border-[var(--ink)] overflow-x-clip">
      {/* Main Selected Work Editorial Band */}
      <div className="mx-auto max-w-7xl px-[var(--gut)] py-20 sm:py-28">
        <ScrollReveal>
          <motion.div
            style={{ x: headerX }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-6"
          >
            <div className="space-y-2">
              <span className="label text-[var(--mute)] block">
                CH. 02 // Selected Work · Volume 01 Showcase
              </span>
              <h2 className="display text-[clamp(3rem,7.5vw,6rem)] leading-[0.9]">
                Selected Work
              </h2>
              <p className="max-w-md font-sans text-sm sm:text-base text-[var(--mute)] pt-1">
                Five engineered systems spanning enterprise AI marketing platforms, browser extensions, automated scrapers, and ML services.
              </p>
            </div>

            <div
              className="hidden md:block display text-[clamp(9.5rem,21vw,17.5rem)] leading-[0.8] select-none pointer-events-none"
              style={{
                WebkitTextStroke: '2px rgba(10,10,10,0.2)',
                color: 'transparent',
              }}
              aria-hidden="true"
            >
              02
            </div>
          </motion.div>
        </ScrollReveal>

        {/* ASYMMETRIC 12-COLUMN EDITORIAL CASE STUDY CARDS (7/5, 5/7 alternating) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {projects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isHovered = hoveredCardId === project.id;

            // Asymmetric column spans: alternating 7/5 and 5/7 rows (2 cards side by side)
            const isEvenRow = Math.floor(idx / 2) % 2 === 0;
            const isFirstInRow = idx % 2 === 0;
            const isLastOdd = idx === projects.length - 1 && projects.length % 2 === 1;
            const spanClass = isLastOdd
              ? 'lg:col-span-12'
              : isEvenRow
              ? isFirstInRow
                ? 'lg:col-span-7'
                : 'lg:col-span-5'
              : isFirstInRow
              ? 'lg:col-span-5'
              : 'lg:col-span-7';

            // Subtle manga-panel resting angle + hover tilt
            const restAngle = idx % 2 === 0 ? -0.45 : 0.45;
            const hoverAngle = idx % 2 === 0 ? -0.85 : 0.85;

            return (
              <motion.article
                key={project.id}
                id={`case-${project.id}`}
                initial={{ opacity: 0, y: 36, rotate: restAngle }}
                whileInView={{ opacity: 1, y: 0, rotate: restAngle }}
                viewport={{ once: false, amount: 0.08 }}
                whileHover={{ y: -5, rotate: hoverAngle }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => {
                  setHoveredCardId(project.id);
                  sakugaSound.playBlip();
                }}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setHoveredCardId(null)}
                onClick={() => openCaseStudy(project.id)}
                className={`${spanClass} group relative cursor-pointer border-2 border-[var(--ink)] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-250 overflow-hidden ${
                  isHovered
                    ? 'bg-[#161513] text-[#f5f3ee]'
                    : 'bg-[var(--paper)] text-[var(--ink)]'
                }`}
              >
                {/* Halftone Dot Accent Corner */}
                <div
                  className="pointer-events-none absolute top-0 right-0 w-44 h-44 opacity-[0.14]"
                  style={{
                    backgroundImage: 'radial-gradient(currentColor 1.25px, transparent 1.4px)',
                    backgroundSize: '6px 6px',
                  }}
                  aria-hidden="true"
                />

                {/* Floating Circular "CASE STUDY" Cursor Badge on Hovered Card */}
                {isHovered && (
                  <motion.div
                    style={{ x: cardSpringX, y: cardSpringY }}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="pointer-events-none hidden md:flex absolute top-0 left-0 z-30 items-center justify-center w-[76px] h-[76px] rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-mono text-[9px] font-bold uppercase tracking-widest text-center leading-tight shadow-lg"
                    aria-hidden="true"
                  >
                    CASE<br />STUDY
                  </motion.div>
                )}

                <div>
                  {/* Card Top Header: [01] Badge & Status */}
                  <div className="relative z-10 flex items-center justify-between mb-4">
                    <span
                      className={`px-2 py-0.5 font-mono text-xs font-bold ${
                        isHovered
                          ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'bg-[var(--ink)] text-[var(--paper)]'
                      }`}
                    >
                      {num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-75">
                      // {project.status}
                    </span>
                  </div>

                  {/* Giant Card Title */}
                  <h3 className="relative z-10 display text-4xl sm:text-5xl leading-[0.95] mb-5">
                    {project.title}
                  </h3>

                  {/* Editorial UI Preview Frame (Real Screenshot if provided, or App Mockup) */}
                  {project.previewImage ? (
                    <div
                      className={`relative border-2 mb-6 aspect-[16/9] overflow-hidden bg-[#0e0d14] ${
                        isHovered ? 'border-white/30' : 'border-[var(--ink)]'
                      }`}
                    >
                      <img
                        src={encodeURI(project.previewImage)}
                        alt={`${project.title} preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 border border-white/40 bg-black/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                        ↗ CASE STUDY
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`relative border-2 p-4 sm:p-5 mb-6 min-h-[220px] flex flex-col justify-between overflow-hidden ${
                        isHovered
                          ? 'border-white/25 bg-[#111214] text-white'
                          : 'border-[var(--ink)] bg-gradient-to-br from-[#16181d] via-[#1c2026] to-[#111215] text-white'
                      }`}
                    >
                    {/* Browser / App Top Chrome */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] text-white/60">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/30" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/15" />
                        <span className="ml-2 text-white/75 font-semibold uppercase">{project.id}.app</span>
                      </div>
                      <span>{project.year}</span>
                    </div>

                    {/* Visual App Mockup Body */}
                    <div className="my-4 grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-8 space-y-2">
                        <span className="inline-block bg-[var(--accent)] text-[var(--on-accent)] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest">
                          {project.badge}
                        </span>
                        <p className="serif italic text-xl sm:text-2xl text-white leading-tight">
                          {project.subtitle}
                        </p>
                        <div className="flex items-center gap-3 pt-1 font-mono text-[10px] text-white/70">
                          <span>● 99.9% SLA</span>
                          <span>// {project.tech[0]}</span>
                        </div>
                      </div>

                      {/* Mini Metric / Telemetry Panel */}
                      <div className="col-span-4 border border-white/15 bg-white/[0.05] p-2.5 space-y-2 font-mono">
                        <div className="text-[8px] uppercase tracking-widest text-white/50">
                          THROUGHPUT
                        </div>
                        <div className="display text-xl text-white leading-none">
                          {idx === 0 ? '10K+/s' : idx === 1 ? 'MULTI' : idx === 2 ? 'EDGE' : idx === 3 ? '24/7' : 'ML/R²'}
                        </div>
                        <div className="flex items-end gap-1 h-6 pt-1">
                          <span className="w-1.5 h-2 bg-white/30" />
                          <span className="w-1.5 h-4 bg-white/50" />
                          <span className="w-1.5 h-3 bg-white/40" />
                          <span className="w-1.5 h-6 bg-[var(--accent-hi)]" />
                          <span className="w-1.5 h-5 bg-white/70" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <span className="font-mono text-[10px] text-white/55 truncate pr-2">
                        {project.metrics}
                      </span>
                      <span className="shrink-0 border border-white/40 bg-black/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                        ↗ CASE STUDY
                      </span>
                    </div>
                  </div>
                  )}

                  {/* Architecture & Key Capabilities Copy (Matching Reference Screenshot) */}
                  <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-60 block mb-1">
                        ARCHITECTURE
                      </span>
                      <p className="opacity-85">{project.description}</p>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-60 block mb-1.5">
                        KEY CAPABILITIES
                      </span>
                      <ul className="space-y-1.5 text-xs opacity-80">
                        {project.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[var(--accent)] font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Outlined Tech Tags + Clean Editorial Links */}
                <div className="mt-6 pt-5 border-t border-current/15 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-current/25 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-wrap items-center gap-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]"
                  >
                    <button
                      type="button"
                      onClick={() => openCaseStudy(project.id)}
                      className="text-[var(--accent)] hover:underline underline-offset-4 cursor-pointer"
                    >
                      OPEN CASE STUDY →
                    </button>

                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        LIVE ↗
                      </a>
                    )}

                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      REPOSITORY ↗
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* ALSO ON THE SHELF — Interactive Book Spines + Hover-Inverted Rows with Floating OPEN Cursor */}
      <div className="on-paper-2 border-t-2 border-[var(--ink)] py-20 px-[var(--gut)]">
        <div className="mx-auto max-w-7xl">

          {/* Shelf Header + 3D Standing Book Spines */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b-2 border-[var(--ink)] pb-0">
            <div className="pb-8">
              <span className="label text-[var(--mute)]">Also On The Shelf</span>
              <h3 className="serif text-3xl sm:text-4xl mt-1 leading-tight">
                Every project as a<br />
                volume. <span className="italic">Pull one out.</span>
              </h3>
            </div>

            {/* Interactive 3D Standing Book Volumes on the Shelf (Closed at Rest, Pulls Out on Hover) */}
            <div
              ref={shelfWrapRef}
              onMouseMove={handleShelfMouseMove}
              onMouseEnter={() => setShelfHovered(true)}
              onMouseLeave={() => {
                setShelfHovered(false);
                setHoveredShelfId(null);
              }}
              className="relative flex items-end gap-0.5 overflow-visible pt-10 pr-6"
            >
              {/* Floating Circular "PULL" Cursor Badge */}
              <motion.div
                style={{
                  x: shelfSpringX,
                  y: shelfSpringY,
                  opacity: shelfHovered ? 1 : 0,
                  scale: shelfHovered ? 1 : 0.6,
                }}
                transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.18 } }}
                className="pointer-events-none hidden md:flex absolute z-40 top-0 left-0 items-center justify-center w-[64px] h-[64px] rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-mono text-[10px] font-bold uppercase tracking-widest shadow-lg"
                aria-hidden="true"
              >
                PULL
              </motion.div>

              {projects.map((p, idx) => {
                const num = String(idx + 1).padStart(2, '0');
                const isPulled = hoveredShelfId === p.id;
                const isLastLeaning = idx === projects.length - 1 && !isPulled;

                const spineStyles = [
                  'h-48 bg-[var(--paper)] text-[var(--ink)]',
                  'h-44 bg-[var(--accent)] text-[var(--on-accent)]',
                  'h-52 bg-[#161513] text-[#f5f3ee]',
                  'h-44 bg-[var(--paper-2)] text-[var(--ink)]',
                  'h-44 bg-[var(--paper)] text-[var(--ink)]',
                ];
                const pulledStyles = [
                  'bg-[var(--paper)] text-[var(--ink)]',
                  'bg-[var(--accent)] text-[var(--on-accent)]',
                  'bg-[#161513] text-[#f5f3ee]',
                  'bg-[var(--paper-2)] text-[var(--ink)]',
                  'bg-[var(--paper)] text-[var(--ink)]',
                ];
                const spineStyle = spineStyles[idx % spineStyles.length];
                const pulledStyle = pulledStyles[idx % pulledStyles.length];

                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    onMouseEnter={() => setHoveredShelfId(p.id)}
                    onClick={() => openCaseStudy(p.id)}
                    layout
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className={`relative flex items-end cursor-pointer select-none text-left ${
                      isPulled
                        ? 'z-30 mr-2 -translate-y-1'
                        : isLastLeaning
                        ? 'z-10 ml-6 hover:-translate-y-1'
                        : 'z-10 hover:-translate-y-1.5'
                    }`}
                  >
                    {isPulled ? (
                      /* 3D Pulled Volume: Spine on Left + Angled Front Cover on Right */
                      <div className="flex items-stretch drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)]">
                        {/* Book Spine */}
                        <div className={`w-7 sm:w-8 h-52 sm:h-56 border-2 border-[var(--ink)] ${pulledStyle} py-3 flex flex-col justify-between items-center skew-y-[-4deg] origin-right`}>
                          <span
                            className="font-mono text-[9px] font-bold uppercase tracking-widest whitespace-nowrap"
                            style={{ writingMode: 'vertical-rl' }}
                          >
                            {p.title}
                          </span>
                          <span className="font-mono text-[9px] font-bold opacity-75">
                            {num}
                          </span>
                        </div>

                        {/* Angled Front Cover */}
                        <div className={`w-36 sm:w-44 h-52 sm:h-56 border-2 border-l-0 border-[var(--ink)] ${pulledStyle} p-3.5 flex flex-col justify-between skew-y-[2deg] origin-left`}>
                          <div className="space-y-1.5">
                            <span className="font-mono text-[9px] uppercase tracking-widest opacity-70 block">
                              VOL. {num}
                            </span>
                            <h4 className="display text-xl sm:text-2xl leading-[0.94]">
                              {p.title}
                            </h4>
                            <p className="font-mono text-[9px] uppercase tracking-wider opacity-75 line-clamp-2 pt-1">
                              {p.tech.slice(0, 3).join(' · ')}
                            </p>
                          </div>

                          <span className="inline-flex items-center gap-1 self-start bg-[#0a0a0a] text-white px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider">
                            OPEN →
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Standing Closed Spine */
                      <div
                        className={`relative w-10 sm:w-11 border-2 border-b-0 border-[var(--ink)] py-3 flex flex-col justify-between items-center ${spineStyle} ${
                          isLastLeaning ? 'origin-bottom-left -rotate-[11deg] border-b-2' : ''
                        }`}
                      >
                        {isLastLeaning && (
                          <span className="pointer-events-none absolute inset-y-0 -left-2.5 w-2.5 border-l border-t border-b border-dashed border-[var(--ink)]/55 bg-[var(--paper-2)]/60" />
                        )}
                        <span
                          className="display text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap"
                          style={{ writingMode: 'vertical-rl' }}
                        >
                          {p.title}
                        </span>
                        <span className="font-mono text-[10px] font-bold opacity-75">
                          {num}
                        </span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Rows with Full-Row Inversion + Floating "OPEN" Circle Cursor */}
          <div
            ref={rowsWrapRef}
            onMouseMove={handleRowsMouseMove}
            onMouseEnter={() => setRowHovered(true)}
            onMouseLeave={() => {
              setRowHovered(false);
              setHoveredShelfId(null);
            }}
            className="relative divide-y-2 divide-[var(--ink)] border-b-2 border-[var(--ink)]"
          >
            {/* Floating Circular "OPEN" Cursor Badge */}
            <motion.div
              style={{
                x: springX,
                y: springY,
                opacity: rowHovered ? 1 : 0,
                scale: rowHovered ? 1 : 0.6,
              }}
              transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.18 } }}
              className="pointer-events-none hidden md:flex absolute z-30 top-0 left-0 items-center justify-center w-[68px] h-[68px] rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-mono text-[10px] font-bold uppercase tracking-widest shadow-lg"
              aria-hidden="true"
            >
              OPEN
            </motion.div>

            {projects.map((p, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const isActive = hoveredShelfId === p.id;

              return (
                <button
                  key={p.id}
                  type="button"
                  onMouseEnter={() => setHoveredShelfId(p.id)}
                  onClick={() => openCaseStudy(p.id)}
                  className={`w-full text-left group grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-4 sm:px-6 py-6 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#161513] text-[#f5f3ee]'
                      : 'bg-transparent text-[var(--ink)] hover:bg-[#161513] hover:text-[#f5f3ee]'
                  }`}
                >
                  <div className="md:col-span-1 font-mono text-xs opacity-65">
                    {num}
                  </div>

                  <div className="md:col-span-4">
                    <h4 className="display text-2xl sm:text-3xl leading-none">
                      {p.title}
                    </h4>
                  </div>

                  <div className="md:col-span-4">
                    <p className="font-sans text-xs sm:text-sm opacity-80 line-clamp-2">
                      {p.subtitle} — {p.metrics}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 font-mono text-[11px] uppercase tracking-wider opacity-75">
                    <span className="truncate">{p.tech.slice(0, 3).join(' · ')}</span>
                    <span className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* FULL-PAGE EDITORIAL CASE STUDY MODAL (Matching Images 3, 4 & 5) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key={activeProject.id}
            data-lenis-prevent
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-[var(--paper)] text-[var(--ink)]"
          >
            {/* Top Navigation Bar inside Case Study */}
            <div className="sticky top-0 z-30 border-b-2 border-[var(--ink)] bg-[var(--paper)] px-[var(--gut)] py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  sakugaSound.playBlip();
                  setActiveCaseId(null);
                }}
                className="font-mono text-xs font-bold uppercase tracking-[0.14em] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                ← ALL WORK
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--mute)] hidden sm:inline">
                CASE STUDY // {activeProject.title}
              </span>

              <button
                type="button"
                onClick={() => setActiveCaseId(null)}
                className="font-mono text-xs font-bold uppercase tracking-[0.14em] border border-[var(--ink)] px-3 py-1 hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors cursor-pointer"
              >
                ESC ✕
              </button>
            </div>

            {/* Case Study Hero Header (Image 3) */}
            <div className="mx-auto max-w-7xl px-[var(--gut)] py-14 sm:py-20">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b-2 border-[var(--ink)]">
                <div className="space-y-4 max-w-3xl">
                  <span className="label text-[var(--mute)] block">
                    CH. 02.{String(activeIndex + 1).padStart(2, '0')} // {activeProject.category}
                  </span>
                  <h2 className="display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.9]">
                    {activeProject.title}
                  </h2>
                  <p className="serif italic text-2xl sm:text-3xl text-[var(--mute)] leading-snug">
                    {activeProject.subtitle}
                  </p>
                </div>

                {/* Giant Outlined Index */}
                <div
                  className="hidden md:block display text-[clamp(7rem,16vw,13rem)] leading-none select-none pointer-events-none"
                  style={{
                    WebkitTextStroke: '2px rgba(10,10,10,0.2)',
                    color: 'transparent',
                  }}
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </div>
              </div>

              {/* 4-Column Metadata Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-b-2 border-[var(--ink)] font-mono text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--mute)] block mb-1">
                    ROLE
                  </span>
                  <span className="font-bold">{activeProject.badge}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--mute)] block mb-1">
                    STATUS
                  </span>
                  <span className="tag tag--accent">{activeProject.status}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--mute)] block mb-1">
                    CORE STACK
                  </span>
                  <span className="font-bold">{activeProject.tech.slice(0, 3).join(' · ')}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--mute)] block mb-1">
                    LINKS
                  </span>
                  <div className="flex items-center gap-4">
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[var(--accent)] decoration-2 underline-offset-4 font-bold hover:text-[var(--accent)]"
                    >
                      Source ↗
                    </a>
                    {activeProject.links.live && (
                      <a
                        href={activeProject.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--accent)] decoration-2 underline-offset-4 font-bold hover:text-[var(--accent)]"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Overview & Visual Preview */}
              <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className={`${activeProject.previewImage ? 'lg:col-span-5' : 'lg:col-span-9'} space-y-3`}>
                  <span className="label text-[var(--accent)] block">Overview &amp; Metrics</span>
                  <p className="font-sans text-base sm:text-lg leading-relaxed">
                    {activeProject.description}
                  </p>
                  <p className="font-mono text-xs text-[var(--mute)] pt-1">
                    Telemetry: {activeProject.metrics}
                  </p>
                </div>

                {activeProject.previewImage && (
                  <div className="lg:col-span-7 border-2 border-[var(--ink)] bg-[#0e0d14] shadow-[8px_8px_0px_var(--accent)] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/15 bg-[#161513] px-3 py-2 font-mono text-[10px] text-white/60">
                      <span>PREVIEW // {activeProject.title.toUpperCase()}</span>
                      <span>{activeProject.year}</span>
                    </div>
                    <img
                      src={encodeURI(activeProject.previewImage)}
                      alt={`${activeProject.title} interface`}
                      className="w-full aspect-[16/9] object-cover object-top"
                    />
                  </div>
                )}
              </div>

              {/* SYSTEM ARCHITECTURE 3-Step Flow (Image 4) */}
              <div className="py-10 border-t-2 border-[var(--ink)]">
                <h3 className="display text-4xl sm:text-6xl leading-[0.92] mb-8">
                  System<br />Architecture
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(CASE_PIPELINE[activeProject.id] || CASE_PIPELINE['cbmo-ai']).map((step) => (
                    <div
                      key={step.step}
                      className="border-2 border-[var(--ink)] bg-[var(--paper-2)] p-6 space-y-3"
                    >
                      <span className="bg-[var(--ink)] text-[var(--paper)] px-2 py-0.5 font-mono text-xs font-bold inline-block">
                        {step.step}
                      </span>
                      <h4 className="display text-2xl sm:text-3xl">{step.title}</h4>
                      <p className="font-sans text-xs sm:text-sm text-[var(--mute)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Capabilities */}
              <div className="py-10 border-t-2 border-[var(--ink)]">
                <span className="label text-[var(--accent)] block mb-4">Key Capabilities</span>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeProject.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="border-l-2 border-[var(--accent)] bg-[var(--paper-2)] p-4 font-sans text-sm leading-relaxed"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accent Reliability Band (Image 5) */}
            <div className="on-accent border-y-2 border-[var(--ink)] px-[var(--gut)] py-16">
              <div className="mx-auto max-w-7xl space-y-8">
                <h3 className="display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.94] max-w-4xl">
                  Engineered for real-world operations &amp; reliability.
                </h3>

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t border-white/30 pt-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-80 block mb-2">
                      BUILT WITH
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-[#0a0a0a] text-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.links.live && (
                      <a
                        href={activeProject.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial"
                      >
                        Live Site ↗
                      </a>
                    )}
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-editorial--ghost-light"
                    >
                      Read The Code ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveCaseId(null)}
                      className="btn-editorial btn-editorial--ghost-light"
                    >
                      All Projects
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Chapter Footer Band (Image 5) */}
            {nextProject && (
              <div className="on-ink px-[var(--gut)] py-14">
                <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(nextProject.id)}
                    className="text-left group cursor-pointer"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-hi)] block mb-2">
                      NEXT CHAPTER — 02.{nextNum}
                    </span>
                    <span
                      className="display text-[clamp(2.75rem,7vw,5.5rem)] leading-none block group-hover:translate-x-2 transition-transform"
                      style={{
                        WebkitTextStroke: '1.5px #ffffff',
                        color: 'transparent',
                      }}
                    >
                      {nextProject.title}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openCaseStudy(nextProject.id)}
                    className="w-28 h-36 border-2 border-white/40 bg-[var(--accent)] text-[var(--on-accent)] p-3 flex flex-col justify-between text-left hover:-translate-y-1 transition-transform cursor-pointer shrink-0"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest opacity-80">
                      VOL. {nextNum}
                    </span>
                    <span className="display text-xl leading-none">{nextProject.title}</span>
                    <span className="font-mono text-[9px] font-bold">OPEN →</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* SPORTS BROADCAST-STYLE DIAGONAL WIPE TRANSITION */}
      <AnimatePresence>
        {wipeState && (
          <div
            className="fixed inset-0 z-[130] pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            {/* Leading Accent Slash */}
            <motion.div
              initial={{ x: '-125%' }}
              animate={{ x: ['-125%', '0%', '125%'] }}
              transition={{ duration: 0.62, times: [0, 0.42, 1], ease: [0.76, 0, 0.24, 1] }}
              style={{ skewX: '-14deg' }}
              className="absolute -inset-y-10 -inset-x-24 bg-[var(--accent)]"
            />

            {/* Main Dark Broadcast Stinger */}
            <motion.div
              initial={{ x: '-130%' }}
              animate={{ x: ['-130%', '0%', '130%'] }}
              transition={{ duration: 0.62, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1], delay: 0.03 }}
              style={{ skewX: '-14deg' }}
              className="absolute -inset-y-10 -inset-x-24 bg-[#0e0d14] border-x-4 border-[var(--paper)] flex items-center justify-center"
            >
              <div style={{ transform: 'skewX(14deg)' }} className="text-center px-6 space-y-2">
                <span className="inline-block bg-[var(--accent)] text-[var(--on-accent)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em]">
                  CASE STUDY // 02.{wipeState.num}
                </span>
                <h3 className="display text-5xl sm:text-7xl md:text-8xl text-white leading-none tracking-tight">
                  {wipeState.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/60">
                  {wipeState.badge}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
