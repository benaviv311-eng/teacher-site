import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mountScramble } from '../english-scramble.js';

function harness(random = () => 0) {
  const rootHandlers = new Map();
  let html = '';
  let rootReplacements = 0;
  let activeElement = null;
  let restoredFocus = 0;
  const timerDisplay = { textContent: '00:45', closest() { return { classList: { toggle() {} } }; } };
  const root = {
    get innerHTML() { return html; },
    set innerHTML(value) { html = value; rootReplacements++; },
    querySelector(selector) {
      if (selector === '[data-timer]') return timerDisplay;
      if (activeElement?.dataset?.action && selector.includes(`data-action="${activeElement.dataset.action}"`)) {
        return { disabled: false, focus() { restoredFocus++; } };
      }
      return null;
    },
    addEventListener(type, callback) { rootHandlers.set(type, callback); },
  };
  const handlers = new Map();
  const document = {
    get activeElement() { return activeElement; },
    getElementById(id) { return id === 'scrambleApp' ? root : null; },
    addEventListener(type, callback) { handlers.set(type, callback); },
  };
  const intervals = new Map();
  let nextId = 1;
  const clock = {
    setInterval(fn) { const id = nextId++; intervals.set(id, fn); return id; },
    clearInterval(id) { intervals.delete(id); },
    tick() { for (const fn of [...intervals.values()]) fn(); },
    running() { return intervals.size; },
  };
  const game = mountScramble(document, clock, random);
  const click = (action, value) => rootHandlers.get('click')({
    target: { closest() { return { disabled: false, dataset: { action, value } }; } },
  });
  return {
    game, root, clock, handlers, click, timerDisplay,
    rootReplacements: () => rootReplacements,
    focusRestores: () => restoredFocus,
    setActive: (action, value) => { activeElement = { dataset: { action, value } }; },
  };
}

function solveCurrentWord(game) {
  const current = game.getState();
  for (const letter of current.words[current.turn].word) {
    const tile = game.getState().tiles.find(tile => tile.letter === letter && !game.getState().selectedIds.includes(tile.id));
    assert.ok(tile, `missing ${letter}`);
    game.selectTile(tile.id);
  }
  game.submitAnswer();
}

test('standalone HTML loads the controller and provides responsive English game mounting point', () => {
  const html = readFileSync(new URL('../english-scramble.html', import.meta.url), 'utf8');
  assert.match(html, /id="scrambleApp"/);
  assert.match(html, /english-scramble\.css/);
  assert.match(html, /type="module" src="english-scramble\.js\?v=20261230-scramble"/);
  assert.match(html, /viewport/);
  assert.match(html, /href="english-games\.html"/);
});

test('the game module URL changes with the release so browsers do not reuse stale JavaScript', () => {
  const html = readFileSync(new URL('../english-scramble.html', import.meta.url), 'utf8');
  assert.match(html, /src="english-scramble\.js\?v=20261230-scramble"/);
});

test('setup offers both modes, all difficulty levels, and team-count choice', () => {
  const { root, click } = harness();
  assert.match(root.innerHTML, /Individual/);
  assert.match(root.innerHTML, /Class Challenge/);
  for (const level of ['Easy', 'Medium', 'Hard']) assert.ok(root.innerHTML.includes(level));
  click('mode', 'teams');
  assert.match(root.innerHTML, /data-action="teams" data-value="4"/);
  click('teams', '4');
  assert.match(root.innerHTML, /data-action="teams" data-value="4" class="small-choice is-selected"/);
});

test('solo practice has 10 words, accessible letter controls, and correct answers earn ten points', () => {
  const { game, root, clock } = harness();
  game.startGame({ mode: 'solo', level: 'easy' });
  assert.equal(game.getState().words.length, 10);
  assert.equal(clock.running(), 0);
  assert.match(root.innerHTML, /aria-live="polite"/);
  assert.match(root.innerHTML, /data-action="tile"/);
  assert.match(root.innerHTML, /data-action="hint"/);
  solveCurrentWord(game);
  assert.equal(game.getState().scores[0], 10);
  assert.equal(game.getState().phase, 'revealed');
  game.nextWord();
  assert.equal(game.getState().turn, 1);
});

