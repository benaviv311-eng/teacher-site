import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('English library links lesson 8 and its web presentation', async () => {
  const library = await read('english.html');
  assert.match(library, /href="english-lesson8\.html"/);
  assert.match(library, /Reading & Games Challenge/i);
  assert.match(library, /href="english-lesson8-presentation\.html"/);
});

test('lesson 8 starts with harder hangman and gradual hints', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Hangman — Hard Word Battle/i);
  assert.match(html, /JOURNEY/);
  assert.match(html, /SHELTER/);
  assert.match(html, /DANGEROUS/);
  assert.match(html, /VOLUNTEER/);
  assert.match(html, /EXHAUSTED/);
  assert.match(html, /Hint 1/);
  assert.match(html, /Hint 2/);
});

test('lesson 8 has a hard 12-word context bank', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Word Bank Challenge — Hard/i);
  assert.match(html, /EXHAUSTED/);
  assert.match(html, /SURPRISING/);
  assert.match(html, /SUPPLIES/);
  assert.match(html, /EXPECTED/);
  assert.match(html, /They collected more donations than they had/i);
});

test('reading 1 and 2 are stronger and mixed-order', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Reading Challenge 1 — Stronger/i);
  assert.match(html, /On rainy mornings, however/i);
  assert.match(html, /Which order is correct/i);
  assert.match(html, /Reading Challenge 2 — Stronger/i);
  assert.match(html, /By the time Tom lent his brother a jacket/i);
  assert.match(html, /save the lions for afterward/i);
});

test('web presentation is self-contained and has 17 slides', async () => {
  assert.equal(existsSync(new URL('../english-lesson8-presentation.html', import.meta.url)), true);
  const viewer = await read('english-lesson8-presentation.html');
  assert.match(viewer, /Hangman — Round 1/i);
  assert.match(viewer, /Hangman — Hint 1/i);
  assert.match(viewer, /Word Bank Challenge — Hard/i);
  assert.match(viewer, /17/);
  assert.doesNotMatch(viewer, /docs\.google\.com\/presentation/);
});
