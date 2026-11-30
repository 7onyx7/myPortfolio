'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useHaptics } from '@/hooks/useHaptics';

const EMAIL = 'romeo.shamoun23@gmail.com';

const socials = [
  { href: 'https://github.com/7onyx7', label: 'GitHub', icon: FiGithub },
  { href: 'https://www.linkedin.com/in/romeoshamoun', label: 'LinkedIn', icon: FiLinkedin },
  { href: `mailto:${EMAIL}`, label: 'Email', icon: FiMail },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function CallToAction() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const haptics = useHaptics();

  return (
    <section id="contact" className="relative z-10 overflow-hidden pt-24 sm:pt-48 px-6 sm:px-10">
      {/* Horizon glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background:
            'radial-gradient(60% 70% at 50% 100%, rgba(139,92,246,0.35) 0%, rgba(76,29,149,0.12) 45%, transparent 75%)',
        }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto">
        <motion.div
          className="flex items-center gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="label" style={{ color: 'var(--accent-light)' }}>(05)</span>
          <span className="label">Contact</span>
        </motion.div>

        <h2 className="font-semibold tracking-[-0.05em] leading-[0.9] text-[16vw] sm:text-[11vw]">
          {[
            <>Let&apos;s build</>,
            <>something together<span style={{ color: 'var(--accent)' }}>.</span></>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pt-[0.1em] -mt-[0.1em] pb-[0.22em] -mb-[0.22em]">
              <motion.span
                className="block"
                initial={{ y: '135%' }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 1.1, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.div
          className="mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.9, ease }}
        >
          <p className="max-w-sm text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
            Need a website, an AI agent, or an app built? Tell me what you&apos;re working on and I&apos;ll get back to you.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            onClick={() => haptics.medium()}
            data-magnetic
            className="group relative inline-flex items-center justify-center gap-4 rounded-full px-8 py-5 text-base font-medium overflow-hidden"
            style={{ background: 'var(--fg)', color: 'var(--bg)' }}
          >
            <span
              className="absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              style={{ background: 'var(--accent)' }}
            />
            <span className="relative transition-colors duration-500 group-hover:text-white">Get in touch</span>
            <span className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-white">→</span>
          </a>
        </motion.div>

        {/* Footer */}
        <footer
          className="mt-24 sm:mt-40 py-8 border-t flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <span className="label">&copy; {new Date().getFullYear()} Romeo Shamoun</span>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={() => haptics.light()}
                aria-label={s.label}
                title={s.label}
                data-magnetic
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/15 text-[var(--fg)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-transparent"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                <s.icon className="relative h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <a href="#home" className="label transition-colors hover:text-[var(--fg)]">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
