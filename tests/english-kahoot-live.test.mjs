import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('English live Kahoot has 20 questions split evenly across five question types', async () => {
  const html = await read('english-kahoot-live.html');
  assert.equal((html.match(/type:'sentence'/g) ?? []).length, 4);
  assert.equal((html.match(/type:'translation'/g) ?? []).length, 4);
  assert.equal((html.match(/type:'opposite'/g) ?? []).length, 4);
  assert.equal((html.match(/type:'semantic'/g) ?? []).length, 4);
  assert.equal((html.match(/type:'definition'/g) ?? []).length, 4);
  assert.equal((html.match(/\{type:'/g) ?? []).length, 20);
});

test('English live Kahoot exposes the five learning modes and four-option answers', async () => {
  const html = await read('english-kahoot-live.html');
  for (const label of ['Complete the Sentence','Translation','Opposites','Semantic Field','English Definition']) {
    assert.match(html, new RegExp(label));
  }
  const questionBlock = html.slice(html.indexOf('const QUESTIONS=['), html.indexOf('];', html.indexOf('const QUESTIONS=[')));
  assert.equal((questionBlock.match(/a:\[/g) ?? []).length, 20);
});

test('English live Kahoot stays linked from lesson 8 and the English library', async () => {
  const [lesson, library] = await Promise.all([read('english-lesson8.html'), read('english.html')]);
  assert.match(lesson, /english-kahoot-live\.html/);
  assert.match(library, /english-kahoot-live\.html/);
});


test('English Kahoot exposes generator controls for categories, question types, count, difficulty and time', async () => {
  const html = await read('english-kahoot-live.html');
  for (const id of ['builderView','categoryChoices','typeChoices','questionCount','difficultySelect','timeSelect','createGame']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  for (const category of ['Animals','Food','School','Sports','Jobs','Personality','Family','Home','Travel','Weather']) {
    assert.match(html, new RegExp(category));
  }
});

test('English Kahoot generator supports multiple reusable question types', async () => {
  const html = await read('english-kahoot-live.html');
  for (const type of ['Complete the Sentence','Translation','Opposites','Semantic Field','English Definition','Spelling','Word Category','Part of Speech']) {
    assert.match(html, new RegExp(type));
  }
  assert.match(html, /function generateQuestionPool/);
  assert.match(html, /function buildGeneratedDeck/);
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
  assert.match(generator, /wordFilter/);
  assert.match(generator, /pos===/);
  assert.match(generator, /categories\.includes/);
  assert.match(generator, /recommendedTypes/);
});
