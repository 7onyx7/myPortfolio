'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionHeader from './SectionHeader';

const stack = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL', 'Node.js', 'Python', 'C++'];

const facts = [
  { k: 'Based', v: 'Chicago, building for the world' },
  { k: 'Building', v: 'NightAI' },
  { k: 'Award', v: 'Patient Safety Technology Challenge, Uncommon Hacks 2025' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function AboutMe() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { delay: d, duration: 0.9, ease },
  });

  return (
    <section id="about" className="relative z-10 py-24 sm:py-40 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="04" label="About" title="About me" />

        <div ref={ref} className="grid grid-cols-12 gap-x-6 gap-y-16">
          {/* Statement */}
          <div className="col-span-12 lg:col-span-8">
            <motion.p
              className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.1]"
              {...fade(0)}
            >
              Hey everyone, I&apos;m Romeo Shamoun. I&apos;m a software developer and founder of NightAI, focused on{' '}
              building and selling my own product.
            </motion.p>
            <motion.p
              className="mt-10 max-w-xl text-lg leading-relaxed"
              style={{ color: 'var(--fg-muted)' }}
              {...fade(0.15)}
            >
              Through NightAI, I build AI receptionists for law firms, custom automations, and websites.
              I also work with clients worldwide to develop full-stack web and mobile applications with React, Next.js, and TypeScript.
            </motion.p>
          </div>

          {/* Facts + stack */}
          <div className="col-span-12 lg:col-span-4 space-y-12">
            <motion.dl className="border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }} {...fade(0.25)}>
              {facts.map((f) => (
                <div
                  key={f.k}
                  className="grid grid-cols-3 gap-4 py-4 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <dt className="label pt-0.5">{f.k}</dt>
                  <dd className="col-span-2 text-sm leading-relaxed">{f.v}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div {...fade(0.35)}>
              <p className="label mb-4" style={{ color: 'var(--accent-light)' }}>Stack</p>
              <p className="flex flex-wrap text-sm leading-loose" style={{ color: 'var(--fg-muted)' }}>
                {stack.map((t, i) => (
                  <span key={t}>
                    <span className="transition-colors hover:text-[var(--fg)]">{t}</span>
                    {i < stack.length - 1 && <span className="mx-2 opacity-40">/</span>}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
