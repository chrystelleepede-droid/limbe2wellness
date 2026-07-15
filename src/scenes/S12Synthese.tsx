import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';
import {Rise} from '../components/common';

export const S12Synthese: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 195], [1.05, 1.15]);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, background: '#04101c', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: 0.28}}>
        <Img
          src={staticFile('vue-mer.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 32%',
            transform: `scale(${zoom})`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(7,24,39,0.75), rgba(7,24,39,0.92))',
        }}
      />
      <AbsoluteFill
        style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 120}}
      >
        <Rise delay={8}>
          <div
            style={{
              color: COLORS.gold,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: 10,
              textTransform: 'uppercase',
            }}
          >
            En synthèse
          </div>
        </Rise>
        <Rise delay={20}>
          <div
            style={{
              color: COLORS.white,
              fontSize: 72,
              fontWeight: 700,
              marginTop: 26,
              maxWidth: 1500,
              lineHeight: 1.15,
            }}
          >
            Un projet à fort potentiel, prêt à être achevé
          </div>
        </Rise>
        <Rise delay={38}>
          <div
            style={{
              color: '#c3d3de',
              fontSize: 31,
              marginTop: 34,
              maxWidth: 1400,
              lineHeight: 1.5,
            }}
          >
            LIMBE 2 WELLNESS allie emplacement rare, positionnement premium et revenus locatifs
            diversifiés. Le prêt sollicité sert exclusivement à achever le gros œuvre ; finitions
            et ameublement suivront en fonds propres, pour une livraison en juin 2027.
          </div>
        </Rise>
        <Rise delay={60}>
          <div style={{display: 'flex', gap: 100, marginTop: 70}}>
            {[
              ['35 000 000 FCFA', 'Prêt sollicité'],
              ['7 unités', 'meublées premium'],
              ['Juin 2027', 'Livraison prévue'],
            ].map(([v, l]) => (
              <div key={l} style={{textAlign: 'center'}}>
                <div style={{color: COLORS.gold, fontSize: 54, fontWeight: 700}}>{v}</div>
                <div style={{color: COLORS.muted, fontSize: 27, fontWeight: 500, marginTop: 8}}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </Rise>
        <Rise delay={80}>
          <div
            style={{
              marginTop: 70,
              color: COLORS.white,
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: 4,
            }}
          >
            LIMBE 2<span style={{color: COLORS.gold}}> WELLNESS</span>
            <span style={{color: COLORS.muted, fontWeight: 400, fontSize: 30}}> — Limbe, Cameroun</span>
          </div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
