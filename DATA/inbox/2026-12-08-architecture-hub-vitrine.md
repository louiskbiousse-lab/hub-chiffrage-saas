# Capitalisation — Architecture du Hub vitrine (SliceQuote + CutQuote DXF)

- **Date** : 2026-12-08
- **Branche** : `claude/upbeat-volta-e4lvx9`
- **Statut** : v1 livrée, prête à déployer après complétion des placeholders (voir §7)

## 0. Pré-vérifications

| Vérification | Résultat |
|---|---|
| `DATA/graphify-out/graph.json` | **Absent** au démarrage (dépôt vide : un seul commit `Initial commit`). Rien n'a été inventé : `graphify-out/` contient un `.gitkeep`. Le graphe est à générer en local via `DATA/vectorize-inbox.ps1`. |
| Skill `init-project` | **Non disponible** dans l'environnement cloud. Le standard `PROJET/` + `DATA/` a été reproduit à la main. |
| Accès aux apps de production depuis le cloud | **Bloqué** (proxy 403). Les textes du site s'appuient uniquement sur les faits du brief, sans fonctionnalité supplémentaire supposée. |

## 1. Structure du dépôt

```
DATA/
  inbox/                         ← notes à vectoriser (cette note)
  notes/
  graphify-out/                  ← sortie graphe (graph.json à générer en local)
  vectorize-inbox.ps1            ← indexation incrémentale (hash SHA-256)
PROJET/                          ← racine de déploiement (aucun build)
  index.html                     ← Hub : hero, outils, comparatif, simulateur, tarifs, sur-mesure, footer
  legal.html                     ← Mentions légales (LCEN) + CGV, générées depuis la config
  src/config/site-config.js      ← SEULE source de vérité (marque, apps, tarifs, légal, simulateur)
  src/js/    main.js · brand.js · pricing.js · calculator.js · legal.js · utils.js
  src/css/styles.css             ← design tokens + composants (≈ 10 Ko)
  assets/favicon.svg
  scripts/check-config.mjs       ← contrôles pré-déploiement (Node, zéro dépendance)
  _headers · vercel.json · robots.txt
```

## 2. Décisions d'architecture

1. **Zéro build, zéro dépendance.** HTML5 sémantique + CSS écrit à la main + modules ES natifs. Tailwind CDN a été écarté : le runtime JIT du CDN pèse sur le TBT/LCP et n'est pas recommandé en production. Mesure locale (Lighthouse, profil mobile par défaut) : Performance 100 / Accessibilité 100 / Bonnes pratiques 100 / SEO 100, LCP 0,9 s, TBT 0 ms.
2. **Configuration injectée, jamais dupliquée.** Le HTML porte des hooks `data-brand`, `data-cfg="chemin.pointé"`, `data-app-href`, `data-contact-key` que `brand.js` remplit depuis `site-config.js`. Pricing, simulateur, mentions légales et CGV sont rendus par JS depuis la même config.
3. **Titre et méta statiques sans marque.** Le `<title>` est complété par la marque en JS. Contrepartie assumée : les aperçus de partage (Open Graph) n'affichent pas la marque ombrelle, ce qui est cohérent avec une marque provisoire.
4. **Mentions légales en page dédiée** (`legal.html#mentions-legales`, `#cgv`) plutôt qu'en modale : URL partageable, ancrable depuis les apps et Stripe, pas de piège à focus.
5. **Sécurité** : CSP stricte (`script-src 'self'`, `style-src 'self'`), donc aucun script ni style inline, aucun `innerHTML` (DOM construit via `textContent`). En-têtes dans `_headers` (Cloudflare Pages / Netlify) et `vercel.json`.
6. **Liens sortants** vers les apps avec UTM (`utm_source=hub`, `utm_medium=vitrine`, `utm_campaign=<emplacement>`) pour mesurer quel bloc convertit.
7. **Un test local** exige un serveur HTTP (les modules ES ne se chargent pas en `file://`) : `python3 -m http.server --directory PROJET`.

## 3. Règles métier

- **Freemium commun** : 2 analyses gratuites/jour (`pricing.freeDailyAnalyses`).
- **Tarifs** : Gratuit 0 € · Pass Atelier 9 €/mois · Licence à vie 39 € · **Pack Duo 59 € à vie** (SliceQuote + CutQuote DXF).
- **Chiffres dérivés calculés, jamais saisis** : licence rentable face au Pass dès le **5ᵉ mois** (`ceil(39/9)`) ; Pack Duo = **−19 € (−24 %)** face à deux licences (`2×39 − 59`).
- **TVA** : « TVA non applicable, art. 293 B du CGI » — prix nets, rappelés sous la grille et dans les CGV (art. 3) et le pied de page.
- **Éditeur** : Louis Biousse — Entrepreneur Individuel, SIRET 999 309 834 00011.
- **Simulateur** : `heures/sem = (devis3D + devisLaser) × (minManuel − minOutil) / 60` ; année = ×46 semaines ; valeur = heures × taux horaire ; recommandation Pack Duo si les deux procédés sont utilisés, sinon licence de l'outil concerné ; délai d'amortissement = coût ÷ valeur hebdomadaire. Le temps « avec l'outil » est un paramètre réglable par l'utilisateur, jamais une promesse. Ce calcul est couvert par `scripts/check-config.mjs`.

