import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel: one complete recipe for 1 kg high-protein flour.
// Baker's percentages: milk 55%, yeast 1%, sugar 10%, butter 8%, salt 1.8%.
// Written fresh in this session; revised once after a length check.
const recipe = `1 kg High-Protein Donuts: soft, crisp, never greasy.

DOUGH (about 24)
1000 g high-protein flour, 10 g instant yeast, 100 g sugar, 18 g salt, 2 eggs, 550 ml warm milk (35C), 80 g soft butter.

1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 8 min until smooth.
2. Knead in butter 5 min, until elastic (windowpane test). Rest 10 min.
3. First rise: cover, 60-75 min at 28C, until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings, rest 30 min until puffy.
5. Fry at 175C, 60-75 sec a side, until deep golden. Drain on a rack, not paper.

TOPPINGS
A) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm.
B) Cinnamon sugar: 100 g sugar + 2 tsp cinnamon; toss while warm.

3 TIPS
1. Keep oil at 175C: cooler soaks grease, hotter browns before the centre cooks.
2. Don't over-proof: a dent that springs back slowly is ready; one that stays means collapse and oily donuts.
3. Strong flour needs rest: the 10-min rest relaxes the gluten so donuts stay soft, not chewy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote ${recipe.length} characters`);
