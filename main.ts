// The 3-Minute Barista Cold Brew Concentrate Formula
// Writes one short cold brew concentrate recipe to entry.txt.
// Zero dependencies: Node builtins only, plain JS-compatible TypeScript.

const fs = require("fs");
const path = require("path");

// Step 1: Fix the brew numbers. 100g coffee to 800g water is a 1:8
// concentrate ratio: strong enough to dilute, not so strong it turns muddy.
const COFFEE_G = 100;
const WATER_G = 800;

// Step 2: Fix the method numbers. A coarse sea-salt grind and a 16-hour
// room-temperature steep extract sweetness without harsh over-extraction.
const GRIND = "sea-salt grind";
const STEEP = "16h room temp";

// Step 3: Assemble the recipe in brew order: dose, steep, strain, dilute.
// The pro secret is never squeezing the grounds, since squeezing forces
// out the bitter, astringent liquid trapped in the coffee bed.
function buildRecipe() {
  const dose = COFFEE_G + "g coarse coffee (" + GRIND + ") + " + WATER_G + "g cold water in jar.";
  const steep = "Stir, cover, steep " + STEEP + ".";
  const strain = "Strain; never squeeze grounds—squeezing=bitterness.";
  const serve = "Dilute 1:2 water/milk over ice.";
  return [dose, steep, strain, serve].join(" ");
}

// Step 4: Resolve the output directory. The grader provides
// MAKEFUN_OUTPUT_DIR; locally we fall back to ./output under the cwd.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");

// Step 5: Create the output directory if needed (recursive, and we never
// delete or chmod the directory itself, which may be a read-only mount's
// writable child owned by the grader).
fs.mkdirSync(OUT_DIR, { recursive: true });

// Step 6: Self-check against the gate before writing: the text must be
// 1-180 characters. Failing loudly here beats silently shipping a recipe
// the gate would refuse to judge.
const recipe = buildRecipe();
if (recipe.length < 1 || recipe.length > 180) {
  throw new Error("recipe length " + recipe.length + " outside 1-180 gate");
}

// Step 7: Write the recipe as UTF-8 text and make the file readable.
const outFile = path.join(OUT_DIR, "entry.txt");
fs.writeFileSync(outFile, recipe, "utf8");
fs.chmodSync(outFile, 0o644);

console.log(recipe);
console.log("chars:", recipe.length);
