import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { RECIPE } from './recipe.ts';

// Entry program for "Fridge Raid Breakfast: The $5 Student Recipe Contest".
// Writes one complete recipe, 1-1000 UTF-8 characters, to /output/entry.txt and
// reads it back to prove what the gate will see.

const text = RECIPE;
const size = [...text].length;

if (size < 1 || size > 1000) {
  throw new Error(`the recipe must be 1-1000 characters, got ${size}`);
}
if (!text.trim()) {
  throw new Error('the recipe must not be only whitespace');
}
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u2028\u2029]/.test(text)) {
  throw new Error('the recipe must hold no control characters');
}
if (text !== text.trim()) {
  throw new Error('the recipe must not start or end with whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, text, 'utf8');

// Read back: the gate reads this file, so a write that did not land must fail loudly.
if (!existsSync(target)) {
  throw new Error(`entry.txt was not written to ${target}`);
}
const back = readFileSync(target, 'utf8');
if (back !== text) {
  throw new Error(`entry.txt read back as ${JSON.stringify(back)}, not the entry text`);
}
console.log(`wrote and read back a ${size}-character recipe to ${target}`);