import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const EXPERIENCE_ENTRIES = [
  {
    period: 'SEPT 2024 – MAY 2026',
    role: 'Backend Developer @ CBMO AI',
    org: 'CBMO AI · MARKETING INTELLIGENCE & BEEYOUNIQ',
    description:
      'Engineered and scaled enterprise-grade REST APIs, asynchronous campaign workflows, and MongoDB pipelines powering CBMO AI and the Beeyouniq AI content generation & multi-channel publishing platform.',
    achievements: PORTFOLIO_DATA.experience[0]?.achievements || [],
    tech: PORTFOLIO_DATA.experience[0]?.tech || [],
  },
  {
    period: '2024 – 2026',
    role: 'Independent Systems & Extension Builder',
    org: 'ATENIX (MICROSOFT EDGE ADD-ONS) · FULL-STACK & ML',
    description:
      'Architected and shipped context-aware browser extensions using WXT & Supabase, autonomous 24/7 price monitoring pipelines in Next.js, and Dockerized machine learning inference services.',
    achievements: [
      'Published and verified Atenix on the Microsoft Edge Add-ons marketplace with Mozilla Readability DOM extraction.',
      'Built Price App with scheduled cron scrapers and real-time Nodemailer drop alerts.',
    ],
    tech: ['WXT', 'TypeScript', 'Supabase', 'Next.js', 'Docker', 'Python'],
  },
];

