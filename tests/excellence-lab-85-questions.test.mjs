import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const b={window:{}},c={window:{}};
vm.runInNewContext(read("sports-excellence-question-bank.js"),b);
vm.runInNewContext(read("sports-excellence-course-data.js"),c);
const qs=b.window.EXCELLENCE_QUESTION_BANK.questions;
const course=c.window.EXCELLENCE_COURSE_DATA;
const duration={true_false:15,single_choice:25,best_two:35,timeline:45,matching:50,fill_blank:25,decision:45,spot_error:40};

test("85 unique questions, five for each of 17 chapters",()=>{
 assert.equal(qs.length,85);
 assert.equal(new Set(qs.map(q=>q.id)).size,85);
 for(let n=1;n<=17;n++){
  const z=qs.filter(q=>q.chapter===n);
  assert.equal(z.length,5,"chapter "+n);
  z.forEach((q,i)=>{
   assert.equal(q.id,"EX"+String(n).padStart(2,"0")+"-"+String(i+1).padStart(2,"0"));
   assert.equal(q.sequence,i+1);
   assert.equal(q.placement,i===0?"lesson_first":i===1?"lesson_second":"review");
   assert.ok(q.sourceDoc.endsWith("excellence-lab-chapter-"+String(n).padStart(2,"0")+".md"));
   assert.ok(q.prompt.trim().length>=15&&q.explanation.trim().length>=30);
  });
 }
});

test("34 classroom slots match preassigned question modes; 51 reviews",()=>{
 assert.equal(qs.filter(q=>q.placement!=="review").length,34);
 assert.equal(qs.filter(q=>q.placement==="review").length,51);
 for(const chapter of course.chapters){
  const z=qs.filter(q=>q.chapter===chapter.id);
  assert.equal(z[0].type,chapter.screens[3].type);
  assert.equal(z[1].type,chapter.screens[6].type);
 }
});

test("all eight types have valid answers and their preset timers",()=>{
 assert.equal(new Set(qs.map(q=>q.type)).size,8);
 for(const q of qs){
  assert.equal(q.timeSeconds,duration[q.type],q.id);
  assert.equal(q.scored,q.type!=="decision",q.id);
  assert.ok([1,2,3].includes(q.difficulty));
  switch(q.type){
   case "true_false":
    assert.equal(q.choices.length,2);assert.ok(q.answer===0||q.answer===1);break;
   case "single_choice":
   case "fill_blank":
    assert.equal(q.choices.length,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
    if(q.type==="fill_blank")assert.ok(q.prompt.includes("___"));break;
   case "best_two":
    assert.equal(q.choices.length,5);assert.equal(q.answer.length,2);
    assert.equal(new Set(q.answer).size,2);q.answer.forEach(i=>assert.ok(Number.isInteger(i)&&i>=0&&i<5));break;
   case "timeline":
    assert.equal(q.items.length,4);assert.equal(q.answer.length,4);
    assert.equal(new Set(q.items.map(x=>x.id)).size,4);
    assert.equal(new Set(q.answer).size,4);
    q.answer.forEach(id=>assert.ok(q.items.some(x=>x.id===id)));break;
   case "matching":
    assert.ok(q.pairs.length>=4&&q.pairs.length<=5);
    assert.equal(new Set(q.pairs.map(x=>x.id)).size,q.pairs.length);
    assert.equal(Object.keys(q.answer).length,q.pairs.length);
    q.pairs.forEach(x=>assert.equal(q.answer[x.id],x.id));break;
   case "spot_error":
    assert.equal(q.parts.length,4);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
    assert.ok(q.correction.trim().length>=15);break;
   case "decision":
    assert.equal(q.answer,null);assert.equal(q.scored,false);
    assert.ok(q.choices.length>=3&&q.choices.length<=4);break;
  }
 }
});

test("source chapters for all questions exist",()=>{
 for(let i=1;i<=17;i++){
  const n=String(i).padStart(2,"0");
  assert.ok(read("docs/excellence-lab-chapter-"+n+".md").includes("מסך תלמיד"));
 }
});

test("early questions assess only already taught material",()=>{
 const q7=qs.find(q=>q.id==="EX07-02");
 assert.ok(!q7.items.some(x=>/חיל האוויר|Discovery|SEAL/.test(x.text)));
 const q9=qs.find(q=>q.id==="EX09-01");
 assert.ok(!q9.items.some(x=>/מגייסים/.test(x.text)));
 const q11=qs.find(q=>q.id==="EX11-01");
 assert.ok(!q11.prompt.includes("אם סיימתי ארוחת ערב"));
});

test("the forty-percent chapter does not teach a physiological law",()=>{
 const ch13=qs.filter(q=>q.chapter===13);
 assert.ok(ch13.some(q=>q.explanation.includes("לא מספר")||q.explanation.includes("אין לו משמעות כמדידה")));
 assert.ok(qs.filter(q=>q.type==="decision").every(q=>q.scored===false));
});
