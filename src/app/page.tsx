'use client';
import { useEffect, useRef } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import MagneticCursor from '@/components/MagneticCursor';
import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ventures from '@/components/Ventures';
import Services from '@/components/Services';
import ProjectGallery from '@/components/ProjectGallery';
import AboutMe from '@/components/AboutMe';
import CallToAction from '@/components/CallToAction';

// Ambient color configs per section
const sectionColors: Record<string, { r: number; g: number; b: number; opacity: number }> = {
  home:     { r: 139, g: 92, b: 246, opacity: 0.08 },
  ventures: { r: 124, g: 58, b: 237, opacity: 0.12 },
  services: { r: 168, g: 85, b: 247, opacity: 0.14 },
  work:     { r: 167, g: 139, b: 250, opacity: 0.12 },
  about:    { r: 99, g: 102, b: 241, opacity: 0.12 },
  contact:  { r: 139, g: 92, b: 246, opacity: 0.14 },
};

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = Object.keys(sectionColors);

    const handleScroll = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5) {
            const c = sectionColors[sections[i]];
            const root = document.documentElement;
            root.style.setProperty('--ambient-r', String(c.r));
            root.style.setProperty('--ambient-g', String(c.g));
            root.style.setProperty('--ambient-b', String(c.b));
            root.style.setProperty('--ambient-opacity', String(c.opacity));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <SmoothScroll>
      <div ref={mainRef} className="relative min-h-screen" style={{ background: 'var(--bg)', color: 'var(--fg)' }}>
        <MagneticCursor />
        <ScrollProgress />
        <Navbar />

        <Hero />
        <Ventures />
        <ProjectGallery />
        <Services />
        <AboutMe />
        <CallToAction />
      </div>
    </SmoothScroll>
  );
}
