import { motion } from 'framer-motion';

interface PendulumProps {
  beatCount: number;
  bpm: number;
}

export function Pendulum({ beatCount, bpm }: PendulumProps) {
  const beatDuration = 60 / bpm;
  const rotate = (beatCount % 2) * 90 - 45;

  return (
    <div style={{ marginBottom: '60px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: '300px', height: '440px' }}>
        <svg viewBox="0 0 280 420" width="280" height="420" style={{ filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.15))' }}>
          <defs>
            <linearGradient id="housingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1a202c', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#2d3748', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#1a202c', stopOpacity: 1 }} />
            </linearGradient>
            
            <linearGradient id="rodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#94a3b8', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#cbd5e1', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#94a3b8', stopOpacity: 1 }} />
            </linearGradient>

            <radialGradient id="weightGradient">
              <stop offset="0%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
              <stop offset="70%" style={{ stopColor: '#0f172a', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
            </radialGradient>
          </defs>

          {/* Housing */}
          <path
            d="M 60 80 L 220 80 L 240 380 L 40 380 Z"
            fill="url(#housingGradient)"
            stroke="#0f172a"
            strokeWidth="2"
          />

          {/* Housing shine */}
          <path
            d="M 65 85 L 215 85 L 230 200 L 50 200 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
          />

          {/* BPM scale marks */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <g key={`scale-${i}`}>
              <line x1="75" y1={120 + i * 25} x2="85" y2={120 + i * 25} stroke="#475569" strokeWidth="1" />
              <text x="55" y={125 + i * 25} fontSize="10" fill="#64748b" textAnchor="end">
                {60 + i * 20}
              </text>
            </g>
          ))}

          {/* Pivot */}
          <circle cx="140" cy="85" r="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="140" cy="85" r="5" fill="#334155" />
        </svg>

        {/* Animated Pendulum */}
        <motion.svg
          viewBox="0 0 280 420"
          width="280"
          height="420"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            transformOrigin: 'center 85px',
          }}
          animate={{ rotate }}
          transition={{
            duration: beatDuration * 0.5,
            ease: 'easeInOut',
          }}
        >
          <defs>
            <linearGradient id="rodGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#94a3b8', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#cbd5e1', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#94a3b8', stopOpacity: 1 }} />
            </linearGradient>

            <radialGradient id="weightGradient2">
              <stop offset="0%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
              <stop offset="70%" style={{ stopColor: '#0f172a', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
            </radialGradient>
          </defs>

          {/* Rod */}
          <line
            x1="140"
            y1="85"
            x2="140"
            y2="300"
            stroke="url(#rodGradient2)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Rod shadow */}
          <line
            x1="142"
            y1="85"
            x2="142"
            y2="300"
            stroke="rgba(0, 0, 0, 0.2)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Weight */}
          <circle cx="140" cy="310" r="18" fill="url(#weightGradient2)" stroke="#64748b" strokeWidth="1" />
          
          {/* Weight highlight */}
          <circle cx="135" cy="305" r="6" fill="rgba(255, 255, 255, 0.15)" />
        </motion.svg>
      </div>
    </div>
  );
}