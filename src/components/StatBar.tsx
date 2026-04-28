import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS } from '../utils';

interface StatBarProps {
  label: string;
  value: number;
  delay: number;
}

export const StatBar: React.FC<StatBarProps> = ({ label, value, delay }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const barWidth = interpolate(frame, [delay + 10, delay + 55], [0, value], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div style={{ width: '100%', opacity }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 20, color: COLORS.white, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 20, color: COLORS.green, fontWeight: 700 }}>
          {Math.round(barWidth)}%
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 8,
          backgroundColor: 'rgba(35,170,155,0.15)',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${barWidth}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${COLORS.greenAccent}, ${COLORS.green})`,
            borderRadius: 4,
          }}
        />
      </div>
    </div>
  );
};
