import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {Rise} from '../components/common';
import {FONT_FAMILY} from '../theme';

export const S06VueMer: React.FC = () => {
  const frame = useCurrentFrame();
  // Lent panoramique vertical sur la photo (effet Ken Burns)
  const scale = interpolate(frame, [0, 195], [1.35, 1.1]);
  const y = interpolate(frame, [0, 195], [-6, 4]);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, background: '#04101c', overflow: 'hidden'}}>
      <AbsoluteFill>
        <Img
          src={staticFile('vue-mer.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: `50% 30%`,
            transform: `scale(${scale}) translateY(${y}%)`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(7,24,39,0.25) 0%, rgba(7,24,39,0.05) 45%, rgba(7,24,39,0.85) 100%)',
        }}
      />
      <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 130px 100px'}}>
        <Rise delay={20}>
          <div
            style={{
              color: COLORS.gold,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: 10,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            L&apos;emplacement
          </div>
        </Rise>
        <Rise delay={32}>
          <div style={{color: COLORS.white, fontSize: 66, fontWeight: 700}}>
            Vue dégagée sur la mer
          </div>
        </Rise>
        <Rise delay={48}>
          <div style={{color: '#d7e3ec', fontSize: 32, marginTop: 22, maxWidth: 1250, lineHeight: 1.45}}>
            Un terrain en hauteur avec vue panoramique sur l&apos;océan — photo prise depuis la
            dalle du chantier. Un argument fort pour la location courte et longue durée.
          </div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
