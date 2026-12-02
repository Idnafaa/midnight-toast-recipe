// The Midnight Toast Recipe Contest — entry program (Node 22, stdlib only).
// Writes the chosen recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1 to 600 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Miso-Honey Butter Toast

Bread: 1 thick slice white sandwich bread.
Ingredients: 1 tbsp soft salted butter, 1 tsp white miso, 1 tsp honey, 1 pinch chilli flakes.

1. Mash butter and miso into a smooth, pale-gold paste.
2. Toast the bread until deep golden and crisp at the edges, about 2 minutes.
3. Spread the miso butter edge to edge; it melts into every pore.
4. Drizzle with honey, scatter chilli flakes, wait 30 seconds, then bite: salty, sweet, warm heat, crunch giving way to a soft centre.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} chars to ${join(outDir, "entry.txt")}`);
