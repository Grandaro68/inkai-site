# INKAÏ — site officiel

Site statique de l'artiste INKAÏ (https://inkaidj.com), en anglais et en français.
Construit avec [Astro](https://astro.build), publié sur GitHub Pages.

- **Mettre à jour le contenu** (dates, sorties, sets, photos, bios) : voir [MAINTENANCE.md](MAINTENANCE.md).
- **Ancien site (2025)** : conservé sous l'étiquette Git `v1-legacy`.

## Commandes

```bash
npm install          # une seule fois
npm run dev          # aperçu local sur http://localhost:4321
npm run build        # génère le site dans dist/
npm run epk:pdf      # génère les PDF du kit presse dans dist/press/ (après build)
node scripts/qa-checks.mjs        # contrôles automatiques (après build + epk:pdf)
node scripts/qa-screenshots.mjs   # captures aux largeurs de référence
```

## Organisation

| Dossier | Rôle |
|---|---|
| `src/data/` | Tout le contenu : artiste, bios, sorties, sets, dates, réseaux, photos de presse |
| `src/i18n/ui.ts` | Textes d'interface EN / FR |
| `src/pages/[...lang]/` | Une page par fichier, générée dans les deux langues |
| `src/components/`, `src/layouts/`, `src/styles/` | Gabarits et charte graphique |
| `public/press/photos/` | Photos de presse originales, servies telles quelles |
| `scripts/` | PDF du kit presse, image de partage, contrôles qualité |
| `.github/workflows/deploy.yml` | Publication automatique |
