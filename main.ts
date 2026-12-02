import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `ONE POUND, ONE PERFECT BANANA CAKE
A tall, golden pound cake, deeply banana-scented: buttery, tender crumb, crackled sugary top.

1 lb (454 g) plain flour; 1 lb (454 g) soft butter; 1 lb (454 g) caster sugar; 1 lb (454 g) eggs (8 large), beaten; 1 lb (454 g) very ripe black-skinned bananas, mashed (4); 1 tsp baking powder; pinch of salt; 1 tsp vanilla.

1. Heat oven to 170°C (325°F). Butter and line a 23 cm round tin.
2. Beat butter and sugar 5 minutes until pale and fluffy.
3. Add eggs a little at a time, then vanilla and mashed banana.
4. Fold in flour, baking powder and salt until just combined.
5. Bake 60–70 minutes until deep gold and a skewer comes out clean. Cool 15 minutes, then turn out.

Variations: 100 g dark chocolate chips; or 1 tsp cinnamon and chopped walnuts.

Tips: use black-skinned bananas — the riper, the stronger the flavour. Don't overmix once the flour is in, or the crumb turns tough. Bake low and slow for an even rise and no raw middle.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
