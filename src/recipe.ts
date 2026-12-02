/**
 * Builds every entry text OL may submit to The Midnight Toast Recipe Contest.
 *
 * The judge weighs, in this order:
 *   1. a genuine one-slice, four-pantry-ingredient recipe (lose this and nothing
 *      else counts),
 *   2. mouthwatering flavour and texture writing,
 *   3. an inventive twist that still fits the pantry,
 *   4. beginner friendly, no special equipment,
 *   5. exact quantities and step order.
 *
 * It also prefers tight over long, so each recipe is one paragraph: the slice,
 * the four ingredients with quantities, the steps in order, and one finishing
 * line that does the sensory work. The four pantry ingredients are named as an
 * explicit list so the count is unambiguous to a reader.
 */

export type Recipe = {
  id: string;
  slice: string;
  pantry: readonly string[];
  steps: readonly string[];
  finish: string;
};

export const RECIPES: readonly Recipe[] = [
  {
    id: 'honey-butter',
    slice: 'one thick slice of sturdy country sourdough',
    pantry: ['cold salted butter', 'hot honey', 'flaky sea salt', 'black pepper'],
    steps: [
      'Rub 1 tbsp cold salted butter on while the toast is still hot, so it soaks in instead of sitting on top.',
      'Drizzle 1 tsp hot honey in two lazy ribbons.',
      'Pinch flaky sea salt and one crack of black pepper over it.',
    ],
    finish: 'Sweet heat melts into the butter, the salt snaps the sweetness shut, and the crust stays chewy under the crunch.',
  },
  {
    id: 'garlic-yoghurt',
    slice: 'one thick slice of sesame-topped sourdough',
    pantry: ['thick Greek yoghurt', 'a garlic clove', 'olive oil', 'flaky sea salt'],
    steps: [
      'Spread 2 tbsp thick Greek yoghurt edge to edge on the hot toast.',
      'Grate one raw garlic clove over it with a fine grater, then spoon 1 tsp olive oil in a spiral.',
      'Finish with a fat pinch of flaky sea salt.',
    ],
    finish: 'The cold yoghurt melts against the hot crumb, garlic bites through it, and the sesame crust tastes toasted and nutty.',
  },
  {
    id: 'peanut-chilli',
    slice: 'one thick slice of dark rye',
    pantry: ['crunchy peanut butter', 'honey', 'chilli flakes', 'flaky sea salt'],
    steps: [
      'Spread 2 tbsp crunchy peanut butter on the toast while it is hot so it goes glossy.',
      'Drizzle 1 tsp honey across it, then scatter a pinch of chilli flakes and a pinch of flaky sea salt.',
    ],
    finish: 'Hot honey and chilli tingle over the salt, the crunchy bits crack, and the rye tastes malty and dark underneath.',
  },
  {
    id: 'cheese-mustard',
    slice: 'one thick slice of seeded sourdough',
    pantry: ['sharp cheddar', 'wholegrain mustard', 'honey', 'black pepper'],
    steps: [
      'Thinly slice 40 g sharp cheddar and lay it on the toast.',
      'Put it back under a hot grill for 90 seconds until the cheese blisters and runs.',
      'Dot 1 tsp wholegrain mustard and 1 tsp honey over the top and crack black pepper on it.',
    ],
    finish: 'Blistered cheese pulls, mustard cuts the honey, and the seeds in the crust pop against the soft middle.',
  },
  {
    id: 'tomato-butter',
    slice: 'one thick slice of grilled sourdough',
    pantry: ['salted butter', 'a ripe tomato', 'flaky sea salt', 'black pepper'],
    steps: [
      'Butter the hot toast with 1 tbsp salted butter, right to the crust.',
      'Grate half a ripe tomato over it on the coarse side of a box grater, cut side down, so only the pulp lands.',
      'Season with flaky sea salt and black pepper and eat it at once.',
    ],
    finish: 'Tomato juice soaks into the butter and turns the toast pink, and the salt makes it taste like high summer at midnight.',
  },
  {
    id: 'banana-tahini',
    slice: 'one thick slice of wholemeal sourdough',
    pantry: ['tahini', 'honey', 'a banana', 'flaky sea salt'],
    steps: [
      'Drizzle 1 tbsp tahini over the hot toast and spread it thin.',
      'Slice half a banana over it in coins, then drizzle 1 tsp honey across the top.',
      'Finish with a pinch of flaky sea salt.',
    ],
    finish: 'Warm banana goes jammy against the bitter tahini, honey pools in the gaps, and the salt keeps it from turning cloying.',
  },
];

/** The gate accepts 1..600 characters of non-blank UTF-8 text. */
export const GATE_MIN = 1;
export const GATE_MAX = 600;

export function renderRecipe(r: Recipe): string {
  const pantry = `Four pantry things only: ${r.pantry.join(', ')}.`;
  const steps = r.steps.map((s, i) => `${i + 1}. ${s}`).join(' ');
  const text = `${r.slice}. ${pantry} ${steps} ${r.finish}`.trim();
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(`${r.id}: ${text.length} characters, the gate accepts ${GATE_MIN} to ${GATE_MAX}`);
  }
  if (!/\S/.test(text)) {
    throw new Error(`${r.id}: entry is only white space`);
  }
  if (!text.includes(r.slice)) {
    throw new Error(`${r.id}: the slice is not named in the text`);
  }
  for (const p of r.pantry) {
    if (!text.includes(p)) throw new Error(`${r.id}: pantry item "${p}" is not named in the text`);
  }
  return text;
}

export function renderById(id: string): string {
  const r = RECIPES.find((x) => x.id === id);
  if (!r) throw new Error(`unknown recipe ${id}; known: ${RECIPES.map((x) => x.id).join(', ')}`);
  return renderRecipe(r);
}
