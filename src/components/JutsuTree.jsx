import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const LAYER_DESCRIPTIONS = {
  'Core Languages': 'Strongly-typed and systems foundations across backend services, scripting, and algorithms.',
  'Backend Architecture': 'High-throughput RESTful microservices, asynchronous queues, and fault-tolerant API gateways.',
  'Databases & Storage': 'Schema design, aggregation pipelines, indexing, and transactional reliability at scale.',
  'Frontend & UI Crafts': 'Responsive React and Next.js interfaces with editorial motion and clean state flows.',
  'Ninja Tools & Cloud': 'Containerized runtimes, API testing suites, version control, and cloud deployments.',
};

function StickyStackCard({ cat, idx, total }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const num = String(idx + 1).padStart(2, '0');
  const isAccentCard = idx === total - 1;

  // Incremental sticky offset so each header bar stays visible like stacked file tabs
  const stickyTop = `calc(var(--bar-h) + 0.75rem + ${idx * 44}px)`;

  return (
    <div
      ref={cardRef}
      style={{
        position: 'sticky',
        top: stickyTop,
        zIndex: idx + 1,
      }}
      className="mb-8 last:mb-0"
    >
      <motion.div
        style={{ y }}
        className={`border-t-2 border-x border-b transition-colors ${
          isAccentCard
            ? 'bg-[var(--accent)] text-[var(--on-accent)] border-white/30 border-t-white'
            : 'bg-[#191815] text-[#f5f3ee] border-white/15 border-t-white/80'
        }`}
      >
        {/* Compact Header Strip (Remains visible when next card stacks over it) */}
        <div
          className={`flex items-center justify-between px-5 sm:px-8 h-[44px] border-b ${
            isAccentCard ? 'border-white/25' : 'border-white/15'
          }`}
        >
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            <span
              className={`px-1.5 py-0.5 text-[10px] font-bold ${
                isAccentCard
                  ? 'bg-[#0a0a0a] text-white'
                  : 'bg-[var(--accent)] text-[var(--on-accent)]'
              }`}
            >
              {num}
            </span>
            <span>{cat.name}</span>
          </div>

          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] opacity-75">
            {cat.skills.length} Technologies
          </span>
        </div>

        {/* Large Editorial Card Body (Matching 2nd Reference Image) */}
        <div className="p-8 sm:p-12 min-h-[300px] sm:min-h-[340px] flex flex-col justify-between gap-12">
          <h3 className="display text-[clamp(3rem,7.5vw,6rem)] leading-[0.9] tracking-tight">
            {cat.name}
          </h3>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <p className="max-w-md font-sans text-sm sm:text-base opacity-80 leading-relaxed">
              {LAYER_DESCRIPTIONS[cat.name] || `${cat.rank} · ${cat.element}`}
            </p>

            <div className="flex flex-wrap gap-2 lg:justify-end">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`border px-3 py-1.5 font-mono text-xs font-medium ${
                    isAccentCard
                      ? 'border-white/40 bg-black/15 text-white'
                      : 'border-white/25 bg-white/[0.04] text-[#f5f3ee]'
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function JutsuTree() {
  const sectionRef = useRef(null);
  const bandRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const { scrollYProgress: bandProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });
  const bandX = useTransform(scrollYProgress, [0, 1], ['8%', '-18%']);
  const fillWidth = useTransform(bandProgress, [0.12, 0.72], ['0%', '100%']);
  const categories = PORTFOLIO_DATA.skillCategories;

  return (
    <section ref={sectionRef} id="stack" className="on-ink border-b-2 border-[var(--ink)]">
      <div className="mx-auto max-w-7xl px-[var(--gut)] py-24 sm:py-32">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 mb-14">
            <div className="space-y-3">
              <span className="label text-[var(--accent-hi)] block">
                CH. 03 // Tech Stack · Architectural Layers
              </span>
              <h2 className="display text-[clamp(3.25rem,8vw,6.25rem)] leading-[0.9] text-[#f5f3ee]">
                Tech Stack
              </h2>
              <p className="max-w-md font-sans text-sm sm:text-base text-white/70 leading-relaxed pt-2">
                Layered engineering stack from core languages and databases up to distributed APIs and AI pipelines.
              </p>
            </div>

            {/* Giant Outlined 03 Chapter Number (Matching Reference Image) */}
            <div
              className="hidden md:block display text-[clamp(9.5rem,21vw,17.5rem)] leading-[0.8] select-none pointer-events-none"
              style={{
                WebkitTextStroke: '2px rgba(255,255,255,0.22)',
                color: 'transparent',
              }}
              aria-hidden="true"
            >
              03
            </div>
          </div>
        </ScrollReveal>

        {/* Sticky Stacking Architectural Layers Deck */}
        <div className="relative pb-12">
          {categories.map((cat, idx) => (
            <StickyStackCard
              key={cat.name}
              cat={cat}
              idx={idx}
              total={categories.length}
            />
          ))}
        </div>
      </div>

      {/* Massive Editorial Scroll-Linked Statement Band (Matching Reference Screenshot) */}
      <div ref={bandRef} className="on-ink border-t-2 border-[var(--ink)] py-5 sm:py-7 overflow-hidden select-none">
        <motion.div
          style={{ x: bandX }}
          className="flex w-max items-center gap-8 sm:gap-12 whitespace-nowrap display text-[clamp(3.25rem,8vw,6.25rem)] leading-none tracking-tight will-change-transform"
        >
          <span>REAL CODE</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>NO FLUFF</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>
            <span className="relative inline-block">
              <span
                style={{
                  WebkitTextStroke: '1.5px var(--accent-hi)',
                  color: 'transparent',
                }}
              >
                SHIPPED
              </span>
              <motion.span
                style={{ width: fillWidth }}
                className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-[var(--accent-hi)] pointer-events-none"
                aria-hidden="true"
              >
                SHIPPED
              </motion.span>
            </span>{' '}
            SYSTEMS
          </span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>REAL CODE</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>NO FLUFF</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span
            style={{
              WebkitTextStroke: '1.5px var(--accent-hi)',
              color: 'transparent',
            }}
          >
            SHIPPED SYSTEMS
          </span>
        </motion.div>
      </div>
    </section>
  );
}
