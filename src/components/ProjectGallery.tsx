'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useHaptics } from '@/hooks/useHaptics';
import SectionHeader from './SectionHeader';
import projectsData from '@/data/projects.json';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  type?: string;
  award?: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
}

const projects: Project[] = (projectsData as Project[]).filter((p) => p.type !== 'venture');
const ease = [0.22, 1, 0.36, 1] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const haptics = useHaptics();
  const href = project.liveUrl ?? project.githubUrl;
  const linkLabel = project.liveUrl ? 'Visit site' : 'View code';
  const flip = index % 2 === 1;
  const contain = project.imageFit === 'contain';

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => haptics.light()}
      className="group grid lg:grid-cols-12 gap-x-12 gap-y-8 items-center"
      data-magnetic
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease }}
    >
      {/* Image */}
      <div
        className={`relative lg:col-span-7 aspect-[16/10] overflow-hidden rounded-2xl border ${flip ? 'lg:order-2' : ''}`}
        style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(139,92,246,0.06)' }}
      >
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className={`transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
              contain ? 'object-contain py-6' : 'object-cover object-top'
            }`}
          />
        )}
        <span
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(139,92,246,0.6)' }}
        />
      </div>

      {/* Text */}
      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <span className="label" style={{ color: 'var(--accent-light)' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">{project.title}</h3>

        {project.award && (
          <p
            className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 label"
            style={{ borderColor: 'rgba(139,92,246,0.45)', color: 'var(--fg)' }}
          >
            <span aria-hidden="true" style={{ color: 'var(--accent-light)' }}>★</span>
            {project.award}
          </p>
        )}

        <p className="mt-5 text-lg leading-snug" style={{ color: 'var(--fg)' }}>
          {project.description}
        </p>
        {project.longDescription && (
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
            {project.longDescription}
          </p>
        )}

        <p className="mt-5 label leading-relaxed">{project.techStack.join('  /  ')}</p>

        <span className="mt-7 inline-flex items-center gap-3">
          <span className="label" style={{ color: 'var(--fg)' }}>{linkLabel}</span>
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]"
            style={{ borderColor: 'rgba(255,255,255,0.2)' }}
            aria-hidden="true"
          >
            →
          </span>
        </span>
      </div>
    </motion.a>
  );
}

export default function ProjectGallery() {
  return (
    <section id="work" className="relative z-10 py-24 sm:py-40 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="02" label="Selected work" title="Things I shipped" />

        <div className="grid gap-y-20 sm:gap-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
