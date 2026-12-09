// How to Make Madam Moiselle Perfume — an original "inspired by" DIY recipe
// recreating its public scent profile at home (the commercial formula is
// proprietary). Writes the recipe to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Madam Moiselle: 10ml alcohol; top 4 orange, 3 mandarin, 3 bergamot, 2 orange blossom; heart 3 Turkish rose, 3 jasmine, 2 ylang ylang, 2 mimosa; base 2 patchouli, 2 white musk, 2 vanilla, 1 vetiver, 1 tonka, 1 opoponax. Macerate 4 weeks, shake weekly. Patch-test; never undiluted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to /output/entry.txt`);
