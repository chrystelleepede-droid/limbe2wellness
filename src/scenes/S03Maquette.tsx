import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {COLORS, SCENES} from '../theme';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const POINTS = [
  ['RDC', 'Parking sécurisé, shop-restaurant avec bar 7j/7 et piscine extérieure 6 × 4 m'],
  ['R+1', 'Appartement 3 chambres + appartement 2 chambres, meublés'],
  ['R+2', '2 studios & 3 chambres — jacuzzi, écran et hammam dans chaque unité'],
];

export const S03Maquette: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, SCENES.maquette], [1.02, 1.12]);

  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '70px 110px'}}>
        <SectionHeader
          kicker="Maquette du bâtiment"
          title="Maquette 3D du projet — un usage mixte sur trois niveaux"
        />
        <div style={{display: 'flex', gap: 60, marginTop: 40, alignItems: 'center'}}>
          {/* Maquette 3D fournie par le porteur du projet */}
          <Rise delay={18} style={{flex: '0 0 1050px'}}>
            <div
              style={{
                width: 1050,
                height: 690,
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                position: 'relative',
              }}
            >
              <Img
                src={staticFile('maquette-3d.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${zoom})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 20,
                  color: '#54707f',
                  fontSize: 17,
                  fontWeight: 500,
                }}
              >
                Maquette 3D — non contractuelle
              </div>
            </div>
          </Rise>
          <div style={{display: 'flex', flexDirection: 'column', gap: 32, flex: 1}}>
            {POINTS.map(([tag, text], i) => (
              <Rise key={tag} delay={45 + i * 18}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderLeft: `7px solid ${i === 2 ? COLORS.gold : COLORS.teal}`,
                    borderRadius: 18,
                    padding: '28px 32px',
                  }}
                >
                  <div
                    style={{
                      color: i === 2 ? COLORS.gold : COLORS.tealLight,
                      fontSize: 30,
                      fontWeight: 700,
                      marginBottom: 10,
                    }}
                  >
                    {tag}
                  </div>
                  <div style={{color: '#c3d3de', fontSize: 26, lineHeight: 1.45}}>{text}</div>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
