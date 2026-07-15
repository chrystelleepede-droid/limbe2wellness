import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS} from '../theme';
import {Rise, SceneBackground} from '../components/common';

export const S01Titre: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, 180], [1.15, 1.02]);
  const titleSpring = spring({frame: frame - 15, fps, config: {damping: 200}});
  const lineWidth = interpolate(
    spring({frame: frame - 40, fps, config: {damping: 200}}),
    [0, 1],
    [0, 560]
  );

  return (
    <SceneBackground>
      {/* Vue mer en fond, assombrie */}
      <AbsoluteFill style={{opacity: 0.35}}>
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
          background: `linear-gradient(180deg, rgba(7,24,39,0.55) 0%, rgba(7,24,39,0.88) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 120,
        }}
      >
        <Rise delay={5}>
          <div
            style={{
              color: COLORS.goldLight,
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: 12,
              textTransform: 'uppercase',
            }}
          >
            Dossier de financement — Présentation banque
          </div>
        </Rise>
        <div
          style={{
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [60, 0])}px)`,
            color: COLORS.white,
            fontSize: 150,
            fontWeight: 700,
            letterSpacing: 6,
            marginTop: 40,
            lineHeight: 1,
          }}
        >
          LIMBE 2<span style={{color: COLORS.gold}}> WELLNESS</span>
        </div>
        <div
          style={{
            width: lineWidth,
            height: 5,
            background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.gold})`,
            borderRadius: 3,
            marginTop: 44,
          }}
        />
        <Rise delay={55}>
          <div
            style={{
              color: '#d7e3ec',
              fontSize: 40,
              fontWeight: 500,
              marginTop: 44,
              maxWidth: 1300,
              lineHeight: 1.4,
            }}
          >
            Résidence d&apos;appartements meublés avec jacuzzi &amp; hammam
            <br />
            Limbe, Cameroun
          </div>
        </Rise>
        <Rise delay={80}>
          <div style={{display: 'flex', gap: 90, marginTop: 70}}>
            {[
              ['7', 'unités meublées'],
              ['2', 'étages résidentiels'],
              ['2027', 'livraison visée'],
            ].map(([v, l]) => (
              <div key={l} style={{textAlign: 'center'}}>
                <div style={{color: COLORS.gold, fontSize: 74, fontWeight: 700}}>{v}</div>
                <div style={{color: COLORS.muted, fontSize: 28, fontWeight: 500}}>{l}</div>
              </div>
            ))}
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
