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

type Step = {
  title: string;
  text: string;
  now?: boolean;
  final?: boolean;
  finance?: string;
};

const STEPS: Step[] = [
  {
    title: 'Gros œuvre — en cours',
    text: 'Structure des 2 étages, dalles et élévations',
    now: true,
    finance: 'Achevé grâce au prêt',
  },
  {
    title: 'Second œuvre & finitions',
    text: 'Façade, menuiseries, installation jacuzzi & hammam',
    finance: 'Fonds propres',
  },
  {
    title: 'Ameublement',
    text: 'Équipement complet des 7 unités meublées',
    finance: 'Fonds propres',
  },
  {title: 'Juin 2027', text: 'Livraison & mise en exploitation', final: true},
];

export const S08Calendrier: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lineP = spring({frame: frame - 40, fps, config: {damping: 200}, durationInFrames: 90});

  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 130px'}}>
        <SectionHeader kicker="Calendrier" title="Échéancier des travaux" />
        <div style={{position: 'relative', marginTop: 110}}>
          {/* Ligne de temps */}
          <div
            style={{
              position: 'absolute',
              top: 26,
              left: 40,
              height: 6,
              width: `${interpolate(lineP, [0, 1], [0, 88])}%`,
              background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.gold})`,
              borderRadius: 3,
            }}
          />
          <div style={{display: 'flex', gap: 40}}>
            {STEPS.map((s, i) => (
              <Rise key={s.title} delay={40 + i * 22} style={{flex: 1}}>
                <div>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: '50%',
                      background: s.final
                        ? COLORS.gold
                        : s.now
                          ? COLORS.teal
                          : 'rgba(255,255,255,0.10)',
                      border: `3px solid ${s.final ? COLORS.goldLight : 'rgba(255,255,255,0.35)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: COLORS.white,
                      fontSize: 26,
                      fontWeight: 700,
                      marginBottom: 34,
                      marginLeft: 12,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 20,
                      padding: '34px 34px',
                      minHeight: 250,
                    }}
                  >
                    <div
                      style={{
                        color: s.final ? COLORS.gold : COLORS.white,
                        fontSize: 33,
                        fontWeight: 700,
                        marginBottom: 16,
                        lineHeight: 1.2,
                      }}
                    >
                      {s.title}
                    </div>
                    <div style={{color: COLORS.muted, fontSize: 26, lineHeight: 1.45}}>{s.text}</div>
                    <div style={{display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20}}>
                      {s.now ? (
                        <div
                          style={{
                            padding: '8px 20px',
                            borderRadius: 30,
                            background: 'rgba(14,124,123,0.25)',
                            border: `1px solid ${COLORS.tealLight}`,
                            color: COLORS.tealLight,
                            fontSize: 22,
                            fontWeight: 600,
                          }}
                        >
                          EN COURS
                        </div>
                      ) : null}
                      {s.finance ? (
                        <div
                          style={{
                            padding: '8px 20px',
                            borderRadius: 30,
                            background:
                              s.finance === 'Fonds propres'
                                ? 'rgba(255,255,255,0.08)'
                                : 'rgba(212,169,78,0.18)',
                            border: `1px solid ${
                              s.finance === 'Fonds propres' ? 'rgba(255,255,255,0.35)' : COLORS.gold
                            }`,
                            color:
                              s.finance === 'Fonds propres' ? '#c3d3de' : COLORS.goldLight,
                            fontSize: 22,
                            fontWeight: 600,
                          }}
                        >
                          {s.finance}
                        </div>
                      ) : null}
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
