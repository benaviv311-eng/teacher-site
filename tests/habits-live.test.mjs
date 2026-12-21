import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
function load(){
 const c=vm.createContext({});
 vm.runInContext(readFileSync('habits-live-bank.js','utf8'),c);
 return c.HabitsBank;
}
test('40 unique complete approved questions and six balanced rounds',()=>{
 const h=load();assert.equal(h.bank.length,40);
 assert.equal(new Set(h.bank.map(q=>q.id)).size,40);
 assert.deepEqual([...h.rounds.map(r=>h.bank.filter(q=>q.round===r.id).length)],[6,6,6,7,7,8]);
 for(const q of h.bank){
  assert.equal(q.a.length,3);assert.equal(new Set(q.a).size,3);
  assert.ok(q.q.length>12 && q.e.length>6 && q.a[q.c]);
  assert.ok(q.t>=15 && q.t<=45);
 }
});
test('core covers each round and final, manual requires deliberate selection',()=>{
 const h=load(), core=h.select('core'), full=h.select('full');
 assert.deepEqual([...core.map(q=>q.id)],[2,4,7,10,13,16,19,23,26,30,33,37,40]);
 assert.equal(full.length,40);
 assert.equal(h.select('manual',[],['scenario']).length,0);
 assert.equal(h.select('manual',[1],[]).length,0);
 assert.deepEqual([...h.select('manual',[2],['scenario']).map(q=>q.id)],[7,12]);
});
test('shuffling preserves keys and active payload omits answer and explanation',()=>{
 const h=load(),q=h.bank[0], shuffled=h.shuffleQuestion(q,()=>0);
 assert.notEqual(shuffled.c,q.c);assert.equal(shuffled.a[shuffled.c],q.a[q.c]);
 const p=h.publicQuestion(shuffled);
 assert.equal(Object.hasOwn(p,'c'),false);assert.equal(Object.hasOwn(p,'e'),false);
 assert.equal(h.score(false,1000,20000),0);
 assert.ok(h.score(true,20000,20000)>h.score(true,0,20000));
 assert.equal(h.score(true,20000,20000),1000);assert.equal(h.score(true,0,20000),500);
});
test('teacher, player and projector entry exist without leaking keys in projector HTML',()=>{
 const h=readFileSync('habits-live.html','utf8'), p=readFileSync('habits-live-player.html','utf8'),l=readFileSync('lesson-habits.html','utf8');
 for(const x of ['autoBuild','manualBuild','startGame','backToBuilder','joinLink','projectLink','qr','playerList','revealNow','newRoom','hostTimeBar','questionLimit','paceOverride','difficulty'])assert.match(h,new RegExp('id="'+x+'"'));
 assert.match(p,/id="joinForm"/);assert.match(p,/id="guestTimeBar"/);assert.doesNotMatch(p,/habits-live-bank\.js/);
 assert.match(l,/href="habits-live\.html\?ready=1"/);
});

test('room order varies within a round, answer positions stay balanced and final stays last',()=>{
 const h=load(),g=h.arrange(h.select('full'),()=>0.23),qs=g.flatMap(x=>[...x.items]);
 assert.equal(qs.length,40);assert.equal(qs.at(-1).id,40);
 assert.notDeepEqual(qs.map(x=>x.id),[...h.bank.map(x=>x.id)]);
 const counts=[0,0,0];
 for(const q of qs){counts[q.c]++;const original=h.bank[q.id-1];assert.equal(q.a[q.c],original.a[original.c]);}
 assert.equal(Math.max(...counts)-Math.min(...counts),1);
});
