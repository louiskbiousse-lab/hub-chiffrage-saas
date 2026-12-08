# PROJET — site vitrine du Hub (statique, zéro build)

```bash
python3 -m http.server 8080 --directory PROJET   # depuis la racine du dépôt, puis http://localhost:8080
```

```bash
node PROJET/scripts/check-config.mjs             # contrôles pré-déploiement (échoue si un placeholder subsiste)
```

- Charte graphique : `src/styles/brand-tokens.css` (partagé avec SliceQuote et CutQuote DXF) ; aperçu des composants : `styleguide.html`.
- Tout ce qui est configurable : `src/config/site-config.js` (marque, URLs des apps, tarifs, mentions légales).
- **Changer la marque** : modifier la seule ligne `brandName`.
- Déploiement : publier le dossier `PROJET/` tel quel (aucune commande de build).

Détails d'architecture et règles métier : `DATA/inbox/2026-12-08-architecture-hub-vitrine.md`.
