# Maintenance du site INKAÏ

Tout le contenu se trouve dans `src/data/`. On modifie un fichier, on l'enregistre
sur la branche `main` (directement depuis github.com, bouton crayon), et le site se
republie tout seul en 2 à 3 minutes. Si une erreur de saisie empêche la
construction, **l'ancienne version reste en ligne** et GitHub envoie un email.

Un texte présent dans les deux langues s'écrit toujours `{ en: '…', fr: '…' }`.

## Ajouter une date — `src/data/events.ts`

Copier un bloc existant et changer les valeurs :

```ts
{
  id: '2027-03-14-nom-ville',        // unique, sans espace
  date: '2027-03-14',                // AAAA-MM-JJ
  tz: 'Europe/Paris',                // fuseau du lieu (Europe/Madrid, Asia/Shanghai…)
  name: 'Nom de la soirée',
  venue: 'Nom du lieu',              // facultatif
  organizer: 'Collectif',            // facultatif
  city: { en: 'Lyon', fr: 'Lyon' },
  country: FR,                       // FR, ES, CN ou { en: 'Germany', fr: 'Allemagne' }
  cc: 'FR',
  type: 'club',                      // club | festival | radio | event | bar
  status: 'confirmed',               // confirmed | cancelled | postponed
  ticketUrl: 'https://…',            // facultatif
  eventUrl: 'https://…',             // facultatif
  selected: true,                    // apparaît dans « Dernières dates » une fois passée
},
```

- L'ordre dans le fichier n'a pas d'importance : le site trie par date.
- Une date passe seule dans l'historique le lendemain midi (heure du lieu).
- Annulation ou report : changer `status`, ne pas supprimer la ligne.
- Billetterie Unité.22 : retirer les `//` devant `ticketUrl` et coller le lien.

## Ajouter une sortie — `src/data/releases.ts`

1. Déposer la pochette (carrée, 1400 px minimum) dans `src/assets/media/`.
2. L'importer en haut du fichier, puis ajouter un bloc **en premier** dans la liste.
3. Ne remplir `label` que s'il est confirmé.

La première sortie de la liste est celle affichée sur l'accueil et dans le kit presse.

## Ajouter un set — `src/data/sets.ts`

1. Déposer une vignette 16:9 dans `src/assets/media/`.
2. Ajouter un bloc en premier : `kind` vaut `dj-set`, `live-recording` ou `radio-show`,
   `youtubeId` est la partie après `v=` dans l'adresse YouTube.

## Ajouter ou retirer une photo de presse — `src/data/press.ts`

1. Nommer le fichier `INKAI_press_07_description.jpg`.
2. Le copier **à l'identique** dans `public/press/photos/` (téléchargement) et dans
   `src/assets/photos/` (aperçus).
3. Ajouter un bloc dans `press.ts`. `credit` reçoit le nom du photographe.

Le ZIP et le PDF du kit presse se régénèrent seuls à chaque publication.

## Modifier les biographies — `src/data/bios.ts`

Trois longueurs, deux langues. Un saut de ligne vide sépare les paragraphes.
La page À propos, le kit presse, les boutons « Copier » et les fichiers texte
utilisent tous ce fichier.

## Autres réglages

| Besoin | Fichier |
|---|---|
| Contact, positionnement, BPM, collectif, éditeur légal | `src/data/site.ts` |
| Réseaux sociaux | `src/data/socials.ts` |
| QR code WeChat | remplacer `public/social/INKAI_wechat-qr.jpg` (même nom) |
| Libellés des menus et boutons | `src/i18n/ui.ts` |
| Statistiques GoatCounter | `goatcounter` dans `src/data/site.ts` |
| Image de partage (réseaux sociaux) | `node scripts/og-image.mjs` puis publier `public/og.jpg` |

### Activer les statistiques (GoatCounter, sans cookies)

1. Créer un compte gratuit sur goatcounter.com et choisir un code (ex. `inkai`).
2. Écrire ce code dans `src/data/site.ts` : `goatcounter: 'inkai'`.
3. Publier. La page Confidentialité se met à jour toute seule.

### Ajouter une langue

1. Ajouter le code (ex. `zh`) dans `astro.config.mjs` et dans `src/lib/i18n.ts`.
2. Copier le bloc `en` de `src/i18n/ui.ts` et le traduire.
3. Ajouter la traduction dans chaque `{ en, fr }` de `src/data/`.

## Mise en ligne (première fois)

1. Pousser la branche `redesign` sur GitHub et la fusionner dans `main`.
2. Sur github.com : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. Onglet **Actions** : vérifier que « Deploy site » se termine en vert.
4. Contrôler https://inkaidj.com, `/epk/`, `/fr/`, puis scanner le QR WeChat au téléphone.
5. Dans Google Search Console, soumettre `https://inkaidj.com/sitemap-index.xml`.

## Retour arrière

- **Revenir à la publication précédente** : onglet Actions → dernière exécution verte →
  « Re-run all jobs », ou annuler le dernier commit sur `main`.
- **Revenir à l'ancien site de 2025** : Settings → Pages → Source : « Deploy from a
  branch », puis publier une branche créée depuis l'étiquette `v1-legacy`.

## En attente (backlog)

- Validation des six bios (EN et FR, courte / standard / longue) par INKAÏ elle-même :
  les textes en ligne sont des rédactions provisoires.
- Par INKAÏ : mettre le lien du site dans la description de la vidéo YouTube VORST.
- Accord et crédit de MOKSHA, puis extrait audio hébergé sur le site (accès depuis la Chine).
- Statut du label « INKAI Records » (affiché par Apple Music et Deezer, non repris ici).
- Noms des photographes (`credit` dans `press.ts`) et originaux haute définition :
  les fichiers actuels font 1280×1920, insuffisant pour l'impression grand format.
- Photos de live au format paysage.
- Lien de billetterie Unité.22.
- Bios en chinois simplifié, relues par une personne dont c'est la langue.
- Riders technique et hospitalité (à transmettre sur demande pour l'instant).
- Test d'accès réel depuis la Chine continentale (jamais effectué).
- Formulaire de booking (non retenu en V1).
