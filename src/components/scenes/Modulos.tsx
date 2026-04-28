import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { COLORS, fadeIn, slideUp } from '../../utils';
import { Particles } from '../Particles';
import { ModuleCard } from '../ModuleCard';

const MODULES = [
  { icon: '🥗', title: 'Nutrición' },
  { icon: '🩹', title: 'Lesiones' },
  { icon: '🏃', title: 'Fisioterapia' },
  { icon: '📦', title: 'Inventario' },
  { icon: '🔔', title: 'Alertas' },
  { icon: '📊', title: 'Reportes' },
];
// Timings aligned to beats (multiples of 15 frames)
const CARD_DELAYS = [30, 45, 60, 75, 90, 105];

export const Modulos: React.FC = () => {
  const frame = useCurrentFrame();

  const line1Opacity = fadeIn(frame, 0, 10);
  const line1Slide = slideUp(frame, 0, 10);
  const line2Opacity = fadeIn(frame, 15, 10);
  const line2Slide = slideUp(frame, 15, 10);

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 190,
        paddingBottom: 60,
      }}
    >
      <Particles />

      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Slide}px)`,
            fontSize: 66,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          Todo lo que necesitas
        </div>
        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Slide}px)`,
            fontSize: 66,
            fontWeight: 800,
            color: COLORS.green,
          }}
        >
          en un sistema
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 280px)',
          gap: 24,
        }}
      >
        {MODULES.map((mod, i) => (
          <ModuleCard key={i} icon={mod.icon} title={mod.title} delay={CARD_DELAYS[i]} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
