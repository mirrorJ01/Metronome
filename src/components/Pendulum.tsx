import { motion } from 'framer-motion';

interface PendulumProps {
  beatCount: number;
  bpm: number;
}

export function Pendulum({ beatCount, bpm }: PendulumProps) {
  const beatDuration = 60 / bpm;
  const rotate = (beatCount % 2) * 90 - 45;

  return (
    <div style={{ marginBottom: '80px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: '320px', height: '480px' }}>
        {/* Static Housing */}
        <svg viewBox="0 0 320 480" width="320" height="480" style={{ filter: 'drop-shadow(0 8px 24px rgba(0, 0, 0, 0.12))' }}>
          <defs>
            <style>{`
              .pixel-outline { image-rendering: pixelated; }
            `}</style>
          </defs>

          {/* Main Housing - Trapezoid shape with pixel art */}
          {/* Top section - wider */}
          <rect x="40" y="40" width="240" height="20" fill="#2d3748" />
          <rect x="45" y="45" width="230" height="10" fill="#1a202c" />
          
          {/* Upper housing with BPM scale */}
          <rect x="35" y="60" width="250" height="180" fill="#374151" stroke="#1a202c" strokeWidth="2" />
          <rect x="40" y="65" width="240" height="170" fill="#4b5563" />

          {/* BPM Scale Marks - Pixel style */}
          {[...Array(10)].map((_, i) => (
            <g key={`scale-${i}`}>
              {/* Tick marks */}
              <rect x="55" y={85 + i * 16} width="12" height="3" fill="#64748b" />
              {/* Numbers */}
              <text x="30" y={90 + i * 16} fontSize="9" fill="#94a3b8" fontFamily="monospace" fontWeight="bold">
                {60 + i * 20}
              </text>
            </g>
          ))}

          {/* Lower housing section */}
          <rect x="30" y="240" width="260" height="130" fill="#2d3748" stroke="#1a202c" strokeWidth="2" />
          <rect x="35" y="245" width="250" height="120" fill="#1a202c" />

          {/* Base/Pivot area - pixelated */}
          <rect x="155" y="50" width="10" height="15" fill="#475569" />
          <rect x="153" y="48" width="14" height="8" fill="#64748b" />
          <rect x="157" y="46" width="6" height="6" fill="#94a3b8" />

          {/* Decorative side panels */}
          <rect x="25" y="60" width="8" height="180" fill="#2d3748" stroke="#1a202c" strokeWidth="1" />
          <rect x="287" y="60" width="8" height="180" fill="#2d3748" stroke="#1a202c" strokeWidth="1" />

          {/* Wood texture lines - pixel art */}
          <line x1="40" y1="280" x2="280" y2="280" stroke="#475569" strokeWidth="1" opacity="0.5" />
          <line x1="40" y1="300" x2="280" y2="300" stroke="#475569" strokeWidth="1" opacity="0.3" />
          <line x1="40" y1="320" x2="280" y2="320" stroke="#475569" strokeWidth="1" opacity="0.5" />
          <line x1="40" y1="340" x2="280" y2="340" stroke="#475569" strokeWidth="1" opacity="0.3" />

          {/* Highlight/shine - subtle */}
          <rect x="40" y="65" width="240" height="2" fill="rgba(255, 255, 255, 0.08)" />
        </svg>

        {/* Animated Pendulum - Pixel Rod */}
        <motion.svg
          viewBox="0 0 320 480"
          width="320"
          height="480"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            transformOrigin: 'center 70px',
          }}
          animate={{ rotate }}
          transition={{
            duration: beatDuration,
            ease: [0.25, 0.46, 0.45, 0.94],
            type: 'tween',
          }}
        >
          {/* Pixel Rod - Tall and thin */}
          {/* Left shadow of rod */}
          <rect x="157" y="70" width="2" height="220" fill="rgba(0, 0, 0, 0.3)" />
          
          {/* Main rod - gradient effect with pixels */}
          <rect x="159" y="70" width="2" height="220" fill="#e2e8f0" />
          <rect x="161" y="70" width="2" height="220" fill="#cbd5e1" />
          
          {/* Rod highlight */}
          <rect x="163" y="70" width="1" height="220" fill="rgba(255, 255, 255, 0.4)" />

          {/* Weight/Bob - Pixel style square -> circle approximation */}
          {/* Outer box shadow */}
          <rect x="151" y="285" width="18" height="18" fill="rgba(0, 0, 0, 0.4)" />
          
          {/* Main weight - dark gradient */}
          <rect x="150" y="283" width="20" height="20" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <rect x="152" y="285" width="16" height="16" fill="#1e293b" />
          
          {/* Weight highlights - top left */}
          <rect x="152" y="285" width="8" height="2" fill="#64748b" />
          <rect x="152" y="287" width="2" height="6" fill="#475569" />
          
          {/* Weight shine */}
          <rect x="154" y="286" width="4" height="4" fill="rgba(255, 255, 255, 0.2)" />
        </motion.svg>
      </div>
    </div>
  );
}