'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from './SectionHeader';
import projectsData from '@/data/projects.json';

interface Venture {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  type?: string;
  liveUrl?: string;
  imageUrl?: string;
}

const ventures: Venture[] = (projectsData as Venture[]).filter((p) => p.type === 'venture');
const ease = [0.22, 1, 0.36, 1] as const;

export default function Ventures() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="ventures" className="relative z-10 py-32 sm:py-40 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="01"
          label="Company"
          title="The company I"
          italic="run."
          aside="Founded and operated by me, from the first line of code to the first paying customer."
        />

        <div ref={ref} className="grid gap-y-24">
          {ventures.map((v, i) => (
            <motion.a
              key={v.id}
              href={v.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid lg:grid-cols-12 gap-x-12 items-end"
              data-magnetic
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 1, ease }}
            >
              {/* Image */}
              <div
                className="relative lg:col-span-8 aspect-[40/21] overflow-hidden rounded-2xl border"
                style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(139,92,246,0.06)' }}
              >
                {v.imageUrl && (
                  <Image
                    src={v.imageUrl}
                    alt={v.title}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                )}
                <span
                  className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(139,92,246,0.6), inset 0 -80px 120px -60px rgba(139,92,246,0.5)' }}
                />
              </div>

              {/* Meta */}
              <div className="lg:col-span-4 lg:pb-2">
              <div className="mt-7 lg:mt-0 flex items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="label" style={{ color: 'var(--spark)' }}>0{i + 1}</span>
                    {v.subtitle && <span className="label">{v.subtitle}</span>}
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">{v.title}</h3>
                </div>
                <span
                  className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]"
                  style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                  aria-hidden="true"
                >
                  →
                </span>
              </div>

              <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                {v.longDescription || v.description}
              </p>

              <p className="mt-5 label leading-relaxed">{v.techStack.join('  /  ')}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
