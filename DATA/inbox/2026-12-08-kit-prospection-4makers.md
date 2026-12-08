# Kit de prospection directe 4Makers : 30 premiers ateliers et makers

- **Date** : 2026-12-08
- **Branche** : `claude/project-thread-cxfq8s`
- **Statut** : prêt à l'emploi. À envoyer **après** la mise en ligne légale du Hub (voir `2026-12-08-deblocage-legal-inpi.md`) : chaque email renvoie vers le site, qui doit afficher des mentions légales complètes.
- **Vocabulaire** : aligné sur `2026-12-08-charte-4makers-brand-tokens.md` (atelier, fiche machine, extensions `.STL` / `.3MF` / `.DXF` en capitales, prix nets « TVA non applicable »).

## 0. Règles du kit

**Ce qu'on promet, et rien de plus.** Seuls ces faits sont avérés (`site-config.js`) :

| Fait | Valeur |
|---|---|
| SliceQuote | chiffrage impression 3D à partir de fichiers `.STL` / `.3MF` |
| CutQuote DXF | chiffrage découpe laser / tôlerie à partir de fichiers `.DXF` |
| Essai | 2 analyses gratuites par jour, sans installation, dans le navigateur |
| Pass Atelier | 9 €/mois par outil, sans engagement |
| Licence à vie | 39 € une fois, par outil |
| Pack Duo | 59 € une fois, les 2 outils |
| Offres payantes | analyses illimitées et export PDF marque blanche |
| TVA | non applicable, art. 293 B du CGI (prix nets) |

Ne pas citer de précision de calcul, de matériaux ou de machines compatibles, ni de clients existants, tant que ce n'est pas vérifié dans les applis. Le « 25 min → 3 min par devis » est une **hypothèse du simulateur** : toujours la présenter comme une question (« combien de temps vous prend un devis ? »), jamais comme un résultat.

**Cadre CNIL (B2B).** L'email à un professionnel sans consentement préalable est admis si l'objet est en rapport avec sa profession. Chaque message doit identifier l'expéditeur et offrir une opposition simple et gratuite. Les adresses génériques (`contact@`, `atelier@`) ne sont pas des données personnelles ([CNIL, 10 juin 2026](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique)). D'où la ligne de désinscription en pied de chaque email ci-dessous.

**Liens et suivi.** Utiliser des UTM distincts du site pour mesurer la prospection :

| Cible | Lien |
|---|---|
| Fermes 3D | `https://slicequote-saas-production.up.railway.app/?utm_source=prospection&utm_medium=email&utm_campaign=ferme3d` |
| Laser / tôlerie | `https://energetic-learning-production-14078724.up.railway.app/?utm_source=prospection&utm_medium=email&utm_campaign=laser` |
| FabLabs / lycées | `[URL_HUB]/?utm_source=prospection&utm_medium=email&utm_campaign=duo#tarifs` |

Pour LinkedIn, remplacer `utm_medium=email` par `utm_medium=linkedin`.

**Signature commune**

```
Louis Biousse
4Makers · SliceQuote & CutQuote DXF
[EMAIL_CONTACT] · [URL_HUB]

Vous ne souhaitez plus recevoir de message de ma part ? Répondez « stop », je retire votre adresse.
```

**Variables** : `{Prénom}`, `{Atelier}`, `{Ville}`, `{Détail}` (un élément concret vu sur leur site ou leur page : machine, matière, type de pièce, projet pédagogique). Le `{Détail}` est ce qui distingue l'email d'un envoi en masse : ne jamais l'envoyer vide.

**Cadence** : J0 email → J+2 message LinkedIn/DM (si le profil existe) → J+4 relance email → stop. Pas de troisième relance.

---

## 1. Fermes d'impression 3D et vendeurs pros → SliceQuote

### Email J0

**Objet** : Devis `.STL` en quelques secondes pour {Atelier} ?

> Bonjour {Prénom},
>
> J'ai vu {Détail} sur votre site. Quand un client vous envoie un `.STL` ou un `.3MF`, combien de temps vous faut-il entre l'ouverture du fichier et l'envoi du prix ?
>
> J'ai développé **SliceQuote** pour ce moment précis : vous déposez le fichier, l'outil calcule le devis dans le navigateur, sans rien installer. Avec une offre payante, vous l'exportez en PDF à vos couleurs.
>
> Le plus simple est de le tester sur un vrai fichier client : 2 analyses gratuites par jour, sans carte bancaire.
> → {lien Fermes 3D}
>
> Si ça vous fait gagner du temps, le Pass Atelier est à 9 €/mois sans engagement, ou 39 € une fois pour toutes.
>
> Un retour franc, même négatif, m'aiderait beaucoup.
>
> {Signature}

### Relance J+4

**Objet** : Re: Devis `.STL` en quelques secondes pour {Atelier} ?

> Bonjour {Prénom},
>
> Je me permets une seule relance. Si vous avez un `.STL` en attente de devis aujourd'hui, c'est le bon fichier pour tester SliceQuote : deux minutes, gratuit, rien à installer.
> → {lien Fermes 3D}
>
> Si le chiffrage n'est pas un sujet pour vous, dites-le-moi simplement et je ne vous relancerai plus.
>
> {Signature}

