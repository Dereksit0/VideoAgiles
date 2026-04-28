import {
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  interpolate,
} from 'remotion';
import { COLORS, fadeIn, slideUp, popIn, beatPulse } from '../../utils';
import { Particles } from '../Particles';

// Positions on the right half of 1920x1080
const ICON_POSITIONS = [
  { x: 950, y: 280, rot: 12 },
  { x: 1230, y: 360, rot: -8 },
  { x: 1470, y: 240, rot: 15 },
  { x: 1090, y: 580, rot: -12 },
  { x: 1350, y: 680, rot: 7 },
  { x: 1570, y: 460, rot: -15 },
];
const CHAOS_ICONS = ['📊', '📋', '❌', '📂', '⚠️', '🗂️'];

export const Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timings aligned to beats (multiples of 15 frames)
  const antesOpacity = fadeIn(frame, 0, 10);
  const antesSlide = slideUp(frame, 0, 10);
  const excelOpacity = fadeIn(frame, 15, 10);
  const excelSlide = slideUp(frame, 15, 10);
  const datosOpacity = fadeIn(frame, 30, 10);
  const datosSlide = slideUp(frame, 30, 10);
  const controlOpacity = fadeIn(frame, 45, 10);
  const controlSlide = slideUp(frame, 45, 10);

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Particles />

      {/* Left text block */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            opacity: antesOpacity,
            transform: `translateY(${antesSlide}px)`,
            fontSize: 60,
            color: COLORS.textSecondary,
          }}
        >
          Antes...
        </div>
        <div
          style={{
            opacity: excelOpacity,
            transform: `translateY(${excelSlide}px)`,
            fontSize: 70,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          Excel. Desorden.
        </div>
        <div
          style={{
            opacity: datosOpacity,
            transform: `translateY(${datosSlide}px)`,
            fontSize: 70,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          Datos perdidos.
        </div>
        <div
          style={{
            opacity: controlOpacity,
            transform: `translateY(${controlSlide}px)`,
            fontSize: 80,
            fontWeight: 800,
            color: '#ff4444',
          }}
        >
          Sin control.
        </div>
      </div>

      {/* Chaos icons — right side */}
      {CHAOS_ICONS.map((icon, i) => {
        // Fast staggered appearance
        const iconDelay = 30 + i * 5;
        const iconScale = popIn(frame, iconDelay, fps);
        const iconOpacity = fadeIn(frame, iconDelay, 10);
        // Pulse on the beat
        const pulse = beatPulse(frame, 15);
        const pos = ICON_POSITIONS[i];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              fontSize: 80,
              opacity: iconOpacity,
              transform: `
                translateY(${interpolate(iconOpacity, [0, 1], [40, 0])}px)
                rotate(${pos.rot}deg)
                scale(${iconScale * pulse})
              `,
            }}
          >
            {icon}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
