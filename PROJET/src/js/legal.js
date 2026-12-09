import { contactHref, el, formatEUR, telHref, withPlaceholders } from "./utils.js";

/**
 * Génère Mentions légales (LCEN) et CGV à partir de site-config.js.
 * Aucune donnée d'identité ou de prix n'est écrite en dur ici.
 */
const p = (...parts) => el("p", {}, parts.map((x) => (typeof x === "string" ? withPlaceholders(x) : x)));
const ul = (items) => el("ul", {}, items.map((t) => el("li", {}, withPlaceholders(t))));
const section = (id, title, ...body) => el("section", { id, class: "legal__section" }, el("h3", { text: title }), ...body);
const dl = (rows) =>
  el("dl", { class: "legal__defs" }, rows.flatMap(([k, v]) => [el("dt", { text: k }), el("dd", {}, typeof v === "string" ? withPlaceholders(v) : v)]));

/** Lien cliquable si la valeur est exploitable, sinon texte (placeholder surligné). */
const link = (href, text) => (href ? el("a", { href, class: "legal__link", text }) : withPlaceholders(text));
const phone = (value) => link(telHref(value), value);
const email = (value, subject) => link(contactHref(subject, { legal: { email: value } }), value);

function formatDate(iso, locale) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
}

export function renderLegal(root, cfg) {
  const { legal, apps, pricing, brandName } = cfg;
  const { plans } = pricing;
  const price = (key) => formatEUR(plans[key].price, cfg);
  const sq = apps.slicequote.name;
  const cq = apps.cutquote.name;

  const mentions = el(
    "article",
    { id: "mentions-legales", class: "legal__block" },
    el("h2", { text: "Mentions légales" }),
    p(`Conformément à l'article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), voici les informations relatives au site « ${brandName} » (marque ombrelle).`),
    section(
      "editeur",
      "Éditeur du site",
      dl([
        ["Éditeur", legal.publisher],
        ["Statut", legal.legalStatus],
        ["SIRET", legal.siret],
        ["Adresse postale", legal.address],
        ["Téléphone", phone(legal.phone)],
        ["E-mail", email(legal.email, "Contact via les mentions légales")],
        ["Directeur de la publication", legal.publisherName],
        ["TVA", legal.vatMention],
      ]),
    ),
    section(
      "hebergeur",
      "Hébergeur",
      dl([
        ["Raison sociale", legal.host.name],
        ["Service", legal.host.service],
        ["Adresse", legal.host.address],
        ["Téléphone", phone(legal.host.phone)],
      ]),
    ),
    section(
      "applications",
      "Applications référencées",
      p(`Ce site présente deux applications en ligne éditées par la même personne : ${sq} (${apps.slicequote.process}) et ${cq} (${apps.cutquote.process}). Elles sont exploitées sur leurs propres adresses et la navigation vers celles-ci quitte le présent site.`),
    ),
    section(
      "propriete",
      "Propriété intellectuelle",
      p(`Les textes, éléments graphiques et la structure du site, ainsi que les noms « ${sq} » et « ${cq} », sont la propriété de l'éditeur, sauf mention contraire. Toute reproduction non autorisée est interdite.`),
    ),
    section(
      "donnees-site",
      "Données personnelles et cookies sur ce site",
      p("Ce site vitrine ne dépose aucun cookie de suivi ou de publicité et n'intègre aucun outil de mesure d'audience. Le simulateur de temps gagné s'exécute entièrement dans votre navigateur : les valeurs saisies ne sont ni transmises ni enregistrées. Le service d'hébergement peut conserver des journaux techniques de connexion (adresse IP, date, page demandée) pour assurer la sécurité du service."),
      p("Si vous écrivez à l'éditeur, votre adresse e-mail et votre message sont utilisés uniquement pour répondre à votre demande. Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation en écrivant à l'adresse e-mail ci-dessus (RGPD). Vous pouvez saisir la CNIL (www.cnil.fr) en cas de difficulté."),
    ),
    section(
      "simulateur",
      "Portée des estimations",
      p("Les résultats du simulateur sont des estimations indicatives calculées à partir des valeurs que vous saisissez. Ils ne constituent ni une promesse de résultat ni un engagement contractuel."),
    ),
  );

  // Articles des CGV : [titre, ...contenu]. Les articles propres aux consommateurs
  // sont retirés en positionnement B2B strict ; la numérotation reste continue.
  const b2b = legal.b2bOnly === true;
  const articles = [
    [
      "Objet, éditeur et clientèle",
      p(`Les présentes CGV régissent la vente des accès payants aux services en ligne ${sq} et ${cq} (les « Services »), édités par ${legal.publisher}, SIRET ${legal.siret}.`),
      b2b
        ? p("Elles s'appliquent exclusivement aux ventes conclues avec des professionnels, au sens de l'article liminaire du Code de la consommation, agissant à des fins entrant dans le cadre de leur activité commerciale, industrielle, artisanale, libérale ou agricole (entreprises, travailleurs indépendants tels qu'artisans et auto-entrepreneurs), ainsi qu'aux établissements d'enseignement, publics ou privés, agissant pour les besoins de leur activité. Lors de la commande, l'acheteur déclare agir en qualité de professionnel et communique son numéro SIRET ou un identifiant équivalent. Les Services ne sont pas proposés aux consommateurs ; toute commande passée par un consommateur pourra être annulée et remboursée.")
        : p("Elles s'adressent en priorité aux professionnels ; des dispositions spécifiques aux consommateurs figurent ci-dessous."),
      b2b ? p("Les dispositions du Code de la consommation relatives au droit de rétractation et à la médiation de la consommation ne sont pas applicables aux présentes CGV.") : null,
    ],
    [
      "Description des offres",
      ul([
        `Gratuit : ${pricing.freeDailyAnalyses} analyses gratuites par jour, pour ${price("free")}.`,
        `Pass Atelier : abonnement mensuel à ${price("pass")} par mois et par outil.`,
        `Licence à vie : accès pour un outil, contre un paiement unique de ${price("lifetime")}.`,
        `Pack Duo : accès à ${sq} et ${cq}, contre un paiement unique de ${price("duo")}.`,
      ]),
      p("« À vie » s'entend de la durée d'exploitation du Service concerné par l'éditeur. L'éditeur informe les titulaires par e-mail en cas d'arrêt définitif d'un Service."),
    ],
    [
      "Prix",
      p(`Les prix sont indiqués en euros. ${legal.vatMention} : les prix affichés sont donc nets, sans TVA. L'éditeur peut modifier ses tarifs à tout moment ; le prix applicable est celui affiché au moment de la commande, sans effet sur les commandes déjà payées.`),
    ],
    [
      "Commande et paiement",
      p("La commande est conclue au paiement. Le règlement s'effectue en ligne par carte bancaire via le prestataire de paiement sécurisé Stripe ; l'éditeur n'a pas accès aux données complètes de votre carte. L'accès aux fonctionnalités payantes est ouvert dès validation du paiement."),
      p("Conformément à l'article L441-10 du Code de commerce, tout retard de paiement entraîne de plein droit, sans qu'un rappel soit nécessaire, l'application de pénalités de retard calculées à compter du jour suivant la date de règlement, au taux appliqué par la Banque centrale européenne à son opération de refinancement la plus récente, majoré de 10 points de pourcentage. Tout professionnel en situation de retard de paiement est en outre de plein droit débiteur d'une indemnité forfaitaire pour frais de recouvrement de 40 € (art. D441-5 du Code de commerce) ; lorsque les frais de recouvrement exposés sont supérieurs, une indemnisation complémentaire peut être demandée sur justification."),
    ],
    [
      "Pass Atelier : durée et résiliation",
      p("Le Pass Atelier est un abonnement mensuel renouvelé par tacite reconduction. Il peut être résilié à tout moment ; la résiliation prend effet à la fin de la période mensuelle en cours, qui reste due et n'est pas remboursée au prorata."),
    ],
    [
      "Licence à vie et Pack Duo : droit d'usage",
      p("Ces offres confèrent un droit d'usage personnel, non exclusif et non cessible du ou des Services concernés, pour l'activité de l'utilisateur. Elles n'emportent aucun transfert de propriété sur les logiciels."),
    ],
    b2b
      ? null
      : [
          "Droit de rétractation (consommateurs)",
          p("Les Services sont destinés à un usage professionnel. Si l'acheteur agit en qualité de consommateur, il dispose d'un délai de 14 jours pour se rétracter (art. L221-18 du Code de la consommation). Conformément à l'article L221-28 du même code, il perd ce droit pour un contenu numérique non fourni sur support matériel dont l'exécution a commencé avec son accord préalable exprès et sa renonciation à rétractation, recueillis lors de la commande."),
        ],
    [
      "Fichiers et obligations de l'utilisateur",
      p("L'utilisateur garantit disposer des droits nécessaires sur les fichiers qu'il soumet aux Services et s'interdit tout usage illicite ou portant atteinte à la disponibilité du service."),
    ],
    [
      "Responsabilité",
      p("Les devis et estimations produits par les Services sont calculés à partir des fichiers et des paramètres fournis par l'utilisateur ; ils sont indicatifs et doivent être vérifiés par l'utilisateur avant tout engagement envers un client. L'éditeur est tenu à une obligation de moyens quant à la disponibilité des Services. Dans les limites autorisées par la loi, sa responsabilité est limitée aux dommages directs et plafonnée aux sommes versées par l'utilisateur au cours des 12 derniers mois."),
    ],
    [
      "Données personnelles",
      p(`L'éditeur (${legal.publisherName}) est responsable du traitement des données nécessaires à la gestion des comptes et des commandes. Ces données sont conservées pour la durée de la relation contractuelle puis pendant les durées légales applicables. Les droits d'accès, de rectification, d'effacement, d'opposition et de portabilité s'exercent par e-mail : ${legal.email}.`),
    ],
    b2b
      ? null
      : [
          "Médiation de la consommation",
          p(`Tout consommateur peut recourir gratuitement au médiateur de la consommation suivant, après une réclamation écrite préalable auprès de l'éditeur : ${legal.mediator}.`),
        ],
    [
      "Droit applicable et litiges",
      p(
        b2b
          ? "Les présentes CGV sont soumises au droit français. En cas de litige, les parties rechercheront d'abord une solution amiable, sur réclamation écrite adressée à l'éditeur. À défaut, les tribunaux français compétents seront saisis."
          : "Les présentes CGV sont soumises au droit français. À défaut de résolution amiable, et sous réserve des règles impératives applicables aux consommateurs, les tribunaux français compétents seront saisis.",
      ),
    ],
    [
      "Évolution des CGV",
      p("L'éditeur peut modifier les présentes CGV ; la version applicable est celle en vigueur à la date de la commande."),
    ],
  ].filter(Boolean);

  const cgv = el(
    "article",
    { id: "cgv", class: "legal__block" },
    el("h2", { text: "Conditions Générales de Vente (CGV)" }),
    p(`Dernière mise à jour : ${formatDate(legal.lastUpdate, cfg.pricing.locale)}.`),
    b2b
      ? el("p", { class: "scope-note legal__scope" }, el("span", { class: "scope-note__tag", text: "B2B" }), el("span", { class: "scope-note__text", text: legal.clientScope }))
      : null,
    ...articles.map(([title, ...body], i) => section(`cgv-${i + 1}`, `Article ${i + 1} — ${title}`, ...body)),
  );

  root.replaceChildren(mentions, cgv);
}
