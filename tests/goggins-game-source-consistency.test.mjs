import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { join } from 'node:path';
const root = new URL('../', import.meta.url);
const file = p => readFileSync(new URL(p,root),'utf8');
function lesson(path){return runInNewContext(file(path)+';window.EXCELLENCE_TODAY_LESSON',{window:{}})}
const game=lesson('goggins-game-data.js');
const course=lesson('sports-excellence-goggins-deep-data.js');
const sourceBank=JSON.parse(file('data/goggins-derived-game-bank-v2.json'));
const qById=Object.fromEntries(sourceBank.questions.map(q=>[q.id,q]));
test('game contains 54 distinct teacher-scored questions in four source-aligned rounds',()=>{
 assert.equal(game.screens.length,54);
 assert.equal(new Set(game.screens.map(s=>s.question.id)).size,54);
 assert.equal(Array.from(game.topics, t=>t.questionCount).join(','),'14,16,12,12');
 for(const s of game.screens){
  assert.equal(s.kind,'quiz');
  assert.ok([1,2,3,4].includes(s.topic));
  assert.ok(s.question.scored);
  assert.equal(s.question.type,'single_choice');
  assert.equal(s.question.choices.length,4);
  assert.equal(new Set(s.question.choices).size,4);
  assert.ok(s.question.timeSeconds>=25&&s.question.timeSeconds<=45);
  assert.ok(Number.isInteger(s.question.answer)&&s.question.answer>=0&&s.question.answer<4);
 }
});
test('every game answer agrees with the source bank and an existing teaching slide',()=>{
 assert.equal(course.screens.length,38);
 assert.ok(course.screens.every(s=>s.kind!=='quiz'));
 for(const s of game.screens){
  const q=qById[s.question.id];
  assert.ok(q,'a source-bank entry exists');
  assert.equal(s.question.prompt,q.prompt);
  assert.equal(s.question.choices[s.question.answer],q.answer);
  assert.equal(s.sourceSlide,q.slide);
  assert.equal(s.sourceTitle,q.slideTitle);
  assert.equal(course.screens[s.sourceSlide-1].title,q.slideTitle);
  assert.equal(course.screens[s.sourceSlide-1].topic,q.topic);
  assert.match(s.teacher, /שקופית/);
  assert.match(s.question.explanation, /מקור: שקופית/);
 }
});
test('student page does not import teacher answer bank, and uses independent live topic',()=>{
 const html=file('goggins-game-student.html'),js=file('goggins-game-student.js'),common=file('goggins-game-common.js');
 assert.doesNotMatch(html,/goggins-game-data\.js/);
 assert.doesNotMatch(js,/window\.EXCELLENCE_TODAY_LESSON/);
 assert.match(common,/beit-or-goggins-quiz:/);
 assert.doesNotMatch(common,/beit-or-excellence-live:/);
});
test('teacher, student and projector pages include working local entrypoints',()=>{
 const pages=[
  ['goggins-game-teacher.html','goggins-game-teacher.js'],
  ['goggins-game-student.html','goggins-game-student.js'],
  ['goggins-game-projector.html','goggins-game-projector.js']
 ];
 for(const [page,script] of pages){
  const html=file(page);
  assert.match(html,/goggins-game-common\.js/);
  assert.ok(html.includes(script));
  assert.match(html,/supabase\.min\.js/);
 }
 assert.match(file('goggins-game-teacher.html'),/goggins-game-data\.js/);
 assert.match(file('goggins-game-teacher.html'),/sourceSlideLink/);
 assert.match(file('goggins-game-projector.js'),/goggins-game-student.html/);
});
test('presentation remains content only with no game scoring',()=>{
 const html=file('sports-excellence-goggins-deep.html');
 assert.doesNotMatch(html,/id="quizSlide"/);
 assert.doesNotMatch(html,/goggins-game-data\.js/);
 assert.ok(course.screens.every(s=>s.kind!=='quiz'&&s.question==null));
});
