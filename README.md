# LIMBE 2 WELLNESS — Vidéo de présentation (Remotion)

Vidéo animée de 90 secondes destinée au dossier de financement bancaire du projet
**LIMBE 2 WELLNESS** : résidence d'appartements meublés avec jacuzzi & hammam à Limbe, Cameroun.

## Contenu de la vidéo (12 séquences)

1. **Titre** — LIMBE 2 WELLNESS, dossier de financement
2. **Le concept** — différenciation, revenus diversifiés, emplacement
3. **Maquette du bâtiment** — maquette 3D fournie (fichier 3MF rendu en image), 3 niveaux (RDC parking + shop-restaurant, R+1, R+2)
4. **Premier étage** — appartement 3 chambres + appartement 2 chambres
5. **Deuxième étage (signature)** — 2 studios & 3 chambres avec jacuzzi, écran et hammam (extraits de la vidéo de la chambre témoin)
6. **L'emplacement** — vue dégagée sur la mer (photo prise depuis la dalle)
7. **État du chantier** — extraits vidéo des travaux en cours (mai 2026)
8. **Calendrier** — échéancier jusqu'à la livraison en juin 2027
9. **Financement** — apport 85 000 € (≈ 56 M FCFA), prêt sollicité 35 M FCFA (gros œuvre
   uniquement ; finitions et ameublement en fonds propres)
10. **Rentabilité** — 50 000 FCFA / jour sur 20 jours d'occupation, soit 1 M FCFA / unité / mois,
    potentiel 7 M FCFA / mois
11. **Revenus complémentaires** — parking, shop-restaurant avec bar 7j/7 (expresso, croissants,
    pizza, repas chauds à midi — ouvert aux résidents et au public), petit-déjeuner & piscine
12. **Synthèse** — récapitulatif et appel à la décision

## Utilisation

```bash
npm install

# Prévisualiser dans le studio Remotion
npm run dev

# Rendre la vidéo finale (out/limbe2-wellness.mp4)
npm run render
```

## Structure

- `src/Root.tsx` — composition principale (1920×1080, 30 fps, 2700 frames = 90 s)
- `src/theme.ts` — couleurs, police (Poppins), durées des scènes
- `src/scenes/` — les 12 scènes
- `src/components/common.tsx` — composants partagés (fond, titres, cartes, cadres vidéo)
- `public/` — vidéos du chantier et de la chambre témoin, photo vue mer, polices

## Note

Le PowerPoint du dossier (12 slides, même trame) a été créé séparément :
`Projet_immobilier_meublé_avec_jacuzzi.pptx`.
