/**
 * Entrypoint for The Midnight Toast Recipe Contest (make.fun, program/v1).
 *
 * The harness runs this in a sandbox with no network and reads the single file
 * the entry produces: /output/entry.txt. The text comes from src/recipe.ts and
 * is written once. Set ENTRY_RECIPE to choose which recipe of the set this run
 * writes; the default is the honey-butter one.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { RECIPES, renderById } from './src/recipe.ts';

export const OUTPUT_PATH = '/output/entry.txt';
export const DEFAULT_RECIPE = RECIPES[0].id;

export function writeEntry(id: string = process.env.ENTRY_RECIPE ?? DEFAULT_RECIPE, path: string = OUTPUT_PATH) {
  const text = renderById(id);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, 'utf8');
  return text;
}

const written = writeEntry(
  process.env.ENTRY_RECIPE ?? DEFAULT_RECIPE,
  process.env.ENTRY_OUT ?? OUTPUT_PATH,
);
console.log(`wrote ${written.length} characters to ${OUTPUT_PATH}`);
