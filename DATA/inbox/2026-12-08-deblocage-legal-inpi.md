# Déblocage légal du Hub 4Makers et adjonction d'activité INPI

- **Date** : 2026-12-08
- **Branche** : `claude/project-thread-cxfq8s`
- **Statut** : note de travail, aucun fichier de `PROJET/` modifié. Les valeurs ci-dessous sont prêtes à reporter dans `PROJET/src/config/site-config.js` (bloc `legal`) une fois les 3 décisions du §5 validées.
- **Suite de** : `2026-12-08-architecture-hub-vitrine.md` et `2026-12-08-charte-4makers-brand-tokens.md` (PR #2, branche `claude/project-thread-9lspuc`, **encore ouverte** au moment de la rédaction : sur `main`, `brandName` vaut toujours `AtelierQuote`).

> **Avertissement.** Ce document est une synthèse de sources publiques consultées le 2026-12-08. Ce n'est **pas un conseil juridique, fiscal ou social**. Les points marqués ⚠️ sont incertains ou dépendent de votre situation : faites-les confirmer (CCI, SIE, URSSAF, avocat ou expert-comptable) avant publication.

---

## 0. Ce que la loi demande sur la page « Mentions légales »

Depuis la loi SREN du 21 mai 2024 (art. 48), les mentions d'identification de l'éditeur ne sont plus à l'article 6-III de la LCEN mais au **nouvel article 1-1 de la loi n° 2004-575** ; l'article 6 a été réécrit et ne traite plus que des intermédiaires techniques ([Légifrance, loi SREN art. 48](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563632)).

Pour un éditeur personne physique exerçant à titre professionnel, il faut notamment : nom, prénom, domicile (ou adresse professionnelle), numéro de téléphone, adresse e-mail, numéro d'immatriculation, directeur de la publication, et, pour l'hébergeur : **nom / dénomination ou raison sociale, adresse et numéro de téléphone**.

⚠️ Deux écarts à corriger dans `PROJET/` lors de la prochaine étape (non fait ici) :

1. `site-config.js` et `legal.js` citent encore « article 6-III de la LCEN » → remplacer par « article 1-1 de la loi n° 2004-575 du 21 juin 2004 (LCEN) ».
2. Le bloc `legal` n'a **pas de champ téléphone**, ni pour l'éditeur, ni pour l'hébergeur. Il faudra ajouter `legal.phone` et `legal.host.phone`.

Sanction en cas d'absence de mentions : jusqu'à 1 an d'emprisonnement et 75 000 € d'amende pour une personne physique ([CMS Francis Lefebvre](https://cms.law/fr/fra/a-la-une/editeurs-de-site-internet-soignez-vos-mentions-legales), article de 2017 qui cite l'ancien art. 6-III ; le quantum n'a pas été revérifié sur Légifrance ⚠️).

**Adresse postale de l'éditeur** : en Entreprise Individuelle, c'est l'adresse déclarée au RNE (souvent le domicile). Si vous ne voulez pas publier votre domicile, la solution usuelle est une domiciliation commerciale, à déclarer elle aussi au guichet unique (même circuit que le §3). Aucune adresse n'est proposée ici : à fournir par vous.

---

## 1. Coordonnées de l'hébergeur à copier-coller (3 options gratuites)

Seules les informations trouvées dans les documents officiels de chaque prestataire sont reprises. Rien n'a été complété de mémoire.

| | **Cloudflare Pages** | **Netlify** | **Vercel** |
|---|---|---|---|
| Raison sociale | `Cloudflare, Inc.` | `Netlify, Inc.` | `Vercel Inc.` |
| Adresse | `101 Townsend St., San Francisco, California 94107, États-Unis` | `101 2nd Street, San Francisco, CA 94105, États-Unis` | `440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis` |
| Téléphone | `+1 650 319 8930` (ligne « Int'l » publiée par Cloudflare) | ⚠️ **non publié** dans les documents consultés | ⚠️ **non publié** dans les documents consultés |
| Source | [Website Terms, §15 Contact, en vigueur au 1ᵉʳ août 2025](https://www.cloudflare.com/en/website-terms/) ; téléphone : [cloudflare.com/overview](https://cloudflare.com/overview) | [Terms of Use, mis à jour le 14 octobre 2026](https://www.netlify.com/legal/terms-of-use.md) | [Privacy Policy, en vigueur au 1ᵉʳ juin 2026](https://vercel.com/legal/privacy-policy) et [Terms of Service §23.3.4](https://vercel.com/legal/terms.md) |
| Usage commercial sur l'offre gratuite | Aucune restriction mentionnée dans les [limites de Pages](https://developers.cloudflare.com/pages/platform/limits/) (500 builds/mois, 20 000 fichiers, 25 Mio max par fichier) | Plan Free « $0 forever », 300 crédits ([tarifs](https://netlify.com/pricing.md)) ; pas de restriction commerciale mentionnée | ❌ **Interdit** : « You shall only use the Services under a Hobby plan for your personal or non-commercial use » ([Terms §4](https://vercel.com/legal/terms.md)). Il faut le plan Pro (20 $/mois par siège) |
| En-têtes de sécurité du dépôt | `PROJET/_headers` (déjà prêt) | `PROJET/_headers` (déjà prêt) | `PROJET/vercel.json` (déjà prêt) |

Remarques :

- **Netlify** : l'ancienne adresse « 512 2nd Street » ou « 44 Montgomery Street » qui circule sur le web est **périmée** ; les CGU d'octobre 2026 donnent `101 2nd Street`.
- **Vercel** : l'adresse est publiée dans la politique de confidentialité et dans les CGU, mais aucune page consultée ne donne de téléphone. Et le plan gratuit exclut l'usage commercial : un site qui vend des licences ne peut pas y être hébergé.
- **Téléphone manquant (Netlify / Vercel)** : l'art. 1-1 exige le téléphone de l'hébergeur. Si vous choisissez l'un d'eux, il faudra obtenir un numéro par leur support ou accepter un risque de non-conformité. ⚠️

**Recommandation : Cloudflare Pages.** C'est la seule des trois options où raison sociale, adresse **et** téléphone sont publiés officiellement, l'usage commercial est permis sur l'offre gratuite, et `_headers` est déjà prêt.

Bloc prêt à coller dans `site-config.js` (option Cloudflare) :

```js
host: {
  name: "Cloudflare, Inc.",
  address: "101 Townsend St., San Francisco, California 94107, États-Unis",
  phone: "+1 650 319 8930", // champ à créer dans legal.js
},
```

---

## 2. Clause « médiateur de la consommation » : B2B strict ou ouverture aux particuliers

### Règle

- Tout professionnel qui vend à des **consommateurs** doit leur garantir l'accès gratuit à un médiateur de la consommation référencé par la CECMC, quelle que soit sa taille (Code de la consommation, art. L612-1).
- Les litiges **entre professionnels** sont hors du champ : une entreprise qui ne vend **qu'à des professionnels** n'a pas à désigner de médiateur.
- Si un médiateur est désigné, ses **nom, adresse postale et site web** doivent figurer sur le site **et** dans les CGV (art. L616-1, R616-1).
- Amende administrative en cas de manquement : **3 000 € pour un entrepreneur individuel** (art. L641-1).

Source : [Service-Public Entreprendre, F33338, vérifié le 16 octobre 2026](https://entreprendre.service-public.gouv.fr/vosdroits/F33338?profil=societe).

Point d'actualité : la plateforme européenne de règlement en ligne des litiges (RLL/ODR) a fermé définitivement le **20 juillet 2025** (règlement (UE) 2024/3228). **N'ajoutez pas** de lien vers `ec.europa.eu/consumers/odr` ([INC](https://www.inc-conso.fr/content/reglement-en-ligne-des-litiges-de-consommation-leurope-ferme-sa-plateforme-mais-des), [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/3228/oj/fra)).

### Option A — CGV strictement B2B (dispense de médiateur)

La dispense ne tient que si la vente aux particuliers est **réellement fermée**, pas seulement annoncée. À mettre en place avant d'utiliser cette option :

- case obligatoire au paiement « J'agis à des fins professionnelles » + champ SIRET (ou n° TVA intracommunautaire) dans le Stripe Checkout / Payment Link ;
- suppression de l'article 7 actuel (rétractation des consommateurs) et de l'article 11 (médiation) dans `legal.js`, puisqu'ils supposent des ventes à des consommateurs ;
- vocabulaire du site cohérent : « ateliers, fermes d'impression, tôliers, FabLabs, établissements », jamais « particuliers » ou « hobbyistes ».

Formulation proposée (article 1 des CGV) :

> Les présentes CGV s'appliquent exclusivement aux ventes conclues avec des **professionnels**, au sens de l'article liminaire du Code de la consommation, agissant à des fins entrant dans le cadre de leur activité commerciale, industrielle, artisanale, libérale ou agricole, ainsi qu'aux personnes morales de droit public et aux associations agissant pour leurs besoins d'activité. Lors de la commande, l'acheteur déclare agir en qualité de professionnel et communique son numéro SIRET ou équivalent. **Les Services ne sont pas proposés aux consommateurs** ; toute commande passée par un consommateur pourra être annulée et remboursée.
>
> Les dispositions du Code de la consommation relatives au droit de rétractation et à la médiation de la consommation ne sont pas applicables aux présentes CGV.

Valeur pour `site-config.js` : `mediator` devient sans objet. Il faudra un drapeau du type `legal.b2bOnly: true` pour que `legal.js` masque les articles 7 et 11 (modification de code à faire à l'étape suivante).

⚠️ Cas limite : un FabLab associatif ou un lycée public achète pour ses besoins d'activité et n'est pas un « consommateur » au sens de l'article liminaire. En revanche, un maker qui paie avec sa carte personnelle pour un usage loisir en est un. La case de déclaration et le SIRET sont donc la vraie protection.

### Option B — B2B + particuliers / makers non-pros (médiateur obligatoire)

1. **Avant toute mention sur le site**, adhérer à un médiateur référencé (convention signée) et choisir de préférence un médiateur multisectoriel ou e-commerce. La liste officielle est tenue par la CECMC : [economie.gouv.fr/mediation-conso, médiateurs référencés](https://www.economie.gouv.fr/mediation-conso/mediateurs-references). Les tarifs d'adhésion sont propres à chaque médiateur et ne sont pas repris ici.
2. Ne **jamais** afficher un nom de médiateur sans convention signée.
3. Garder l'article 7 (rétractation 14 jours, perte du droit pour le contenu numérique exécuté avec accord exprès, art. L221-28) et **recueillir réellement** la case de renonciation au paiement.

Formulation proposée (article 11 des CGV, à compléter avec les données du médiateur retenu) :

> Conformément aux articles L612-1 et suivants du Code de la consommation, en cas de litige non résolu par une réclamation écrite préalable adressée à l'éditeur à [EMAIL_CONTACT], le consommateur peut recourir gratuitement, dans un délai d'un an à compter de cette réclamation, au médiateur de la consommation suivant : **[NOM DU MÉDIATEUR]**, [ADRESSE POSTALE], [SITE WEB où la demande peut être déposée].

Valeur pour `site-config.js` : `mediator: "[NOM], [ADRESSE], [SITE WEB]"` (à remplir seulement après adhésion).

⚠️ Le délai d'un an correspond à la condition de recevabilité de l'art. L612-2 : citée de mémoire, à vérifier sur Légifrance avant publication.

### Recommandation

**Option A (B2B strict)** au lancement : la cible (fermes d'impression, tôliers, FabLabs, lycées) est professionnelle ou institutionnelle, elle évite un coût d'adhésion et un délai, et le site parle déjà de « vitrine B2B ». L'option B pourra être ouverte plus tard si la demande des makers particuliers le justifie.

---

## 3. Adjonction d'activité « édition de logiciels SaaS » (guichet unique INPI)

### Démarche

Source : [INPI, « Les types de modification d'une micro-entreprise »](https://www.inpi.fr/realiser-demarches/formalites-dentreprises/modifier-sa-micro-entreprise) (publiée le 21/11/2025, mise à jour le 11/09/2026).

- **Délai** : déclarer la modification **dans le mois** qui suit le début de la nouvelle activité.
- **Où** : [procedures.inpi.fr](https://procedures.inpi.fr) → connexion (FranceConnect+ recommandé) → *Entreprises* → *Créer, modifier ou cesser une entreprise* → saisir le SIREN `999 309 834` → *Modifier l'entreprise*.
- Remplir la rubrique **Établissement / Activités** : ajouter une activité, en **secondaire** si l'activité actuelle reste majoritaire en chiffre d'affaires, en **principale** sinon. Indiquer la date de début (première vente réelle).
- Joindre les PDF demandés (10 Mo max), *Valider le dossier*, télécharger la synthèse, *Signer la formalité*, payer.
- **Coût** : réglementé, variable selon la modification. L'INPI renvoie au barème de [formalites.entreprises.gouv.fr](https://formalites.entreprises.gouv.fr) et ne donne pas de montant ⚠️.

### Libellé à saisir (proposition)

Nature de l'activité : **commerciale** (édition de logiciels).

> Édition et commercialisation de logiciels applicatifs accessibles en ligne (SaaS) : conception, développement, exploitation et vente d'abonnements et de licences d'utilisation de logiciels de chiffrage pour l'impression 3D et la découpe laser / tôlerie.

Le code APE est attribué par l'INSEE, pas choisi. Le libellé ci-dessus correspond en pratique à **58.29C – Édition de logiciels applicatifs**, qui couvre la mise à disposition de logiciels en mode SaaS ([Superindep, guide 58.29C](https://creation.superindep.fr/guides-pratiques/code-ape/5829c-5829y-edition-logiciels-applicatifs/), source privée ⚠️). Ce libellé n'est pas une formule officielle de l'INPI : le formulaire accepte un texte libre, puis le valideur (généralement la CCI) peut demander une reformulation.

### Ventilation URSSAF (déclaration mensuelle ou trimestrielle)

Taux 2026 des cotisations sociales en micro-entreprise ([Service-Public F36232, vérifié le 1ᵉʳ janvier 2026](https://entreprendre.service-public.gouv.fr/vosdroits/F36232?profil=tout)) et abattements ([F33339, vérifié le 21 février 2026](https://entreprendre.service-public.gouv.fr/vosdroits/F33339?profil=tout)) :

| Ligne de déclaration | Taux cotisations | Avec versement libératoire | Abattement fiscal | Seuil CA |
|---|---|---|---|---|
| **Ventes de marchandises (BIC)** : objets livrés, ex. pièces imprimées vendues | 12,3 % | 13,3 % | 71 % | 203 100 € (global) |
| **Prestations de services commerciales (BIC)** : SaaS | 21,2 % | 22,9 % | 50 % | 83 600 € (sous-plafond services) |

Quand plusieurs activités sont cumulées, « le taux pour chaque activité est appliqué sur la portion de chiffre d'affaires correspondante » (F33339) : chaque encaissement est déclaré sur **sa** ligne, sans compensation entre elles.

**Règle proposée pour 4Makers :**

- **Pass Atelier (9 €/mois), Licence à vie (39 €), Pack Duo (59 €)** → ligne **prestations de services BIC**. Raison : le client n'obtient ni bien ni fichier livré, mais un droit d'accès à un service en ligne exploité par l'éditeur (CGV art. 6 : droit d'usage, aucun transfert de propriété). Même la licence « à vie » est un accès au service, pas un logiciel téléchargé.
- **Vente de pièces physiques** (si c'est votre activité actuelle) → ligne **ventes de marchandises BIC**.
- Encaissement Stripe : déclarer le **montant payé par le client**, avant déduction des frais Stripe (le CA micro est un chiffre d'affaires encaissé, pas une marge).

⚠️ **Point incertain** : certaines sources privées classent la « vente de licences » de logiciel en vente de biens (71 %). L'administration n'a pas été consultée ici. Le classement en prestations de services est le choix **prudent** (taux de cotisations plus élevé, donc pas de rappel). Pour une certitude, demandez par écrit à votre SIE (rescrit) ou à l'URSSAF.

**TVA** : vous restez en franchise (« TVA non applicable, art. 293 B du CGI ») tant que le CA de l'année précédente ne dépasse pas **37 500 €** de services (tolérance 41 250 €), dans la limite globale de 85 000 € en cas d'activité mixte. Ces seuils sont inchangés pour 2026 (F33339).

---

## 4. Valeurs à reporter dans `site-config.js` (prochaine étape)

| Clé | Valeur | Dépend de |
|---|---|---|
| `legal.address` | votre adresse RNE ou domiciliation | vous |
| `legal.email` | adresse de contact choisie | décision 3 |
| `legal.phone` *(nouveau)* | votre numéro professionnel | vous |
| `legal.host.name` / `address` / `phone` *(nouveau)* | bloc du §1 | décision 1 |
| `legal.mediator` | sans objet (A) ou médiateur adhéré (B) | décision 2 |
| `legal.b2bOnly` *(nouveau)* | `true` si option A | décision 2 |
| libellé « art. 6-III » | « art. 1-1 » | rien |

## 5. Décisions à valider

1. **Hébergeur statique** : Cloudflare Pages (recommandé), Netlify (téléphone non publié) ou Vercel (plan Pro payant obligatoire pour un usage commercial).
2. **Positionnement** : B2B strict (recommandé, pas de médiateur mais case pro + SIRET au paiement) ou B2B + particuliers (adhésion à un médiateur avant publication).
3. **Email de contact** : idéalement une adresse sur un domaine 4Makers (de type `contact@…`), plutôt qu'une adresse personnelle. Elle apparaîtra dans les mentions légales, les CGV (exercice des droits RGPD et réclamations) et les mailto du site.
