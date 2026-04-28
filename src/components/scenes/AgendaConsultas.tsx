import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { COLORS, fadeIn, slideUp } from '../../utils';
import { Particles } from '../Particles';
import { ScreenMockup } from '../ScreenMockup';

const STAT_CARDS = [
  { icon: '📅', label: 'Citas organizadas' },
  { icon: '⏰', label: 'Sin conflictos de horario' },
  { icon: '📝', label: 'Consultas documentadas' },
];
const CARD_DELAYS = [60, 75, 90];

export const AgendaConsultas: React.FC = () => {
  const frame = useCurrentFrame();

  // Timings aligned to beats (multiples of 15 frames)
  const line1Opacity = fadeIn(frame, 0, 10);
  const line1Slide = slideUp(frame, 0, 10);
  
  const line2Opacity = fadeIn(frame, 15, 10);
  const line2Slide = slideUp(frame, 15, 10);

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 40,
      }}
    >
      <Particles />

      {/* Top text */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Slide}px)`,
            fontSize: 66,
            color: COLORS.white,
          }}
        >
          Agenda inteligente y
        </div>
        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Slide}px)`,
            fontSize: 66,
            fontWeight: 800,
            color: COLORS.green,
          }}
        >
          registro de consultas
        </div>
      </div>

      {/* Two mockups side by side */}
      <div
        style={{
          display: 'flex',
          gap: 32,
          width: '96%',
          justifyContent: 'center',
          flex: 1,
          alignItems: 'center',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <ScreenMockup image="agenda.png" delay={30} width="100%" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <ScreenMockup image="consultas.png" delay={45} width="100%" />
        </div>
      </div>

      {/* Bottom stat cards */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 24,
          width: '94%',
          justifyContent: 'center',
        }}
      >
        {STAT_CARDS.map((card, i) => {
          const cardOpacity = fadeIn(frame, CARD_DELAYS[i], 10);
          const cardSlide = slideUp(frame, CARD_DELAYS[i], 10);
          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateY(${cardSlide}px)`,
                flex: 1,
                backgroundColor: COLORS.card,
                border: `1px solid ${COLORS.green}`,
                borderRadius: 16,
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <span style={{ fontSize: 50 }}>{card.icon}</span>
              <span style={{ fontSize: 28, fontWeight: 700, color: COLORS.white }}>
                {card.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
