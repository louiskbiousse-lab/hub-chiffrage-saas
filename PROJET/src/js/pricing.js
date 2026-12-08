import { appUrl, contactHref, el, formatEUR, withPlaceholders } from "./utils.js";

/** Chiffres dérivés des tarifs (aucun montant en dur). */
export function pricingFacts(cfg) {
  const { pass, lifetime, duo } = cfg.pricing.plans;
  return {
    // Premier mois où la licence à vie devient moins chère que le Pass
    breakEvenMonths: Math.ceil(lifetime.price / pass.price),
    duoSaving: 2 * lifetime.price - duo.price,
    duoSavingPct: Math.round((1 - duo.price / (2 * lifetime.price)) * 100),
  };
}

const appLinks = (cfg, campaign, className = "fm-btn fm-btn--ghost fm-btn--sm") =>
  Object.entries(cfg.apps).map(([key, app]) =>
    el("a", {
      class: className,
      href: appUrl(key, campaign, cfg),
      target: "_blank",
      rel: "noopener",
      text: app.name,
    }),
  );

function duoCta(cfg) {
  const { checkoutUrl } = cfg.pricing.plans.duo;
  if (checkoutUrl) {
    return el("a", { class: "fm-btn", href: checkoutUrl, rel: "noopener", text: "Obtenir le Pack Duo" });
  }
  const mail = contactHref(cfg.lead.duoSubject, cfg);
  if (mail) return el("a", { class: "fm-btn", href: mail, text: "Demander le Pack Duo" });
  return el("p", { class: "contact-pending" }, "Contact : ", withPlaceholders(cfg.legal.email));
}

export function renderPricing(root, cfg) {
  const { plans } = cfg.pricing;
  const facts = pricingFacts(cfg);

  const extras = {
    free: [],
    pass: [],
    lifetime: [`Rentable face au Pass dès le ${facts.breakEvenMonths}ᵉ mois`],
    duo: [`Économisez ${formatEUR(facts.duoSaving, cfg)} (−${facts.duoSavingPct} %) face à deux licences`],
  };

  const ctas = {
    free: () => [el("p", { class: "plan__cta-label", text: "Essayer :" }), el("div", { class: "plan__links" }, appLinks(cfg, "plan-free"))],
    pass: () => [el("p", { class: "plan__cta-label", text: "Souscrire dans l'outil :" }), el("div", { class: "plan__links" }, appLinks(cfg, "plan-pass"))],
    lifetime: () => [el("p", { class: "plan__cta-label", text: "Acheter dans l'outil :" }), el("div", { class: "plan__links" }, appLinks(cfg, "plan-lifetime"))],
    duo: () => [duoCta(cfg)],
  };

  const cards = Object.entries(plans).map(([key, plan]) =>
    el(
      "article",
      { class: `plan fm-card${key === "duo" ? " fm-card--featured plan--featured" : ""}`, "aria-labelledby": `plan-${key}` },
      key === "duo" ? el("p", { class: "plan__flag fm-badge fm-badge--yellow", text: "Meilleure valeur" }) : null,
      el("h3", { id: `plan-${key}`, text: plan.label }),
      el("p", { class: "plan__pitch", text: plan.pitch }),
      el(
        "p",
        { class: "plan__price" },
        el("strong", { text: formatEUR(plan.price, cfg) }),
        plan.unit ? el("span", { text: ` ${plan.unit}` }) : null,
      ),
      el(
        "ul",
        { class: "plan__features" },
        [...plan.features, ...extras[key]].map((text, i, all) =>
          el("li", { class: i >= plan.features.length ? "is-highlight" : null, text }),
        ),
      ),
      el("div", { class: "plan__cta" }, ctas[key]()),
    ),
  );

  root.replaceChildren(...cards);
}
