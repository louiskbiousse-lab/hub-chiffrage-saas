# Charte 4Makers « Atelier / Labo de fabrication » et guide d'import de brand-tokens.css

- **Date** : 2026-12-08
- **Branche** : `claude/project-thread-9lspuc`
- **Statut** : migration du Hub livrée (marque `4Makers`, thème clair). Import dans SliceQuote et CutQuote DXF : à faire (guide §4).
- **Suite de** : `2026-12-08-architecture-hub-vitrine.md` (marque provisoire `AtelierQuote`, thème sombre cyan/ambre, désormais remplacés).

## 1. Ce qui a changé

| Élément | Avant | Après |
|---|---|---|
| `brandName` | `AtelierQuote` | `4Makers` (seule ligne modifiée de la config ; URLs Railway, tarifs, LCEN, SIRET et les 5 placeholders légaux sont intacts) |
| Thème | sombre, cyan (3D) + ambre (laser) | clair, gris atelier + jaune industriel |
| CSS | `src/css/styles.css` autonome | `src/styles/brand-tokens.css` (tokens + composants partagés) + `src/css/styles.css` (mise en page du Hub) |
| Polices | piles système | JetBrains Mono + Inter auto-hébergées (`src/styles/fonts/`, woff2 variable, sous-ensemble latin, licences OFL incluses) |
| Nouvelle page | | `styleguide.html` (noindex), validation visuelle de tous les composants |
| Logo / favicon | pictogramme cyan/ambre | carré jaune, glyphe noir |
| `legal.js` | « dénomination commerciale provisoire » | « marque ombrelle » (seule retouche de texte juridique : à faire relire avec les CGV) |
| `check-config.mjs` | marque, tarifs, simulateur, placeholders | + palette de la charte, polices, absence de reliquats sombres, absence de police externe, `brand-tokens.css` chargé par chaque page |

Mesure locale (Lighthouse, profil mobile par défaut, `index.html`) : Performance 100 / Accessibilité 100 / Bonnes pratiques 100 / SEO 100, LCP 1,2 s, CLS 0,001. Aucun débordement horizontal à 375 px et 1366 px sur `index.html`, `legal.html`, `styleguide.html`.

## 2. Charte

| Token | Valeur | Usage |
|---|---|---|
| `--fm-bg` | `#F4F4F5` | fond page (gris atelier clair) |
| `--fm-surface` | `#FFFFFF` | cartes, tableaux |
| `--fm-border` | `#E4E4E7` | filets discrets |
| `--fm-border-strong` / `--fm-ink` | `#111827` | bordures techniques, texte principal (noir carbone) |
| `--fm-ink-soft` | `#52525B` | texte secondaire |
| `--fm-yellow` / `--fm-yellow-hover` | `#FACC15` / `#EAB308` | accent signalétique et survol |
| `--fm-yellow-tint` | `#FEF9C3` | fond d'alerte et de placeholder (texte noir) |
| `--fm-ok` / `--fm-danger` | `#15803D` / `#B91C1C` | validation, erreur |

**Règle stricte** : sur tout fond jaune, texte `#111827`, jamais de blanc. Le jaune ne sert jamais de couleur de texte ou de lien sur fond clair (contraste insuffisant) : les liens sont en noir carbone, soulignés en jaune, et passent sur fond jaune au survol.

**Typographie** : `JetBrains Mono` pour titres, boutons, badges, prix, unités (`mm`, `cm³`) et extensions (`.STL`, `.3MF`, `.DXF`) ; `Inter` pour paragraphes et textes juridiques. Polices de repli ajustées (`size-adjust`) pour éviter le décalage au chargement ; `font-display: swap` ; les deux fichiers sont préchargés (88 Ko).

**Détails d'atelier** : fond millimétré 1 px (`.fm-grid`, lignes tous les 8 px, repères tous les 40 px), angles de 2 px, ombre franche sans flou (`--fm-shadow-hard`), badges encadrés « fiche machine-outil » (`.fm-badge--spec`).

**Composants** (préfixe `fm-`) : `.fm-btn` (+ `--ghost`, `--ink`, `--sm`), `.fm-badge` (+ `--yellow`, `--ink`, `--spec`), `.fm-card` (+ `--soft`, `--mark`, `--featured`), `.fm-alert` (+ `--info`, `--ok`, `--warn`, `--danger`), `.fm-price`, `.fm-unit`, `.fm-ext`, `.fm-mono`, `.fm-grid`.

Le Hub distingue les deux outils sans couleur dédiée : badges `.STL` / `.DXF`, repère noir (3D) ou jaune (laser).

## 3. Contraintes à respecter

1. Le nom `4Makers` ne doit apparaître **que** dans `site-config.js` (contrôle de `check-config.mjs`). Les fichiers de charte n'ont donc volontairement pas de nom de marque en dur.
2. CSP stricte du Hub (`style-src 'self'`) : aucun style inline. Les nuanciers du styleguide passent par des classes (`src/css/styleguide.css`).
3. Préfixe `--fm-` / `.fm-` obligatoire pour éviter toute collision dans les applis.

## 4. Guide d'import dans SliceQuote et CutQuote DXF

Le fichier est autonome mais référence `./fonts/`. **Copier ensemble** `brand-tokens.css` et le dossier `fonts/` (2 woff2 + 2 licences), en gardant la même position relative.

1. Copier `PROJET/src/styles/` du Hub vers l'appli, par exemple dans `static/brand/` (ou `public/brand/`), en gardant `brand-tokens.css` et `fonts/` côte à côte.
2. Charger la feuille avant le CSS de l'appli, avec le préchargement des polices :
   ```html
   <link rel="preload" href="/brand/fonts/jetbrains-mono-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
   <link rel="preload" href="/brand/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
   <link rel="stylesheet" href="/brand/brand-tokens.css">
   ```
   Ajouter `class="fm-base"` sur `<body>` pour le fond, la police et la couleur de texte.
3. Remplacer progressivement les couleurs en dur de l'appli par les variables (`var(--fm-ink)`, `var(--fm-yellow)`…), puis les boutons, badges et alertes par `.fm-btn`, `.fm-badge`, `.fm-alert`. Les extensions et les unités passent en `.fm-ext` / `.fm-unit`.
4. Si l'appli a une CSP, autoriser `font-src 'self'` et `style-src 'self'`. Servir `fonts/` avec `Cache-Control: public, max-age=31536000, immutable`.
5. Vérifier à côté de `styleguide.html` du Hub : même rendu des boutons, badges et alertes ; texte noir sur tout fond jaune ; pas de débordement à 375 px.
6. Un changement de charte se fait **dans le Hub** (source de vérité), puis se recopie dans les deux applis. Si la copie manuelle devient pénible : sous-module git ou petit paquet partagé (non décidé).

Les applis Railway n'étant pas accessibles depuis l'environnement cloud, leur code n'a pas été lu : les points 3 et 4 sont à adapter à leur stack (templates, CSP éventuelle).

## 5. Points à valider

- [ ] Relire visuellement `styleguide.html` en local et valider la palette sur écran réel (rendu vérifié sous Chromium uniquement).
- [ ] Faire relire la retouche de `legal.js` (« marque ombrelle ») avec le reste des mentions légales.
- [ ] Les 5 placeholders légaux et `pricing.plans.duo.checkoutUrl` restent à compléter (inchangé).
- [ ] Ajouter `og:image` aux couleurs de la charte (non fait).
- [ ] Régénérer `DATA/graphify-out/graph.json` en local (absent ici ; `vectorize-inbox.ps1`).
