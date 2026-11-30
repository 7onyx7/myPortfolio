'use client';
import { motion } from 'framer-motion';

/**
 * Orbit mark: a violet orb held inside a broken ring, with a small cyan satellite.
 * On hover the ring closes slightly, the orb brightens and the satellite
 * sweeps a half orbit.
 *
 * viewBox: 0 0 100 100
 */
export default function LogoMark({ size = 36 }: { size?: number }) {
  const uid = 'om';

  return (
    <motion.div
      style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}
      whileHover="hovered"
      initial="idle"
    >
      {/* Ambient glow */}
      <motion.div
        variants={{
          idle: { opacity: 0.35, scale: 0.8 },
          hovered: { opacity: 1, scale: 1.2 },
        }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 65%)',
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', overflow: 'visible', position: 'relative' }}
      >
        <defs>
          <linearGradient id={`${uid}-ring`} x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d8ccff" />
            <stop offset="45%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b1a7a" />
          </linearGradient>
          <radialGradient id={`${uid}-orb`} cx="40%" cy="36%" r="70%">
            <stop offset="0%" stopColor="#f3eeff" />
            <stop offset="35%" stopColor="#b49bff" />
            <stop offset="75%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#2e1065" />
          </radialGradient>
        </defs>

        {/* Broken outer ring (gap at upper right, where the satellite lives) */}
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          stroke={`url(#${uid}-ring)`}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          transform="rotate(-30 50 50)"
          variants={{
            idle: { strokeDasharray: '84 16', opacity: 0.75 },
            hovered: { strokeDasharray: '92 8', opacity: 1 },
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />

        {/* Faint inner ring */}
        <circle cx="50" cy="50" r="28" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />

        {/* Core orb */}
        <motion.circle
          cx="50"
          cy="50"
          r="15"
          fill={`url(#${uid}-orb)`}
          variants={{
            idle: { scale: 1, opacity: 0.92 },
            hovered: { scale: 1.08, opacity: 1 },
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ transformOrigin: '50px 50px' }}
        />

        {/* Satellite: sits in the ring's gap, sweeps half an orbit on hover */}
        <motion.g
          variants={{
            idle: { rotate: 0 },
            hovered: { rotate: 180 },
          }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: '50px 50px' }}
        >
          <circle cx="78.3" cy="21.7" r="5" fill="#2ee6ff" />
        </motion.g>
      </svg>
    </motion.div>
  );
}
