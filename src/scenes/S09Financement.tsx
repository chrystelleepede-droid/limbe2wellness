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
    value: 85000,
    prefix: '',
    unit: ' €',
    unitLine: '≈ 56 M FCFA',
    sub: 'Terrain, fondations et structure réalisés à ce jour, sur fonds propres',
    accent: COLORS.teal,
  },
  {
    label: 'Prêt sollicité',
    value: 35,
    prefix: '',
    unit: ' M',
    unitLine: 'FCFA',
    sub: 'Achèvement du gros œuvre uniquement',
    accent: COLORS.gold,
    highlight: true,
  },
  {
    label: 'Coût engagé (apport + prêt)',
    value: 91,
    prefix: '≈ ',
    unit: ' M',
    unitLine: 'FCFA (≈ 139 000 €)',
    sub: 'Hors finitions et ameublement, financés en fonds propres complémentaires',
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
                <div style={{color: COLORS.white, fontSize: 78, fontWeight: 700, lineHeight: 1}}>
                  <Counter target={it.value} delay={45 + i * 20} prefix={it.prefix} />
                  <span style={{fontSize: 44, color: it.accent, fontWeight: 700}}>{it.unit}</span>
                </div>
                <div style={{color: it.accent, fontSize: 30, fontWeight: 600, marginTop: 8}}>
                  {it.unitLine}
                </div>
                <div style={{color: COLORS.muted, fontSize: 26, marginTop: 26, lineHeight: 1.45}}>
                  {it.sub}
                </div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise delay={100}>
          <div
            style={{
              marginTop: 55,
              padding: '28px 40px',
              borderRadius: 18,
              background: 'rgba(212,169,78,0.10)',
              border: `1px solid rgba(212,169,78,0.5)`,
              color: '#e9dfc8',
              fontSize: 28,
              lineHeight: 1.45,
              maxWidth: 1620,
            }}
          >
            Le prêt couvre <b style={{color: COLORS.gold}}>exclusivement le gros œuvre</b>. Les
            finitions et l&apos;ameublement seront financés en{' '}
            <b style={{color: COLORS.gold}}>apport personnel</b>, comme le terrain et la structure
            déjà réalisés.
          </div>
        </Rise>
        <Rise delay={118}>
          <div style={{color: COLORS.muted, fontSize: 22, marginTop: 28}}>
            Montants indicatifs à confirmer avec le devis détaillé de l&apos;entreprise en charge
            des travaux.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
