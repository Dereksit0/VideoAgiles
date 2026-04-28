import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { COLORS, fadeIn, slideUp } from '../../utils';
import { Particles } from '../Particles';
import { ScreenMockup } from '../ScreenMockup';
import { StatBar } from '../StatBar';

export const Reportes: React.FC = () => {
  const frame = useCurrentFrame();

  // Timings aligned to beats (multiples of 15 frames)
  const labelOpacity = fadeIn(frame, 0, 10);
  const labelSlide = slideUp(frame, 0, 10);

  const line1Opacity = fadeIn(frame, 15, 10);
  const line1Slide = slideUp(frame, 15, 10);

  const line2Opacity = fadeIn(frame, 30, 10);
  const line2Slide = slideUp(frame, 30, 10);

  const descOpacity = fadeIn(frame, 90, 10);
  const descSlide = slideUp(frame, 90, 10);

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Particles />

      {/* Left: reportes mockup */}
      <div
        style={{
          flex: '0 0 60%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 40,
          paddingRight: 20,
        }}
      >
        <ScreenMockup image="reportes.png" delay={15} width="100%" />
      </div>

      {/* Right: stats */}
      <div
        style={{
          flex: '0 0 40%',
          paddingRight: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            opacity: labelOpacity,
            transform: `translateY(${labelSlide}px)`,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.green,
            letterSpacing: 4,
          }}
        >
          REPORTES
        </div>

        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Slide}px)`,
            fontSize: 66,
            color: COLORS.white,
            lineHeight: 1.2,
          }}
        >
          Estadísticas en
        </div>

        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Slide}px)`,
            fontSize: 76,
            fontWeight: 800,
            color: COLORS.green,
            marginTop: -8,
            marginBottom: 8,
          }}
        >
          tiempo real
        </div>

        {/* StatBar delays */}
        <StatBar label="Pacientes registrados" value={92} delay={45} />
        <StatBar label="Consultas completadas" value={87} delay={60} />
        <StatBar label="Satisfacción" value={98} delay={75} />

        <div
          style={{
            opacity: descOpacity,
            transform: `translateY(${descSlide}px)`,
            fontSize: 24,
            color: COLORS.textSecondary,
            marginTop: 8,
            lineHeight: 1.6,
          }}
        >
          Toma decisiones basadas en datos con reportes automáticos.
        </div>
      </div>
    </AbsoluteFill>
  );
};
