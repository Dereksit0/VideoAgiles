import {
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  interpolate,
} from 'remotion';
import { COLORS, fadeIn, slideUp, popIn, beatPulse } from '../../utils';
import { Particles } from '../Particles';
import { ScreenMockup } from '../ScreenMockup';

export const Solucion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timings aligned to beats (multiples of 15 frames)
  const badgeScale = popIn(frame, 0, fps);
  const badgeOpacity = fadeIn(frame, 0, 10);

  const line1Opacity = fadeIn(frame, 15, 10);
  const line1Slide = slideUp(frame, 15, 10);

  const line2Opacity = fadeIn(frame, 30, 10);
  const line2Slide = slideUp(frame, 30, 10);

  const underlineWidth = interpolate(frame, [45, 60], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 100,
      }}
    >
      <Particles />

      {/* Badge */}
      <div
        style={{
          transform: `scale(${badgeScale * beatPulse(frame, 15)})`,
          opacity: badgeOpacity,
          backgroundColor: COLORS.greenAccent,
          color: '#fff',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 3,
          padding: '8px 24px',
          borderRadius: 100,
          marginBottom: 32,
        }}
      >
        LA SOLUCIÓN
      </div>

      {/* Main text */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Slide}px)`,
            fontSize: 80,
            color: COLORS.textSecondary,
            marginBottom: 8,
          }}
        >
          Todo en un
        </div>
        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Slide}px)`,
            fontSize: 90,
            fontWeight: 800,
            color: COLORS.white,
            position: 'relative',
            display: 'inline-block',
          }}
        >
          solo lugar.
          <div
            style={{
              position: 'absolute',
              bottom: -4,
              left: 0,
              width: `${underlineWidth}%`,
              height: 4,
              backgroundColor: COLORS.green,
              borderRadius: 2,
            }}
          />
        </div>
      </div>

      {/* Dashboard mockup — centered in the middle of the screen */}
      <div
        style={{
          position: 'absolute',
          top: '70%', // Centered vertically, slightly lower as requested
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          transform: 'translateY(-50%)',
        }}
      >
        <ScreenMockup image="dashboard.png" delay={45} width={1100} />
      </div>
    </AbsoluteFill>
  );
};
