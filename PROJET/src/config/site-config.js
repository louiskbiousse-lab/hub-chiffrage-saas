/**
 * ============================================================================
 *  SITE-CONFIG — source unique de vérité du site vitrine
 * ============================================================================
 *  Tout ce qui est « configurable » vit ICI et nulle part ailleurs :
 *  marque, URLs des applications, tarifs, mentions légales, paramètres du
 *  simulateur. Le HTML, le CSS et les modules JS n'embarquent aucune de ces
 *  valeurs en dur (elles sont injectées au chargement).
 *
 *  ► CHANGER LE NOM DE MARQUE : modifier UNIQUEMENT la ligne `brandName`.
 *  ► Les valeurs « [XXX_A_COMPLETER] » sont des placeholders explicites :
 *    ils s'affichent surlignés sur le site et sont listés par
 *    `node PROJET/scripts/check-config.mjs` tant qu'ils ne sont pas remplis.
 * ============================================================================
 */
export const siteConfig = {
  // ── Marque ombrelle ── (une seule ligne à modifier) ───────────────────────
  brandName: "4Makers",

  // Suffixe ajouté au <title> et accroche courte (n'embarquent pas la marque)
  brandTagline: "Chiffrage industriel instantané",

  // ── Applications en production (Railway) ──────────────────────────────────
  apps: {
    slicequote: {
      name: "SliceQuote",
      url: "https://slicequote-saas-production.up.railway.app",
      process: "Impression 3D",
      formats: ["STL", "3MF"],
    },
    cutquote: {
      name: "CutQuote DXF",
      url: "https://energetic-learning-production-14078724.up.railway.app",
      process: "Découpe laser / tôlerie",
      formats: ["DXF"],
    },
  },

  // Paramètres UTM ajoutés aux liens sortants vers les applications
  tracking: { utmSource: "hub", utmMedium: "vitrine" },

  // ── Tarification (modèle Freemium commun aux deux outils) ─────────────────
  pricing: {
    currency: "EUR",
    locale: "fr-FR",
    freeDailyAnalyses: 2,
    plans: {
      free: {
        label: "Gratuit",
        price: 0,
        unit: "",
        pitch: "Pour tester sur vos vrais fichiers.",
        features: [
          "2 analyses gratuites par jour",
          "Accès à SliceQuote et CutQuote DXF",
          "Aucune installation",
        ],
      },
      pass: {
        label: "Pass Atelier",
        price: 9,
        unit: "/mois par outil",
        pitch: "Pour un usage régulier, sans immobiliser de budget.",
        features: [
          "Analyses illimitées",
          "Abonnement mensuel, résiliable à tout moment",
          "Export PDF marque blanche",
        ],
      },
      lifetime: {
        label: "Licence à vie",
        price: 39,
        unit: "une fois, par outil",
        pitch: "Pour payer une fois et oublier l'abonnement.",
        features: [
          "Analyses illimitées",
          "Paiement unique, sans abonnement",
          "Export PDF marque blanche",
        ],
      },
      duo: {
        label: "Pack Duo",
        price: 59,
        unit: "une fois, les 2 outils",
        pitch: "SliceQuote + CutQuote DXF pour un atelier polyvalent.",
        features: [
          "SliceQuote et CutQuote DXF",
          "Analyses illimitées sur les deux outils",
          "Paiement unique, sans abonnement",
        ],
        // URL de paiement du Pack Duo (ex. Stripe Payment Link). Tant qu'elle est
        // vide, le bouton bascule sur une demande par e-mail.
        checkoutUrl: "",
      },
    },
  },

  // ── Simulateur de temps gagné ─────────────────────────────────────────────
  calculator: {
    weeksPerYear: 46, // semaines travaillées par an
    defaults: {
      quotes3d: 10, // devis impression 3D / semaine
      quotesLaser: 10, // devis découpe laser / semaine
      minutesManual: 25, // minutes par devis, méthode actuelle
      minutesWithTool: 3, // minutes par devis avec l'outil
      hourlyRate: 50, // € / heure (temps valorisé)
    },
    bounds: {
      quotes3d: { min: 0, max: 100, step: 1 },
      quotesLaser: { min: 0, max: 100, step: 1 },
      minutesManual: { min: 5, max: 90, step: 1 },
      minutesWithTool: { min: 1, max: 15, step: 1 },
      hourlyRate: { min: 20, max: 150, step: 5 },
    },
  },

  // ── Prospection B2B (encart « sur-mesure ») ───────────────────────────────
  lead: {
    subject: "Projet d'automatisation / chiffrage sur-mesure",
    duoSubject: "Commande du Pack Duo",
  },

  // ── Mentions légales (art. 1-1 LCEN) & CGV ───────────────────────────────
  legal: {
    publisher: "Louis Biousse — Entrepreneur Individuel",
    publisherName: "Louis Biousse",
    legalStatus: "Entrepreneur Individuel",
    siret: "999 309 834 00011",
    vatMention: "TVA non applicable, art. 293 B du CGI",
    address: "309 Allée de la source, saint prim, 38370",
    // Format international « +CC … » : affiché tel quel, lien tel: dérivé automatiquement
    phone: "+33 7 84 51 89 57",
    email: "contact@pyc-fr.com",
    // Hébergeur du présent site vitrine (obligatoire, art. 1-1 LCEN).
    // Source : Cloudflare Website Terms §15 (en vigueur au 1er août 2025) ;
    // téléphone « Int'l » publié sur cloudflare.com/overview (vérifiés le 2026-12-08).
    host: {
      name: "Cloudflare, Inc.",
      service: "Cloudflare Pages",
      address: "101 Townsend St., San Francisco, California 94107, États-Unis",
      phone: "+1 650 319 8930",
    },
    // Positionnement B2B strict : ventes réservées aux professionnels.
    // true ⇒ pas d'article « rétractation consommateurs » ni « médiateur de la
    // consommation » dans les CGV (art. L612-1 C. conso. hors champ entre pros).
    b2bOnly: true,
    clientScope:
      "Offres réservées aux professionnels : entreprises, travailleurs indépendants (artisans, auto-entrepreneurs) et établissements d'enseignement. Les Services ne sont pas proposés aux consommateurs.",
    lastUpdate: "2026-12-08",
  },
};
