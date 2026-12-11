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

test('BenAviv Games portal offers both Game and Live Lesson modes', async () => {
  const play = await read('play.html');
  assert.match(play, /Join a game/);
  assert.match(play, /Live Lesson/);
  assert.match(play, /mode/);
  assert.match(play, /live-lesson-join\.html/);
  assert.match(play, /english-kahoot-join\.html/);
});


test('BenAviv Games teacher hub exposes quiz, live lesson and student entry', async () => {
  const [hub, nav] = await Promise.all([
    read('benaviv-games.html'),
    read('site-nav.js')
  ]);
  assert.match(hub, /English Kahoot Generator/);
  assert.match(hub, /Live Lesson Builder/);
  assert.match(hub, /play\.html/);
  assert.match(hub, /live-lesson\.html/);
  assert.match(nav, /benaviv-games\.html/);
});
