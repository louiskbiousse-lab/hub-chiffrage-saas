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

process.exit(failures ? 1 : 0);
