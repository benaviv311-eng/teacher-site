import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
test('advertising quiz has 50 distinct four-option questions and balanced selectable rounds',()=>{
 assert.ok(fs.existsSync('advertising-kahoot-bank.js'),'advertising question bank missing');
 const B=require('../advertising-kahoot-bank.js');
 assert.equal(B.questions.length,50);assert.equal(B.rounds.length,5);
 assert.equal(new Set(B.questions.map(q=>q.prompt)).size,50);
 for(const size of [20,30,50]){
  const d=B.buildDeck({limit:size,seconds:25,shuffle:x=>x});
  assert.equal(d.length,size);for(const r of B.rounds)assert.equal(d.filter(q=>q.kind===r.id).length,size/5);
  for(const q of d){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.correct));assert.ok(q.explanation.length>12);assert.equal(q.seconds,25);}
 }
});
test('student response does not end question, answer is hidden until expiry and round break is manual',()=>{
 assert.ok(fs.existsSync('advertising-kahoot-bank.js'),'advertising question bank missing');
 const B=require('../advertising-kahoot-bank.js'),E=require('../mall-game-day-engine.js');
 const d=B.buildDeck({limit:20,seconds:20,shuffle:x=>x});
 let now=1000;const g=new E.Game(d,()=>now);g.join('a','A');g.join('b','B');g.start();
 assert.equal(g.snapshot('a').question.correct,undefined);now=5000;assert.equal(g.answer('a',0,0).ok,true);
 assert.equal(g.tick(),false);assert.equal(g.snapshot('b').phase,'question');assert.equal(E.remainingTime(g.snapshot('b')),16000);
 now=19000;assert.equal(g.answer('b',0,0).ok,true);assert.equal(g.tick(),false);
 now=21000;assert.equal(g.tick(),true);assert.equal(g.snapshot('a').phase,'reveal');assert.equal(g.snapshot('a').question.correct,d[0].correct);
 for(let i=1;i<4;i++){g.next();now+=20000;g.tick();}
 assert.ok(g.snapshot('a').roundSummary);assert.equal(g.advanceAt,0);
});
test('new page is reachable from nutrition library and provides mobile join with full countdown',()=>{
 assert.ok(fs.existsSync('advertising-kahoot.html'),'quiz page missing');
 const html=fs.readFileSync('advertising-kahoot.html','utf8'),ui=fs.readFileSync('advertising-kahoot-ui.js','utf8');
 assert.match(html,/lang="he" dir="rtl"/);assert.match(html,/id="questionLimit"/);assert.match(html,/mall-game-day-engine.js/);assert.match(html,/id="qr"/);
 assert.match(ui,/role.*student/);assert.match(ui,/game(?:\?\.|\.)tick\(\)/);assert.doesNotMatch(ui,/game\.allDone\(/);
 assert.match(fs.readFileSync('nutrition-science.html','utf8'),/href="advertising-kahoot.html"/);
});
test('every game balances correct positions overall and inside each round',()=>{
 const B=require('../advertising-kahoot-bank.js');
 for(const size of [20,30,50])for(let run=0;run<30;run++){
  const d=B.buildDeck({limit:size,...(run===0?{shuffle:x=>x}:{})});
  const counts=qs=>[0,1,2,3].map(i=>qs.filter(q=>q.options.indexOf(q.correct)===i).length);
  const all=counts(d);assert.ok(Math.max(...all)-Math.min(...all)<=1,all.toString());
  for(const r of B.rounds){const per=counts(d.filter(q=>q.kind===r.id));assert.ok(Math.max(...per)-Math.min(...per)<=1,per.toString());}
 }
});
test('the approved practical food questions are in the bank without growing beyond 50',()=>{
 const B=require('../advertising-kahoot-bank.js');
 for(const q of ['איזה שילוב מספק גם חלבון וגם סיבים?','איזה מרכיב בארוחה מספק בעיקר חלבון?','באיזה מזון יש בדרך כלל יותר סיבים ל־100 גרם?','מה עשוי לעזור לנו להגיע לשובע בארוחה?','איזה שילוב מספק חלבון וסיבים בארוחת הבוקר?','מה ההבדל בין תפוז שלם למיץ תפוזים מסונן?','איזה מהמאכלים הוא מקור גם לחלבון צמחי וגם לסיבים?','למה מרק ירקות עשוי לעזור לתחושת השובע?'])assert.ok(B.questions.some(x=>x.prompt===q),q);
 assert.equal(B.questions.length,50);assert.ok(B.questions.some(q=>q.prompt==='איזה שילוב עשוי לתרום לשובע?'));
});
