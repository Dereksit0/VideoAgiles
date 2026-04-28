import {
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  interpolate,
  Img,
  staticFile,
  Easing,
} from 'remotion';
import { COLORS, fadeIn, slideUp, popIn, beatPulse } from '../../utils';
import { Particles } from '../Particles';

export const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene fade-out: local 135–150
  const overallOpacity = interpolate(frame, [135, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  // Timings aligned to beats (multiples of 15 frames)
  const logoScale = popIn(frame, 0, fps);
  const logoOpacity = fadeIn(frame, 0, 10);

  const titleOpacity = fadeIn(frame, 15, 10);
  const titleSlide = slideUp(frame, 15, 10);

  const uniOpacity = fadeIn(frame, 30, 10);
  const uniSlide = slideUp(frame, 30, 10);

  const lineWidth = interpolate(frame, [45, 60], [0, 300], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const tagOpacity = fadeIn(frame, 60, 10);
  const tagSlide = slideUp(frame, 60, 10);

  // Green radial glow build-up
  const glowOpacity = interpolate(frame, [0, 60], [0, 0.15], {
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
        justifyContent: 'center',
        opacity: overallOpacity,
      }}
    >
      {/* Green radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.greenAccent} 0%, transparent 60%)`,
          opacity: glowOpacity,
          pointerEvents: 'none',
        }}
      />

      <Particles />

      <Img
        src={staticFile('logo.png')}
        style={{
          height: 350,
          width: 'auto',
          transform: `scale(${logoScale * beatPulse(frame, 15)})`,
          opacity: logoOpacity,
          filter: 'drop-shadow(0 0 30px rgba(14, 176, 132, 0.6))',
          marginBottom: 24,
        }}
      />

      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleSlide}px)`,
          fontSize: 100,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: '-2px',
        }}
      >
        MediMAD
      </div>

      <div
        style={{
          opacity: uniOpacity,
          transform: `translateY(${uniSlide}px)`,
          fontSize: 40,
          color: COLORS.green,
          marginTop: 8,
          marginBottom: 16,
        }}
      >
        Universidad Madero
      </div>

      <div
        style={{
          width: lineWidth,
          height: 2,
          backgroundColor: COLORS.greenAccent,
          borderRadius: 2,
          marginBottom: 16,
        }}
      />

      <div
        style={{
          opacity: tagOpacity,
          transform: `translateY(${tagSlide}px)`,
          fontSize: 28,
          color: COLORS.textSecondary,
          letterSpacing: '1px',
        }}
      >
        Tecnología al servicio de la salud
      </div>
    </AbsoluteFill>
  );
};
