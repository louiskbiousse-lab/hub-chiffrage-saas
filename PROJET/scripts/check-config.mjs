#!/usr/bin/env node
// Vérifications pré-déploiement, zéro dépendance :  node PROJET/scripts/check-config.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { siteConfig: cfg } = await import(pathToFileURL(join(root, "src/config/site-config.js")));
const { computeSavings } = await import(pathToFileURL(join(root, "src/js/calculator.js")));
const { findPlaceholders } = await import(pathToFileURL(join(root, "src/js/utils.js")));
let failures = 0;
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

// 4. Placeholders restants (avertissement, pas une erreur)
const pending = findPlaceholders(cfg);
pending.length
  ? (console.warn(`⚠ ${pending.length} placeholder(s) à compléter avant mise en production :`), pending.forEach((p) => console.warn(`   • ${p.path} = ${p.value}`)))
  : ok("aucun placeholder restant");
if (!cfg.pricing.plans.duo.checkoutUrl) console.warn("⚠ pricing.plans.duo.checkoutUrl vide : le Pack Duo passe par e-mail");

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

process.exit(failures ? 1 : 0);
