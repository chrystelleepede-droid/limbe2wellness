import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const PILLARS = [
  {
    icon: '♨',
    tag: 'Différenciation',
    title: 'Jacuzzi + hammam en chambre',
    text: 'Seul projet meublé du secteur offrant ce niveau de standing dans chaque unité du 2ème étage.',
  },
  {
    icon: '⬡',
    tag: 'Revenus diversifiés',
    title: 'Location + services',
    text: 'Loyers meublés, petit-déjeuner, piscine, parking et shop-restaurant avec bar au rez-de-chaussée.',
  },
  {
    icon: '☀',
    tag: 'Emplacement',
    title: 'Vue mer, Limbe',
    text: 'Terrain en hauteur avec vue dégagée sur la mer, forte valeur d’agrément.',
  },
];

export const S02Concept: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 120px'}}>
        <SectionHeader
          kicker="Le concept"
          title="Un immeuble d’appartements meublés, pensé comme une expérience bien-être"
        />
        <Rise delay={22}>
          <div
            style={{
              color: '#c3d3de',
              fontSize: 30,
              lineHeight: 1.5,
              marginTop: 30,
              maxWidth: 1500,
            }}
          >
            Rez-de-chaussée commercial, deux étages résidentiels entièrement meublés — et au
            2ème étage, chaque chambre et studio dispose de son propre jacuzzi avec écran et
            d&apos;un hammam encastrable. Un positionnement rare sur ce marché locatif.
          </div>
        </Rise>
        <div style={{display: 'flex', gap: 50, marginTop: 70}}>
          {PILLARS.map((p, i) => (
            <Rise key={p.tag} delay={45 + i * 18} style={{flex: 1}}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 24,
                  padding: '44px 42px',
                  height: 430,
                }}
              >
                <div
                  style={{
                    width: 92,
                    height: 92,
                    borderRadius: 24,
                    background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.tealLight})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 46,
                    color: COLORS.white,
                    marginBottom: 34,
                  }}
                >
                  {p.icon}
                </div>
                <div
                  style={{
                    color: COLORS.gold,
                    fontSize: 24,
                    fontWeight: 600,
                    letterSpacing: 5,
                    textTransform: 'uppercase',
                    marginBottom: 14,
                  }}
                >
                  {p.tag}
                </div>
                <div style={{color: COLORS.white, fontSize: 38, fontWeight: 700, marginBottom: 18}}>
                  {p.title}
                </div>
                <div style={{color: COLORS.muted, fontSize: 27, lineHeight: 1.5}}>{p.text}</div>
              </div>
            </Rise>
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
