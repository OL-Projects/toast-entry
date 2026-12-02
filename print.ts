/**
 * Prints every entry text the program can write, with its length, so the gate
 * limits and the four-ingredient rule can be checked without running the
 * sandbox. Usage: node print.ts [recipe-id]
 */
import { RECIPES, renderRecipe } from './src/recipe.ts';

const only = process.argv[2];
const list = only ? RECIPES.filter((r) => r.id === only) : RECIPES;
for (const r of list) {
  const text = renderRecipe(r);
  console.log(JSON.stringify({ id: r.id, chars: text.length, text }, null, 1));
}
if (list.length === 0) {
  console.error(`no recipe named ${only}; known: ${RECIPES.map((r) => r.id).join(', ')}`);
  process.exit(1);
}
