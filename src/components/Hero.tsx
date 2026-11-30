'use client';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useHaptics } from '@/hooks/useHaptics';

/**
 * Scroll-into hero.
 * Starts as a full-bleed, muted, looping video of Romeo with the name set huge
 * across it. Scrolling shrinks the video into a framed panel and lifts the
 * name away, handing off to the rest of the site.
 *
 * Drop the clip at /public/hero.mp4 (optionally /public/hero-poster.jpg).
 * Until it exists, a violet light field stands in.
 */

const VIDEO_SRC = '/hero.mp4';
const POSTER_SRC = '/hero-poster.jpg';

function useChicagoTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Chicago',
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const haptics = useHaptics();
  const time = useChicagoTime();
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Video frame closes in: full-bleed -> inset panel with rounded corners
  const insetY = useTransform(scrollYProgress, [0, 0.7], [0, 12]);
  const insetX = useTransform(scrollYProgress, [0, 0.7], [0, 6]);
  const radius = useTransform(scrollYProgress, [0, 0.7], [0, 28]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const shade = useTransform(scrollYProgress, [0, 0.8], [0.35, 0.7]);

  // Name lifts and fades; meta rows fade first
  const nameY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-35%']);
  const nameOpacity = useTransform(scrollYProgress, [0.25, 0.6], [1, 0]);
  const metaOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Respect reduced motion: hold the first frame
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section ref={ref} id="home" className="relative z-10 h-[200vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ── Video frame ── */}
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
            {!videoFailed ? (
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                onError={() => setVideoFailed(true)}
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(60% 55% at 70% 35%, rgba(139,92,246,0.55) 0%, rgba(76,29,149,0.25) 40%, transparent 75%), radial-gradient(40% 35% at 20% 80%, rgba(46,230,255,0.12) 0%, transparent 70%), #06040b',
                }}
              />
            )}
          </motion.div>
          {/* Legibility shade + violet grade */}
          <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
          <div
            className="absolute inset-0 mix-blend-color"
            style={{ background: 'rgba(91,33,182,0.25)' }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3"
            style={{ background: 'linear-gradient(to top, #06040b 0%, rgba(6,4,11,0.6) 40%, transparent 100%)' }}
          />
        </motion.div>

        {/* ── Top meta row ── */}
        <motion.div
          className="absolute top-24 inset-x-0 px-6 sm:px-10"
          style={{ opacity: metaOpacity }}
        >
          <motion.div
            className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease }}
          >
            <span className="label">Founder, NightAI</span>
            <span className="label hidden sm:inline">Chicago {time && `· ${time}`}</span>
            <span className="label flex items-center gap-2" style={{ color: 'var(--fg)' }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping" style={{ background: 'var(--spark)' }} />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--spark)' }} />
              </span>
              Available worldwide
            </span>
          </motion.div>
        </motion.div>

        {/* ── Name + statement ── */}
        <motion.div
          className="absolute inset-x-0 bottom-0 px-6 sm:px-10 pb-10 sm:pb-14"
          style={{ y: nameY, opacity: nameOpacity }}
        >
          <div className="mx-auto max-w-7xl">
            <h1 className="font-semibold tracking-[-0.055em] leading-[0.82] text-[19vw] sm:text-[15vw] lg:text-[13.5vw]">
              {['Romeo', 'Shamoun'].map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block text-hero"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.15 + i * 0.12, duration: 1.1, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.9, ease }}
            >
              <p className="max-w-md text-lg sm:text-xl leading-snug" style={{ color: 'var(--fg)' }}>
                I build websites, <span className="serif-i text-2xl sm:text-[1.6rem]" style={{ color: 'var(--accent-light)' }}>AI agents</span>, and full-stack applications.
              </p>
              <a
                href="#ventures"
                onClick={() => haptics.medium()}
                data-magnetic
                className="group inline-flex items-center gap-3 self-start sm:self-auto"
              >
                <span className="label" style={{ color: 'var(--fg)' }}>See the work</span>
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)] group-hover:translate-y-1"
                  style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                >
                  <span className="transition-colors duration-500">↓</span>
                </span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
