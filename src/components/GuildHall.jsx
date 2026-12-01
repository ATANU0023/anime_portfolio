import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SakugaButton from './sakuga/SakugaButton';
import ScrollReveal from './ScrollReveal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CAPABILITIES = [
  {
    no: '01',
    title: 'Scalable Backends',
    desc: 'High-throughput Node.js, Express, and MongoDB services built for low latency, clean schemas, and fault recovery.',
  },
  {
    no: '02',
    title: 'AI & Automation Pipelines',
    desc: 'Asynchronous job queues, multi-channel publishing engines, and intelligent content generation workflows.',
  },
  {
    no: '03',
    title: 'Full-Stack & Extensions',
    desc: 'Production React & Next.js interfaces and published browser extensions (Microsoft Edge Add-ons) with real-time context.',
  },
];

export default function GuildHall({ showToast, onOpenCV }) {
  const dividerRef = useRef(null);
  const { scrollYProgress: divProgress } = useScroll({
    target: dividerRef,
    offset: ['start end', 'end start'],
  });
  const divX = useTransform(divProgress, [0, 1], ['-10%', '10%']);

  const [formData, setFormData] = useState({
    sender: '',
    email: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    if (showToast) showToast('Email copied to clipboard');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] from ${formData.sender}`);
    const body = encodeURIComponent(
      `Name: ${formData.sender}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`;
    if (showToast) showToast('Opening mail client...');
  };

  return (
    <>
      {/* CH. 05.2 // WHAT I BUILD (Big Editorial Horizontal Rows) */}
      <section id="capabilities" className="on-paper border-b-2 border-[var(--ink)]">
        <div className="mx-auto max-w-7xl px-[var(--gut)] py-24 sm:py-32">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-6">
              <div className="space-y-2">
                <span className="label text-[var(--mute)] block">
                  CH. 05.2 // What I Build · Engineering Capabilities
                </span>
                <h2 className="display text-[clamp(3.25rem,8vw,6.25rem)] leading-[0.9]">
                  What I Build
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
                05.2
              </div>
            </div>
          </ScrollReveal>

          <div className="divide-y-2 divide-[var(--ink)] border-y-2 border-[var(--ink)]">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.no}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10"
              >
                <div className="lg:col-span-1 font-mono text-xs font-bold text-[var(--mute)]">
                  {cap.no}
                </div>
                <div className="lg:col-span-5">
                  <h3 className="display text-4xl sm:text-5xl lg:text-6xl leading-[0.92]">
                    {cap.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-sans text-sm sm:text-base text-[var(--mute)] leading-relaxed max-w-xl">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            ))}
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
          <span>AVAILABLE FOR HIRE</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span
            style={{
              WebkitTextStroke: '1.5px var(--accent-hi)',
              color: 'transparent',
            }}
          >
            BACKEND &amp; AI SYSTEMS
          </span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>KOLKATA · REMOTE</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span>AVAILABLE FOR HIRE</span>
          <span className="text-[var(--accent-hi)] text-[0.55em]">✦</span>
          <span
            style={{
              WebkitTextStroke: '1.5px var(--accent-hi)',
              color: 'transparent',
            }}
          >
            READY TO SHIP
          </span>
        </motion.div>
      </div>

      {/* CH. 06 // NEXT CHAPTER · GET IN TOUCH */}
      <section id="contact" className="on-paper-2 border-b-2 border-[var(--ink)]">
        <div className="mx-auto max-w-7xl px-[var(--gut)] py-20 sm:py-28">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-[var(--ink)] pb-8 mb-14">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="display text-3xl text-[var(--accent)]">06</span>
                  <span className="label text-[var(--mute)]">
                    CH. 06 // Next Chapter · Get In Touch
                  </span>
                </div>
                <h2 className="display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.92]">
                  Next Chapter
                </h2>
              </div>
              <p className="serif italic text-2xl sm:text-3xl text-[var(--ink)]">
                Let&apos;s build something sharp.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Directory */}
            <ScrollReveal className="lg:col-span-5 space-y-6">
              <p className="font-sans text-base text-[var(--mute)] leading-relaxed">
                Open for backend engineering roles, distributed systems consulting, and AI workflow collaborations.
              </p>

              <div className="border-2 border-[var(--ink)] bg-[var(--paper-2)] p-5 space-y-3">
                <span className="label text-[var(--accent)] block">Direct Mail</span>
                <p className="font-mono text-sm font-bold break-all">
                  {PORTFOLIO_DATA.personal.email}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <SakugaButton
                    size="sm"
                    variant="ink"
                    soundType="slash"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy Email'}
                  </SakugaButton>
                  <a
                    href={PORTFOLIO_DATA.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-editorial--ghost text-xs py-2 px-4"
                  >
                    GitHub
                  </a>
                  <a
                    href={PORTFOLIO_DATA.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-editorial--ghost text-xs py-2 px-4"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PORTFOLIO_DATA.personal.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-editorial--ghost text-xs py-2 px-4"
                  >
                    X
                  </a>
                  <a
                    href={PORTFOLIO_DATA.personal.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-editorial--ghost text-xs py-2 px-4"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className="divide-y-2 divide-[var(--ink)] border-y-2 border-[var(--ink)] font-mono text-xs">
                <a
                  href={PORTFOLIO_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-bold">01 // GitHub ↗</span>
                  <span className="text-[var(--mute)]">@ATANU0023</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-bold">02 // LinkedIn ↗</span>
                  <span className="text-[var(--mute)]">Atanu Pramanik</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-bold">03 // X (Twitter) ↗</span>
                  <span className="text-[var(--mute)]">@AtanuPr11783942</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-bold">04 // Facebook ↗</span>
                  <span className="text-[var(--mute)]">atanu.pramanik</span>
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-bold">05 // Email ↗</span>
                  <span className="text-[var(--mute)]">{PORTFOLIO_DATA.personal.email}</span>
                </a>
                <div className="flex items-center justify-between py-3">
                  <span className="font-bold">06 // Location</span>
                  <span className="text-[var(--mute)]">{PORTFOLIO_DATA.personal.location}</span>
                </div>
                {onOpenCV && (
                  <button
                    type="button"
                    onClick={onOpenCV}
                    className="w-full flex items-center justify-between py-3 hover:text-[var(--accent)] transition-colors cursor-pointer text-left"
                  >
                    <span className="font-bold">07 // Resume / CV ↗</span>
                    <span className="text-[var(--mute)]">View &amp; Download PDF</span>
                  </button>
                )}
              </div>
            </ScrollReveal>

            {/* Right Contact Form */}
            <ScrollReveal delay={80} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="border-2 border-[var(--ink)] bg-[var(--paper-2)] p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1.5">
                  <label className="label block">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.sender}
                    onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                    placeholder="Your name"
                    className="w-full border-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-3 font-sans text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="label block">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full border-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-3 font-sans text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="label block">Message</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the role or project..."
                    className="w-full border-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-3 font-sans text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <SakugaButton type="submit" size="md" variant="primary" soundType="impact">
                  Send Message →
                </SakugaButton>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