export default function StoryArc() {
  const dividerRef = useRef(null);
  const { scrollYProgress: divProgress } = useScroll({
    target: dividerRef,
    offset: ['start end', 'end start'],
  });
  const divX = useTransform(divProgress, [0, 1], ['8%', '-12%']);

  return (
    <>
      {/* CH. 05 // EXPERIENCE (Strictly Experience — No Education Mixed In) */}
      <section id="experience" className="on-paper border-b-2 border-[var(--ink)]">
        <div className="mx-auto max-w-7xl px-[var(--gut)] py-24 sm:py-32">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-[var(--ink)] pb-8 mb-6">
              <div className="space-y-2">
                <span className="label text-[var(--mute)] block">
                  CH. 05 // Experience · Chronological Timeline
                </span>
                <h2 className="display text-[clamp(3.25rem,8vw,6.25rem)] leading-[0.9]">
                  Experience
                </h2>
              </div>

              {/* Giant Outlined 05 */}
              <div
                className="hidden md:block display text-[clamp(9.5rem,21vw,17.5rem)] leading-[0.8] select-none pointer-events-none"
                style={{
                  WebkitTextStroke: '2px rgba(10,10,10,0.18)',
                  color: 'transparent',
                }}
                aria-hidden="true"
              >
                05
              </div>
            </div>
          </ScrollReveal>

          <div className="divide-y-2 divide-[var(--ink)] border-b-2 border-[var(--ink)]">
            {EXPERIENCE_ENTRIES.map((exp, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left: Period + Giant Outlined Number */}
                  <div className="lg:col-span-3 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--mute)] uppercase tracking-[0.14em] block">
                      {exp.period}
                    </span>
                    <div
                      className="display text-7xl sm:text-8xl leading-none select-none"
                      style={{
                        WebkitTextStroke: '1.75px var(--ink)',
                        color: 'transparent',
                        opacity: 0.38,
                      }}
                    >
                      {num}
                    </div>
                  </div>

                  {/* Right: Big Role Title, Org Subtitle & Details */}
                  <div className="lg:col-span-9 space-y-4">
                    <div>
                      <h3 className="display text-3xl sm:text-5xl leading-[0.95]">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--mute)] mt-2">
                        {exp.org}
                      </p>
                    </div>

                    <p className="font-sans text-sm sm:text-base text-[var(--ink)] leading-relaxed max-w-3xl">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 font-sans text-sm text-[var(--mute)] pt-1">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[var(--accent)] font-bold">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Contrast Scroll-Linked Transition Band */}
      <div
        ref={dividerRef}
        className="on-ink border-b-2 border-[var(--ink)] py-6 sm:py-8 overflow-hidden select-none"
      >
        <motion.div
          style={{ x: divX }}
          className="flex w-max items-center gap-8 sm:gap-12 whitespace-nowrap display text-[clamp(2.25rem,5.5vw,4.25rem)] leading-none tracking-tight will-change-transform"
        >
          <span>VERIFIED MILESTONES</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span
            style={{
              WebkitTextStroke: '1.5px var(--accent-hi)',
              color: 'transparent',
            }}
          >
            PRODUCTION IMPACT
          </span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>PROOF OF WORK</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>VERIFIED MILESTONES</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span
            style={{
              WebkitTextStroke: '1.5px var(--accent-hi)',
              color: 'transparent',
            }}
          >
            CREDENTIALS &amp; HONORS
          </span>
        </motion.div>
      </div>

      {/* CH. 05.1 // RECEIPTS · PERFORATED PAPER RECEIPT CARDS */}
      <section id="receipts" className="on-paper-2 border-b-2 border-[var(--ink)]">
        <div className="mx-auto max-w-7xl px-[var(--gut)] py-20 sm:py-28">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-[var(--ink)] pb-8 mb-14">
              <div className="space-y-2">
                <span className="label text-[var(--mute)] block">
                  CH. 05.1 // Receipts · Academic &amp; Certifications
                </span>
                <h2 className="display text-[clamp(3rem,7.5vw,6rem)] leading-[0.9]">
                  Receipts
                </h2>
              </div>

              <div
                className="hidden md:block display text-[clamp(8.5rem,18vw,15rem)] leading-[0.8] select-none pointer-events-none"
                style={{
                  WebkitTextStroke: '2px rgba(10,10,10,0.18)',
                  color: 'transparent',
                }}
                aria-hidden="true"
              >
                05.1
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                no: '01',
                date: PORTFOLIO_DATA.education[0].period,
                stamp: 'HONORS',
                title: PORTFOLIO_DATA.education[0].degree,
                issuer: `${PORTFOLIO_DATA.education[0].institution} · ${PORTFOLIO_DATA.education[0].location}`,
                description: PORTFOLIO_DATA.education[0].highlights,
                rows: [
                  { label: 'SCORE', value: PORTFOLIO_DATA.education[0].score },
                  { label: 'PROGRAM', value: '4 Years · B.Tech CSE' },
                  { label: 'STATUS', value: 'Graduated' },
                ],
              },
              ...PORTFOLIO_DATA.certifications.map((cert, idx) => ({
                no: String(idx + 2).padStart(2, '0'),
                date: cert.year,
                stamp: idx === 0 ? 'CERTIFIED' : idx === 1 ? 'CHALLENGER' : 'EXPERT',
                title: cert.title,
                issuer: `${cert.issuer} · ${cert.badge}`,
                description: cert.description,
                rows: [
                  { label: 'CREDENTIAL', value: cert.badge },
                  { label: 'ISSUER', value: cert.issuer },
                  { label: 'VERIFIED', value: `${cert.year} · Active` },
                ],
              })),
            ].map((receipt, idx) => (
              <motion.div
                key={receipt.no}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.08 }}
                whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.5 : 0.5 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between drop-shadow-[0_10px_18px_rgba(0,0,0,0.08)]"
              >
                {/* Receipt Paper Body */}
                <div className="border-t-2 border-x border-[var(--ink)]/20 border-t-[var(--ink)] bg-[var(--paper)] p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Top Receipt Metadata */}
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--mute)] pb-3 border-b-2 border-dashed border-[var(--ink)]/35">
                      <span className="font-bold text-[var(--ink)]">RECEIPT NO. {receipt.no}</span>
                      <span>{receipt.date}</span>
                    </div>

                    {/* Title & Tilted Ink Stamp */}
                    <div className="relative mt-5 mb-4 flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <h3 className="display text-3xl sm:text-4xl leading-[0.95] text-[var(--ink)]">
                          {receipt.title}
                        </h3>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                          {receipt.issuer}
                        </p>
                      </div>

                      <span className="shrink-0 -rotate-6 border-2 border-[var(--accent)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] transition-transform duration-200 group-hover:rotate-0 group-hover:scale-105">
                        {receipt.stamp}
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[var(--mute)] leading-relaxed mb-6">
                      {receipt.description}
                    </p>

                    {/* Itemized Receipt Rows */}
                    <div className="border-t border-b border-dotted border-[var(--ink)]/30 py-3 space-y-2 font-mono text-[11px]">
                      {receipt.rows.map((r) => (
                        <div key={r.label} className="flex items-center justify-between gap-4">
                          <span className="text-[var(--mute)] uppercase tracking-wider">{r.label}</span>
                          <span className="font-semibold text-[var(--ink)] text-right">{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Receipt Footer */}
                  <div className="mt-6 pt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[var(--mute)]">
                    <span className="font-bold">{PORTFOLIO_DATA.personal.name}</span>
                    <span className="text-[var(--accent)] font-semibold">VOL. 01 // PROOF →</span>
                  </div>
                </div>

                {/* Jagged Perforated Serrated Bottom Edge */}
                <div className="receipt-serrated" aria-hidden="true" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
