import {staticFile} from 'remotion';

export const COLORS = {
  navy: '#0b2237',
  navyDeep: '#071827',
  teal: '#0e7c7b',
  tealLight: '#17a2a0',
  gold: '#d4a94e',
  goldLight: '#e8c987',
  sand: '#f6f1e7',
  white: '#ffffff',
  ink: '#12263a',
  muted: '#8aa3b5',
};

export const FONT_FAMILY = `'Poppins', 'Helvetica Neue', Arial, sans-serif`;

export const loadFonts = () => {
  const weights: Array<[string, number]> = [
    ['Poppins-Regular.ttf', 400],
    ['Poppins-Medium.ttf', 500],
    ['Poppins-SemiBold.ttf', 600],
    ['Poppins-Bold.ttf', 700],
  ];
  return weights.map(([file, weight]) => {
    const font = new FontFace(
      'Poppins',
      `url(${staticFile(`fonts/${file}`)}) format('truetype')`,
      {weight: String(weight)}
    );
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(font);
    return font.load();
  });
};

export const FPS = 30;

// Durées des 13 scènes (en frames, total = 2910 = 97 s)
export const SCENES = {
  titre: 180,
  concept: 240,
  positionnement: 210,
  maquette: 270,
  etage1: 195,
  etage2: 300,
  vueMer: 195,
  chantier: 270,
  calendrier: 225,
  financement: 240,
  rentabilite: 210,
  revenus: 180,
  synthese: 195,
};

export const TOTAL_FRAMES = Object.values(SCENES).reduce((a, b) => a + b, 0);
