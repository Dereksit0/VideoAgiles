import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { COLORS, beatPulse } from '../utils';

interface ModuleCardProps {
  icon: string;
  title: string;
  delay: number;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ icon, title, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const translateY = interpolate(progress, [0, 1], [40, 0]);
  const pulse = beatPulse(frame, 15);

  const glowProgress = interpolate(localFrame, [0, 15, 30], [0, 1, 0.3], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 280,
        height: 160,
        backgroundColor: COLORS.card,
        border: '1px solid rgba(35,170,155,0.3)',
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        opacity,
        transform: `translateY(${translateY}px) scale(${pulse})`,
        boxShadow: `0 0 ${30 * glowProgress}px rgba(35,170,155,${0.5 * glowProgress})`,
      }}
    >
      <span style={{ fontSize: 60 }}>{icon}</span>
      <span
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: COLORS.white,
          textAlign: 'center',
        }}
      >
        {title}
      </span>
    </div>
  );
};
