// The Coco Mademoiselle Copycat Perfume Recipe Contest
// Entry for make.fun bounty u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.
// One short DIY recipe (at most 800 characters) from the public notes,
// written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Twist: half the orange goes in late, after two days, so the citrus
// sparkle sits on top of the rose heart instead of fading into it.
const RECIPE = [
  "Weekend Coco-inspired mist, 30 ml (original blend, not the formula):",
  "1) In a clean spray bottle put 24 ml perfumer's alcohol (or 190-proof vodka), 3 ml distilled water, 2 drops glycerin.",
  "2) Add drops: 14 bergamot, 5 Sicilian/sweet orange, 8 May rose, 6 jasmine, 5 lychee fragrance oil, 7 patchouli, 4 vetiver, 5 vanilla, 6 white musk fragrance oil.",
  "3) Shake, rest dark 48 hours, then add 5 more orange drops — the late citrus is the twist, keeping the sparkle over the rose-lychee heart.",
  "4) Rest 3 more days, shaking daily; chill 1 hour, coffee-filter into the bottle. Patch-test first; keep away from flame.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
