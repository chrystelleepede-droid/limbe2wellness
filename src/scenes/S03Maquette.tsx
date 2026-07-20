import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {BANDS, MaquetteFront} from '../components/MaquetteFront';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const IMG_W = 1120;
const IMG_H = 736;
const CARD_X = 1185;

const NIVEAUX = [
  {
    band: BANDS.r2,
    color: COLORS.gold,
    tag: 'R+2 — à élever',
    text: '2 studios & 3 chambres — jacuzzi, écran et hammam dans chaque unité',
    cardTop: 16,
  },
  {
    band: BANDS.r1,
    color: COLORS.tealLight,
    tag: 'R+1',
    text: 'Appartement 3 chambres + appartement 2 chambres, meublés',
    cardTop: 272,
  },
  {
    band: BANDS.rdc,
    color: COLORS.tealLight,
    tag: 'RDC',
    text: 'Parking sécurisé, shop-restaurant avec bar 7j/7 et piscine extérieure 6 × 4 m',
    cardTop: 528,
  },
];

export const S03Maquette: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '64px 110px'}}>
        <SectionHeader
          kicker="Maquette du bâtiment"
          title="Vue de face — un usage mixte sur trois niveaux"
        />
        <div style={{position: 'relative', marginTop: 36, width: 1700, height: IMG_H}}>
          {/* Maquette 3D fournie par le porteur du projet, vue de face */}
          <Rise delay={14}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: IMG_W,
                height: IMG_H,
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              }}
            >
              <MaquetteFront />
              {/* Zone R+2 à élever (pointillés) */}
              <div
                style={{
                  position: 'absolute',
                  left: '4.2%',
                  width: '91.6%',
                  top: `${BANDS.r2.top * 100}%`,
                  height: `${(BANDS.r2.bottom - BANDS.r2.top) * 100}%`,
                  border: `3px dashed ${COLORS.gold}`,
                  background: 'rgba(212,169,78,0.10)',
                  borderRadius: 6,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  right: 18,
                  color: '#54707f',
                  fontSize: 17,
                  fontWeight: 500,
                }}
              >
                Maquette 3D (état du gros œuvre) — non contractuelle
              </div>
            </div>
          </Rise>
          {/* Flèches vers chaque niveau */}
          {NIVEAUX.map((n, i) => {
            const bandCenter = ((n.band.top + n.band.bottom) / 2) * IMG_H;
            const cardMid = n.cardTop + 82;
            return (
              <Rise key={n.tag} delay={40 + i * 18}>
                <svg
                  width={1700}
                  height={IMG_H}
                  viewBox={`0 0 1700 ${IMG_H}`}
                  style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}
                >
                  <defs>
                    <marker
                      id={`fleche-${i}`}
                      viewBox="0 0 12 12"
                      refX="10"
                      refY="6"
                      markerWidth="9"
                      markerHeight="9"
                      orient="auto-start-reverse"
                    >
                      <path d="M 1 1 L 11 6 L 1 11 Z" fill={n.color} />
                    </marker>
                  </defs>
                  <path
                    d={`M ${CARD_X - 6} ${cardMid} L ${IMG_W * 0.93} ${cardMid} L ${IMG_W * 0.8} ${bandCenter}`}
                    stroke={n.color}
                    strokeWidth={4}
                    fill="none"
                    markerEnd={`url(#fleche-${i})`}
                  />
                </svg>
                <div
                  style={{
                    position: 'absolute',
                    left: CARD_X,
                    top: n.cardTop,
                    width: 515,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderLeft: `7px solid ${n.color}`,
                    borderRadius: 18,
                    padding: '22px 28px',
                  }}
                >
                  <div style={{color: n.color, fontSize: 29, fontWeight: 700, marginBottom: 8}}>
                    {n.tag}
                  </div>
                  <div style={{color: '#c3d3de', fontSize: 23, lineHeight: 1.4}}>{n.text}</div>
                </div>
              </Rise>
            );
          })}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
