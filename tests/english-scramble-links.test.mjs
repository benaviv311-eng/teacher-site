import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

const check = (files)=>{
const need=(x,msg)=>{if(!x)throw new Error(msg)};
const html=files["english.html"], old=files["english-games.html"];
const games=html.match(/<section\b[^>]*id="english-games"[^>]*>([\s\S]*?)<\/section>/)?.[1];
need(games,"Missing a single English games section");
need(!/בחינות ועבודות כיתה|href="english-(?:test1|test-prep|review-1-4|classwork[56])\.html"/.test(html),"Assessment cards remain visible");
need(/\.english-game-list\s*\{[^}]*grid-template-columns\s*:\s*minmax\(0,\s*1fr\)/.test(html),"List isn't a single column");
for(const path of ["english-kahoot-live.html","english-word-rush.html","english-scramble.html","mall-live.html","hanukkah-live.html"]){
 need(games.includes('href="'+path+'"'),path+" missing in consolidated section");
 need(html.split('href="'+path+'"').length===2,path+" listed more than once");
}
for(const name of ["Hot Seat","Mime & Guess","Find Someone Who","Two Truths and a Lie","Board Race","Running Dictation","Question Ball","Guess Who / What","Sentence Auction","Four Corners"])need(games.includes("<h3>"+name+"</h3>")||games.includes("<h3>"+name.replaceAll("&","&amp;")+"</h3>"),"Missing "+name);
need((html.match(/class="lesson-number"/g)||[]).length===9,"Unexpected lesson deletion");
need(/href="mall-presentation\.html"[^\n]*שיעור 9/.test(html),"Mall presentation missing as lesson 9");
need(old.includes('0; url=english.html#english-games')&&old.includes('href="english.html#english-games"'),"Legacy link not forwarded");
return "PASS: one column, 5 digital tools, 10 classroom games, nine lessons preserved, legacy route forwarded";};

test('English games are gathered in a single column while lessons and old links still work', () => {
  check({ 'english.html': read('english.html'), 'english-games.html': read('english-games.html') });
});

test('linked game assets exist and use relative paths compatible with GitHub Pages', () => {
  for (const name of ['english-scramble.html', 'english-scramble.css', 'english-scramble.js', 'english-scramble-core.mjs']) {
    assert.ok(existsSync(new URL(`../${name}`, import.meta.url)), `${name} missing`);
  }
  const html = read('english-scramble.html');
  assert.match(html, /href="english-games\.html"/);
  assert.match(html, /src="english-scramble\.js\?v=20261230-scramble"/);
  assert.match(html, /href="english-scramble\.css\?v=20261230-scramble"/);
});

