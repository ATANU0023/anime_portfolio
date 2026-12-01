import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import SakugaSlider from './sakuga/SakugaSlider';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function CharacterSheet() {
  const [throughput, setThroughput] = useState(85);
  return (
    <section id="about" className="on-paper-2 border-b-2 border-[var(--ink)]">
      <div className="mx-auto max-w-7xl px-[var(--gut)] py-20 sm:py-28">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-[var(--ink)] pb-8 mb-14">
            <div className="space-y-2">
              <span className="label text-[var(--mute)] block">
                CH. 04 // About Me · The Engineer&apos;s Journal
              </span>
              <h2 className="display text-[clamp(3rem,7.5vw,6rem)] leading-[0.9]">
                About Me
              </h2>
            </div>

            <div
              className="hidden md:block display text-[clamp(9.5rem,21vw,17.5rem)] leading-[0.8] select-none pointer-events-none"
              style={{
                WebkitTextStroke: '2px rgba(10,10,10,0.18)',
                color: 'transparent',
              }}
              aria-hidden="true"
            >
              04
            </div>
          </div>
        </ScrollReveal>

        {/* Journal Entries Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 01 // Manifesto */}
          <ScrollReveal className="lg:col-span-7 border-2 border-[var(--ink)] bg-[var(--paper)] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="label text-[var(--accent)] block mb-4">01 // Manifesto</span>
              <blockquote className="serif italic text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.18] text-[var(--ink)]">
                &ldquo;{PORTFOLIO_DATA.personal.heroQuote}&rdquo;
              </blockquote>
            </div>
            <p className="mt-8 font-sans text-sm sm:text-base leading-relaxed text-[var(--mute)]">
              {PORTFOLIO_DATA.personal.summary}
            </p>

            {/* Interactive Sakuga-VFX Slider */}
            <div className="mt-8 pt-6 border-t-2 border-[var(--ink)]/15">
              <SakugaSlider
                value={throughput}
                onChange={setThroughput}
                label="System Throughput // Sakuga Physics"
                subtext="Estimated pipeline concurrency"
              />
            </div>
          </ScrollReveal>

          {/* Right Journal Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <ScrollReveal delay={60} className="border-2 border-[var(--ink)] bg-[var(--paper)] p-6">
              <span className="label text-[var(--accent)] block mb-2">02 // Origin</span>
              <h3 className="display text-2xl mb-1.5">SKFGI · Kolkata</h3>
              <p className="font-sans text-sm text-[var(--mute)] leading-relaxed">
                Computer Science Engineering graduate (CGPA 8.28), focused on high-throughput backend microservices, REST APIs, and database optimization.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100} className="border-2 border-[var(--ink)] bg-[var(--paper)] p-6">
              <span className="label text-[var(--accent)] block mb-2">03 // Focus</span>
              <h3 className="display text-2xl mb-1.5">Backend &amp; AI Workflows</h3>
              <p className="font-mono text-xs text-[var(--ink)]">
                Node.js · Express.js · MongoDB · TypeScript
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ScrollReveal delay={140} className="border-2 border-[var(--ink)] bg-[var(--paper)] p-5">
                <span className="label text-[var(--accent)] block mb-1">04 // Now</span>
                <p className="font-mono text-sm font-bold">Open To Work</p>
                <p className="font-mono text-xs text-[var(--mute)] mt-1">
                  {PORTFOLIO_DATA.personal.location}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={180} className="border-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] p-5">
                <span className="label text-[var(--accent-hi)] block mb-1">05 // Method</span>
                <p className="font-mono text-sm font-bold">
                  Clean Systems. Rapid Shipping.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
