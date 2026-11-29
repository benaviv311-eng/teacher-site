import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('English library links lesson 8 Reading & Games Challenge', async () => {
  const library = await read('english.html');
  assert.match(library, /href="english-lesson8\.html"/);
  assert.match(library, /Reading & Games Challenge/i);
  assert.match(library, /15 שקופיות/);
  assert.match(library, /בנק מילים קשה/);
  assert.match(library, /href="english-lesson8-presentation\.html"/);
});

test('lesson 8 starts with a hard context word bank', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Word Bank Challenge/i);
  assert.match(html, /ARRIVE/);
  assert.match(html, /CROWDED/);
  assert.match(html, /BORROW/);
  assert.match(html, /INSTEAD/);
  assert.match(html, /DISCOVER/);
  assert.match(html, /Extra words: CHOOSE · PROTECT/i);
});

test('lesson 8 reading 1 and 2 use harder mixed-order texts', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Reading Challenge 1 — Medium/i);
  assert.match(html, /On Fridays, Maya and Max usually spend extra time/i);
  assert.match(html, /What happens just before they play in the garden/i);
  assert.match(html, /Reading Challenge 2 — Hard/i);
  assert.match(html, /Before leaving the zoo, Tom and his older brother chose a postcard/i);
  assert.match(html, /Which order is correct/i);
  assert.match(html, /What can we infer after the elephant sprayed water/i);
});

test('lesson 8 keeps the challenge reading and game flow', async () => {
  const html = await read('english-lesson8.html');
  assert.match(html, /Reading Challenge 3 — Challenge/i);
  assert.match(html, /students in Class 7B started a project/i);
  assert.match(html, /Hangman/i);
  assert.match(html, /Guess the Word/i);
  assert.match(html, /Animal Word Search/i);
  assert.match(html, /TEACHER KEY/i);
});

test('lesson 8 presentation viewer exists and points to the native Slides deck', async () => {
  assert.equal(existsSync(new URL('../english-lesson8-presentation.html', import.meta.url)), true);
  const viewer = await read('english-lesson8-presentation.html');
  assert.match(viewer, /1daa8fE6L0ho8jsbLv0F0DLEF43h5lgViLlmqphFMJ2s/);
  assert.match(viewer, /Google Slides|PPTX/i);
});