test('hints halve points and an incorrect answer cannot award points', () => {
  const { game } = harness();
  game.startGame({ mode: 'solo', level: 'medium' });
  game.selectTile(game.getState().tiles[0].id);
  game.submitAnswer();
  assert.equal(game.getState().scores[0], 0);
  assert.equal(game.getState().phase, 'playing');
  game.clearTiles();
  game.showHint();
  solveCurrentWord(game);
  assert.equal(game.getState().scores[0], 5);
  game.submitAnswer();
  assert.equal(game.getState().scores[0], 5);
});

test('team timer can pause, expire and will not update finished games', () => {
  const { game, clock, root } = harness();
  game.startGame({ mode: 'teams', level: 'hard', teamCount: 3 });
  assert.equal(game.getState().words.length, 12);
  assert.equal(clock.running(), 1);
  assert.match(root.innerHTML, /00:45/);
  clock.tick();
  assert.equal(game.getState().secondsLeft, 44);
  game.togglePause();
  clock.tick();
  assert.equal(game.getState().secondsLeft, 44);
  game.togglePause();
  for (let i = 0; i < 44; i++) clock.tick();
  assert.equal(game.getState().phase, 'revealed');
  assert.equal(game.getState().result, 'timeout');
  assert.deepEqual(game.getState().scores, [0, 0, 0]);
  for (let turn = 0; turn < 11; turn++) {
    game.nextWord();
    game.skipWord();
  }
  game.nextWord();
  assert.equal(game.getState().phase, 'finished');
  assert.equal(clock.running(), 0);
  const finalScores = game.getState().scores.slice();
  clock.tick();
  assert.deepEqual(game.getState().scores, finalScores);
  assert.match(root.innerHTML, /תיקו/);
});

test('keyboard letter entry uses distinct repeated letter tiles and backspace undoes selection', () => {
  const { game, handlers } = harness();
  game.startGame({ mode: 'solo', level: 'easy' });
  const firstLetter = game.getState().tiles[0].letter;
  handlers.get('keydown')({ key: firstLetter.toLowerCase(), target: { tagName: 'BODY' }, preventDefault() {} });
  assert.equal(game.getState().selectedIds.length, 1);
  handlers.get('keydown')({ key: 'Backspace', target: { tagName: 'BODY' }, preventDefault() {} });
  assert.equal(game.getState().selectedIds.length, 0);
});

test('countdown updates the timer in place without replacing focused gameplay controls', () => {
  const { game, clock, timerDisplay, rootReplacements } = harness();
  game.startGame({ mode: 'teams', level: 'easy', teamCount: 2 });
  const beforeTick = rootReplacements();
  clock.tick();
  assert.equal(rootReplacements(), beforeTick, 'a timer tick must not replace focused buttons');
  assert.equal(timerDisplay.textContent, '00:44');
});

test('the intended meaning is visible before spending points on a hint', () => {
  const { game, root } = harness();
  game.startGame({ mode: 'solo', level: 'easy' });
  assert.ok(root.innerHTML.includes(game.getState().words[0].clue), 'anagram targets need a free English clue');
  assert.equal(game.getState().hintUsed, false);
});

test('selecting setup options restores keyboard focus after rendering', () => {
  const { click, setActive, focusRestores } = harness();
  setActive('mode', 'teams');
  click('mode', 'teams');
  assert.equal(focusRestores(), 1);
});

