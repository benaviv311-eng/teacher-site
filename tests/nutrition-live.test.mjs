import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const teacher=fs.readFileSync('nutrition-live-teacher.html','utf8');
const student=fs.readFileSync('nutrition-live-student.html','utf8');
const lessonJs=fs.readFileSync('nutrition-live-lesson1.js','utf8');

function inlineScripts(html){return [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);}
function staticHtml(html){return html.replace(/<script[\s\S]*?<\/script>/g,'');}
function ids(html){return [...staticHtml(html).matchAll(/id="([^"]+)"/g)].map(m=>m[1]);}

test('nutrition live HTML has no duplicate ids and inline JS parses',()=>{
  for(const [name,html] of [['teacher',teacher],['student',student]]){
    const all=ids(html),dupes=all.filter((x,i)=>all.indexOf(x)!==i);
    assert.deepEqual(dupes,[],name+' has duplicate ids: '+dupes.join(', '));
    for(const js of inlineScripts(html)) assert.doesNotThrow(()=>new Function(js),name+' inline JS syntax');
  }
});

test('teacher follows stable live lesson flow',()=>{
  for(const token of [
    'id="openBtn"','id="startLessonBtn"','id="lobbyList"','id="qrCode"','id="expandQrBtn"',
    "phase:lessonStarted?'lesson':'lobby'","event:'state_request'","event:'student_answer'",
    "event:'sync'","CHANNEL_ERROR","function startQuestion","function closeVote","function reveal",
    "function showExplanation","function openCheckpoint","sessionStorage.getItem('nutritionLiveHostId')"
  ]) assert.ok(teacher.includes(token),'teacher missing '+token);
});

test('student handles lobby, reconnect, acknowledgement and failures',()=>{
  for(const token of [
    "sessionStorage.getItem('nutritionLiveStudentId')","payload.phase==='lobby'",
    "event:'lesson_state'","event:'answer_ack'","event:'personal_state'","event:'student_result'",
    "event:'checkpoint_personal'","event:'lesson_end'","CHANNEL_ERROR",
    "rec.accepted?'✅ התשובה נקלטה"
  ]) assert.ok(student.includes(token),'student missing '+token);
});

test('lesson routes and questions are structurally valid',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  assert.ok(L&&Array.isArray(L.stages));
  assert.deepEqual(Array.from(L.durationOptions),[20,30,45,90]);
  const seen=new Set();
  for(const s of L.stages){
    if(s.id){assert.ok(!seen.has(s.id),'duplicate stage id '+s.id);seen.add(s.id);}
    if(s.type==='question'){
      assert.ok(Array.isArray(s.options)&&s.options.length>=2,'question options '+s.id);
      assert.ok(Number.isInteger(s.correctIndex)&&s.correctIndex>=0&&s.correctIndex<s.options.length,'correctIndex '+s.id);
      assert.ok(Number.isFinite(s.durationSec)&&s.durationSec>0,'duration '+s.id);
      if(s.why){
        assert.ok(Array.isArray(s.why.options)&&s.why.options.length>=2,'why options '+s.id);
        assert.ok(Number.isInteger(s.why.correctIndex)&&s.why.correctIndex>=0&&s.why.correctIndex<s.why.options.length,'why correct '+s.id);
      }
    }
  }
  for(const m of L.durationOptions){
    const p=L.paths[m]||L.paths[String(m)];
    assert.ok(Array.isArray(p)&&p.length>0,'path '+m);
    assert.ok(p.every(i=>Number.isInteger(i)&&i>=0&&i<L.stages.length),'bad route ref '+m);
  }
  const q90=(L.paths[90]||L.paths['90']).filter(i=>L.stages[i].type==='question').length;
  assert.equal(q90,28);
  assert.equal(L.stages.filter(s=>s.section==='Final Boss'&&s.type==='question').length,4);
});

test('teacher and student use the same room topic helper and nutrition phase',()=>{
  assert.ok(teacher.includes("U.topic(room)"));
  assert.ok(student.includes("U.topic(room)"));
  assert.ok(teacher.includes("lessonType:'nutrition1'"));
  assert.ok(student.includes("payload.phase==='lobby'"));
});
