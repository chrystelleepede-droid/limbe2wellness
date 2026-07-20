import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {BuildingIllustration} from '../components/BuildingIllustration';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

const SERVICES = [
  {
    icon: '🅿',
    title: 'Parking',
    text: 'Stationnement sécurisé au rez-de-chaussée pour résidents et clientèle du shop-restaurant.',
  },
  {
    icon: '☕',
    title: 'Shop-restaurant & bar',
    text: 'Machine à café expresso et croissants chauds, pizza et repas chauds à midi, bar ouvert 7j/7 — ouvert aux résidents comme au public.',
  },
  {
    icon: '🌊',
    title: 'Petit-déjeuner & piscine',
    text: 'Piscine extérieure 6 × 4 m accessible aux résidents et clients du shop-restaurant, en supplément du loyer.',
  },
];

export const S11Revenus: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 110px'}}>
        <SectionHeader
          kicker="Revenus complémentaires"
          title="Des services qui renforcent le modèle"
        />
        <div style={{display: 'flex', gap: 70, marginTop: 45, alignItems: 'center'}}>
          <Rise delay={18} style={{flex: '0 0 880px'}}>
            <div
              style={{
                width: 880,
                height: 580,
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              }}
            >
              <BuildingIllustration highlight="rdc" showLabels={false} animated={false} />
            </div>
          </Rise>
          <div style={{display: 'flex', flexDirection: 'column', gap: 30, flex: 1}}>
            {SERVICES.map((s, i) => (
              <Rise key={s.title} delay={30 + i * 16}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 20,
                    padding: '28px 34px',
                    display: 'flex',
                    gap: 28,
                    alignItems: 'center',
                  }}
                >
                  <div style={{fontSize: 52}}>{s.icon}</div>
                  <div>
                    <div
                      style={{color: COLORS.white, fontSize: 32, fontWeight: 700, marginBottom: 8}}
                    >
                      {s.title}
                    </div>
                    <div style={{color: COLORS.muted, fontSize: 24, lineHeight: 1.45}}>
                      {s.text}
                    </div>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
