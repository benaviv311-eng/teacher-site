const {test}=require('node:test'),assert=require('node:assert/strict');
const B=require('../mall-game-day-bank.js'), E=require('../mall-game-day-engine.js');
const deck=()=>E.buildDeck(B,{shuffle:x=>x,questionSeconds:15});
test('approved content covered exactly once, round order and 60s',()=>{
 const d=deck(); assert.equal(d.length,56);
 assert.equal(d.filter(q=>q.kind==='translation').length,35);
 assert.equal(d.filter(q=>q.kind==='sentence').length,10);
 assert.equal(d.filter(q=>q.kind==='semantic').length,10);
 assert.equal(d[35].kind,'match'); assert.equal(d[35].seconds,60);
 assert.equal(d[35].cards.length,30); assert.equal(new Set(d[35].cards.map(c=>c.id)).size,30);
 for(const q of d.filter(q=>q.kind!=='match')){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.correct));}
});
test('public question hides answers; host accepts one timely MCQ per joined student',()=>{
 let now=1000;const h=new E.Game(deck(),()=>now);
 h.join('a','Ada');h.join('b','Ben');h.start();
 const v=h.snapshot('a');assert.equal(v.phase,'question');assert.equal(v.question.correct,undefined);assert.equal(v.question.explanation,undefined);
 assert.equal(h.answer('a',0,0).ok,true);assert.equal(h.answer('a',0,0).ok,false);
 assert.equal(h.answer('unjoined',0,0).ok,false);now=16001;assert.equal(h.answer('b',0,1).ok,false);
 h.reveal();assert.equal(h.snapshot('a').phase,'reveal');assert.equal(h.snapshot('a').question.correct,'רכישה / לרכוש');
 assert.equal(h.snapshot('a').myPoints,1000);assert.equal(h.snapshot('b').myPoints,0);
 assert.equal(h.snapshot('a').leaderboard[0].name,'Ada');h.reveal();assert.equal(h.snapshot('a').leaderboard[0].score,1000);
});
test('matching retries wrong pairs, removes only verified correct pair, preserves own reconnect progress',()=>{
 let now=0;const h=new E.Game([deck()[35]],()=>now);h.join('a','Ada');h.join('b','Ben');h.start();
 assert.equal(h.snapshot('a').question.pairs,undefined);const cards=h.snapshot('a').question.cards;
 assert.equal(h.match('a',0,cards[0].id,cards[2].id).correct,false);
 assert.equal(h.snapshot('a').matched.length,0);
 assert.equal(h.match('a',0,cards[0].id,cards[1].id).correct,true);
 assert.equal(h.snapshot('a').matched.length,2);assert.equal(h.snapshot('b').matched.length,0);
 assert.equal(h.match('a',0,cards[0].id,cards[1].id).ok,false);
 h.join('a','Ada');assert.equal(h.snapshot('a').matched.length,2);
 now=60001; assert.equal(h.match('a',0,cards[2].id,cards[3].id).ok,false);
 h.reveal();assert.equal(h.snapshot('a').myPoints,100);assert.equal(h.snapshot('b').myPoints,0);
});
test('full matches get completion speed bonus and earlier completion wins',()=>{
 let now=0;const h=new E.Game([deck()[35]],()=>now);h.join('a','A');h.join('b','B');h.start();const c=h.snapshot('a').question.cards;
 now=10000;for(let i=0;i<30;i+=2)h.match('a',0,c[i].id,c[i+1].id);
 now=30000;for(let i=0;i<30;i+=2)h.match('b',0,c[i].id,c[i+1].id);
 assert.equal(h.allDone(),true);h.reveal();assert.ok(h.snapshot('a').myPoints>h.snapshot('b').myPoints);assert.equal(h.snapshot('a').matched.length,30);
 h.next();assert.equal(h.snapshot('a').phase,'finished');
});
test('shuffling keeps correct answers and unique match cards',()=>{
 const d=E.buildDeck(B,{shuffle:x=>x.slice().reverse()});
 assert.ok(d[0].options.includes(d[0].correct));assert.equal(d.filter(q=>q.kind==='match').length,1);
});
test('public matching card IDs do not encode pair positions',()=>{
 const c=deck()[35].cards;assert.ok(c.every(x=>!/^p\d+-[01]$/.test(x.id)));
});
