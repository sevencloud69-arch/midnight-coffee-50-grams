// MIDNIGHT COFFEE, 50 GRAMS — a beginner Black Opium-inspired perfume recipe.
// Only the eight public notes, as real materials a first-timer can buy and weigh:
// coffee and vanillin lead, white flowers in the heart, pear and pink pepper on
// top, patchouli and cedar underneath. The potent absolutes come pre-diluted to
// 10%, so half-gram steps on a kitchen scale stay safe. Winner E of 5 original
// candidates (drafts-mockjudge-20261219-text.md). 943 of 1000 gate characters.
// Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Black Opium-inspired beginner perfume, 50g batch (~20% fragrance). Weigh on a 0.1g scale: coffee CO2 extract 2.0g; vanillin 2.0g; jasmine absolute (10% in alcohol) 1.5g; orange blossom absolute (10%) 1.0g; ethyl decadienoate, pear ester (10%) 1.0g; pink pepper oil 0.5g; patchouli oil 1.0g; cedarwood oil 1.0g; perfumer's alcohol, 190-proof ethanol, 40.0g.",
  "1) In a clean 60ml dark bottle, swirl vanillin into the alcohol in warm (not hot) water until dissolved. 2) Add patchouli, cedarwood, coffee, jasmine, orange blossom; swirl. 3) Add pear ester and pink pepper last; cap and shake gently.",
  "Macerate cool and dark 4 weeks, shaking every few days. Filter any sediment through a coffee filter, then cure 1 more week.",
  "Safety: flammable; keep from flame, eyes, children. Never apply neat oils/absolutes. Patch-test 1 spray inside elbow, wait 24-48h, stop if red/itchy; avoid broken skin. Check suppliers' IFRA limits; label date and ingredients.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars to entry.txt`);
