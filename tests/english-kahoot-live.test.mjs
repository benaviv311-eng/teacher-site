import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const getQuestionBlock = (html) => html.slice(
  html.indexOf('const QUESTIONS=['),
  html.indexOf('];', html.indexOf('const QUESTIONS=['))
);

test('English live Kahoot keeps the original 20-question preset split evenly across five core types', async () => {
  const html = await read('english-kahoot-live.html');
  const questionBlock = getQuestionBlock(html);
  assert.equal((questionBlock.match(/type:'sentence'/g) ?? []).length, 4);
  assert.equal((questionBlock.match(/type:'translation'/g) ?? []).length, 4);
  assert.equal((questionBlock.match(/type:'opposite'/g) ?? []).length, 4);
  assert.equal((questionBlock.match(/type:'semantic'/g) ?? []).length, 4);
  assert.equal((questionBlock.match(/type:'definition'/g) ?? []).length, 4);
  assert.equal((questionBlock.match(/\{type:'/g) ?? []).length, 20);
  assert.equal((questionBlock.match(/a:\[/g) ?? []).length, 20);
});

test('English Kahoot generator defines all reusable question modes', async () => {
  const generator = await read('english-kahoot-generator.js');
  for (const label of ['Complete the Sentence','Translation','Opposites','Semantic Field','English Definition','Spelling','Word Category','Part of Speech']) {
    assert.match(generator, new RegExp(label));
  }
  assert.match(generator, /function generateQuestionPool/);
  assert.match(generator, /function buildGeneratedDeck/);
});

test('English live Kahoot stays linked from lesson 8 and the English library', async () => {
  const [lesson, library] = await Promise.all([read('english-lesson8.html'), read('english.html')]);
  assert.match(lesson, /english-kahoot-live\.html/);
  assert.match(library, /english-kahoot-live\.html/);
});

test('English Kahoot exposes generator controls for categories, question types, count, difficulty and time', async () => {
  const [html, generator] = await Promise.all([
    read('english-kahoot-live.html'),
    read('english-kahoot-generator.js')
  ]);
  for (const id of ['builderView','categoryChoices','typeChoices','questionCount','difficultySelect','timeSelect','createGame']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  for (const category of ['Animals','Food','School','Sports','Jobs','Personality','Family','Home','Travel','Weather']) {
    assert.match(generator, new RegExp(`category:'${category}'`));
  }
});

test('English Kahoot supports automatic topic mode from free text', async () => {
  const [html, generator] = await Promise.all([
    read('english-kahoot-live.html'),
    read('english-kahoot-generator.js')
  ]);
  for (const id of ['autoTopic','autoBuildTopic','autoTopicMsg']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  assert.match(generator, /function resolveTopicPrompt/);
  assert.match(generator, /פעלים/);
  assert.match(generator, /verbs/);
  assert.match(generator, /adjectives/);
  assert.match(generator, /Animals/);
});

test('Automatic topic mode can filter by part of speech and category', async () => {
  const generator = await read('english-kahoot-generator.js');
  assert.match(generator, /function wordFilter/);
  assert.match(generator, /w\.pos===config\.pos/);
  assert.match(generator, /config\.categories\.includes\(w\.category\)/);
  assert.match(generator, /recommendedTypes/);
});

test('Verb auto-topic has enough source words for a full generated game', async () => {
  const generator = await read('english-kahoot-generator.js');
  const verbs = generator.match(/pos:'verb'/g) ?? [];
  assert.ok(verbs.length >= 12, `expected at least 12 verbs, found ${verbs.length}`);
  for (const word of ['run','swim','play','study','read','write','cook','sleep','clean','travel','walk','pack']) {
    assert.match(generator, new RegExp(`word:'${word}'`));
  }
});


test('BenAviv Games student entry is short, branded and routes into the live English game', async () => {
  const [play, join] = await Promise.all([
    read('play.html'),
    read('english-kahoot-join.html')
  ]);
  assert.match(play, /BenAviv Games/);
  assert.match(play, /id=["']room["']/);
  assert.match(play, /id=["']name["']/);
  assert.match(play, /english-kahoot-join\.html/);
  assert.match(join, /BenAviv Games/);
  assert.match(join, /autojoin/);
});
