import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {BuildingIllustration} from '../components/BuildingIllustration';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const APPARTS = [
  {
    n: '3',
    title: 'Appartement 3 chambres',
    text: 'Séjour, cuisine équipée et 3 chambres meublées — idéal familles ou colocation professionnelle.',
  },
  {
    n: '2',
    title: 'Appartement 2 chambres',
    text: 'Séjour, cuisine équipée et 2 chambres meublées — format couple ou séjour courte durée.',
  },
];

export const S04Etage1: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 110px'}}>
        <SectionHeader kicker="Premier étage" title="Deux appartements meublés" />
        <div style={{display: 'flex', gap: 70, marginTop: 45, alignItems: 'center'}}>
          <Rise delay={20} style={{flex: '0 0 900px'}}>
            <div
              style={{
                width: 900,
                height: 590,
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              }}
            >
              <BuildingIllustration highlight="r1" showLabels delayBase={0} animated={false} />
            </div>
          </Rise>
          <div style={{display: 'flex', flexDirection: 'column', gap: 44, flex: 1}}>
            {APPARTS.map((a, i) => (
              <Rise key={a.n} delay={35 + i * 20}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderLeft: `8px solid ${COLORS.teal}`,
                    borderRadius: 24,
                    padding: '40px 44px',
                    display: 'flex',
                    gap: 40,
                    alignItems: 'center',
                  }}
                >
                  <div style={{fontSize: 110, fontWeight: 700, color: COLORS.gold, lineHeight: 1}}>
                    {a.n}
                  </div>
                  <div>
                    <div
                      style={{color: COLORS.white, fontSize: 37, fontWeight: 700, marginBottom: 14}}
                    >
                      {a.title}
                    </div>
                    <div style={{color: COLORS.muted, fontSize: 26, lineHeight: 1.5}}>{a.text}</div>
                  </div>
                </div>
              </Rise>
            ))}
            <Rise delay={80}>
              <div style={{color: '#c3d3de', fontSize: 26, paddingLeft: 8}}>
                Des surfaces pensées pour la location meublée longue et courte durée.
              </div>
            </Rise>
          </div>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
