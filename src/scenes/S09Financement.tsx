import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS} from '../theme';
import {Rise, SceneBackground, SectionHeader} from '../components/common';

// Compteur animé en millions FCFA
const Counter: React.FC<{target: number; delay: number; prefix?: string}> = ({
  target,
  delay,
  prefix = '',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames: 60});
  const value = Math.round(interpolate(p, [0, 1], [0, target]));
  return (
    <span>
      {prefix}
      {value.toLocaleString('fr-FR')}
    </span>
  );
};

const ITEMS = [
  {
    label: 'Apport déjà investi',
    value: 85,
    prefix: '≈ ',
    sub: 'Terrain, fondations et structure réalisés à ce jour',
    accent: COLORS.teal,
  },
  {
    label: 'Prêt sollicité',
    value: 35,
    prefix: '',
    sub: 'Solde du gros œuvre, finitions et ameublement',
    accent: COLORS.gold,
    highlight: true,
  },
  {
    label: 'Coût total du projet',
    value: 120,
    prefix: '≈ ',
    sub: 'Investissement cumulé jusqu’à la livraison',
    accent: COLORS.tealLight,
  },
];

export const S09Financement: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 130px'}}>
        <SectionHeader kicker="Financement" title="Budget du projet" />
        <div style={{display: 'flex', gap: 50, marginTop: 90}}>
          {ITEMS.map((it, i) => (
            <Rise key={it.label} delay={35 + i * 20} style={{flex: 1}}>
              <div
                style={{
                  background: it.highlight ? 'rgba(212,169,78,0.10)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${it.highlight ? 'rgba(212,169,78,0.5)' : 'rgba(255,255,255,0.12)'}`,
                  borderTop: `7px solid ${it.accent}`,
                  borderRadius: 24,
                  padding: '48px 46px',
                  minHeight: 380,
                }}
              >
                <div
                  style={{
                    color: COLORS.muted,
                    fontSize: 27,
                    fontWeight: 600,
                    letterSpacing: 4,
                    textTransform: 'uppercase',
                    marginBottom: 26,
                  }}
                >
                  {it.label}
                </div>
                <div style={{color: COLORS.white, fontSize: 88, fontWeight: 700, lineHeight: 1}}>
                  <Counter target={it.value} delay={45 + i * 20} prefix={it.prefix} />
                  <span style={{fontSize: 44, color: it.accent, fontWeight: 700}}> M</span>
                </div>
                <div style={{color: it.accent, fontSize: 30, fontWeight: 600, marginTop: 8}}>
                  FCFA
                </div>
                <div style={{color: COLORS.muted, fontSize: 26, marginTop: 26, lineHeight: 1.45}}>
                  {it.sub}
                </div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise delay={110}>
          <div style={{color: COLORS.muted, fontSize: 22, marginTop: 50}}>
            Montants indicatifs à confirmer avec le devis détaillé de l&apos;entreprise en charge
            des travaux.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
