'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * Editorial section header: a mono index row with a hairline that draws
 * across, then a large left-aligned headline with an optional serif-italic tail.
 */
export default function SectionHeader({
  index,
  label,
  title,
  italic,
  aside,
}: {
  index: string;
  label: string;
  title: string;
  italic?: string;
  aside?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div ref={ref} className="mb-16 sm:mb-20">
      <div className="flex items-center gap-4 mb-10">
        <span className="label" style={{ color: 'var(--spark)' }}>({index})</span>
        <span className="label">{label}</span>
        <motion.span
          className="h-px flex-1 origin-left"
          style={{ background: 'linear-gradient(90deg, rgba(139,92,246,0.5), rgba(255,255,255,0.06))' }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease }}
        />
      </div>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.95] overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.9, ease }}
          >
            {title}
            {italic && (
              <>
                {' '}
                <span className="serif-i" style={{ color: 'var(--accent-light)' }}>{italic}</span>
              </>
            )}
          </motion.span>
        </h2>
        {aside && (
          <motion.p
            className="max-w-xs text-sm leading-relaxed"
            style={{ color: 'var(--fg-muted)' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {aside}
          </motion.p>
        )}
      </div>
    </div>
  );
}
