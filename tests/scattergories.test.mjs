import test from 'node:test';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);const {Game,letters,categories,bank,normalize,inspect}=require('../scattergories-core.js');
const exercise=()=>{let g=new Game({rounds:2,seconds:90,order:['B','D']});g.join('p1','Ben');g.join('p2','Dan');g.draw(1000);return g;};
test('all letters have at least three valid translated examples for every category',()=>{assert.equal(letters.length,12);assert.equal(categories.length,7);for(const l of letters)for(const c of categories){assert.ok(bank[l][c.id].length>=3);for(const e of bank[l][c.id]){assert.equal(inspect(l,c.id,e[0]).status,'valid');assert.ok(e[1]);}}});
test('normalization and validation preserve legitimate words and aliases',()=>{assert.equal(normalize('  BeAR '),'bear');assert.equal(inspect('B','animal','Bears').key,'bear');assert.equal(inspect('B','food','bear').status,'invalid');assert.equal(inspect('B','object','Binoculars').status,'pending');assert.equal(inspect('B','animal','cat').status,'invalid');assert.equal(inspect('B','animal','').status,'blank');});
test('teacher draws with full timer; submitting early does not advance',()=>{const g=exercise();assert.equal(g.startsAt,4000);assert.equal(g.endsAt,94000);assert.equal(g.save('p1',0,1,{animal:'Bear'},true,3999),false);assert.equal(g.save('p1',0,1,{animal:'Bear'},true,4000),true);assert.equal(g.tick(5000),false);assert.equal(g.phase,'play');assert.equal(g.save('p2',0,1,{animal:'bear'},true,93000),true);assert.equal(g.tick(93999),false);assert.equal(g.tick(94000),true);assert.equal(g.phase,'review');});
test('drafts survive deadline, stale revisions and late updates rejected, scoring duplicates once',()=>{const g=exercise();assert.ok(g.save('p1',0,3,{animal:'Bears',food:'Bread',object:'Binoculars'},false,5000));assert.equal(g.save('p1',0,2,{animal:'Bobcat'},false,5100),false);assert.ok(g.save('p2',0,1,{animal:'BEAR',food:'Banana',object:'binoculars'},true,5300));assert.equal(g.save('p3',0,1,{animal:'Bear'},true,6000),false);assert.equal(g.save('p1',0,4,{animal:'Bobcat'},false,94000),false);g.tick(94000);assert.equal(g.pending().length,1);assert.equal(g.finalize(),false);assert.equal(g.decide('object','binoculars',true,'משקפת'),true);assert.equal(g.finalize(),true);assert.equal(g.players.p1.score,20);assert.equal(g.players.p2.score,20);assert.equal(g.finalize(),false);assert.equal(g.draw(100000),true);assert.equal(g.letter,'D');assert.equal(g.save('p1',0,99,{animal:'Bear'},true,104000),false);});
test('teacher rejection, final scoreboard and serialization preserve scores',()=>{const g=exercise();g.save('p1',0,1,{animal:'Berr'},true,5000);g.tick(94000);g.decide('animal','berr',false,'');g.finalize();assert.equal(g.players.p1.score,0);const restored=Game.restore(JSON.parse(JSON.stringify(g)));assert.equal(restored.phase,'results');assert.ok(restored.draw(100000));restored.save('p1',1,1,{animal:'Dog'},true,104000);restored.tick(193000);restored.finalize();assert.equal(restored.players.p1.score,10);assert.equal(restored.draw(200000),true);assert.equal(restored.phase,'finished');});
test('32 participants over six rounds: no repeated letter, no early timer, no double score',()=>{for(let trial=0;trial<15;trial++){const g=new Game();for(let i=0;i<32;i++)assert.ok(g.join('p'+i,'Test '+i));const seen=new Set;let now=1000;for(let r=0;r<6;r++){assert.ok(g.draw(now));assert.ok(!seen.has(g.letter));seen.add(g.letter);const ans=Object.fromEntries(categories.map(c=>[c.id,bank[g.letter][c.id][0][0]]));for(let i=0;i<32;i++)assert.ok(g.save('p'+i,r,1,ans,true,g.startsAt+250));assert.equal(g.tick(g.endsAt-1),false);assert.ok(g.tick(g.endsAt));assert.equal(g.pending().length,0);assert.ok(g.finalize());assert.equal(g.finalize(),false);for(const p of g.ranking())assert.equal(p.score,35*(r+1));now=g.endsAt+1000;}assert.ok(g.draw(now));assert.equal(g.phase,'finished');}});
test('snapshot contains no other students drafts and countdown is relative to teacher clock',()=>{const g=exercise();g.save('p1',0,1,{animal:'Bear'},false,5000);g.save('p2',0,1,{animal:'Bee'},false,5000);const view=g.snapshot('p2',5000),pub=g.snapshot(null,5000);assert.equal(view.own.values.animal,'Bee');assert.equal(pub.own,null);assert.ok(!JSON.stringify(view).includes('Bear'));assert.equal(view.remaining,89000);assert.equal(g.snapshot('p1',2000).startIn,2000);assert.equal(g.snapshot('p1',2000).remaining,90000);});

