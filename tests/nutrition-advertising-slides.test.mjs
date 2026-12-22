import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html=fs.readFileSync('nutrition-advertising-slides.html','utf8');
const library=fs.readFileSync('nutrition-science.html','utf8');

test('food advertising deck is deep and game-free',()=>{
  const slides=[...html.matchAll(/\{type:"(cover|info|chapter|closing)"/g)];
  assert.equal(slides.length,48);
  assert.equal((html.match(/type:"chapter"/g)||[]).length,8);
  assert.equal((html.match(/core:true/g)||[]).length,21);
  for(const token of ['Kahoot','game-start','questionType','ניקוד','נקודות']){
    assert.ok(!html.includes(token),'game token should not appear: '+token);
  }
});

test('food advertising deck supports full and 45-minute routes',()=>{
  assert.match(html,/mode==="full"\?slides:slides\.filter\(s=>s\.core\)/);
  assert.match(html,/מסלול 45 דק׳/);
  assert.match(html,/מסלול מלא/);
});

test('nutrition library links the advertising presentation',()=>{
  assert.match(library,/href="nutrition-advertising-slides\.html"/);
  assert.match(library,/אוכל ופרסום — מה מנסים למכור לנו\?/);
});


test('food advertising deck contains readable lesson text and images',()=>{
  assert.ok((html.match(/":\`<p>/g)||[]).length>=35,'expected deep readable text on most content slides');
  assert.ok((html.match(/credit:"Pexels/g)||[]).length>=6,'expected meaningful images across the deck');
  assert.match(html,/deepText\[s\.title\]/);
  assert.match(html,/imageByTitle\[s\.title\]/);
  assert.match(html,/textOnly\(extra\)/);
});
