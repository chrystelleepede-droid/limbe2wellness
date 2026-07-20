import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const CONSTATS = [
  {
    stat: '100 %',
    tag: 'Spécificité wellness',
    text: 'Toutes les unités du 2ème étage avec jacuzzi, écran et hammam privatifs — des prestations hôtelières haut de gamme en location meublée.',
  },
  {
    stat: '0',
    tag: 'Offre comparable recensée',
    text: 'Aucune résidence meublée combinant wellness en chambre et shop-restaurant avec bar intégré identifiée dans l’offre publiée à Limbe.',
  },
  {
    stat: 'Vue mer',
    tag: 'Emplacement rare',
    text: 'Destination balnéaire du Sud-Ouest, terrain en hauteur face à la mer — demande touristique et d’affaires soutenue.',
  },
];

export const S02bPositionnement: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 120px'}}>
        <SectionHeader
          kicker="Étude de positionnement"
          title="Une offre spécialisée, sans équivalent recensé à Limbe"
        />
        <div style={{display: 'flex', gap: 50, marginTop: 60}}>
          {CONSTATS.map((c, i) => (
            <Rise key={c.tag} delay={30 + i * 18} style={{flex: 1}}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 24,
                  padding: '44px 42px',
                  height: 440,
                }}
              >
                <div
                  style={{
                    color: COLORS.gold,
                    fontSize: 84,
                    fontWeight: 700,
                    lineHeight: 1,
                    marginBottom: 26,
                  }}
                >
                  {c.stat}
                </div>
                <div
                  style={{
                    color: COLORS.tealLight,
                    fontSize: 24,
                    fontWeight: 600,
                    letterSpacing: 4,
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  {c.tag}
                </div>
                <div style={{color: COLORS.muted, fontSize: 26, lineHeight: 1.5}}>{c.text}</div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise delay={95}>
          <div
            style={{
              marginTop: 55,
              padding: '30px 42px',
              borderRadius: 20,
              background: 'rgba(14,124,123,0.14)',
              border: `1px solid ${COLORS.teal}`,
              color: '#c3d3de',
              fontSize: 27,
              lineHeight: 1.5,
            }}
          >
            Spécificité + spécialisation ={' '}
            <b style={{color: COLORS.gold}}>une offre fortement différenciée</b> dans la région de
            Limbe face à la mer — analyse comparative de l&apos;offre locative publiée, 2026.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
