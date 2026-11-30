import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#06040b',
          backgroundImage:
            'radial-gradient(70% 90% at 85% 110%, rgba(139,92,246,0.45) 0%, rgba(76,29,149,0.15) 45%, rgba(6,4,11,0) 75%)',
          color: '#eeeaf7',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, letterSpacing: 3, textTransform: 'uppercase' }}>
          <span>Founder, NightAI</span>
          <span>Based in Chicago · Working worldwide</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95, color: '#ffffff' }}>
            Romeo Shamoun<span style={{ color: '#8b5cf6' }}>.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 36, color: '#eeeaf7' }}>
            I build websites,&nbsp;<span style={{ color: '#b49bff' }}>AI agents</span>, and full-stack applications.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
