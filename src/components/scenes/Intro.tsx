import {
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  interpolate,
  Img,
  staticFile,
  Easing,
} from 'remotion';
import { COLORS, fadeIn, slideUp, beatPulse, popIn } from '../../utils';
import { Particles } from '../Particles';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = popIn(frame, 0, fps) * beatPulse(frame, 15);
  const logoOpacity = fadeIn(frame, 0, 10);

  const titleOpacity = fadeIn(frame, 15, 10);
  const titleSlide = slideUp(frame, 15, 15);
  const tagOpacity = fadeIn(frame, 30, 10);
  const tagSlide = slideUp(frame, 30, 15);

  const lineWidth = interpolate(frame, [45, 60], [0, 200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const glowOpacity = interpolate(frame, [0, 60], [0, 0.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Green radial glow to match the end of the video */}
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
          height: 300,
          width: 'auto',
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
          marginBottom: 24,
        }}
      />

      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleSlide}px)`,
          fontSize: 90,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: '-2px',
          marginBottom: 12,
        }}
      >
        MediMAD
      </div>

      <div
        style={{
          opacity: tagOpacity,
          transform: `translateY(${tagSlide}px)`,
          fontSize: 36,
          fontWeight: 400,
          color: COLORS.green,
          letterSpacing: '1px',
          marginBottom: 24,
        }}
      >
        Sistema Médico · Universidad Madero
      </div>

      <div
        style={{
          width: lineWidth,
          height: 2,
          backgroundColor: COLORS.greenAccent,
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};
