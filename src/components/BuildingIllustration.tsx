import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from '../theme';

export type BuildingHighlight = 'none' | 'rdc' | 'r1' | 'r2';

// Perspective « promoteur » du bâtiment fini : façade à arches (fidèle au
// chantier), parking + shop-café au RDC, piscine, palmiers, mer en fond.
// highlight : met un niveau en avant en assombrissant les autres.
export const BuildingIllustration: React.FC<{
  highlight?: BuildingHighlight;
  showLabels?: boolean;
  delayBase?: number;
  animated?: boolean;
}> = ({highlight = 'none', showLabels = true, delayBase = 0, animated = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const reveal = (delay: number) => {
    if (!animated) return 1;
    return spring({frame: frame - delayBase - delay, fps, config: {damping: 200}});
  };
  // mult permet d'atténuer un niveau non mis en avant (le style écrase
  // l'attribut SVG opacity, donc tout passe par ici)
  const riseStyle = (delay: number, dist = 26, mult = 1): React.CSSProperties => {
    const p = reveal(delay);
    return {
      opacity: p * mult,
      transform: `translateY(${interpolate(p, [0, 1], [dist, 0])}px)`,
    };
  };

  const dim = (level: Exclude<BuildingHighlight, 'none'>) =>
    highlight !== 'none' && highlight !== level ? 0.28 : 1;

  // Géométrie de la façade
  const BX = 250; // gauche du bâtiment
  const BW = 640; // largeur
  const R2_Y = 150;
  const R2_H = 132;
  const R1_Y = 294;
  const R1_H = 138;
  const RDC_Y = 444;
  const RDC_H = 138;
  const GROUND = RDC_Y + RDC_H;

  const arch = (x: number, y: number, w: number, h: number) =>
    `M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z`;

  const units = [0, 1, 2, 3, 4];
  const unitW = (BW - 60) / 5;

  const palm = (x: number, y: number, s: number, flip = false) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0 C 4 -30 2 -60 8 -88" stroke="#8a6b46" strokeWidth={7} fill="none" />
      {[-80, -40, 0, 40, 80, 120].map((a) => (
        <path
          key={a}
          d={`M8 -88 q ${34 * Math.cos((a * Math.PI) / 180)} ${
            -20 + 22 * Math.sin((a * Math.PI) / 180)
          } ${62 * Math.cos((a * Math.PI) / 180)} ${8 + 30 * Math.sin((a * Math.PI) / 180)}`}
          stroke="#2f8f4e"
          strokeWidth={7}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      <circle cx={8} cy={-88} r={6} fill="#6d4c2f" />
    </g>
  );

  const car = (x: number, color: string) => (
    <g transform={`translate(${x} ${GROUND - 34})`}>
      <rect x={0} y={8} width={92} height={20} rx={9} fill={color} />
      <path d="M16 10 q 10 -14 30 -14 q 22 0 30 14 Z" fill={color} opacity={0.85} />
      <circle cx={22} cy={30} r={9} fill="#1b2733" stroke="#4a5a68" strokeWidth={3} />
      <circle cx={72} cy={30} r={9} fill="#1b2733" stroke="#4a5a68" strokeWidth={3} />
    </g>
  );

  return (
    <svg viewBox="0 0 1100 720" style={{width: '100%', height: '100%', display: 'block'}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aednf5" />
          <stop offset="0%" stopColor="#a8dcf0" />
          <stop offset="70%" stopColor="#dff2f9" />
          <stop offset="100%" stopColor="#f3f8f5" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f86ad" />
          <stop offset="100%" stopColor="#5db3cf" />
        </linearGradient>
        <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4cc3e0" />
          <stop offset="100%" stopColor="#1f8fb5" />
        </linearGradient>
        <linearGradient id="glassArch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9bd" />
          <stop offset="100%" stopColor="#f2c877" />
        </linearGradient>
        <linearGradient id="glassWin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfe7ef" />
          <stop offset="100%" stopColor="#79bfd4" />
        </linearGradient>
      </defs>

      {/* Ciel, soleil, mer, sol */}
      <rect x={0} y={0} width={1100} height={720} fill="url(#sky)" rx={18} />
      <circle cx={985} cy={92} r={44} fill="#ffd977" opacity={0.9} />
      <g style={riseStyle(0, 0)}>
        <rect x={0} y={430} width={1100} height={80} fill="url(#sea)" opacity={0.85} />
        {[70, 300, 760, 980].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${452 + (i % 2) * 22} q 14 -7 28 0 q 14 7 28 0`}
            stroke="#e8f6fb"
            strokeWidth={3.5}
            fill="none"
            opacity={0.7}
          />
        ))}
        <path d="M690 448 l 16 -18 l 5 18 Z M710 448 l -3 -26 l 22 26 Z" fill="#f6fbfd" />
      </g>
      <rect x={0} y={505} width={1100} height={215} fill="#e6dcc3" />
      <rect x={0} y={505} width={1100} height={10} fill="#cfc3a4" />

      {/* ————— RDC : parking + shop-café ————— */}
      <g style={riseStyle(4, 26, dim('rdc'))}>
        <rect x={BX - 14} y={RDC_Y} width={BW + 28} height={RDC_H} fill="#12212f" />
        {/* voitures dans le parking */}
        {car(BX + 36, '#3f6f8f')}
        {car(BX + 160, '#b0533f')}
        {/* piliers */}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={BX + 8 + i * ((BW * 0.55) / 3.2)}
            y={RDC_Y}
            width={22}
            height={RDC_H}
            fill="#f5efe3"
            stroke="#d8cdb2"
            strokeWidth={2}
          />
        ))}
        {/* shop-café à droite */}
        <rect x={BX + BW * 0.58} y={RDC_Y} width={BW * 0.42 + 14} height={RDC_H} fill="#f5efe3" />
        <rect
          x={BX + BW * 0.62}
          y={RDC_Y + 52}
          width={BW * 0.34}
          height={RDC_H - 60}
          fill="url(#glassWin)"
          stroke="#ffffff"
          strokeWidth={4}
        />
        {/* auvent rayé */}
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M ${BX + BW * 0.6 + i * (BW * 0.38) / 6} ${RDC_Y + 22} h ${(BW * 0.38) / 6} l 8 22 h -${(BW * 0.38) / 6 + 8} Z`}
              fill={i % 2 === 0 ? COLORS.teal : '#f6f1e7'}
            />
          ))}
        </g>
        <text
          x={BX + BW * 0.79}
          y={RDC_Y + 14}
          textAnchor="middle"
          fontSize={22}
          fontWeight={700}
          fill="#0b2237"
          fontFamily="Poppins, sans-serif"
        >
          SHOP-CAFÉ
        </text>
        {/* tables terrasse */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${BX + BW * 0.63 + i * 70} ${GROUND + 16})`}>
            <circle cx={0} cy={0} r={13} fill="#0e7c7b" />
            <rect x={-2.5} y={0} width={5} height={18} fill="#0b2237" />
          </g>
        ))}
      </g>

      {/* ————— R+1 : arches (comme la structure réelle) ————— */}
      <g style={riseStyle(16, 26, dim('r1'))}>
        <rect x={BX - 14} y={R1_Y} width={BW + 28} height={R1_H} fill="#f5efe3" />
        <rect x={BX - 14} y={R1_Y + R1_H - 6} width={BW + 28} height={12} fill="#d8cdb2" />
        {units.map((i) => {
          const x = BX + 30 + i * unitW + 10;
          return (
            <g key={i}>
              <path
                d={arch(x, R1_Y + 22, unitW - 34, R1_H - 40)}
                fill="url(#glassArch)"
                stroke="#ffffff"
                strokeWidth={4}
              />
            </g>
          );
        })}
        {/* garde-corps du balcon filant */}
        <rect x={BX - 6} y={R1_Y + R1_H - 34} width={BW + 12} height={5} fill="#0b2237" />
        {Array.from({length: 22}).map((_, i) => (
          <rect
            key={i}
            x={BX + i * (BW / 21.5)}
            y={R1_Y + R1_H - 32}
            width={3.5}
            height={26}
            fill="#0b2237"
            opacity={0.85}
          />
        ))}
      </g>

      {/* ————— R+2 : 5 unités jacuzzi/hammam ————— */}
      <g style={riseStyle(28, 26, dim('r2'))}>
        <rect x={BX - 14} y={R2_Y} width={BW + 28} height={R2_H} fill="#f5efe3" />
        <rect x={BX - 14} y={R2_Y + R2_H - 6} width={BW + 28} height={12} fill="#d8cdb2" />
        {units.map((i) => {
          const x = BX + 30 + i * unitW + 10;
          return (
            <g key={i}>
              <rect
                x={x}
                y={R2_Y + 30}
                width={unitW - 34}
                height={R2_H - 52}
                rx={8}
                fill="url(#glassWin)"
                stroke="#ffffff"
                strokeWidth={4}
              />
              {/* pastille jacuzzi + vapeur */}
              <circle cx={x + unitW - 46} cy={R2_Y + 44} r={9} fill={COLORS.gold} />
              <path
                d={`M ${x + 14} ${R2_Y + 52} q 5 -8 0 -15 M ${x + 26} ${R2_Y + 52} q 5 -8 0 -15`}
                stroke={COLORS.gold}
                strokeWidth={3.5}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>

      {/* ————— Toit + enseigne ————— */}
      <g style={riseStyle(38)}>
        <rect x={BX - 26} y={R2_Y - 22} width={BW + 52} height={26} rx={6} fill="#e8dfc8" />
        <rect x={BX + BW / 2 - 205} y={R2_Y - 74} width={410} height={46} rx={10} fill="#0b2237" />
        <text
          x={BX + BW / 2}
          y={R2_Y - 42}
          textAnchor="middle"
          fontSize={27}
          fontWeight={700}
          fill="#ffffff"
          fontFamily="Poppins, sans-serif"
        >
          LIMBE 2 <tspan fill={COLORS.gold}>WELLNESS</tspan>
        </text>
      </g>

      {/* ————— Piscine 6×4 m au premier plan ————— */}
      <g
        style={riseStyle(48, 26, highlight === 'none' || highlight === 'rdc' ? 1 : 0.28)}
      >
        <rect x={110} y={586} width={260} height={116} rx={26} fill="#efe6cf" stroke="#d8cdb2" strokeWidth={4} />
        <rect x={124} y={598} width={232} height={92} rx={20} fill="url(#pool)" />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${146 + i * 70} ${626 + (i % 2) * 22} q 16 -9 32 0 q 16 9 32 0`}
            stroke="#d9f3fa"
            strokeWidth={4}
            fill="none"
            opacity={0.85}
          />
        ))}
        <path d="M344 600 v 66 M358 600 v 66 M344 614 h 14 M344 640 h 14" stroke="#f4f8f9" strokeWidth={5} fill="none" />
        <text x={228} y={676} textAnchor="middle" fontSize={21} fontWeight={700} fill="#f0fbff" fontFamily="Poppins, sans-serif">
          Piscine 6 × 4 m
        </text>
      </g>

      {/* Palmiers */}
      <g style={riseStyle(54)}>
        {palm(46, GROUND + 26, 1.1)}
        {palm(985, GROUND + 14, 1.3, true)}
        {palm(935, GROUND + 6, 0.85)}
      </g>

      {/* Allée */}
      <g style={riseStyle(20)}>
        <rect x={BX + 150} y={GROUND + 26} width={260} height={26} rx={12} fill="#cfc3a4" opacity={0.7} />
      </g>

      {/* Surbrillance du niveau sélectionné */}
      {highlight === 'r2' ? (
        <rect x={BX - 22} y={R2_Y - 8} width={BW + 44} height={R2_H + 16} rx={12} fill="none" stroke={COLORS.gold} strokeWidth={6} />
      ) : null}
      {highlight === 'r1' ? (
        <rect x={BX - 22} y={R1_Y - 8} width={BW + 44} height={R1_H + 16} rx={12} fill="none" stroke={COLORS.gold} strokeWidth={6} />
      ) : null}
      {highlight === 'rdc' ? (
        <rect x={BX - 22} y={RDC_Y - 8} width={BW + 44} height={RDC_H + 16} rx={12} fill="none" stroke={COLORS.gold} strokeWidth={6} />
      ) : null}

      {/* Étiquettes de niveaux */}
      {showLabels ? (
        <g fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={30}>
          <g style={riseStyle(34)}>
            <text x={BX - 60} y={R2_Y + R2_H / 2 + 10} textAnchor="end" fill={highlight === 'r1' || highlight === 'rdc' ? '#8a9aa8' : COLORS.gold}>
              R+2
            </text>
            <line x1={BX - 48} y1={R2_Y + R2_H / 2} x2={BX - 20} y2={R2_Y + R2_H / 2} stroke={COLORS.gold} strokeWidth={4} />
          </g>
          <g style={riseStyle(22)}>
            <text x={BX - 60} y={R1_Y + R1_H / 2 + 10} textAnchor="end" fill={highlight === 'r2' || highlight === 'rdc' ? '#8a9aa8' : '#20657f'}>
              R+1
            </text>
            <line x1={BX - 48} y1={R1_Y + R1_H / 2} x2={BX - 20} y2={R1_Y + R1_H / 2} stroke="#20657f" strokeWidth={4} />
          </g>
          <g style={riseStyle(10)}>
            <text x={BX - 60} y={RDC_Y + RDC_H / 2 + 10} textAnchor="end" fill={highlight === 'r1' || highlight === 'r2' ? '#8a9aa8' : '#20657f'}>
              RDC
            </text>
            <line x1={BX - 48} y1={RDC_Y + RDC_H / 2} x2={BX - 20} y2={RDC_Y + RDC_H / 2} stroke="#20657f" strokeWidth={4} />
          </g>
        </g>
      ) : null}
    </svg>
  );
};
