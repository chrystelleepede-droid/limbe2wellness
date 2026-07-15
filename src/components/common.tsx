import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

// Fond commun : dégradé marine profond + halo doré discret
export const SceneBackground: React.FC<{children?: React.ReactNode}> = ({
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.navy} 0%, ${COLORS.navyDeep} 60%, #04101c 100%)`,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 1200,
          height: 1200,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(212,169,78,0.10) 0%, transparent 65%)`,
          top: -400,
          right: -300,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1000,
          height: 1000,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(14,124,123,0.16) 0%, transparent 65%)`,
          bottom: -450,
          left: -250,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// Fondu d'entrée/sortie appliqué à toute la scène
export const SceneFade: React.FC<{
  duration: number;
  children: React.ReactNode;
}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 12, duration - 12, duration],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

// Titre de section : petit label doré + gros titre blanc
export const SectionHeader: React.FC<{
  kicker: string;
  title: string;
  delay?: number;
}> = ({kicker, title, delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({frame: frame - delay, fps, config: {damping: 200}});
  const y = interpolate(progress, [0, 1], [40, 0]);
  return (
    <div style={{opacity: progress, transform: `translateY(${y}px)`}}>
      <div
        style={{
          color: COLORS.gold,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 10,
          textTransform: 'uppercase',
          marginBottom: 14,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          color: COLORS.white,
          fontSize: 62,
          fontWeight: 700,
          lineHeight: 1.12,
        }}
      >
        {title}
      </div>
    </div>
  );
};

// Élément qui monte en fondu avec un délai
export const Rise: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({frame: frame - delay, fps, config: {damping: 200}});
  const y = interpolate(progress, [0, 1], [50, 0]);
  return (
    <div style={{opacity: progress, transform: `translateY(${y}px)`, ...style}}>
      {children}
    </div>
  );
};

// Carte KPI (chiffre + libellé)
export const KpiCard: React.FC<{
  value: string;
  label: string;
  sub?: string;
  delay: number;
  accent?: string;
  width?: number | string;
}> = ({value, label, sub, delay, accent = COLORS.gold, width = 480}) => {
  return (
    <Rise delay={delay}>
      <div
        style={{
          width,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderTop: `6px solid ${accent}`,
          borderRadius: 20,
          padding: '38px 42px',
        }}
      >
        <div
          style={{
            color: COLORS.muted,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          {label}
        </div>
        <div style={{color: COLORS.white, fontSize: 58, fontWeight: 700, lineHeight: 1.05}}>
          {value}
        </div>
        {sub ? (
          <div style={{color: COLORS.muted, fontSize: 25, marginTop: 14, lineHeight: 1.4}}>
            {sub}
          </div>
        ) : null}
      </div>
    </Rise>
  );
};

// Cadre vertical pour les vidéos filmées au téléphone
export const PortraitVideoCard: React.FC<{
  children: React.ReactNode;
  caption?: string;
  width?: number;
  height?: number;
  delay?: number;
}> = ({children, caption, width = 380, height = 640, delay = 0}) => {
  return (
    <Rise delay={delay}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
        <div
          style={{
            width,
            height,
            borderRadius: 26,
            overflow: 'hidden',
            border: `3px solid ${COLORS.gold}`,
            boxShadow: '0 30px 70px rgba(0,0,0,0.55)',
            position: 'relative',
            background: '#000',
          }}
        >
          {children}
        </div>
        {caption ? (
          <div
            style={{
              color: COLORS.goldLight,
              fontSize: 27,
              fontWeight: 600,
              textAlign: 'center',
            }}
          >
            {caption}
          </div>
        ) : null}
      </div>
    </Rise>
  );
};

// Barre de progression discrète en bas de l'écran
export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: 8,
        width: `${(frame / durationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.gold})`,
      }}
    />
  );
};
