# Corrections juridiques finales des CGV et mentions légales

- **Date** : 2026-12-08
- **Branche** : `claude/project-thread-1sy5fn`
- **Suite de** : `2026-12-08-mentions-legales-production.md` (PR #4), points ⚠️ 1, 3 et 4
- **Statut** : `node PROJET/scripts/check-config.mjs` → « Prêt pour la production : 0 erreur, 0 avertissement »
- `DATA/graphify-out/graph.json` : absent au moment de l'intervention (dossier vide), non consulté.

> Ce document n'est pas un conseil juridique.

## 1. Corrections appliquées (demandées par Louis le 2026-12-08)

| Fichier | Avant | Après |
|---|---|---|
| `PROJET/src/config/site-config.js` → `legal.address` | `309 allé de la source, saint prim, 38370` | `309 Allée de la source, saint prim, 38370` (seul « allé » corrigé, le reste recopié tel quel) |
| `PROJET/src/config/site-config.js` → `legal.clientScope` (encart B2B de `index.html`, alimenté par `data-cfg`) | entreprises, artisans, auto-entrepreneurs, **associations** et établissements d'enseignement | entreprises, travailleurs indépendants (artisans, auto-entrepreneurs) et établissements d'enseignement |
| `PROJET/src/js/legal.js` → CGV art. 1 | … ainsi qu'aux **associations**, aux établissements d'enseignement et aux personnes morales de droit public … | … ainsi qu'aux établissements d'enseignement, publics ou privés, … |
| `PROJET/src/js/legal.js` → CGV art. « Commande et paiement » | — | Nouveau paragraphe : pénalités de retard exigibles sans rappel (taux BCE de refinancement le plus récent + 10 points, art. L441-10) et indemnité forfaitaire de 40 € (art. D441-5), avec indemnisation complémentaire sur justification |

Le mot « associations » n'apparaît plus nulle part dans `PROJET/` (vérifié par `grep`, y compris `check-config.mjs`, qui n'en contenait pas). La mention « personnes morales de droit public » a été remplacée par « établissements d'enseignement, publics ou privés » pour respecter la liste fermée demandée.

## 2. Texte légal vérifié

- [Art. L441-10 du Code de commerce (Légifrance)](https://www.legifrance.gouv.fr/codes/id/LEGIARTI000038411642/2019-04-26), en vigueur depuis le 26 avril 2019 : « les pénalités de retard sont exigibles sans qu'un rappel soit nécessaire » ; taux par défaut = taux BCE de l'opération de refinancement « la plus récente majoré de 10 points de pourcentage » ; indemnité forfaitaire fixée par décret, complément possible sur justification.
- Art. D441-5 du Code de commerce : indemnité forfaitaire de 40 €. Repère : [Bpifrance Création, taux des pénalités de retard](https://bpifrance-creation.fr/boiteaoutils/taux-penalites-retard) (2e semestre 2026 : BCE 2,40 % → 12,40 %).
- Le taux chiffré n'est pas écrit dans les CGV : la formule légale suffit et ne vieillit pas d'un semestre à l'autre.

## 3. Vérifications

- `check-config.mjs` : 0 erreur, 0 avertissement.
- Rendu Playwright de `legal.html` et `index.html` : clause L441-10 et 40 € présentes, « Allée » affichée, encart B2B sans « associations », aucune erreur console. Aucun CSS ni JS de mise en page touché.

## 4. Points restant ouverts

- Adresse : le reste (« de la source, saint prim, 38370 ») reste recopié tel quel ; à aligner sur le RNE si besoin.
- Case « J'agis à des fins professionnelles » + SIRET au paiement Stripe dans SliceQuote et CutQuote DXF (hors dépôt).
- Mention des pénalités et des 40 € à reporter aussi sur les factures émises (art. L441-9).
