import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const SERVICES = [
  {
    icon: '🅿',
    title: 'Parking',
    text: 'Stationnement sécurisé au rez-de-chaussée pour résidents et clientèle du café.',
  },
  {
    icon: '☕',
    title: 'Shop-café',
    text: 'Petit commerce de proximité générant un revenu locatif ou d’exploitation additionnel.',
  },
  {
    icon: '🌊',
    title: 'Petit-déjeuner & piscine',
    text: 'Piscine extérieure 6 × 4 m accessible aux résidents et clients du shop-café, en supplément du loyer de base.',
  },
];

export const S11Revenus: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 130px'}}>
        <SectionHeader
          kicker="Revenus complémentaires"
          title="Des services qui renforcent le modèle"
        />
        <div style={{display: 'flex', gap: 50, marginTop: 80}}>
          {SERVICES.map((s, i) => (
            <Rise key={s.title} delay={30 + i * 16} style={{flex: 1}}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 24,
                  padding: '46px 44px',
                  minHeight: 360,
                }}
              >
                <div style={{fontSize: 64, marginBottom: 30}}>{s.icon}</div>
                <div style={{color: COLORS.white, fontSize: 38, fontWeight: 700, marginBottom: 18}}>
                  {s.title}
                </div>
                <div style={{color: COLORS.muted, fontSize: 27, lineHeight: 1.5}}>{s.text}</div>
              </div>
            </Rise>
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
