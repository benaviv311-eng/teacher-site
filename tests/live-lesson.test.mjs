import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('Live Lesson has teacher, student and shared realtime files', async () => {
  const [teacher, student, common] = await Promise.all([
    read('live-lesson.html'),
    read('live-lesson-join.html'),
    read('live-lesson-common.js')
  ]);
  assert.match(teacher, /Live Lesson Builder/);
  assert.match(student, /BenAviv Games/);
  assert.match(common, /benaviv-live-lesson:/);
  assert.match(common, /sb_publishable_/);
  assert.doesNotMatch(common, /service_role|sb_secret_/);
});

test('Live Lesson teacher can build slide sections and control a synced room', async () => {
  const teacher = await read('live-lesson.html');
  for (const id of ['lessonTitle','lessonSource','createLesson','roomCode','studentList','prevSlide','nextSlide','presenterTitle','presenterBody']) {
    assert.match(teacher, new RegExp(`id=["']${id}["']`));
  }
  assert.match(teacher, /split\(\/\\n\\s\*---\\s\*\\n\//);
  assert.match(teacher, /broadcast\('lesson_state'/);
  assert.match(teacher, /event:'state_request'/);
  assert.match(teacher, /presenceState\(\)/);
});

test('Live Lesson student receives teacher-controlled lesson state', async () => {
  const student = await read('live-lesson-join.html');
  for (const id of ['room','name','joinBtn','lessonTitle','slideTitle','slideBody','slideCounter']) {
    assert.match(student, new RegExp(`id=["']${id}["']`));
  }
  assert.match(student, /event:'lesson_state'/);
  assert.match(student, /event:'lesson_end'/);
  assert.match(student, /autojoin/);
});

test('Student lesson pages opt out of browser translation', async () => {
  const [student, play] = await Promise.all([
    read('live-lesson-join.html'),
    read('play.html')
  ]);
  for (const src of [student, play]) {
    assert.match(src, /name="google" content="notranslate"/);
    assert.match(src, /translate="no"/);
    assert.match(src, /class="[^"]*notranslate/);
  }
});

test('Hanukkah teacher and student screens both support fullscreen mode', async () => {
  const [host, student] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(host, /id="fullscreenBtn"/);
  assert.match(student, /id="fullscreenBtn"/);
  assert.match(host, /requestFullscreen|webkitRequestFullscreen/);
  assert.match(student, /requestFullscreen|webkitRequestFullscreen/);
  assert.match(host, /fullscreenchange/);
  assert.match(student, /fullscreenchange/);
});

test('Hanukkah lesson has a pre-game lobby with player names and teacher start control', async () => {
  const [host, student] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(host, /id="lobbyPlayerList"/);
  assert.match(host, /id="startLesson"/);
  assert.match(host, /lessonStarted/);
  assert.match(host, /phase:lessonStarted\?'lesson':'lobby'/);
  assert.match(student, /renderLobby/);
  assert.match(student, /Players joined/);
});

test('Hanukkah live lesson contains the locked vocabulary and game sequence', async () => {
  const [host, lesson] = await Promise.all([
    read('hanukkah-live.html'),
    read('hanukkah-live-lesson.js')
  ]);
  assert.match(host, /Hanukkah Live Challenge/);
  assert.match(host, /student_result/);
  assert.match(host, /score_update/);
  assert.match(lesson, /gather/);
  assert.match(lesson, /traditions/);
  assert.match(lesson, /speed_translation/);
  assert.match(lesson, /text_review/);
  assert.match(lesson, /word_search/);
  assert.match(lesson, /true_false/);
  assert.match(lesson, /find_mistake/);
  assert.match(lesson, /mystery_word/);
  assert.match(lesson, /listen_translate/);
  assert.match(lesson, /sentence_scramble/);
  assert.match(lesson, /durationMs:\s*8000/);
  assert.match(lesson, /durationMs:\s*150000/);
  assert.equal((lesson.match(/word:\s*'/g) || []).length, 16);
});

test('Hanukkah lesson reviews the three paragraphs with Hebrew translation and word explanations', async () => {
  const [host, student, lesson] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html'),
    read('hanukkah-live-lesson.js')
  ]);
  assert.match(lesson, /type:'text_review'/);
  assert.match(lesson, /translation:/);
  assert.match(lesson, /notes:/);
  assert.match(host, /חשוף תרגום/);
  assert.match(host, /חשוף הסבר מילים/);
  assert.match(student, /text_review/);
});

test('Hanukkah game timing matches task difficulty and word-search letters are larger', async () => {
  const [lesson, student] = await Promise.all([
    read('hanukkah-live-lesson.js'),
    read('live-lesson-join.html')
  ]);
  assert.match(lesson, /type:'speed_translation',title:'Speed Translation',durationMs:8000/);
  assert.match(lesson, /type:'true_false',title:'True or False',durationMs:8000/);
  assert.match(lesson, /type:'mystery_word',title:'Mystery Word',durationMs:10000/);
  assert.match(lesson, /type:'find_mistake',title:'Find the Mistake',durationMs:14000/);
  assert.match(lesson, /type:'listen_translate',title:'Listen & Translate',durationMs:15000/);
  assert.match(lesson, /type:'sentence_scramble',title:'Hanukkah Final Challenge',durationMs:22000/);
  assert.match(student, /font-size:clamp\(14px,2\.7vw,27px\)/);
});

test('Teacher announces the current first-place student when moving on from a completed game', async () => {
  const host = await read('hanukkah-live.html');
  assert.match(host, /function announceLeader/);
  assert.match(host, /speechSynthesis/);
  assert.match(host, /במקום הראשון כרגע/);
  assert.match(host, /if\(game\.completed\)\{announceLeader\(\);commitRanks\(\);\}/);
});

test('Hanukkah word search uses classic straight-line marking with a word bank', async () => {
  const student = await read('live-lesson-join.html');
  assert.match(student, /wordSearchBank/);
  assert.match(student, /pointerdown/);
  assert.match(student, /pointerup/);
  assert.match(student, /word_found/);
  assert.match(student, /selectionToWord/);
  assert.doesNotMatch(student, /wordSearchInput/);
});


test('Hanukkah lesson adds three fast English challenge formats', async () => {
  const [student, lesson] = await Promise.all([
    read('live-lesson-join.html'),
    read('hanukkah-live-lesson.js')
  ]);
  assert.match(lesson, /title:'True or False'/);
  assert.match(lesson, /title:'Find the Mistake'/);
  assert.match(lesson, /title:'Mystery Word'/);
  assert.match(lesson, /correction:/);
  assert.match(lesson, /clue:/);
  assert.match(student, /true_false/);
  assert.match(student, /find_mistake/);
  assert.match(student, /mystery_word/);
});

test('Timed Hanukkah questions shuffle answer positions consistently within a room', async () => {
  const student = await read('live-lesson-join.html');
  assert.match(student, /shuffleOptions/);
  assert.match(student, /roomCode\+'\|'\+p\.stageIndex\+'\|'\+g\.itemIndex/);
  assert.match(student, /renderChoices\(shuffleOptions\(item\.options/);
});

test('Every scored Hanukkah game ends with answer review and a score leaderboard', async () => {
  const [host, student, lesson] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html'),
    read('hanukkah-live-lesson.js')
  ]);
  assert.match(host, /stageScores/);
  assert.match(host, /renderGameReview/);
  assert.match(host, /stageScore/);
  assert.match(student, /renderGameReview/);
  assert.match(student, /Answer Review/);
  assert.match(student, /Game score/);
  assert.match(student, /Total/);
  assert.match(lesson, /explanation:/);
});

test('Hanukkah answer explanations include Hebrew translations', async () => {
  const [lesson, host, student] = await Promise.all([
    read('hanukkah-live-lesson.js'),
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(lesson, /explanationHe:/);
  assert.match(lesson, /sentenceHe:/);
  assert.match(lesson, /clueHe:/);
  assert.match(lesson, /translation:/);
  assert.match(host, /detailHe/);
  assert.match(student, /detailHe/);
});

test('Hanukkah leaderboard is Kahoot-style and interactive without changing game flow', async () => {
  const [host, student] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(host, /previousRanks/);
  assert.match(host, /rankChange/);
  assert.match(host, /streak/);
  assert.match(host, /Biggest Climber/);
  assert.match(host, /slice\(0,5\)/);
  assert.match(student, /Biggest Climber/);
  assert.match(student, /Next target/);
  assert.match(student, /You are #/);
  assert.match(student, /slice\(0,5\)/);
  assert.match(student, /leader-row/);
});

test('Hanukkah scoring and ranking use interactive score gains, medals and next-rank progress', async () => {
  const [host, student] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(host, /score-flash/);
  assert.match(host, /medalForRank/);
  assert.match(host, /leader-progress/);
  assert.match(student, /score-pop/);
  assert.match(student, /animateScore/);
  assert.match(student, /medalForRank/);
  assert.match(student, /rank-progress/);
  assert.match(student, /pts to pass/);
});

test('Hanukkah reviews show each student answer, class most-missed items and personal vocabulary review', async () => {
  const [host, student] = await Promise.all([
    read('hanukkah-live.html'),
    read('live-lesson-join.html')
  ]);
  assert.match(host, /stageStats/);
  assert.match(host, /Most Missed Questions/);
  assert.match(host, /mostMissedItems/);
  assert.match(student, /myAnswersByStage/);
  assert.match(student, /Your answer:/);
  assert.match(student, /Correct answer:/);
  assert.match(student, /missedWords/);
  assert.match(student, /Personal Review/);
  assert.match(student, /Your words to review/);
});

test('Listening game plays the word once and then its sentence once', async () => {
  const student = await read('live-lesson-join.html');
  const lesson = await read('hanukkah-live-lesson.js');
  assert.match(student, /speakListenItem/);
  assert.match(student, /lastAudioKey/);
  assert.match(lesson, /sentence:/);
  assert.match(student, /speechSynthesis/);
});

test('BenAviv Games portal offers both Game and Live Lesson modes', async () => {
  const play = await read('play.html');
  assert.match(play, /Join a game/);
  assert.match(play, /Live Lesson/);
  assert.match(play, /mode/);
  assert.match(play, /live-lesson-join\.html/);
  assert.match(play, /english-kahoot-join\.html/);
});

test('BenAviv Games teacher hub exposes quiz, live lesson, Hanukkah lesson and student entry', async () => {
  const [hub, nav] = await Promise.all([
    read('benaviv-games.html'),
    read('site-nav.js')
  ]);
  assert.match(hub, /English Kahoot Generator/);
  assert.match(hub, /Live Lesson Builder/);
  assert.match(hub, /Hanukkah Live Challenge/);
  assert.match(hub, /hanukkah-live\.html/);
  assert.match(hub, /play\.html/);
  assert.match(hub, /live-lesson\.html/);
  assert.match(nav, /benaviv-games\.html/);
});
