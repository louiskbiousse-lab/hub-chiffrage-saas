import { siteConfig as cfg } from "../config/site-config.js";
import { appUrl, contactHref, formatEUR, getPath, telHref, withPlaceholders } from "./utils.js";

/**
 * Injecte la configuration dans le DOM statique.
 *
 *  [data-brand]            → nom de marque
 *  [data-cfg="a.b.c"]      → valeur de config (textContent) ; data-fmt="eur" pour un montant
 *  [data-app-href="key"]   → href vers l'app (UTM) ; data-campaign pour utm_campaign
 *  [data-tel="a.b.c"]      → lien tel: vers le numéro de la config (texte = numéro affiché)
 *  [data-b2b-only]         → masqué si legal.b2bOnly n'est pas vrai
 *  [data-contact-key="k"]  → mailto (objet = lead.k de la config), ou placeholder si e-mail non renseigné
 */
export function applyConfig(root = document) {
  root.querySelectorAll("[data-brand]").forEach((node) => {
    node.textContent = cfg.brandName;
  });

  root.querySelectorAll("[data-cfg]").forEach((node) => {
    const value = getPath(cfg, node.dataset.cfg);
    if (value == null) return;
    if (node.dataset.fmt === "eur") node.textContent = formatEUR(value);
    else node.replaceChildren(withPlaceholders(String(value)));
  });

  root.querySelectorAll("[data-tel]").forEach((node) => {
    const value = getPath(cfg, node.dataset.tel);
    const href = telHref(value);
    if (href) node.href = href;
    else node.removeAttribute("href");
    node.replaceChildren(withPlaceholders(String(value ?? "")));
  });

  root.querySelectorAll("[data-b2b-only]").forEach((node) => {
    node.hidden = cfg.legal.b2bOnly !== true;
  });

  root.querySelectorAll("[data-app-href]").forEach((node) => {
    node.href = appUrl(node.dataset.appHref, node.dataset.campaign || "hub");
  });

  root.querySelectorAll("[data-contact-key]").forEach((node) => {
    const href = contactHref(cfg.lead[node.dataset.contactKey]);
    if (href) {
      node.href = href;
    } else {
      // E-mail pas encore renseigné : on affiche le placeholder au lieu d'un lien mort.
      const span = document.createElement("span");
      span.className = "contact-pending";
      span.append("Contact : ", withPlaceholders(cfg.legal.email));
      node.replaceWith(span);
    }
  });

  document.title = `${document.title} | ${cfg.brandName}`;
  const year = root.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
}
