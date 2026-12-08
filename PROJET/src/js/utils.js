import { siteConfig } from "../config/site-config.js";

const PLACEHOLDER = /\[[A-Z0-9_]+_A_COMPLETER\]/;

/** Vrai si la valeur est un placeholder « [XXX_A_COMPLETER] » non renseigné. */
export const isPlaceholder = (value) =>
  typeof value === "string" && PLACEHOLDER.test(value);

/** Lecture d'une valeur par chemin pointé : getPath(cfg, "pricing.plans.pass.price"). */
export const getPath = (obj, path) =>
  path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

/** Liste tous les placeholders restants dans la config (chemin + valeur). */
export function findPlaceholders(obj = siteConfig, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") return findPlaceholders(value, path);
    return isPlaceholder(value) ? [{ path, value }] : [];
  });
}

export function formatEUR(amount, cfg = siteConfig) {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat(cfg.pricing.locale, {
    style: "currency",
    currency: cfg.pricing.currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount);
}

export function formatNumber(value, digits = 0, cfg = siteConfig) {
  return new Intl.NumberFormat(cfg.pricing.locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** URL d'une application avec paramètres UTM. */
export function appUrl(key, campaign = "hub", cfg = siteConfig) {
  const app = cfg.apps[key];
  if (!app) return "#";
  const url = new URL(app.url);
  url.searchParams.set("utm_source", cfg.tracking.utmSource);
  url.searchParams.set("utm_medium", cfg.tracking.utmMedium);
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

/** Lien mailto, ou null tant que l'e-mail de contact est un placeholder. */
export function contactHref(subject, cfg = siteConfig) {
  const { email } = cfg.legal;
  if (!email || isPlaceholder(email)) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/** Lien tel: au format RFC 3966 (« +33 7 … » → « tel:+337… »), ou null si invalide / placeholder. */
export function telHref(phone) {
  if (!phone || isPlaceholder(phone)) return null;
  const digits = String(phone).replace(/[\s.()-]/g, "");
  return /^\+\d{6,15}$/.test(digits) ? `tel:${digits}` : null;
}

/** Mini-constructeur DOM (textContent uniquement : jamais d'innerHTML). */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

/** Texte avec placeholders surlignés (<mark class="placeholder">). */
export function withPlaceholders(text) {
  const out = document.createDocumentFragment();
  const re = new RegExp(PLACEHOLDER.source, "g");
  let last = 0;
  for (const m of String(text).matchAll(re)) {
    out.append(document.createTextNode(text.slice(last, m.index)));
    out.append(el("mark", { class: "placeholder", text: m[0] }));
    last = m.index + m[0].length;
  }
  out.append(document.createTextNode(text.slice(last)));
  return out;
}
