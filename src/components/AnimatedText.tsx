import { useCurrentFrame, interpolate, Easing } from 'remotion';

interface AnimatedTextProps {
  text: string;
  delay: number;
  size: number;
  weight?: number;
  color: string;
  stagger?: number;
  maxWidth?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  delay,
  size,
  weight = 400,
  color,
  stagger = 3,
  maxWidth,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.3em',
        maxWidth,
        alignItems: 'baseline',
      }}
    >
      {words.map((word, i) => {
        const wordStart = delay + i * stagger;
        const opacity = interpolate(frame, [wordStart, wordStart + 15], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const translateY = interpolate(frame, [wordStart, wordStart + 20], [40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px)`,
              fontSize: size,
              fontWeight: weight,
              color,
              lineHeight: 1.2,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