## 4. Fichier `PROJET/src/config/site-config.js`

| Clé | Contenu |
|---|---|
| `brandName` | `"AtelierQuote"` — marque ombrelle **provisoire** |
| `brandTagline` | accroche courte |
| `apps.slicequote / apps.cutquote` | `name`, `url` Railway de production, `process`, `formats` |
| `tracking` | `utmSource`, `utmMedium` |
| `pricing` | `freeDailyAnalyses` et `plans.{free, pass, lifetime, duo}` : `label`, `price`, `unit`, `pitch`, `features`, `duo.checkoutUrl` |
| `calculator` | `weeksPerYear`, `defaults`, `bounds` des curseurs |
| `lead` | objets de mail (sur-mesure, commande Pack Duo) |
| `legal` | éditeur, SIRET, mention TVA, `address`, `email`, `host`, `mediator`, `lastUpdate` |

Placeholders explicites : `[ADRESSE_POSTALE_A_COMPLETER]`, `[EMAIL_CONTACT_A_COMPLETER]`, plus `[HEBERGEUR_NOM_A_COMPLETER]`, `[HEBERGEUR_ADRESSE_A_COMPLETER]`, `[MEDIATEUR_CONSOMMATION_A_COMPLETER]` (ajoutés car exigés par la LCEN et le Code de la consommation). Ils s'affichent **surlignés en ambre** sur le site, sont signalés dans la console du navigateur et listés par `check-config.mjs`. Tant que l'e-mail est un placeholder, les boutons de contact affichent le placeholder au lieu d'un `mailto:` mort.

## 5. Procédure de bascule du nom de marque

1. Ouvrir `PROJET/src/config/site-config.js`.
2. Modifier **uniquement** la ligne : `brandName: "AtelierQuote",`
3. Vérifier : `node PROJET/scripts/check-config.mjs` (échoue si l'ancien nom subsiste en dur ailleurs).
4. Commit + push : le déploiement continu met à jour logo, `<title>`, pied de page, mentions légales et CGV.

Testé : remplacement par une marque fictive → 0 occurrence de l'ancien nom sur `index.html` et `legal.html`, puis remise à `AtelierQuote`.

À faire hors dépôt lors d'un vrai changement de marque : nom de domaine, e-mail de contact, visuels éventuels, et la mention de la marque dans les apps elles-mêmes.

## 6. Déploiement

| Plateforme | Réglages |
|---|---|
| Cloudflare Pages | Framework : *None* · Build command : *(vide)* · Output directory : `PROJET` |
| Netlify | Base directory : `PROJET` · Build command : *(vide)* · Publish directory : `PROJET` |
| Vercel | Root Directory : `PROJET` · Framework : *Other* · pas de build |

## 7. Points à valider / compléter avant mise en production

**Juridique (priorité haute)**
- [ ] Renseigner les 5 placeholders de `legal` (adresse, e-mail, hébergeur nom + adresse, médiateur).
- [ ] **Faire relire les CGV et mentions légales par un professionnel** : texte rédigé comme base de travail, non validé juridiquement. Points à confirmer : définition de « à vie » et engagement d'information en cas d'arrêt du service (art. 2) ; limitation de responsabilité (art. 9) ; renonciation à la rétractation (art. 7) ; section données personnelles (art. 10), à aligner sur ce que font réellement les apps (comptes, fichiers, Stripe).

**Offre (hypothèses faites dans les textes — à confirmer)**
- [ ] Pass Atelier et Licence à vie sont présentés **par outil** ; le Pack Duo couvre les deux (cohérent avec 2 × 39 € > 59 €).
- [ ] Les offres payantes sont décrites comme « Analyses illimitées » et incluant « Export PDF marque blanche » ; le brief ne précise pas ce que débloquent les offres payantes ni si le PDF marque blanche est réservé au payant.
- [ ] **Pack Duo : aucun parcours de paiement connu.** `pricing.plans.duo.checkoutUrl` est vide, le bouton bascule donc sur une demande par e-mail. Créer un Payment Link Stripe et le coller dans cette clé active le bouton « Obtenir le Pack Duo ».
- [ ] Les boutons Pass / Licence renvoient vers l'accueil de chaque app (parcours d'achat supposé dans l'app).
- [ ] Les montants de l'« exemple illustratif » du hero sont fictifs et étiquetés comme tels.

**Technique**
- [ ] `vectorize-inbox.ps1` : la commande par défaut (`graphify update <fichier> --out <dossier>`) est une hypothèse ; script écrit mais **non exécuté** (PowerShell absent du cloud). Tester d'abord avec `-DryRun`.
- [ ] Ajouter `sitemap.xml` et l'URL canonique une fois le domaine connu.
- [ ] Régénérer `DATA/graphify-out/graph.json` en local après intégration de cette note.
