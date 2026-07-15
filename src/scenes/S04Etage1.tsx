import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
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
      <AbsoluteFill style={{padding: '100px 130px'}}>
        <SectionHeader kicker="Premier étage" title="Deux appartements meublés" />
        <div style={{display: 'flex', gap: 60, marginTop: 90}}>
          {APPARTS.map((a, i) => (
            <Rise key={a.n} delay={35 + i * 20} style={{flex: 1}}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderLeft: `8px solid ${COLORS.teal}`,
                  borderRadius: 24,
                  padding: '56px 60px',
                  display: 'flex',
                  gap: 50,
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 150,
                    fontWeight: 700,
                    color: COLORS.gold,
                    lineHeight: 1,
                  }}
                >
                  {a.n}
                </div>
                <div>
                  <div
                    style={{
                      color: COLORS.white,
                      fontSize: 42,
                      fontWeight: 700,
                      marginBottom: 20,
                    }}
                  >
                    {a.title}
                  </div>
                  <div style={{color: COLORS.muted, fontSize: 29, lineHeight: 1.5}}>{a.text}</div>
                </div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise delay={85}>
          <div
            style={{
              marginTop: 80,
              color: '#c3d3de',
              fontSize: 30,
              textAlign: 'center',
            }}
          >
            Des surfaces pensées pour la location meublée longue et courte durée.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
