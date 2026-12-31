import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=readFileSync(new URL('../sports-excellence-lesson14.html',import.meta.url),'utf8');
const slides=vm.runInNewContext(html.match(/const S=(\[[\s\S]*?\n\]);/)[1]);
test('opening slide features the approved Klay Thompson clip without changing the 60-slide unit',()=>{
 assert.equal(slides.length,60);
 assert.equal(slides[0].type,'cover');
 assert.equal(slides[0].video?.url,'https://www.youtube.com/watch?v=Sc3m3BwfylA');
 assert.ok(slides[0].video?.prompt);
});
test('the three other clips are at the appropriate existing lesson moments; rejected trailer is absent',()=>{
 const clips=slides.filter(s=>s.video);
 assert.equal(clips.length,4);
 const expected=[['ברוכים הבאים לזון','https://www.youtube.com/watch?v=0rIjFCNay2Q'],['רק עוד סרטון אחד','https://www.youtube.com/watch?v=NUMa0QkPzns'],['תשומת הלב שלי','https://www.youtube.com/watch?v=vJG698U2Mvo']];
 for(const [title,url] of expected){let s=slides.find(x=>x.t===title);assert.equal(s.video?.url,url);assert.ok(s.video.prompt);assert.ok(s.video.label);}
 assert.ok(!html.includes('uaaC57tcci0'));assert.ok(!html.includes('<iframe'));
});
test('video cards render as externally hosted links with a viewing question and safe tab behavior on cover and photo slides',()=>{
 assert.match(html,/const videoLink=/);
 assert.match(html,/target="_blank" rel="noopener noreferrer"/);
 assert.match(html,/class="covercopy"[\s\S]*?videoLink\(s\)/);
 assert.match(html,/case 'photo':[\s\S]*?videoLink\(s\)/);
 assert.match(html,/esc\(s\.video\.prompt\)/);
});
