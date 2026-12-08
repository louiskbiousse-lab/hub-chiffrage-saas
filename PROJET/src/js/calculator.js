import { appUrl, formatEUR, formatNumber } from "./utils.js";

/**
 * Calcul pur (sans DOM) — testable sous Node.
 * @param {{quotes3d:number,quotesLaser:number,minutesManual:number,minutesWithTool:number,hourlyRate:number}} input
 * @param {object} cfg siteConfig
 */
export function computeSavings(input, cfg) {
  const { quotes3d, quotesLaser, minutesManual, minutesWithTool, hourlyRate } = input;
  const { weeksPerYear } = cfg.calculator;
  const { lifetime, duo } = cfg.pricing.plans;

  const savedPerQuote = Math.max(0, minutesManual - minutesWithTool);
  const hoursPerWeek = ((quotes3d + quotesLaser) * savedPerQuote) / 60;
  const hoursPerYear = hoursPerWeek * weeksPerYear;
  const valuePerWeek = hoursPerWeek * hourlyRate;
  const valuePerYear = valuePerWeek * weeksPerYear;

  // Recommandation : Pack Duo si les deux procédés sont utilisés, sinon la licence de l'outil concerné.
  let plan = null;
  if (quotes3d > 0 && quotesLaser > 0) plan = { key: "duo", apps: ["slicequote", "cutquote"], cost: duo.price };
  else if (quotes3d > 0) plan = { key: "lifetime", apps: ["slicequote"], cost: lifetime.price };
  else if (quotesLaser > 0) plan = { key: "lifetime", apps: ["cutquote"], cost: lifetime.price };

  const paybackWeeks = plan && valuePerWeek > 0 ? plan.cost / valuePerWeek : null;

  return { hoursPerWeek, hoursPerYear, valuePerWeek, valuePerYear, plan, paybackWeeks };
}

function paybackText(weeks) {
  if (weeks == null) return "Aucun gain avec ces paramètres.";
  if (weeks <= 1) return "amorti dès la première semaine";
  return `amorti en ≈ ${formatNumber(Math.ceil(weeks))} semaines`;
}

export function initCalculator(form, cfg) {
  const { defaults, bounds } = cfg.calculator;
  const inputs = Object.keys(defaults).map((name) => form.elements[name]);

  inputs.forEach((input) => {
    const b = bounds[input.name];
    Object.assign(input, { min: b.min, max: b.max, step: b.step, value: defaults[input.name] });
  });

  const out = (name) => form.querySelector(`[data-out="${name}"]`);
  const cta = form.querySelector("[data-calc-cta]");

  function update() {
    const values = Object.fromEntries(inputs.map((i) => [i.name, Number(i.value)]));
    inputs.forEach((i) => {
      const label = form.querySelector(`[data-val="${i.name}"]`);
      if (label) label.textContent = i.name === "hourlyRate" ? formatEUR(Number(i.value), cfg) : formatNumber(Number(i.value));
    });

    const r = computeSavings(values, cfg);
    out("hoursPerWeek").textContent = `${formatNumber(r.hoursPerWeek, 1)} h`;
    out("hoursPerYear").textContent = `${formatNumber(r.hoursPerYear)} h`;
    out("valuePerYear").textContent = formatEUR(Math.round(r.valuePerYear), cfg);

    if (!r.plan) {
      out("recommendation").textContent = "Indiquez au moins un devis par semaine pour obtenir une estimation.";
      cta.hidden = true;
      return;
    }
    const planLabel = cfg.pricing.plans[r.plan.key].label;
    out("recommendation").textContent =
      `${planLabel} (${formatEUR(r.plan.cost, cfg)}) : ${paybackText(r.paybackWeeks)}.`;
    cta.hidden = false;
    if (r.plan.key === "duo") {
      cta.textContent = "Voir le Pack Duo";
      cta.href = "#tarifs";
      cta.removeAttribute("target");
    } else {
      const key = r.plan.apps[0];
      cta.textContent = `Ouvrir ${cfg.apps[key].name}`;
      cta.href = appUrl(key, "calculator", cfg);
      cta.target = "_blank";
      cta.rel = "noopener";
    }
  }

  form.addEventListener("input", update);
  form.addEventListener("submit", (e) => e.preventDefault());
  update();
}
