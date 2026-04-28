import { useCurrentFrame, useVideoConfig, Img, staticFile, interpolate, spring, Easing } from 'remotion';
import { COLORS } from '../utils';

interface ScreenMockupProps {
  image: string;
  delay: number;
  width?: number | string;
}

export const ScreenMockup: React.FC<ScreenMockupProps> = ({ image, delay, width = 900 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  const opacity = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const translateY = interpolate(progress, [0, 1], [60, 0]);
  const bob = Math.sin(frame / 20) * 4;

  return (
    <div
      style={{
        width,
        opacity,
        transform: `translateY(${translateY + bob}px)`,
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 0 60px rgba(35,170,155,0.25), 0 20px 60px rgba(0,0,0,0.5)',
        border: '1px solid rgba(35,170,155,0.15)',
        backgroundColor: COLORS.card,
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile(image)}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
    </div>
  );
};