### Message LinkedIn / DM (≈ 230 caractères)

> Bonjour {Prénom}, j'ai créé SliceQuote : on dépose un .STL ou .3MF et le devis d'impression 3D sort en quelques secondes, PDF à vos couleurs. 2 analyses gratuites/jour. Ça vous dirait de le tester sur un vrai fichier client ?

### Objections

| Objection | Réponse |
|---|---|
| « J'ai déjà mon tableur / mon slicer. » | Gardez-les pour la production. SliceQuote sert au moment du devis, quand le client attend. Testez sur 2 fichiers déjà chiffrés et comparez le temps passé et l'écart de prix. |
| « Mes prix dépendent de ma matière et de ma machine. » | Justement : testez avec vos paramètres sur un fichier que vous connaissez bien. Si le résultat ne colle pas à votre réalité, dites-moi ce qui manque, c'est précisément le retour que je cherche. *(Ne pas promettre de paramètre non vérifié dans l'appli.)* |
| « Encore un abonnement. » | Pas forcément : la Licence à vie est à 39 € une fois. Le Pass à 9 €/mois est sans engagement si vous préférez essayer un mois. |
| « Mes fichiers clients sont confidentiels. » | Question légitime. Renvoyer vers les CGV et la politique de données de l'appli. ⚠️ Ne rien affirmer sur la conservation des fichiers tant que ce n'est pas vérifié dans le code de SliceQuote. |
| « Je n'ai pas le temps. » | Le test prend le temps d'un devis : un fichier, un clic. Je peux aussi vous envoyer le devis généré à partir d'un `.STL` que vous m'adressez. |

---

## 2. Ateliers de découpe laser et tôlerie → CutQuote DXF

### Email J0

**Objet** : Chiffrer un `.DXF` sans le rouvrir dans la CAO

> Bonjour {Prénom},
>
> {Atelier} fait {Détail}. Pour un client qui envoie un plan `.DXF` et veut un prix rapidement, combien de temps passez-vous à le chiffrer ?
>
> **CutQuote DXF** est un outil en ligne qui chiffre la découpe à partir du `.DXF`, directement dans le navigateur. Avec une offre payante, le devis s'exporte en PDF à l'en-tête de l'atelier.
>
> Vous pouvez l'essayer sur un plan réel : 2 analyses gratuites par jour, sans installation.
> → {lien Laser / tôlerie}
>
> Ensuite : 9 €/mois sans engagement, ou 39 € une fois.
>
> Je cherche surtout des retours d'ateliers : qu'est-ce qui manquerait pour que vous l'utilisiez au quotidien ?
>
> {Signature}

### Relance J+4

**Objet** : Re: Chiffrer un `.DXF` sans le rouvrir dans la CAO

> Bonjour {Prénom},
>
> Dernier message de ma part : si un `.DXF` arrive cette semaine, passez-le dans CutQuote DXF avant de le chiffrer à la main et comparez. C'est gratuit et ça prend deux minutes.
> → {lien Laser / tôlerie}
>
> Si ce n'est pas pour vous, un simple « non merci » me suffit.
>
> {Signature}

### Message LinkedIn / DM (≈ 220 caractères)

> Bonjour {Prénom}, je développe CutQuote DXF : un chiffrage de découpe laser / tôlerie à partir du .DXF, en ligne, PDF à l'en-tête de l'atelier. 2 analyses gratuites par jour. Je cherche des retours d'ateliers : partant pour un test ?

### Objections

| Objection | Réponse |
|---|---|
| « Mon logiciel de nesting / ERP fait déjà les devis. » | Très bien pour les pièces en production. CutQuote DXF vise la demande entrante rapide, quand il faut répondre avant d'avoir mis la pièce dans l'ERP. Si votre outil fait déjà ça en quelques secondes, vous n'en avez pas besoin, et c'est une réponse utile pour moi. |
| « Chaque tôle, chaque épaisseur, chaque machine est différente. » | D'accord. Testez sur un plan déjà chiffré et regardez l'écart : c'est le seul vrai test. *(Ne pas lister matières ou épaisseurs gérées sans vérification dans l'appli.)* |
| « Mes `.DXF` clients sont souvent sales (calques, doublons). » | Bon cas de test : envoyez le pire fichier que vous avez reçu ce mois-ci. ⚠️ Ne pas promettre de nettoyage automatique tant que ce n'est pas vérifié. |
| « 9 € par mois, ça s'ajoute à tout le reste. » | 39 € une fois pour l'outil, ou 59 € pour CutQuote DXF + SliceQuote si l'atelier fait aussi de l'impression 3D. |
| « Qui êtes-vous ? » | Un éditeur indépendant (EI), SIRET 999 309 834 00011, mentions légales sur [URL_HUB]/legal.html. |

---

## 3. FabLabs et lycées techniques → Pack Duo

### Email J0

**Objet** : Un outil de devis 3D + laser pour {Atelier} (59 €, une fois)

