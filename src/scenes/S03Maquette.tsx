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

const Unit: React.FC<{
  label: string;
  flex?: number;
  dot?: boolean;
  color?: string;
}> = ({label, flex = 1, dot, color = 'rgba(255,255,255,0.07)'}) => (
  <div
    style={{
      flex,
      background: color,
      border: '1px solid rgba(255,255,255,0.22)',
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      color: COLORS.white,
      fontSize: 24,
      fontWeight: 600,
      padding: '0 8px',
      textAlign: 'center',
    }}
  >
    {label}
    {dot ? <span style={{color: COLORS.gold, fontSize: 30}}>●</span> : null}
  </div>
);

// Un niveau du bâtiment qui « se construit » (monte + apparaît)
const Level: React.FC<{
  delay: number;
  tag: string;
  tagColor?: string;
  children: React.ReactNode;
  height: number;
}> = ({delay, tag, tagColor = COLORS.muted, children, height}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 200}});
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: 30,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 110,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          color: tagColor,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          flex: 1,
          height,
          display: 'flex',
          gap: 14,
          padding: 14,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: 14,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const S03Maquette: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '80px 130px'}}>
        <SectionHeader
          kicker="Maquette du bâtiment"
          title="Élévation — trois niveaux, un usage mixte"
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            marginTop: 60,
            maxWidth: 1500,
          }}
        >
          {/* Toit / bandeau signature */}
          <Rise delay={95}>
            <div
              style={{
                marginLeft: 140,
                textAlign: 'center',
                color: COLORS.gold,
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: 4,
              }}
            >
              R+2 — JACUZZI + HAMMAM DANS CHAQUE UNITÉ (●)
            </div>
          </Rise>
          <Level delay={80} tag="R+2" tagColor={COLORS.gold} height={150}>
            <Unit label="Studio 1" dot color="rgba(212,169,78,0.14)" />
            <Unit label="Studio 2" dot color="rgba(212,169,78,0.14)" />
            <Unit label="Chambre 1" dot color="rgba(212,169,78,0.14)" />
            <Unit label="Chambre 2" dot color="rgba(212,169,78,0.14)" />
            <Unit label="Chambre 3" dot color="rgba(212,169,78,0.14)" />
          </Level>
          <Level delay={55} tag="R+1" height={150}>
            <Unit label="Appartement 3 chambres" flex={3} color="rgba(14,124,123,0.20)" />
            <Unit label="Appartement 2 chambres" flex={2} color="rgba(14,124,123,0.20)" />
          </Level>
          <Level delay={30} tag="RDC" height={150}>
            <Unit label="Parking" flex={3} />
            <Unit label="Shop-café" flex={2} color="rgba(212,169,78,0.10)" />
          </Level>
          {/* Piscine */}
          <Rise delay={115}>
            <div style={{display: 'flex', gap: 30, marginLeft: 140, alignItems: 'center'}}>
              <div
                style={{
                  width: 420,
                  height: 74,
                  borderRadius: 40,
                  background: 'linear-gradient(180deg, #1a9ec9, #10688a)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: COLORS.white,
                  fontSize: 26,
                  fontWeight: 600,
                }}
              >
                Piscine extérieure 6 × 4 m
              </div>
              <div style={{color: COLORS.muted, fontSize: 24}}>
                résidents &amp; clients du shop-café
              </div>
            </div>
          </Rise>
          <Rise delay={135}>
            <div style={{color: COLORS.muted, fontSize: 21, marginLeft: 140, marginTop: 8}}>
              Maquette d&apos;élévation illustrative — proportions indicatives, à affiner avec
              les plans d&apos;architecte définitifs.
            </div>
          </Rise>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};
