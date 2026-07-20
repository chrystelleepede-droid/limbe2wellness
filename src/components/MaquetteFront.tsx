import React from 'react';
import {Img, staticFile} from 'remotion';
import {COLORS} from '../theme';

// Vue de face de la maquette 3D (public/maquette-face.png, 2100 × 1380).
// Fractions verticales mesurées sur le rendu calibré :
//  - dalle RDC (sol)    : y = 0.734
//  - dalle RDC / R+1    : y = 0.537
//  - arase des murs R+1 : y = 0.348
export const BANDS = {
  rdc: {top: 0.537, bottom: 0.734},
  r1: {top: 0.348, bottom: 0.537},
  r2: {top: 0.165, bottom: 0.348}, // niveau à élever (extrapolé au-dessus de l'arase)
} as const;

export type Niveau = keyof typeof BANDS;

const HIGHLIGHT_COLORS: Record<Niveau, string> = {
  rdc: COLORS.tealLight,
  r1: COLORS.tealLight,
  r2: COLORS.gold,
};

const LABELS: Record<Niveau, string> = {
  rdc: 'RDC',
  r1: 'R+1',
  r2: 'R+2 — à élever',
};

// Image de la maquette + surbrillance optionnelle d'un niveau.
// Le conteneur parent fixe la taille ; l'image est affichée entière (contain).
export const MaquetteFront: React.FC<{
  highlight?: Niveau | 'none';
}> = ({highlight = 'none'}) => {
  const band = highlight === 'none' ? null : BANDS[highlight];
  const color = highlight === 'none' ? '' : HIGHLIGHT_COLORS[highlight];
  const future = highlight === 'r2';
  return (
    <div style={{position: 'relative', width: '100%', height: '100%', background: '#071827'}}>
      <Img
        src={staticFile('maquette-face.png')}
        style={{width: '100%', height: '100%', objectFit: 'fill'}}
      />
      {band ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '4.2%',
              width: '91.6%',
              top: `${band.top * 100}%`,
              height: `${(band.bottom - band.top) * 100}%`,
              background: future ? 'rgba(212,169,78,0.14)' : 'rgba(23,162,160,0.22)',
              border: `3px ${future ? 'dashed' : 'solid'} ${color}`,
              borderRadius: 6,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '5.8%',
              top: `${(band.top + 0.012) * 100}%`,
              background: 'rgba(7,24,39,0.88)',
              border: `2px solid ${color}`,
              borderRadius: 999,
              color,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 2,
              padding: '6px 20px',
              whiteSpace: 'nowrap',
            }}
          >
            {LABELS[highlight as Niveau]}
          </div>
        </>
      ) : null}
    </div>
  );
};
