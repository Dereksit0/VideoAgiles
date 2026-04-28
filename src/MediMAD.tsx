import { AbsoluteFill, Sequence, staticFile, interpolate } from 'remotion';
import { Audio } from '@remotion/media';
import { loadFont } from '@remotion/google-fonts/Inter';
import { Intro } from './components/scenes/Intro';
import { Problema } from './components/scenes/Problema';
import { Solucion } from './components/scenes/Solucion';
import { Pacientes } from './components/scenes/Pacientes';
import { AgendaConsultas } from './components/scenes/AgendaConsultas';
import { Modulos } from './components/scenes/Modulos';
import { Reportes } from './components/scenes/Reportes';
import { Cierre } from './components/scenes/Cierre';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['latin'],
});

export const MediMAD: React.FC = () => {

  return (
    <AbsoluteFill style={{ 
      background: `radial-gradient(ellipse at center, #232F3F 40%, #0d1520 100%)`, 
      fontFamily 
    }}>
      {/* Background music with fade in/out */}
      <Audio
        src={staticFile('musica.mp3')}
        startFrom={30}
        loop
        volume={(f) =>
          interpolate(f, [0, 15, 1035, 1050], [0, 0.7, 0.7, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* RHYTHMIC TIMINGS: 120 BPM = 1 beat every 15 frames at 30 fps */}

      {/* Scene 1: Intro — 0 to 120 (4s, 8 beats) */}
      <Sequence durationInFrames={120} premountFor={30}>
        <Intro />
      </Sequence>

      {/* Scene 2: Problema — 120 to 240 (4s, 8 beats) */}
      <Sequence from={120} durationInFrames={120} premountFor={30}>
        <Problema />
      </Sequence>

      {/* Scene 3: Solucion — 240 to 360 (4s, 8 beats) */}
      <Sequence from={240} durationInFrames={120} premountFor={30}>
        <Solucion />
      </Sequence>

      {/* Scene 4: Pacientes — 360 to 480 (4s, 8 beats) */}
      <Sequence from={360} durationInFrames={120} premountFor={30}>
        <Pacientes />
      </Sequence>

      {/* Scene 5: AgendaConsultas — 480 to 600 (4s, 8 beats) */}
      <Sequence from={480} durationInFrames={120} premountFor={30}>
        <AgendaConsultas />
      </Sequence>

      {/* Scene 6: Modulos — 600 to 780 (6s, 12 beats) */}
      <Sequence from={600} durationInFrames={180} premountFor={30}>
        <Modulos />
      </Sequence>

      {/* Scene 7: Reportes — 780 to 900 (4s, 8 beats) */}
      <Sequence from={780} durationInFrames={120} premountFor={30}>
        <Reportes />
      </Sequence>

      {/* Scene 8: Cierre — 900 to 1050 (5s, 10 beats) */}
      <Sequence from={900} durationInFrames={150} premountFor={30}>
        <Cierre />
      </Sequence>

    </AbsoluteFill>
  );
};
