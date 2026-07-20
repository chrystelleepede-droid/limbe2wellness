import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from '../theme';

export type BuildingHighlight = 'none' | 'rdc' | 'r1' | 'r2';

// Planche de présentation type « perspective promoteur » (2.5D) :
// façade avant + pignon en fuite (projection oblique 3:1), toit visible,
// ombres portées, reflets vitrages, balcon filant, végétation, silhouettes.
// highlight : met un niveau en avant en atténuant les autres.

// Géométrie de la façade avant
const BX = 190;
const BW = 640;
const X1 = BX + BW; // 830
const R2_Y = 150;
const R2_H = 132;
const R1_Y = 294;
const R1_H = 138;
const RDC_Y = 444;
const RDC_H = 138;
const GROUND = RDC_Y + RDC_H; // 582
// Profondeur du pignon : vecteur (150, -50) → skewY de -18,4349°
const DEPTH = 150;
const SKEW = -18.4349;

const arch = (x: number, y: number, w: number, h: number) =>
  `M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z`;

const UNITS = [0, 1, 2, 3, 4];
const UNIT_W = (BW - 60) / 5;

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
  // mult : atténuation d'un niveau non mis en avant (le style écrase
  // l'attribut SVG opacity, donc tout passe par ici)
  const riseStyle = (delay: number, dist = 26, mult = 1): React.CSSProperties => {
    const p = reveal(delay);
    return {
      opacity: p * mult,
      transform: `translateY(${interpolate(p, [0, 1], [dist, 0])}px)`,
    };
  };
  const dim = (level: Exclude<BuildingHighlight, 'none'>) =>
    highlight !== 'none' && highlight !== level ? 0.25 : 1;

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
      <ellipse cx={46} cy={32} rx={48} ry={6} fill="#000" opacity={0.25} />
      <rect x={0} y={8} width={92} height={20} rx={9} fill={color} />
      <path d="M16 10 q 10 -14 30 -14 q 22 0 30 14 Z" fill={color} opacity={0.85} />
      <circle cx={22} cy={30} r={9} fill="#1b2733" stroke="#4a5a68" strokeWidth={3} />
      <circle cx={72} cy={30} r={9} fill="#1b2733" stroke="#4a5a68" strokeWidth={3} />
    </g>
  );

  const person = (x: number, y: number, s = 1, tone = '#24455c') => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={tone} opacity={0.92}>
      <circle cx={0} cy={-40} r={7} />
      <path d="M-7 -30 Q 0 -34 7 -30 L 5 -6 L 2 -6 L 2 0 L -2 0 L -2 -6 L -5 -6 Z" />
    </g>
  );

  // Reflet diagonal sur un vitrage
  const glassShine = (x: number, y: number, w: number, h: number) => (
    <path
      d={`M ${x + w * 0.15} ${y + h} L ${x + w * 0.45} ${y} L ${x + w * 0.6} ${y} L ${x + w * 0.3} ${y + h} Z`}
      fill="#ffffff"
      opacity={0.3}
    />
  );

  const levelBand = (level: 'rdc' | 'r1' | 'r2') =>
    level === 'r2' ? [R2_Y, R2_Y + R2_H] : level === 'r1' ? [R1_Y, R1_Y + R1_H] : [RDC_Y, GROUND];

  const sideBand = (level: 'rdc' | 'r1' | 'r2') => {
    const [y0, y1] = levelBand(level);
    return `M ${X1} ${y0} L ${X1 + DEPTH} ${y0 - 50} L ${X1 + DEPTH} ${y1 - 50} L ${X1} ${y1} Z`;
  };

  return (
    <svg viewBox="0 0 1100 720" style={{width: '100%', height: '100%', display: 'block'}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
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
        <linearGradient id="wallFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf5ea" />
          <stop offset="100%" stopColor="#eee4cd" />
        </linearGradient>
        <linearGradient id="glassArch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9bd" />
          <stop offset="100%" stopColor="#f2c877" />
        </linearGradient>
        <linearGradient id="glassWin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9ecf4" />
          <stop offset="100%" stopColor="#6fb6cd" />
        </linearGradient>
        <linearGradient id="parkInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c1a27" />
          <stop offset="100%" stopColor="#1d2f40" />
        </linearGradient>
      </defs>

      {/* Ciel, soleil, nuages, mer, sol */}
      <rect x={0} y={0} width={1100} height={720} fill="url(#sky)" rx={18} />
      <circle cx={990} cy={86} r={42} fill="#ffd977" opacity={0.95} />
      <g fill="#ffffff" opacity={0.8}>
        <ellipse cx={150} cy={92} rx={52} ry={16} />
        <ellipse cx={190} cy={80} rx={40} ry={14} />
        <ellipse cx={640} cy={56} rx={46} ry={13} />
        <ellipse cx={676} cy={46} rx={32} ry={11} />
      </g>
      <g style={riseStyle(0, 0)}>
        <rect x={0} y={430} width={1100} height={78} fill="url(#sea)" opacity={0.85} />
        {[70, 300, 1000].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${450 + (i % 2) * 20} q 14 -7 28 0 q 14 7 28 0`}
            stroke="#e8f6fb"
            strokeWidth={3.5}
            fill="none"
            opacity={0.7}
          />
        ))}
        <path d="M60 448 l 14 -16 l 5 16 Z M78 448 l -3 -24 l 20 24 Z" fill="#f6fbfd" />
      </g>
      <rect x={0} y={503} width={1100} height={217} fill="#e6dcc3" />
      <rect x={0} y={503} width={1100} height={9} fill="#cfc3a4" />

      {/* Ombre portée au sol */}
      <g style={riseStyle(8, 0)}>
        <path
          d={`M ${BX - 6} ${GROUND} L ${X1 + 40} ${GROUND} L ${X1 + 96} ${GROUND + 34} L ${BX + 40} ${GROUND + 34} Z`}
          fill="#a08f68"
          opacity={0.35}
        />
      </g>

      {/* ————— Pignon latéral (projection oblique) ————— */}
      <g transform={`translate(${X1} 0) skewY(${SKEW})`}>
        {/* RDC côté */}
        <g style={riseStyle(4, 26, dim('rdc'))}>
          <rect x={0} y={RDC_Y} width={DEPTH} height={RDC_H} fill="#cdbf9d" />
          <rect x={44} y={RDC_Y + 44} width={56} height={RDC_H - 44} fill="#274050" rx={4} />
          <rect x={50} y={RDC_Y + 50} width={44} height={9} fill="#3e5a6d" />
        </g>
        {/* R+1 côté */}
        <g style={riseStyle(16, 26, dim('r1'))}>
          <rect x={0} y={R1_Y} width={DEPTH} height={R1_H} fill="#d6c8a6" />
          {[22, 86].map((x) => (
            <rect
              key={x}
              x={x}
              y={R1_Y + 34}
              width={44}
              height={R1_H - 62}
              fill="#8fbccb"
              stroke="#f4efe2"
              strokeWidth={3.5}
              rx={4}
            />
          ))}
          <rect x={0} y={R1_Y + R1_H - 10} width={DEPTH} height={10} fill="#c3b491" />
        </g>
        {/* R+2 côté */}
        <g style={riseStyle(28, 26, dim('r2'))}>
          <rect x={0} y={R2_Y} width={DEPTH} height={R2_H} fill="#d6c8a6" />
          {[22, 86].map((x) => (
            <rect
              key={x}
              x={x}
              y={R2_Y + 30}
              width={44}
              height={R2_H - 56}
              fill="#8fbccb"
              stroke="#f4efe2"
              strokeWidth={3.5}
              rx={4}
            />
          ))}
          <rect x={0} y={R2_Y + R2_H - 10} width={DEPTH} height={10} fill="#c3b491" />
        </g>
        {/* Parapet côté */}
        <g style={riseStyle(38)}>
          <rect x={0} y={138} width={DEPTH} height={12} fill="#c9bb97" />
        </g>
      </g>

      {/* ————— Toit (face visible) ————— */}
      <g style={riseStyle(38)}>
        <path
          d={`M ${BX} 138 L ${X1} 138 L ${X1 + DEPTH} 88 L ${BX + DEPTH} 88 Z`}
          fill="#efe8d4"
        />
        <path
          d={`M ${BX + 14} 134 L ${X1 - 14} 134 L ${X1 + DEPTH - 26} 92 L ${BX + DEPTH + 26} 92 Z`}
          fill="none"
          stroke="#d8cdb2"
          strokeWidth={3}
        />
      </g>

      {/* ————— Façade avant ————— */}
      {/* RDC : parking + shop-restaurant */}
      <g style={riseStyle(4, 26, dim('rdc'))}>
        <rect x={BX - 12} y={RDC_Y} width={BW + 24} height={RDC_H} fill="url(#parkInterior)" />
        {car(BX + 40, '#3f6f8f')}
        {car(BX + 168, '#b0533f')}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={BX + 6 + i * ((BW * 0.56) / 3.2)}
              y={RDC_Y}
              width={24}
              height={RDC_H}
              fill="#f5efe3"
            />
            <rect
              x={BX + 24 + i * ((BW * 0.56) / 3.2)}
              y={RDC_Y}
              width={6}
              height={RDC_H}
              fill="#d4c7a8"
            />
          </g>
        ))}
        {/* Shop-restaurant */}
        <rect x={BX + BW * 0.58} y={RDC_Y} width={BW * 0.42 + 12} height={RDC_H} fill="url(#wallFront)" />
        <rect
          x={BX + BW * 0.62}
          y={RDC_Y + 54}
          width={BW * 0.3}
          height={RDC_H - 62}
          fill="url(#glassWin)"
          stroke="#ffffff"
          strokeWidth={4}
        />
        {glassShine(BX + BW * 0.62, RDC_Y + 54, BW * 0.3, RDC_H - 62)}
        {/* porte vitrée */}
        <rect
          x={BX + BW * 0.94}
          y={RDC_Y + 58}
          width={30}
          height={RDC_H - 58}
          fill="#7fb4c6"
          stroke="#ffffff"
          strokeWidth={3}
        />
        {/* auvent rayé + ombre */}
        <rect x={BX + BW * 0.6} y={RDC_Y + 44} width={BW * 0.38 + 8} height={8} fill="#0b2237" opacity={0.18} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M ${BX + BW * 0.6 + (i * (BW * 0.38)) / 6} ${RDC_Y + 20} h ${(BW * 0.38) / 6} l 8 24 h -${(BW * 0.38) / 6 + 8} Z`}
            fill={i % 2 === 0 ? COLORS.teal : '#ead9b0'}
          />
        ))}
        <text
          x={BX + BW * 0.79}
          y={RDC_Y + 13}
          textAnchor="middle"
          fontSize={19}
          fontWeight={700}
          fill="#0b2237"
          fontFamily="Poppins, sans-serif"
        >
          SHOP-RESTAURANT
        </text>
        {/* buissons le long de la façade */}
        {[615, 648, 950, 985].map((x, i) => (
          <g key={x}>
            <circle cx={BX + x - 600 + (i > 1 ? 380 : 0)} cy={GROUND - 6} r={15} fill="#3f9e5f" />
            <circle cx={BX + x - 588 + (i > 1 ? 380 : 0)} cy={GROUND - 14} r={11} fill="#4cb26d" />
          </g>
        ))}
      </g>

      {/* Dalle RDC / R+1 */}
      <g style={riseStyle(14)}>
        <rect x={BX - 16} y={R1_Y + R1_H} width={BW + 32} height={12} fill="#e8dfc8" />
        <rect x={BX - 16} y={R1_Y + R1_H + 10} width={BW + 32} height={3} fill="#cbbfa2" />
      </g>

      {/* R+1 : arches + balcon filant vitré */}
      <g style={riseStyle(16, 26, dim('r1'))}>
        <rect x={BX - 12} y={R1_Y} width={BW + 24} height={R1_H} fill="url(#wallFront)" />
        {UNITS.map((i) => {
          const x = BX + 30 + i * UNIT_W + 10;
          const w = UNIT_W - 34;
          return (
            <g key={i}>
              <path d={arch(x - 4, R1_Y + 18, w + 8, R1_H - 36)} fill="#cbb58a" opacity={0.55} />
              <path d={arch(x, R1_Y + 22, w, R1_H - 40)} fill="#ffe3a6" />
              <path d={arch(x, R1_Y + 22, w, R1_H - 40)} fill="#f2c877" opacity={0.5} />
            </g>
          );
        })}
        {/* garde-corps vitré */}
        <rect x={BX - 8} y={R1_Y + R1_H - 40} width={BW + 16} height={34} fill="#9fd3de" opacity={0.42} />
        <rect x={BX - 8} y={R1_Y + R1_H - 42} width={BW + 16} height={5} fill="#0b2237" />
        {Array.from({length: 12}).map((_, i) => (
          <rect
            key={i}
            x={BX + i * (BW / 11.2)}
            y={R1_Y + R1_H - 40}
            width={3}
            height={34}
            fill="#0b2237"
            opacity={0.55}
          />
        ))}
      </g>

      {/* Dalle R+1 / R+2 */}
      <g style={riseStyle(26)}>
        <rect x={BX - 16} y={R2_Y + R2_H} width={BW + 32} height={12} fill="#e8dfc8" />
        <rect x={BX - 16} y={R2_Y + R2_H + 10} width={BW + 32} height={3} fill="#cbbfa2" />
      </g>

      {/* R+2 : 5 unités jacuzzi/hammam */}
      <g style={riseStyle(28, 26, dim('r2'))}>
        <rect x={BX - 12} y={R2_Y} width={BW + 24} height={R2_H} fill="url(#wallFront)" />
        {UNITS.map((i) => {
          const x = BX + 30 + i * UNIT_W + 10;
          const w = UNIT_W - 34;
          return (
            <g key={i}>
              <rect
                x={x}
                y={R2_Y + 30}
                width={w}
                height={R2_H - 52}
                rx={8}
                fill="url(#glassWin)"
                stroke="#ffffff"
                strokeWidth={4}
              />
              {glassShine(x, R2_Y + 30, w, R2_H - 52)}
              <circle cx={x + w - 14} cy={R2_Y + 44} r={9} fill={COLORS.gold} />
              <path
                d={`M ${x + 12} ${R2_Y + 54} q 5 -8 0 -15 M ${x + 24} ${R2_Y + 54} q 5 -8 0 -15`}
                stroke={COLORS.gold}
                strokeWidth={3.5}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>

      {/* Parapet avant + enseigne */}
      <g style={riseStyle(38)}>
        <rect x={BX - 18} y={138} width={BW + 36} height={14} rx={4} fill="#efe6ce" />
        <rect x={BX - 18} y={150} width={BW + 36} height={3} fill="#cbbfa2" />
        <rect x={452} y={92} width={8} height={30} fill="#0b2237" />
        <rect x={662} y={92} width={8} height={30} fill="#0b2237" />
        <rect x={BX + BW / 2 - 205} y={44} width={410} height={50} rx={10} fill="#0b2237" />
        <text
          x={BX + BW / 2}
          y={78}
          textAnchor="middle"
          fontSize={28}
          fontWeight={700}
          fill="#ffffff"
          fontFamily="Poppins, sans-serif"
        >
          LIMBE 2 <tspan fill={COLORS.gold}>WELLNESS</tspan>
        </text>
      </g>

      {/* ————— Piscine 6×4 m (vue oblique) ————— */}
      <g style={riseStyle(48, 26, highlight === 'none' || highlight === 'rdc' ? 1 : 0.25)}>
        <path
          d="M 56 700 L 300 700 L 405 665 L 161 665 Z"
          fill="#efe6cf"
          stroke="#d8cdb2"
          strokeWidth={4}
        />
        <path d="M 82 694 L 284 694 L 378 662 L 176 662 Z" fill="url(#pool)" />
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M ${130 + i * 90} ${688 - i * 8} q 16 -8 32 0 q 16 8 32 0`}
            stroke="#d9f3fa"
            strokeWidth={4}
            fill="none"
            opacity={0.85}
          />
        ))}
        <path d="M 292 672 v 22 M 304 668 v 22 M 292 678 h 12 M 292 688 h 12" stroke="#f4f8f9" strokeWidth={4} fill="none" />
        <g>
          <rect x={92} y={640} width={190} height={30} rx={15} fill="#ffffff" opacity={0.92} />
          <text x={187} y={662} textAnchor="middle" fontSize={20} fontWeight={700} fill="#0b2237" fontFamily="Poppins, sans-serif">
            Piscine 6 × 4 m
          </text>
        </g>
      </g>

      {/* Palmiers + silhouettes */}
      <g style={riseStyle(54)}>
        {palm(42, GROUND + 34, 1.05)}
        {palm(1042, GROUND + 30, 1.25, true)}
        {palm(1000, GROUND + 16, 0.85)}
        {person(560, GROUND + 32, 1.15)}
        {person(596, GROUND + 32, 0.95, '#5c3a24')}
        {person(430, 700, 1.05, '#33566d')}
      </g>

      {/* Surbrillance du niveau sélectionné (façade + pignon) */}
      {highlight !== 'none' ? (
        <g>
          <rect
            x={BX - 22}
            y={levelBand(highlight)[0] - 8}
            width={BW + 44}
            height={levelBand(highlight)[1] - levelBand(highlight)[0] + 16}
            rx={12}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={6}
          />
          <path d={sideBand(highlight)} fill="none" stroke={COLORS.gold} strokeWidth={5} opacity={0.8} />
        </g>
      ) : null}

      {/* Étiquettes de niveaux */}
      {showLabels ? (
        <g fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={30}>
          <g style={riseStyle(34)}>
            <text
              x={BX - 60}
              y={R2_Y + R2_H / 2 + 10}
              textAnchor="end"
              fill={highlight === 'r1' || highlight === 'rdc' ? '#8a9aa8' : COLORS.gold}
            >
              R+2
            </text>
            <line x1={BX - 48} y1={R2_Y + R2_H / 2} x2={BX - 20} y2={R2_Y + R2_H / 2} stroke={COLORS.gold} strokeWidth={4} />
          </g>
          <g style={riseStyle(22)}>
            <text
              x={BX - 60}
              y={R1_Y + R1_H / 2 + 10}
              textAnchor="end"
              fill={highlight === 'r2' || highlight === 'rdc' ? '#8a9aa8' : '#20657f'}
            >
              R+1
            </text>
            <line x1={BX - 48} y1={R1_Y + R1_H / 2} x2={BX - 20} y2={R1_Y + R1_H / 2} stroke="#20657f" strokeWidth={4} />
          </g>
          <g style={riseStyle(10)}>
            <text
              x={BX - 60}
              y={RDC_Y + RDC_H / 2 + 10}
              textAnchor="end"
              fill={highlight === 'r1' || highlight === 'r2' ? '#8a9aa8' : '#20657f'}
            >
              RDC
            </text>
            <line x1={BX - 48} y1={RDC_Y + RDC_H / 2} x2={BX - 20} y2={RDC_Y + RDC_H / 2} stroke="#20657f" strokeWidth={4} />
          </g>
        </g>
      ) : null}
    </svg>
  );
};
