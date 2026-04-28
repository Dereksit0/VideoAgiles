import { useCurrentFrame } from 'remotion';
import { COLORS } from '../utils';

const PARTICLE_DATA = Array.from({ length: 30 }, (_, i) => ({
  x: ((i * 137.508 + 50) % 100) / 100 * 1920,
  y: ((i * 73.605 + 30) % 100) / 100 * 1080,
  size: 2 + (i % 3),
  color: i % 2 === 0 ? COLORS.green : COLORS.greenAccent,
  baseOpacity: 0.3 + (i % 4) * 0.075,
  amplitude: 15 + (i % 6) * 5,
  phase: (i * 1.1) % (Math.PI * 2),
}));

export const Particles: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {PARTICLE_DATA.map((p, i) => {
        const y = p.y + Math.sin(frame / 30 + p.phase) * p.amplitude;
        const x = p.x + Math.cos(frame / 40 + p.phase) * (p.amplitude * 0.6);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.color,
              opacity: p.baseOpacity,
            }}
          />
        );
      })}
    </div>
  );
};
