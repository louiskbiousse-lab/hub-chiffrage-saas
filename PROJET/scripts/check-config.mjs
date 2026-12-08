#!/usr/bin/env node
// Vérifications pré-déploiement, zéro dépendance :  node PROJET/scripts/check-config.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { siteConfig: cfg } = await import(pathToFileURL(join(root, "src/config/site-config.js")));
const { computeSavings } = await import(pathToFileURL(join(root, "src/js/calculator.js")));
const { findPlaceholders, telHref } = await import(pathToFileURL(join(root, "src/js/utils.js")));
let failures = 0;
let warnings = 0;
const warn = (m) => { warnings++; console.warn(`⚠ ${m}`); };
const fail = (m) => { failures++; console.error(`✗ ${m}`); };
const ok = (m) => console.log(`✓ ${m}`);

// 1. La marque ne doit exister qu'une seule fois : dans site-config.js
const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? (n === "node_modules" ? [] : walk(p)) : [p];
});
const hits = walk(root)
  .filter((f) => /\.(html|js|css|json|svg|txt|md)$/.test(f) && !f.endsWith("site-config.js"))
  .filter((f) => readFileSync(f, "utf8").includes(cfg.brandName));
hits.length ? hits.forEach((f) => fail(`marque « ${cfg.brandName} » en dur dans ${relative(root, f)}`)) : ok(`marque « ${cfg.brandName} » uniquement dans site-config.js`);

// 2. Cohérence des tarifs
const { free, pass, lifetime, duo } = cfg.pricing.plans;
[free.price === 0, pass.price === 9, lifetime.price === 39, duo.price === 59].every(Boolean)
  ? ok("tarifs 0 € / 9 €/mois / 39 € / Pack Duo 59 €")
  : fail("tarifs différents de la grille de référence (0 / 9 / 39 / 59)");
duo.price < 2 * lifetime.price ? ok("Pack Duo moins cher que 2 licences") : fail("Pack Duo non avantageux");

// 3. Simulateur : test sur cas connu (10+10 devis, 25→3 min : 22 × 20 / 60 = 7,33 h)
const r = computeSavings(cfg.calculator.defaults, cfg);
Math.abs(r.hoursPerWeek - 22 * 20 / 60) < 1e-9 ? ok(`simulateur : ${r.hoursPerWeek.toFixed(2)} h/semaine`) : fail("simulateur : résultat inattendu");

// 4. Placeholders restants : bloquants pour la mise en production
const pending = findPlaceholders(cfg);
pending.length
  ? pending.forEach((p) => fail(`placeholder à compléter : ${p.path} = ${p.value}`))
  : ok("aucun placeholder restant");
