import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {COLORS} from '../theme';
import {
  PortraitVideoCard,
  Rise,
  SceneBackground,
  SectionHeader,
} from '../components/common';

export const S07Chantier: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 110px'}}>
        <SectionHeader kicker="État du chantier" title="Un chantier déjà bien engagé" />
        <div
          style={{
            display: 'flex',
            gap: 90,
            marginTop: 55,
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <PortraitVideoCard
            caption="Structure en cours — dalles et poteaux"
            delay={30}
            width={400}
            height={620}
          >
            <OffthreadVideo
              muted
              src={staticFile('chantier-1.mp4')}
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          </PortraitVideoCard>
          <Rise delay={55} style={{alignSelf: 'center', maxWidth: 460}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 34}}>
              {[
                'Terrain, fondations et structure déjà réalisés sur fonds propres',
                'Dalles, poteaux et élévations des 2 étages en cours',
                'Vidéo tournée sur site — mai 2026',
              ].map((t) => (
                <div key={t} style={{display: 'flex', gap: 20, alignItems: 'flex-start'}}>
                  <div style={{color: COLORS.gold, fontSize: 34, lineHeight: 1.2}}>✓</div>
                  <div style={{color: '#c3d3de', fontSize: 29, lineHeight: 1.45}}>{t}</div>
                </div>
              ))}
            </div>
          </Rise>
          <PortraitVideoCard
            caption="Gros œuvre — élévation des étages"
            delay={45}
            width={400}
            height={620}
          >
            <OffthreadVideo
              muted
              src={staticFile('chantier-2.mp4')}
              trimBefore={2 * 30}
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          </PortraitVideoCard>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
