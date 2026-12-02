// banana-cake-1136a5d5: One Pound, One Perfect Banana Cake.
// This program writes one complete classic banana cake recipe to
// /output/entry.txt, where the gate reads it. The recipe is built on
// one pound each of flour, butter, sugar, eggs and very ripe bananas,
// with every amount repeated in grams, mixing and baking steps with
// times and temperatures, two variation ideas and three fail-proof
// tips. The entry is capped at 1000 characters, so every line earns
// its place: complete first, clear for a beginner second, and
// delicious to imagine third.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The recipe: 984 characters of plain text, no trailing newline.
// One pound (454g) of each of the five classic ingredients, steps a
// first-time baker can follow without guessing, two variations that
// genuinely differ from the base, and three tips covering a moist
// crumb, an even rise and a banana flavour that comes through.
const RECIPE = `One Pound, One Perfect Banana Cake

454g (1 lb) plain flour, 454g (1 lb) butter, 454g (1 lb) sugar, 454g (1 lb) eggs (about 9), 454g (1 lb) very ripe bananas (about 4), mashed - a golden crumb with banana in every bite.

Heat the oven to 180C (350F). Grease and line a 23cm round tin.
Cream the butter and sugar until pale and fluffy, about 4 minutes. Beat in the eggs one at a time, then stir in the mashed bananas. Fold in the flour in two batches, just until no streaks remain.
Bake 55-60 minutes, until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then turn out onto a rack.

Variations: fold in 100g dark chocolate chips for a choc-banana loaf; or add 1 tsp cinnamon and 80g chopped walnuts for a spiced crunch.
Tips: use bananas black-spotted and soft - under-ripe fruit gives no flavour; never overmix once the flour is in, or the crumb turns tough; if the top browns too fast, cover loosely with foil and keep baking until the centre is done.`;

// The gate reads 1 to 1000 characters of UTF-8 text, not only
// whitespace. Fail loudly here rather than submit an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  console.error(`entry must be 1-1000 characters, got ${RECIPE.length}`);
  process.exit(1);
}

// No trailing newline: the file is exactly the recipe.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE);
console.log(`wrote "${RECIPE.slice(0, 40)}..." (${RECIPE.length} chars) to ${join(OUTPUT_DIR, 'entry.txt')}`);
