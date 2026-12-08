import { siteConfig as cfg } from "../config/site-config.js";
import { applyConfig } from "./brand.js";
import { findPlaceholders } from "./utils.js";

const page = document.body.dataset.page;

// 1. Injection marque / config dans le HTML statique (toutes les pages)
applyConfig();

// 2. Menu mobile
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}

// 3. Modules propres à chaque page (chargés à la demande)
if (page === "home") {
  import("./pricing.js").then(({ renderPricing }) => renderPricing(document.getElementById("pricing-grid"), cfg));
  import("./calculator.js").then(({ initCalculator }) => initCalculator(document.getElementById("calculator"), cfg));
}
if (page === "legal") {
  import("./legal.js").then(({ renderLegal }) => renderLegal(document.getElementById("legal-root"), cfg));
}

// 4. Rappel développeur : placeholders restants (visibles aussi à l'écran, surlignés)
const pending = findPlaceholders();
if (pending.length) {
  console.warn(
    `[site-config] ${pending.length} valeur(s) à compléter avant mise en production :\n` +
      pending.map(({ path, value }) => `  • ${path} = ${value}`).join("\n"),
  );
}
