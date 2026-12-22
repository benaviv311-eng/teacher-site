import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('nutrition-advertising-slides.html','utf8');
const library=fs.readFileSync('nutrition-science.html','utf8');
function jsConst(n){const l=html.split('\n').find(s=>s.startsWith('const '+n+'='));assert.ok(l,n);return JSON.parse(l.slice(n.length+7,-1))}
const slides=jsConst('slides'),deep=jsConst('deepText'),core=jsConst('coreTitles');
test('complete teaching deck stays game-free',()=>{
 assert.ok(slides.length>=66);assert.equal(slides.filter(s=>s.type==='chapter').length,8);assert.equal(new Set(slides.map(s=>s.title)).size,slides.length);
 for(const token of ['Kahoot','game-start','questionType','ניקוד','נקודות'])assert.ok(!html.includes(token),token);
});
test('six direct relevant video links and expanded psychology',()=>{
 const catalog=slides.find(s=>s.title==='ספריית פרסומות לצפייה בכיתה');assert.ok(catalog);
 for(const id of ['q2_aqFFcDYE','7z9VtHyfHkw','0Ab-F7Y3IXc','C5z_UTFCZko','ziTmA8z6X2s','z4USrydPsP8']) assert.ok(catalog.body.includes('youtube.com/watch?v='+id),id);
 for(const title of ['איך רגש הופך לחלק מהמותג?','מוכרות: למה אני זוכר את המותג הזה?','כשמופיע השם שלי על האריזה','מה קורה כשאדם מפורסם בוחר במוצר?','מציגים בעיה ומבטיחים פתרון: סניקרס','רק לזמן מוגבל: מה עושה תחושת מחסור?','מסגור: איך אותה עובדה נשמעת אחרת?']){assert.ok(slides.find(s=>s.title===title),title);assert.ok(deep[title]?.length>120,title)}
 assert.match(slides.find(s=>s.title==='מנתחים פרסומת ישראלית').body,/youtube\.com\/watch\?v=q2_aqFFcDYE/);
 assert.match(slides.find(s=>s.title==='מנתחים פרסומת עולמית').body,/youtube\.com\/watch\?v=7z9VtHyfHkw/);
});
test('core route and project remain unchanged in length',()=>{
 assert.equal(core.length,18);assert.equal(new Set(core).size,18);assert.deepEqual([...core].sort(),slides.filter(s=>s.core).map(s=>s.title).sort());
 for(const t of ['מנתחים פרסומת ישראלית','מנתחים פרסומת עולמית','רעב ≠ שובע ≠ חשק','מחיר האריזה ≠ מחיר למנה','הפרויקט','האם המסר עבר?'])assert.ok(core.includes(t),t);
 assert.ok(core.indexOf('מחיר האריזה ≠ מחיר למנה')<core.indexOf('הפרויקט'));
});
test('teacher site retains navigation, reading, and original visual evidence',()=>{
 assert.match(library,/href="nutrition-advertising-slides\.html"/);assert.ok(Object.keys(deep).length>=40);
 assert.equal((slides.find(s=>s.title==='אותה שקית, שני סיפורים').body.match(/<svg /g)||[]).length,2);
 assert.match(html,/id="readMode"/);assert.match(html,/id="indexBtn"/);assert.match(html,/direction:ltr;unicode-bidi:isolate/);
 const el=()=>({style:{},dataset:{},setAttribute(){},addEventListener(){},querySelector(){return null},querySelectorAll(){return []},focus(){},innerHTML:'',textContent:''});
 const nodes=new Map();const document={getElementById(id){if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)},querySelector(){return null},addEventListener(){},documentElement:el(),createElement:el};
 const ctx=vm.createContext({document,window:{},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},innerWidth:1366,speechSynthesis:{cancel(){}}});
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
 const run=s=>vm.runInContext(s,ctx);assert.equal(run('visible().length'),slides.length);
 run('mode="core";i=0;render()');assert.equal(run('visible().length'),18);
 run('i=visible().findIndex(s=>s.title==="מנתחים פרסומת ישראלית");render()');assert.match(nodes.get('deck').innerHTML,/q2_aqFFcDYE/);
 run('document.getElementById("readMode").onclick()');assert.match(nodes.get('deck').innerHTML,/class="readout"/);
 run('document.getElementById("readMode").onclick()');assert.doesNotMatch(nodes.get('deck').innerHTML,/class="readout"/);
 run('document.getElementById("next").onclick()');assert.match(nodes.get('deck').innerHTML,/מנתחים פרסומת עולמית/);
 run('document.getElementById("route").onclick()');assert.equal(run('visible().length'),slides.length);
});