import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {COLORS} from '../theme';
import {BuildingIllustration} from '../components/BuildingIllustration';
import {
  PortraitVideoCard,
  SceneBackground,
  SectionHeader,
} from '../components/common';

// Extraits de la vidéo de référence (chambre témoin) :
// ~9 s hammam bois, ~26 s jacuzzi allumé, ~37 s écran puis chambre meublée
const CLIPS = [
  {trimBefore: 26 * 30, caption: 'Jacuzzi en chambre'},
  {trimBefore: 6 * 30, caption: 'Hammam encastrable'},
  {trimBefore: 37 * 30, caption: 'Écran face au lit'},
];

export const S05Etage2: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 110px'}}>
        <div style={{maxWidth: 1180}}>
          <SectionHeader
            kicker="Deuxième étage — signature du projet"
            title="2 studios & 3 chambres, chacun avec jacuzzi et hammam"
          />
        </div>
        {/* Rappel de la perspective, R+2 en surbrillance */}
        <div
          style={{
            position: 'absolute',
            top: 66,
            right: 110,
            width: 430,
            height: 280,
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.25)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          <BuildingIllustration highlight="r2" showLabels={false} animated={false} />
        </div>
        <div
          style={{
            display: 'flex',
            gap: 70,
            marginTop: 40,
            alignItems: 'flex-start',
          }}
        >
          {CLIPS.map((c, i) => (
            <PortraitVideoCard
              key={c.caption}
              caption={c.caption}
              delay={30 + i * 15}
              width={350}
              height={560}
            >
              <OffthreadVideo
                muted
                src={staticFile('chambre-jacuzzi.mp4')}
                trimBefore={c.trimBefore}
                style={{width: '100%', height: '100%', objectFit: 'cover'}}
              />
            </PortraitVideoCard>
          ))}
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 42,
            left: 110,
            right: 110,
            textAlign: 'center',
            color: '#c3d3de',
            fontSize: 28,
            lineHeight: 1.45,
          }}
        >
          Chaque unité du 2ème étage intègre un <b style={{color: COLORS.gold}}>jacuzzi avec
          écran intégré</b> et un <b style={{color: COLORS.gold}}>hammam encastrable</b> —
          un standing rare pour un immeuble locatif meublé.
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
