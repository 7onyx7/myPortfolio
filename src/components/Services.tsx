'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionHeader from './SectionHeader';

const services = [
  {
    title: 'Custom Websites',
    description:
      'Sleek, high-performance websites that convert visitors into clients. Built with modern frameworks for speed, security, and stunning visuals.',
    points: ['Responsive Design', 'SEO Optimized', 'Lightning Fast'],
  },
  {
    title: 'AI Agents',
    description:
      'Intelligent AI agents that automate workflows, enhance customer interactions, and give your business a competitive edge.',
    points: ['Custom Training', 'API Integration', 'Smart Automation'],
  },
  {
    title: 'Full-Stack Apps',
    description:
      'End-to-end application development from database architecture to polished interfaces. Scalable solutions built to grow with you.',
    points: ['Scalable Architecture', 'Real-time Features', 'Cloud Ready'],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="services" className="relative z-10 py-32 sm:py-40 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="03" label="Services" title="What I" italic="build." />

        <div ref={ref} className="border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="group relative grid grid-cols-12 gap-x-6 gap-y-4 py-10 sm:py-12 border-b"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.12, duration: 0.9, ease }}
            >
              {/* Hover wash */}
              <span
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                style={{ background: 'linear-gradient(90deg, rgba(139,92,246,0.10), transparent 70%)' }}
              />

              <span className="label col-span-2 sm:col-span-1 pt-3 relative" style={{ color: 'var(--spark)' }}>
                0{i + 1}
              </span>

              <h3 className="relative col-span-10 sm:col-span-5 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                {s.title}
              </h3>

              <div className="relative col-span-12 sm:col-span-6 sm:pt-2">
                <p className="text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {s.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {s.points.map((p) => (
                    <span key={p} className="label" style={{ color: 'var(--fg)' }}>
                      / {p}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