test('repeat letter hints reveal different positions including non-initial slots, then zero points', () => {
  const { game, root } = harness(() => 0.99);
  game.startGame({ mode: 'solo', level: 'easy' });
  const word = game.getState().words[0].word;
  game.giveLetter();
  assert.equal(game.getState().hintUsed, true);
  assert.equal(game.getState().lockedSlots.size, 1);
  assert.ok(game.getState().lockedSlots.has(word.length - 1));
  assert.match(root.innerHTML, /answer-slot[^"]*is-given/);
  for (let n = 1; n < word.length; n++) {
    game.giveLetter();
    assert.equal(game.getState().lockedSlots.size, n + 1);
  }
  assert.equal(game.getState().phase, 'revealed');
  assert.equal(game.getState().scores[0], 0);
  assert.equal(game.getState().slots.map(id => game.getState().tiles.find(t => t.id === id).letter).join(''), word);
  game.nextWord();
  assert.equal(game.getState().lockedSlots.size, 0);
});

test('given letters stay locked during undo/clear and remaining letters can complete the word for five points', () => {
  const { game } = harness(() => 0.99);
  game.startGame({ mode: 'teams', level: 'medium', teamCount: 2 });
  const word = game.getState().words[0].word;
  game.selectTile(game.getState().tiles[0].id);
  game.giveLetter();
  game.undoTile();
  game.clearTiles();
  const state = game.getState();
  assert.equal(state.lockedSlots.size, 1);
  assert.equal(state.selectedIds.length, 1);
  for (let i = 0; i < word.length; i++) {
    if (state.lockedSlots.has(i)) continue;
    const tile = state.tiles.find(t => t.letter === word[i] && !state.selectedIds.includes(t.id));
    assert.ok(tile);
    game.selectTile(tile.id);
  }
  game.submitAnswer();
  assert.equal(state.scores[0], 5);
  assert.equal(state.result, 'correct');
});

test('starting a new game avoids immediately previous words at the same level', () => {
  const { game } = harness();
  game.startGame({ level: 'medium' });
  const previous = new Set(game.getState().words.map(w => w.word));
  game.startGame({ level: 'medium' });
  assert.ok(game.getState().words.every(w => !previous.has(w.word)));
});

test('Reveal Answer displays the correct word with zero points and lets the next team play', () => {
  const { game, root } = harness();
  game.startGame({ mode: 'teams', level: 'medium', teamCount: 2 });
  assert.match(root.innerHTML, /data-action="reveal"/);
  const word = game.getState().words[0].word;
  game.revealAnswer();
  assert.equal(game.getState().phase, 'revealed');
  assert.equal(game.getState().result, 'revealed');
  assert.deepEqual(game.getState().scores, [0, 0]);
  assert.ok(root.innerHTML.includes(`>${word}</strong>`));
  game.nextWord();
  assert.equal(game.getState().turn, 1);
  assert.deepEqual(game.getState().scores, [0, 0]);
});

test('Give a Letter does not reveal the separate Hebrew translation hint', () => {
  const { game, root } = harness();
  game.startGame({ mode: 'solo', level: 'easy' });
  game.giveLetter();
  assert.doesNotMatch(root.innerHTML, /פירוש בעברית:/);
  assert.match(root.innerHTML, /data-action="hint"[^>]*>💡 Hint/);
  game.showHint();
  assert.match(root.innerHTML, /פירוש בעברית:/);
  assert.equal(game.getState().hintUsed, true);
});

test('repeated random hints always reveal correct positions with unique tiles after arbitrary guesses', () => {
  let seed = 47;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2**32; };
  const { game } = harness(random);
  const firstPositions = new Set();
  for (const level of ['easy','medium','hard']) {
    for (let round = 0; round < 10; round++) {
      game.startGame({ mode: 'solo', level });
      for (let turn = 0; turn < 10; turn++) {
        const state = game.getState();
        const word = state.words[turn].word;
        // Fill a deliberately shuffled answer first: revealing must still work even if every tile is used.
        state.tiles.forEach(tile => game.selectTile(tile.id));
        for (let n = 0; n < word.length; n++) {
          game.giveLetter();
          assert.equal(state.lockedSlots.size, n + 1);
          if (!n) firstPositions.add([...state.lockedSlots][0]);
          for (const index of state.lockedSlots) {
            assert.equal(state.tiles.find(t => t.id === state.slots[index]).letter, word[index]);
          }
          assert.equal(new Set(state.selectedIds).size, state.selectedIds.length);
        }
        assert.equal(state.phase, 'revealed');
        assert.equal(state.scores[0], 0);
        game.nextWord();
      }
    }
  }
  assert.ok(firstPositions.size > 3, 'first revealed letter should vary across positions');
});
