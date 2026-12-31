import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('game page linked with existing realtime common, accessible named controls and student route',()=>{const h=fs.readFileSync('scattergories.html','utf8');for(const id of ['create','join','room','name','draw','timer','answers','submit','review','finalize','leaderboard','qr'])assert.match(h,new RegExp('id="'+id+'"'));assert.match(h,/english-kahoot-live-common\.js/);assert.match(h,/scattergories-core\.js/);assert.match(h,/scattergories-ui\.js/);assert.match(fs.readFileSync('english.html','utf8'),/href="scattergories\.html"/);});
test('teacher round and final views have answer matrices, student gets correction feedback, and cache updated',()=>{
 const h=fs.readFileSync('scattergories.html','utf8'),u=fs.readFileSync('scattergories-ui.js','utf8');
 assert.match(h,/id="finalHistory"/);
 assert.match(h,/scattergories-core\.js\?v=2/);
 assert.match(u,/answerMatrix\(game\.rows\(\)/);
 assert.match(u,/answerMatrix\(round\.rows/);
 assert.match(u,/p\.suggestions/);
 assert.match(u,/r\.correction/);
 assert.match(u,/if\(!student\).*finalHistory/);
});
