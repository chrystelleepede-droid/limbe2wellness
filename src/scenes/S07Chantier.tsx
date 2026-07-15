import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {COLORS} from '../theme';
import {BuildingIllustration} from '../components/BuildingIllustration';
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
          <Rise delay={55} style={{alignSelf: 'center', maxWidth: 480}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
              {[
                'Terrain, fondations et structure déjà réalisés sur fonds propres',
                'Dalles, poteaux et élévations des 2 étages en cours',
                'Vidéo tournée sur site — mai 2026',
              ].map((t) => (
                <div key={t} style={{display: 'flex', gap: 20, alignItems: 'flex-start'}}>
                  <div style={{color: COLORS.gold, fontSize: 32, lineHeight: 1.2}}>✓</div>
                  <div style={{color: '#c3d3de', fontSize: 27, lineHeight: 1.45}}>{t}</div>
                </div>
              ))}
              {/* Cap : du chantier au bâtiment fini */}
              <div
                style={{
                  marginTop: 10,
                  width: 470,
                  height: 300,
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: `2px solid ${COLORS.gold}`,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
                  position: 'relative',
                }}
              >
                <BuildingIllustration highlight="none" showLabels={false} animated={false} />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(11,34,55,0.85)',
                    color: COLORS.goldLight,
                    fontSize: 21,
                    fontWeight: 600,
                    textAlign: 'center',
                    padding: '8px 0',
                  }}
                >
                  Objectif : le bâtiment livré — juin 2027
                </div>
              </div>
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
