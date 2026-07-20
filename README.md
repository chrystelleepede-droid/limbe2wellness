# LIMBE 2 WELLNESS — Vidéo de présentation (Remotion)

Vidéo animée de 97 secondes destinée au dossier de financement bancaire du projet
**LIMBE 2 WELLNESS** : résidence d'appartements meublés avec jacuzzi & hammam à Limbe, Cameroun.

## Contenu de la vidéo (13 séquences)

1. **Titre** — LIMBE 2 WELLNESS, dossier de financement
2. **Le concept** — différenciation, revenus diversifiés, emplacement
3. **Étude de positionnement** — spécificité wellness + shop intégré : offre différenciée, sans
   équivalent recensé à Limbe face à la mer
4. **Maquette du bâtiment** — maquette 3D fournie (vue de face, rendue en image), flèches par
   niveau : RDC parking + shop-restaurant, R+1, R+2 à élever
5. **Premier étage** — appartement 3 chambres + appartement 2 chambres
6. **Deuxième étage (signature)** — 2 studios & 3 chambres avec jacuzzi, écran et hammam (extraits de la vidéo de la chambre témoin)
7. **L'emplacement** — vue dégagée sur la mer (photo prise depuis la dalle)
8. **État du chantier** — extraits vidéo des travaux en cours (mai 2026)
9. **Calendrier** — échéancier jusqu'à la livraison en juin 2027
10. **Financement** — apport 85 000 € (≈ 56 M FCFA), prêt sollicité 35 M FCFA (gros œuvre
   uniquement ; finitions et ameublement en fonds propres)
11. **Rentabilité** — 50 000 FCFA / jour sur 20 jours d'occupation, soit 1 M FCFA / unité / mois,
    potentiel 7 M FCFA / mois
12. **Revenus complémentaires** — parking, shop-restaurant avec bar 7j/7 (expresso, croissants,
    pizza, repas chauds à midi — ouvert aux résidents et au public), petit-déjeuner & piscine
13. **Synthèse** — récapitulatif et appel à la décision

## Utilisation

```bash
npm install

# Prévisualiser dans le studio Remotion
npm run dev

# Rendre la vidéo finale (out/limbe2-wellness.mp4)
npm run render
```

## Structure

- `src/Root.tsx` — composition principale (1920×1080, 30 fps, 2910 frames = 97 s)
- `src/theme.ts` — couleurs, police (Poppins), durées des scènes
- `src/scenes/` — les 13 scènes
- `src/components/common.tsx` — composants partagés (fond, titres, cartes, cadres vidéo)
- `public/` — vidéos du chantier et de la chambre témoin, photo vue mer, polices

## Note

Le PowerPoint du dossier (13 slides, même trame) est dans
`rendu/LIMBE-2-WELLNESS-presentation.pptx`.
