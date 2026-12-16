import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const read=name=>readFileSync(new URL("../"+name,import.meta.url),"utf8");
const scope={window:{}};
vm.runInNewContext(read("sports-excellence-course-data.js"),scope);
const data=scope.window.EXCELLENCE_COURSE_DATA;
const chapters=data.chapters;
const viewer=read("sports-excellence-course.html");
const index=read("docs/excellence-lab-course-index.md");
const library=read("sports-excellence.html");

test("all 17 scripts are represented in exactly 136 screens",()=>{
  assert.equal(chapters.length,17);
  assert.equal(chapters.reduce((n,c)=>n+c.screens.length,0),136);
  for(const [i,c] of chapters.entries()){
    assert.equal(c.id,i+1);
    assert.equal(c.screens.length,8);
    c.screens.forEach((s,j)=>{
      assert.equal(s.number,j+1);
      assert.ok(s.student.length>=50,"missing student text "+(i+1)+"/"+(j+1));
      assert.ok(s.teacher.length>=80,"missing teacher text "+(i+1)+"/"+(j+1));
    });
  }
});
test("34 game slots follow teaching stages, never replace the explanations",()=>{
  const slots=chapters.flatMap(c=>c.screens.filter(s=>s.type));
  assert.equal(slots.length,34);
  for(const c of chapters){
    assert.ok(!c.screens[0].type && !c.screens[1].type);
    assert.ok(c.screens[3].type && c.screens[6].type);
    assert.ok(c.screens[4].teacher.length>100);
    assert.ok(c.screens[5].student.length>100);
  }
});
test("source documents are available and indexed",()=>{
  for(let i=1;i<=17;i++){
    const n=String(i).padStart(2,"0");
    const file="docs/excellence-lab-chapter-"+n+".md";
    assert.ok(index.includes(file));
    const text=read(file);
    assert.equal((text.match(/^### מסך \d{2} —/gm)||[]).length,8);
    assert.ok(text.includes("מסך תלמיד"));
    assert.ok(text.includes("מסך מורה"));
  }
});
test("course preview offers separate teacher and student views with explicit non-live labeling",()=>{
  assert.ok(viewer.includes('src="sports-excellence-course-data.js"'));
  assert.ok(viewer.includes('id="studentMode"'));
  assert.ok(viewer.includes('id="teacherMode"'));
  assert.ok(viewer.includes("אינה משחק חי"));
  assert.ok(library.includes("sports-excellence-course.html?view=teacher"));
});
test("course follows age-appropriate limits for Goggins 40% concept",()=>{
  const thirteen=chapters[12].screens.map(x=>x.student+" "+x.teacher).join(" ");
  assert.match(thirteen,/40%|40 האחוזים/);
  assert.match(thirteen,/אין לבלבל בין[^\n]*טענה פיזיולוגית מוכחת/);
  const sixteen=chapters[15].screens.map(x=>x.student).join(" ");
  assert.match(sixteen,/כאב חד/);
  assert.match(sixteen,/עוצר|עוצרים|לעצור/);
});
