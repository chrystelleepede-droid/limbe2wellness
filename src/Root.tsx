import React from 'react';
import {AbsoluteFill, Composition, Sequence, continueRender, delayRender} from 'remotion';
import {FPS, SCENES, TOTAL_FRAMES, loadFonts} from './theme';
import {BuildingIllustration} from './components/BuildingIllustration';
import {ProgressBar, SceneFade} from './components/common';
import {S01Titre} from './scenes/S01Titre';
import {S02Concept} from './scenes/S02Concept';
import {S02bPositionnement} from './scenes/S02bPositionnement';
import {S03Maquette} from './scenes/S03Maquette';
import {S04Etage1} from './scenes/S04Etage1';
import {S05Etage2} from './scenes/S05Etage2';
import {S06VueMer} from './scenes/S06VueMer';
import {S07Chantier} from './scenes/S07Chantier';
import {S08Calendrier} from './scenes/S08Calendrier';
import {S09Financement} from './scenes/S09Financement';
import {S10Rentabilite} from './scenes/S10Rentabilite';
import {S11Revenus} from './scenes/S11Revenus';
import {S12Synthese} from './scenes/S12Synthese';

const ORDER: Array<[keyof typeof SCENES, React.FC]> = [
  ['titre', S01Titre],
  ['concept', S02Concept],
  ['positionnement', S02bPositionnement],
  ['maquette', S03Maquette],
  ['etage1', S04Etage1],
  ['etage2', S05Etage2],
  ['vueMer', S06VueMer],
  ['chantier', S07Chantier],
  ['calendrier', S08Calendrier],
  ['financement', S09Financement],
  ['rentabilite', S10Rentabilite],
  ['revenus', S11Revenus],
  ['synthese', S12Synthese],
];

const Main: React.FC = () => {
  const [handle] = React.useState(() => delayRender('Chargement des polices'));
  React.useEffect(() => {
    Promise.all(loadFonts())
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  let from = 0;
  return (
    <AbsoluteFill style={{background: '#04101c'}}>
      {ORDER.map(([key, Scene]) => {
        const duration = SCENES[key];
        const seq = (
          <Sequence key={key} from={from} durationInFrames={duration} name={key}>
            <SceneFade duration={duration}>
              <Scene />
            </SceneFade>
          </Sequence>
        );
        from += duration;
        return seq;
      })}
      <ProgressBar />
    </AbsoluteFill>
  );
};

// Planche fixe de l'illustration du bâtiment (export PNG pour le dossier)
const BatimentStill: React.FC = () => {
  const [handle] = React.useState(() => delayRender('Chargement des polices'));
  React.useEffect(() => {
    Promise.all(loadFonts())
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill style={{background: '#eef6fa'}}>
      <BuildingIllustration highlight="none" showLabels animated={false} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Limbe2Wellness"
        component={Main}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batiment"
        component={BatimentStill}
        durationInFrames={1}
        fps={FPS}
        width={1650}
        height={1080}
      />
    </>
  );
};
