import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { COLORS, fadeIn, slideUp } from '../../utils';
import { Particles } from '../Particles';
import { ScreenMockup } from '../ScreenMockup';

const BULLETS = [
  'Historial clínico completo',
  'Búsqueda instantánea',
  'Datos siempre actualizados',
];
const BULLET_DELAYS = [60, 75, 90];

export const Pacientes: React.FC = () => {
  const frame = useCurrentFrame();

  // Timings aligned to beats (multiples of 15 frames)
  const labelOpacity = fadeIn(frame, 0, 10);
  const labelSlide = slideUp(frame, 0, 10);

  const line1Opacity = fadeIn(frame, 15, 10);
  const line1Slide = slideUp(frame, 15, 10);

  const line2Opacity = fadeIn(frame, 30, 10);
  const line2Slide = slideUp(frame, 30, 10);

  const descOpacity = fadeIn(frame, 45, 10);
  const descSlide = slideUp(frame, 45, 10);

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

      {/* Left: text block */}
      <div
        style={{
          flex: 0.8,
          paddingLeft: 80,
          paddingRight: 40,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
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
          MÓDULO
        </div>

        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Slide}px)`,
            fontSize: 70,
            color: COLORS.textSecondary,
          }}
        >
          Gestión de
        </div>

        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Slide}px)`,
            fontSize: 90,
            fontWeight: 800,
            color: COLORS.white,
            marginTop: -12,
          }}
        >
          Pacientes
        </div>

        <div
          style={{
            opacity: descOpacity,
            transform: `translateY(${descSlide}px)`,
            fontSize: 26,
            color: COLORS.textSecondary,
            maxWidth: 480,
            lineHeight: 1.6,
          }}
        >
          Registro completo, historial médico y búsqueda instantánea de cada paciente.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
          {BULLETS.map((bullet, i) => {
            const bulletOpacity = fadeIn(frame, BULLET_DELAYS[i], 10);
            const bulletSlide = slideUp(frame, BULLET_DELAYS[i], 10);
            return (
              <div
                key={i}
                style={{
                  opacity: bulletOpacity,
                  transform: `translateY(${bulletSlide}px)`,
                  fontSize: 24,
                  color: COLORS.white,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span style={{ color: COLORS.greenAccent, fontWeight: 700, fontSize: 26 }}>✓</span>
                <span>{bullet}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: mockup */}
      <div
        style={{
          flex: 1.6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingRight: 90,
          marginLeft: -80, // Shift left into the text area slightly
        }}
      >
        <ScreenMockup image="pacientes.png" delay={15} width="100%" />
      </div>
    </AbsoluteFill>
  );
};
