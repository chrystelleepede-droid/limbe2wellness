import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {COLORS} from '../theme';
import {
  PortraitVideoCard,
  Rise,
  SceneBackground,
  SectionHeader,
} from '../components/common';

// Extraits de la vidéo de référence (chambre témoin) :
// ~9 s hammam bois, ~26 s jacuzzi allumé, ~37 s écran puis chambre meublée
const CLIPS = [
  {trimBefore: 26 * 30, caption: 'Jacuzzi en chambre'},
  {trimBefore: 9 * 30, caption: 'Hammam encastrable'},
  {trimBefore: 37 * 30, caption: 'Écran face au lit'},
];

export const S05Etage2: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 110px'}}>
        <SectionHeader
          kicker="Deuxième étage — signature du projet"
          title="2 studios & 3 chambres, chacun avec jacuzzi et hammam"
        />
        <div
          style={{
            display: 'flex',
            gap: 70,
            marginTop: 55,
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          {CLIPS.map((c, i) => (
            <PortraitVideoCard
              key={c.caption}
              caption={c.caption}
              delay={30 + i * 15}
              width={370}
              height={600}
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
        <Rise delay={80}>
          <div
            style={{
              marginTop: 45,
              textAlign: 'center',
              color: '#c3d3de',
              fontSize: 29,
              lineHeight: 1.45,
            }}
          >
            Chaque unité du 2ème étage intègre un <b style={{color: COLORS.gold}}>jacuzzi avec
            écran intégré</b> et un <b style={{color: COLORS.gold}}>hammam encastrable</b> —
            un standing rare pour un immeuble locatif meublé.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
