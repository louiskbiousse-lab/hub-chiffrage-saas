# Mentions légales prêtes pour la production (Cloudflare Pages, B2B strict)

- **Date** : 2026-12-08
- **Branche** : `claude/project-thread-8p0jqk`
- **Suite de** : `2026-12-08-deblocage-legal-inpi.md` (PR #3, branche `claude/project-thread-cxfq8s`, encore ouverte au moment de la rédaction)
- **Statut** : `node PROJET/scripts/check-config.mjs` → 0 erreur, 0 avertissement. Le dossier `PROJET/` se publie tel quel sur Cloudflare Pages (aucune commande de build, en-têtes dans `PROJET/_headers`).

> Ce document n'est pas un conseil juridique. Les points ⚠️ du §4 restent à confirmer par un professionnel avant ou peu après la mise en ligne.

## 1. Décisions appliquées (validées par Louis le 2026-12-08)

| Clé `legal.*` (`PROJET/src/config/site-config.js`) | Valeur |
|---|---|
| `publisher` | Louis Biousse — Entrepreneur Individuel |
| `siret` | 999 309 834 00011 |
| `vatMention` | TVA non applicable, art. 293 B du CGI |
| `address` | 309 allé de la source, saint prim, 38370 (recopiée telle quelle) |
| `phone` *(nouveau)* | +33 7 84 51 89 57 |
| `email` | contact@pyc-fr.com |
| `host.name` / `host.service` | Cloudflare, Inc. / Cloudflare Pages |
| `host.address` | 101 Townsend St., San Francisco, California 94107, États-Unis |
| `host.phone` *(nouveau)* | +1 650 319 8930 |
| `b2bOnly` *(nouveau)* | `true` |
| `clientScope` *(nouveau)* | Offres réservées aux professionnels : entreprises, artisans, auto-entrepreneurs, associations et établissements d'enseignement. Les Services ne sont pas proposés aux consommateurs. |
| `mediator` | supprimé (sans objet en B2B strict) |

Sources hébergeur revérifiées le 2026-12-08 : [Cloudflare Website Terms §15](https://www.cloudflare.com/en/website-terms/) (en vigueur au 1er août 2025) pour la raison sociale et l'adresse ; ligne « Int'l » de [cloudflare.com/overview](https://cloudflare.com/overview) pour le téléphone.

## 2. Ce qui a changé dans `PROJET/`

- **Mentions légales** (`src/js/legal.js`) : référence à l'**art. 1-1** LCEN (loi SREN) au lieu de l'art. 6-III ; lignes « Téléphone » pour l'éditeur et l'hébergeur, en liens `tel:` (RFC 3966) ; e-mail en lien `mailto:` ; bloc hébergeur « Raison sociale / Service / Adresse / Téléphone ».
- **CGV** : article 1 réécrit en clause B2B stricte (formulation de la note INPI, élargie aux auto-entrepreneurs et établissements d'enseignement) ; articles « Droit de rétractation » et « Médiation de la consommation » retirés quand `b2bOnly` vaut `true` ; article « Droit applicable » sans réserve consommateurs ; numérotation continue (11 articles) ; encart « B2B » en tête des CGV.
- **Grille tarifaire** (`index.html`) : encart « B2B » sous les cartes de prix, alimenté par `legal.clientScope`, avec lien vers les CGV. Masqué automatiquement si `b2bOnly` repasse à `false` (attribut `data-b2b-only`).
- **Pied de page** (`index.html`, `legal.html`) : téléphone éditeur en lien `tel:` (attribut `data-tel`, géré par `brand.js`).
- **Utilitaire** `telHref()` dans `src/js/utils.js`.
- **CSS** : composant `.scope-note` (jaune pâle, filet carbone, étiquette mono) ; `#legal-root:empty { min-height: 100vh }`, qui supprime le décalage de mise en page de la page légale (CLS 0,70 → 0 en desktop, déjà présent sur `main`).
- **`scripts/check-config.mjs`** : un placeholder restant est désormais une **erreur** (code de sortie 1) ; nouveaux contrôles : champs éditeur et hébergeur complets, format international des deux téléphones, e-mail, SIRET, absence de référence à l'art. 6-III, cohérence B2B (pas de médiateur, mention sur la grille, articles consommateurs retirés), téléphone dans les pieds de page. Le Pack Duo sans `checkoutUrl` n'est plus un avertissement tant que l'e-mail de contact est valide (le bouton ouvre un `mailto:`).

## 3. Vérifications effectuées

- `node PROJET/scripts/check-config.mjs` : tout en ✓, « Prêt pour la production : 0 erreur, 0 avertissement ».
- Rendu Playwright de `legal.html` et `index.html` à 1366, 360 et 320 px : aucun débordement horizontal de page, aucun placeholder surligné, aucune erreur console, 3 liens `tel:` sur la page légale.
- Lighthouse 12 sur serveur local :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| `legal.html` mobile | 99 | 100 | 100 | 100 |
| `legal.html` desktop | 100 | 100 | 100 | 100 |
| `index.html` mobile | 99 | 100 | 100 | 100 |
| `index.html` desktop | 100 | 100 | 100 | 100 |

## 4. Points juridiques signalés, non tranchés ⚠️

1. **Adresse** : recopiée telle que fournie (« allé », minuscules, pas de « France »). Elle doit correspondre exactement à l'adresse déclarée au RNE (vraisemblablement « 309 allée de la Source, 38370 Saint-Prim »). À corriger dans `legal.address` si besoin.
2. **B2B strict effectif** : la dispense de médiateur ne tient que si la vente aux consommateurs est réellement fermée. Le paiement se fait dans SliceQuote et CutQuote DXF (Stripe), hors de ce dépôt : il faut y ajouter la case « J'agis à des fins professionnelles » et un champ SIRET obligatoires, comme l'annonce l'article 1 des CGV.
3. **Associations et établissements** : ce sont des « non-professionnels » au sens de l'article liminaire du Code de la consommation. Pas de médiateur à prévoir (réservé aux consommateurs personnes physiques), mais certaines règles s'appliquent quand même à eux, dont l'information sur la tacite reconduction (art. L215-1 et L215-3) pour le Pass Atelier et le régime des clauses abusives (art. L212-2). À faire relire.
4. **Mentions B2B obligatoires** : en vente entre professionnels, l'art. L441-1 du Code de commerce impose dans les CGV les conditions de règlement, le taux des pénalités de retard et l'indemnité forfaitaire de 40 € pour frais de recouvrement (art. D441-5). Le paiement est comptant par carte, mais la mention n'a pas été ajoutée sans validation.
5. **Téléphone Cloudflare** : c'est la ligne commerciale internationale, seule ligne publiée par Cloudflare. Elle satisfait la lettre de l'art. 1-1, sans être un contact « hébergement » dédié.

## 5. Déploiement Cloudflare Pages

Projet Pages → *Framework preset* : aucun ; *Build command* : vide ; *Build output directory* : `PROJET`. `PROJET/_headers` applique la CSP et le cache. `PROJET/vercel.json` est sans effet sur Cloudflare et peut rester.