> Bonjour {Prénom},
>
> J'ai vu {Détail}. Dans un FabLab ou un atelier de lycée, on passe souvent du temps à expliquer combien coûte une pièce, qu'elle soit imprimée en 3D ou découpée au laser.
>
> 4Makers regroupe deux outils en ligne :
> - **SliceQuote** chiffre une impression 3D à partir d'un `.STL` / `.3MF` ;
> - **CutQuote DXF** chiffre une découpe laser à partir d'un `.DXF`.
>
> Rien à installer : tout fonctionne dans le navigateur. Le **Pack Duo** donne accès aux deux pour **59 €, en paiement unique** (TVA non applicable), sans abonnement à renouveler chaque année.
>
> Vous pouvez tester avant : 2 analyses gratuites par jour sur chaque outil.
> → {lien FabLabs / lycées}
>
> Est-ce que ça peut servir à vos usagers ou à vos élèves ? Je serais preneur d'un retour, même rapide.
>
> {Signature}

### Relance J+4

**Objet** : Re: Un outil de devis 3D + laser pour {Atelier} (59 €, une fois)

> Bonjour {Prénom},
>
> Je reviens vers vous une seule fois. Si vous voulez le montrer en atelier, le plus parlant est de déposer un `.STL` et un `.DXF` de vos projets en cours : deux minutes, gratuit.
> → {lien FabLabs / lycées}
>
> Si la décision passe par quelqu'un d'autre (fabmanager, chef de travaux, gestionnaire), pouvez-vous m'indiquer la bonne personne ?
>
> {Signature}

### Message LinkedIn / DM (≈ 235 caractères)

> Bonjour {Prénom}, 4Makers réunit 2 outils en ligne de devis : impression 3D (.STL) et découpe laser (.DXF). Pack Duo à 59 € en paiement unique, sans installation, 2 analyses gratuites/jour pour tester. Utile pour votre FabLab ou vos élèves ?

### Objections

| Objection | Réponse |
|---|---|
| « On ne vend rien, on n'a pas besoin de devis. » | Le chiffrage sert aussi à faire comprendre le coût matière et machine d'une pièce, et à facturer les consommables aux usagers. |
| « On paie sur bon de commande / mandat administratif, pas par carte. » | ⚠️ **À trancher avant d'envoyer** : prévoir une facture + virement. Pour un acheteur public, la facture doit être déposée sur **Chorus Pro**. Le parcours actuel est un paiement Stripe en ligne. |
| « Une licence pour toute la classe / tous les adhérents ? » | ⚠️ **À trancher avant d'envoyer** : les CGV (art. 6) parlent d'un « droit d'usage personnel, non exclusif et non cessible » pour l'activité de l'utilisateur. L'usage partagé par un établissement n'est pas défini. Ne rien promettre : décider d'une règle (licence établissement, nombre de postes) et l'écrire dans les CGV. |
| « Il nous faut un devis officiel avant d'acheter. » | Oui : devis PDF au nom de l'établissement, avec SIRET et mention « TVA non applicable, art. 293 B du CGI ». |
| « Nos données d'élèves ? » | Les outils chiffrent des fichiers de pièces, pas de compte élève à créer pour tester. ⚠️ Vérifier ce que les applis demandent à l'inscription avant de l'affirmer. |

---

## 4. Constituer la liste des 30

| Cible | Nombre | Où chercher | Qualifier par |
|---|---|---|---|
| Fermes d'impression 3D / vendeurs pros | 12 | sites « impression 3D à la demande », vendeurs pros sur marketplaces, annuaires de services d'impression | reçoivent des fichiers clients et affichent « devis sur demande » |
| Ateliers laser / tôlerie | 12 | annuaires de sous-traitance, Pages Jaunes « découpe laser », pages LinkedIn d'ateliers | TPE / PME avec formulaire « envoyez votre DXF » |
| FabLabs / lycées techniques | 6 | carte des FabLabs du Réseau Français des FabLabs, lycées avec bac pro TCI / CIM ou BTS CPRP | équipés à la fois d'imprimantes 3D et d'une découpeuse laser |

Suivi minimal (tableur) : `Atelier · Cible · Contact · Canal · {Détail} · J0 · DM · J+4 · Réponse · Test fait ? · Achat · Objection principale`.

Objectif de mesure, pas de promesse : taux de réponse, nombre de tests (UTM `utm_source=prospection`) et objections récurrentes, à capitaliser dans une note `DATA/inbox/` après les 30 envois.

## 5. Avant le premier envoi

- [ ] Site en ligne avec mentions légales complètes (décisions 1 à 3 de la note légale).
- [ ] `[EMAIL_CONTACT]` et `[URL_HUB]` remplacés partout.
- [ ] Positionnement B2B strict ou B2B + particuliers tranché : si B2B strict, ne pas cibler de makers particuliers.
- [ ] Règle « licence établissement » et paiement par virement / Chorus Pro décidés avant d'écrire aux lycées.
- [ ] Vérifier dans SliceQuote et CutQuote DXF ce qui est dit des fichiers et des données (objections ⚠️).