test('expanded bank has useful depth and no duplicate canonical entries',()=>{
 for(const l of letters)for(const c of categories){const list=bank[l][c.id];assert.ok(list.length>=(c.id==='country'?3:8),l+' '+c.id);assert.equal(new Set(list.map(x=>normalize(x[0]))).size,list.length);for(const e of list)assert.equal(inspect(l,c.id,e[0]).status,'valid');}
 assert.ok(Object.values(bank).flatMap(x=>Object.values(x)).flat().length>=650);
});
test('post-round spelling suggestions require explicit approval and group corrected duplicates',()=>{
 const g=exercise();g.save('p1',0,1,{animal:'Bera',object:'Bok',food:'Bannana'},true,5000);g.save('p2',0,1,{animal:'Bear',object:'Book',food:'Banana'},true,5000);
 g.tick(94000);
 for(const [category,key,expected,translation] of [['animal','bera','Bear','דוב'],['object','bok','Book','ספר'],['food','bannana','Banana','בננה']]){
  const row=g.pending().find(x=>x.category===category&&x.key===key);
  assert.ok(row.suggestions.some(s=>s.word===expected&&s.translation===translation));
  assert.ok(g.decide(category,key,true,translation,expected));
 }
 assert.ok(g.finalize());assert.equal(g.players.p1.score,15);assert.equal(g.players.p2.score,15);
 const row=g.results.p1.rows.find(x=>x.category==='animal');assert.equal(row.word,'Bera');assert.equal(row.correction,'Bear');assert.equal(row.points,5);
 assert.equal(inspect('B','animal','cat').status,'invalid');
 assert.equal(inspect('B','animal','Bears').status,'valid');
});
test('teacher retains all answers, blanks, points and round history after the next draw and restoration',()=>{
 const g=exercise();g.save('p1',0,1,{animal:'Bear'},true,5000);g.tick(94000);g.finalize();
 assert.equal(g.history.length,1);assert.equal(g.history[0].rows.length,14);assert.equal(g.history[0].rows.find(r=>r.id==='p2'&&r.category==='animal').status,'blank');
 assert.equal(g.history[0].rows.find(r=>r.id==='p1'&&r.category==='animal').points,10);
 assert.ok(g.draw(100000));const restored=Game.restore(JSON.parse(JSON.stringify(g)));restored.save('p2',1,1,{animal:'Dog'},true,104000);restored.tick(193000);restored.finalize();restored.draw(200000);
 assert.equal(restored.history.length,2);assert.equal(restored.history[0].letter,'B');assert.equal(restored.history[1].letter,'D');assert.equal(restored.history[0].rows[0].word,'Bear');assert.equal(restored.snapshot('p2').history,undefined);
});
