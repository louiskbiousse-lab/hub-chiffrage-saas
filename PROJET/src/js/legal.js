import { el, formatEUR, withPlaceholders } from "./utils.js";

/**
 * Génère Mentions légales (LCEN) et CGV à partir de site-config.js.
 * Aucune donnée d'identité ou de prix n'est écrite en dur ici.
 */
const p = (...parts) => el("p", {}, parts.map((x) => (typeof x === "string" ? withPlaceholders(x) : x)));
const ul = (items) => el("ul", {}, items.map((t) => el("li", {}, withPlaceholders(t))));
const section = (id, title, ...body) => el("section", { id, class: "legal__section" }, el("h3", { text: title }), ...body);
const dl = (rows) =>
  el("dl", { class: "legal__defs" }, rows.flatMap(([k, v]) => [el("dt", { text: k }), el("dd", {}, withPlaceholders(v))]));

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
    p(`Conformément à l'article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), voici les informations relatives au site « ${brandName} » (dénomination commerciale provisoire).`),
    section(
      "editeur",
      "Éditeur du site",
      dl([
        ["Éditeur", legal.publisher],
        ["Statut", legal.legalStatus],
        ["SIRET", legal.siret],
        ["Adresse postale", legal.address],
        ["E-mail", legal.email],
        ["Directeur de la publication", legal.publisherName],
        ["TVA", legal.vatMention],
      ]),
    ),
    section("hebergeur", "Hébergeur", dl([["Nom", legal.host.name], ["Adresse", legal.host.address]])),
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

  const cgv = el(
    "article",
    { id: "cgv", class: "legal__block" },
    el("h2", { text: "Conditions Générales de Vente (CGV)" }),
    p(`Dernière mise à jour : ${formatDate(legal.lastUpdate, cfg.pricing.locale)}.`),
    section(
      "cgv-1",
      "Article 1 — Objet et éditeur",
      p(`Les présentes CGV régissent la vente des accès payants aux services en ligne ${sq} et ${cq} (les « Services »), édités par ${legal.publisher}, SIRET ${legal.siret}. Elles s'adressent en priorité aux professionnels ; des dispositions spécifiques aux consommateurs figurent à l'article 7.`),
    ),
    section(
      "cgv-2",
      "Article 2 — Description des offres",
      ul([
        `Gratuit : ${pricing.freeDailyAnalyses} analyses gratuites par jour, pour ${price("free")}.`,
        `Pass Atelier : abonnement mensuel à ${price("pass")} par mois et par outil.`,
        `Licence à vie : accès pour un outil, contre un paiement unique de ${price("lifetime")}.`,
        `Pack Duo : accès à ${sq} et ${cq}, contre un paiement unique de ${price("duo")}.`,
      ]),
      p("« À vie » s'entend de la durée d'exploitation du Service concerné par l'éditeur. L'éditeur informe les titulaires par e-mail en cas d'arrêt définitif d'un Service."),
    ),
    section(
      "cgv-3",
      "Article 3 — Prix",
      p(`Les prix sont indiqués en euros. ${legal.vatMention} : les prix affichés sont donc nets, sans TVA. L'éditeur peut modifier ses tarifs à tout moment ; le prix applicable est celui affiché au moment de la commande, sans effet sur les commandes déjà payées.`),
    ),
    section(
      "cgv-4",
      "Article 4 — Commande et paiement",
      p("La commande est conclue au paiement. Le règlement s'effectue en ligne par carte bancaire via le prestataire de paiement sécurisé Stripe ; l'éditeur n'a pas accès aux données complètes de votre carte. L'accès aux fonctionnalités payantes est ouvert dès validation du paiement."),
    ),
    section(
      "cgv-5",
      "Article 5 — Pass Atelier : durée et résiliation",
      p("Le Pass Atelier est un abonnement mensuel renouvelé par tacite reconduction. Il peut être résilié à tout moment ; la résiliation prend effet à la fin de la période mensuelle en cours, qui reste due et n'est pas remboursée au prorata."),
    ),
    section(
      "cgv-6",
      "Article 6 — Licence à vie et Pack Duo : droit d'usage",
      p("Ces offres confèrent un droit d'usage personnel, non exclusif et non cessible du ou des Services concernés, pour l'activité de l'utilisateur. Elles n'emportent aucun transfert de propriété sur les logiciels."),
    ),
    section(
      "cgv-7",
      "Article 7 — Droit de rétractation (consommateurs)",
      p("Les Services sont destinés à un usage professionnel. Si l'acheteur agit en qualité de consommateur, il dispose d'un délai de 14 jours pour se rétracter (art. L221-18 du Code de la consommation). Conformément à l'article L221-28 du même code, il perd ce droit pour un contenu numérique non fourni sur support matériel dont l'exécution a commencé avec son accord préalable exprès et sa renonciation à rétractation, recueillis lors de la commande."),
    ),
    section(
      "cgv-8",
      "Article 8 — Fichiers et obligations de l'utilisateur",
      p("L'utilisateur garantit disposer des droits nécessaires sur les fichiers qu'il soumet aux Services et s'interdit tout usage illicite ou portant atteinte à la disponibilité du service."),
    ),
    section(
      "cgv-9",
      "Article 9 — Responsabilité",
      p("Les devis et estimations produits par les Services sont calculés à partir des fichiers et des paramètres fournis par l'utilisateur ; ils sont indicatifs et doivent être vérifiés par l'utilisateur avant tout engagement envers un client. L'éditeur est tenu à une obligation de moyens quant à la disponibilité des Services. Dans les limites autorisées par la loi, sa responsabilité est limitée aux dommages directs et plafonnée aux sommes versées par l'utilisateur au cours des 12 derniers mois."),
    ),
    section(
      "cgv-10",
      "Article 10 — Données personnelles",
      p(`L'éditeur (${legal.publisherName}) est responsable du traitement des données nécessaires à la gestion des comptes et des commandes. Ces données sont conservées pour la durée de la relation contractuelle puis pendant les durées légales applicables. Les droits d'accès, de rectification, d'effacement, d'opposition et de portabilité s'exercent par e-mail : ${legal.email}.`),
    ),
    section(
      "cgv-11",
      "Article 11 — Médiation de la consommation",
      p(`Tout consommateur peut recourir gratuitement au médiateur de la consommation suivant, après une réclamation écrite préalable auprès de l'éditeur : ${legal.mediator}.`),
    ),
    section(
      "cgv-12",
      "Article 12 — Droit applicable et litiges",
      p("Les présentes CGV sont soumises au droit français. À défaut de résolution amiable, et sous réserve des règles impératives applicables aux consommateurs, les tribunaux français compétents seront saisis."),
    ),
    section(
      "cgv-13",
      "Article 13 — Évolution des CGV",
      p("L'éditeur peut modifier les présentes CGV ; la version applicable est celle en vigueur à la date de la commande."),
    ),
  );

  root.replaceChildren(mentions, cgv);
}