const { checkoutUrl } = cfg.pricing.plans.duo;
if (checkoutUrl && !/^https:\/\//.test(checkoutUrl)) fail("pricing.plans.duo.checkoutUrl doit être une URL https://");
else if (checkoutUrl) ok("Pack Duo : paiement en ligne (checkoutUrl)");
else if (findPlaceholders(cfg.legal).some((p) => p.path === "email")) warn("Pack Duo : ni checkoutUrl ni e-mail de contact, le bouton n'a pas de cible");
else ok(`Pack Duo : commande par e-mail (${cfg.legal.email}) tant que checkoutUrl est vide`);

// 4 bis. Mentions légales (art. 1-1 LCEN) et positionnement commercial
const { legal } = cfg;
const filled = (v) => typeof v === "string" && v.trim().length > 0;
const missing = ["publisher", "publisherName", "siret", "vatMention", "address", "phone", "email", "host.name", "host.address", "host.phone"]
  .filter((k) => !filled(k.split(".").reduce((o, x) => o?.[x], legal)));
missing.length ? missing.forEach((k) => fail(`legal.${k} manquant (mention obligatoire)`)) : ok("éditeur et hébergeur complets (identité, adresse, téléphone, e-mail)");
for (const k of ["phone", "host.phone"]) {
  const v = k.split(".").reduce((o, x) => o?.[x], legal);
  telHref(v) ? ok(`legal.${k} au format international (${v} → ${telHref(v)})`) : fail(`legal.${k} invalide : « ${v} » (attendu « +CC … »)`);
}
/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(legal.email) ? ok(`legal.email valide (${legal.email})`) : fail(`legal.email invalide : ${legal.email}`);
/^\d{3} \d{3} \d{3} \d{5}$/.test(legal.siret) ? ok("SIRET au format 14 chiffres") : fail(`SIRET mal formé : ${legal.siret}`);
const legalJs = readFileSync(join(root, "src/js/legal.js"), "utf8");
/6-III/.test(legalJs) || /6-III/.test(readFileSync(join(root, "src/config/site-config.js"), "utf8"))
  ? fail("référence obsolète à l'art. 6-III LCEN (remplacée par l'art. 1-1 depuis la loi SREN)")
  : ok("référence LCEN à jour (art. 1-1)");
if (legal.b2bOnly === true) {
  "mediator" in legal ? fail("legal.mediator présent alors que b2bOnly = true (médiateur sans objet en B2B strict)") : ok("B2B strict : aucun médiateur de la consommation déclaré");
  filled(legal.clientScope) && /professionnel/i.test(legal.clientScope) ? ok("B2B strict : mention « réservé aux professionnels » renseignée") : fail("legal.clientScope manquant ou sans mention des professionnels");
  /data-b2b-only/.test(readFileSync(join(root, "index.html"), "utf8")) && /data-cfg="legal\.clientScope"/.test(readFileSync(join(root, "index.html"), "utf8"))
    ? ok("B2B strict : mention affichée sur la grille tarifaire (index.html)")
    : fail("B2B strict : mention absente de la grille tarifaire (index.html)");
  /b2b\s*\?\s*null/.test(legalJs) ? ok("B2B strict : articles rétractation et médiation retirés des CGV") : fail("B2B strict : legal.js ne retire pas les articles consommateurs");
} else {
  filled(legal.mediator) ? ok("médiateur de la consommation renseigné") : fail("vente aux consommateurs : legal.mediator obligatoire (art. L612-1 C. conso.)");
}
for (const page of ["index.html", "legal.html"]) {
  /data-tel="legal\.phone"/.test(readFileSync(join(root, page), "utf8")) ? ok(`${page} : téléphone éditeur en pied de page`) : fail(`${page} : téléphone éditeur absent du pied de page`);
}

// 5. Charte 4Makers « Atelier / Labo de fabrication » : tokens, pages et absence de reliquats sombres
const tokens = readFileSync(join(root, "src/styles/brand-tokens.css"), "utf8");
const required = { "--fm-bg": "#F4F4F5", "--fm-surface": "#FFFFFF", "--fm-border": "#E4E4E7", "--fm-border-strong": "#111827", "--fm-ink": "#111827", "--fm-ink-soft": "#52525B", "--fm-yellow": "#FACC15", "--fm-yellow-hover": "#EAB308" };
const badTokens = Object.entries(required).filter(([k, v]) => !new RegExp(`${k}:\\s*${v}`, "i").test(tokens));
badTokens.length ? badTokens.forEach(([k, v]) => fail(`brand-tokens.css : ${k} devrait valoir ${v}`)) : ok("brand-tokens.css : palette conforme à la charte");
/font-family:\s*"JetBrains Mono"/.test(tokens) && /font-family:\s*"Inter"/.test(tokens) ? ok("polices JetBrains Mono + Inter auto-hébergées") : fail("@font-face JetBrains Mono / Inter manquants");
const legacy = walk(root).filter((f) => /\.(html|css|js|svg)$/.test(f) && !f.includes("scripts"))
  .filter((f) => /#0e1217|#22d3ee|#fbbf24|#121821/i.test(readFileSync(f, "utf8")));
legacy.length ? legacy.forEach((f) => fail(`reliquat de l'ancien thème sombre dans ${relative(root, f)}`)) : ok("aucun reliquat du thème sombre (cyan / ambre)");
const external = walk(root).filter((f) => /\.(html|css)$/.test(f)).filter((f) => /(fonts\.googleapis|fonts\.gstatic|@import\s+url\(["']?https?:)/.test(readFileSync(f, "utf8")));
external.length ? external.forEach((f) => fail(`ressource de police externe dans ${relative(root, f)} (CSP)`)) : ok("aucune police externe (CSP style-src 'self')");
for (const page of ["index.html", "legal.html", "styleguide.html"]) {
  readFileSync(join(root, page), "utf8").includes("styles/brand-tokens.css") ? ok(`${page} consomme brand-tokens.css`) : fail(`${page} ne charge pas brand-tokens.css`);
}

console.log(failures || warnings ? `\n${failures} erreur(s), ${warnings} avertissement(s)` : "\n✓ Prêt pour la production : 0 erreur, 0 avertissement");
process.exit(failures ? 1 : 0);
