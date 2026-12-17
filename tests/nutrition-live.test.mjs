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

test('nutrition live pages parse and have unique static ids',()=>{
  for(const [name,html] of [['teacher',teacher],['student',student]]){
    const all=ids(html),dupes=all.filter((x,i)=>all.indexOf(x)!==i);
    assert.deepEqual(dupes,[],name+' duplicate ids: '+dupes.join(', '));
    for(const js of inlineScripts(html))assert.doesNotThrow(()=>new Function(js),name+' inline JS');
  }
});

test('teacher uses English-style lobby and automatic timed games',()=>{
  for(const token of [
    'id="openRoom"','id="startLesson"','id="lobbyList"','id="qr"',
    "phase:lessonStarted?'lesson':'lobby'","lessonType:'nutrition-auto'",
    'function startGame','function startRound','function startTicker','function advanceTimed',
    "event:'student_result'",'GAME COMPLETE','function reviewHtml'
  ]) assert.ok(teacher.includes(token),'teacher missing '+token);
  for(const removed of ['plus10','closeVote','startQuestion','סיים הצבעה','+10 שנ'])assert.ok(!teacher.includes(removed),'old manual control remains: '+removed);
});

test('student uses shared endsAt timer and auto question flow',()=>{
  for(const token of [
    "sessionStorage.getItem('nutritionAutoStudentId')","lessonType!=='nutrition-auto'",
    "currentState.game.endsAt-Date.now()","event:'lesson_state'","event:'score_update'",
    "event:'lesson_end'","broadcast('student_result'","GAME COMPLETE",
    'השאלה הבאה תופיע אוטומטית'
  ]) assert.ok(student.includes(token),'student missing '+token);
});

test('lesson has fixed timers and English-like scoring',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  assert.ok(L?.liveRules);
  assert.deepEqual(Array.from(L.durationOptions),[20,30,45,90]);
  assert.equal(L.liveRules.scoring.regular.base,500);
  assert.equal(L.liveRules.scoring.regular.speedMax,500);
  assert.equal(L.liveRules.scoring.boss.base,800);
  assert.equal(L.liveRules.scoring.boss.speedMax,700);
  assert.equal(L.liveRules.scoring.wrong,0);
  assert.equal(L.liveRules.scoring.streakPoints,0);
  const allowed=new Set([8000,10000,14000,18000,20000,22000]);
  for(const s of L.stages.filter(s=>s.type==='question')){
    assert.ok(allowed.has(s.durationMs),'unexpected fixed timer '+s.durationMs+' for '+s.id);
    assert.ok(Number.isInteger(s.correctIndex)&&s.correctIndex>=0&&s.correctIndex<s.options.length,'bad answer '+s.id);
  }
  const bosses=L.stages.filter(s=>s.section==='Final Boss'&&s.type==='question');
  assert.equal(bosses.length,4);
  assert.equal(bosses.at(-1).multiplier,2);
});

test('lobby presence fallback and inactive-room detection are protected',()=>{
  assert.match(teacher,/function registerStudent/);
  assert.match(teacher,/joinFallback/);
  assert.match(teacher,/event:'join'/);
  assert.match(teacher,/event:'leave'/);
  assert.match(student,/setTimeout\(announce,1000\)/);
  assert.match(student,/setTimeout\(announce,3000\)/);
  assert.match(student,/לא נמצא חדר פעיל/);
  assert.match(student,/roomResponseTimer/);
});

test('replay, reconnect score restore and deadline grace are protected',()=>{
  assert.match(teacher,/runId:Date\.now\(\)/);
  assert.match(teacher,/game\.endsAt\+550/);
  assert.match(student,/function runKey\(\)/);
  assert.match(student,/myAnswersByRun/);
  assert.match(student,/myScore=Number\(me\.score\|\|0\)/);
  assert.match(student,/me\?\.stageScore \?\? myStageScore/);
});

test('nutrition routes use expanded scored question bank',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1,p=L.paths[90]||L.paths['90'];
  assert.equal(L.stages.filter(s=>s.type==='question').length,72);
  assert.equal(p.filter(i=>L.stages[i].type==='question').length,72);
  assert.equal((L.paths[45]||L.paths['45']).filter(i=>L.stages[i].type==='question').length,38);
  assert.equal((L.paths[30]||L.paths['30']).filter(i=>L.stages[i].type==='question').length,24);
  assert.equal((L.paths[20]||L.paths['20']).filter(i=>L.stages[i].type==='question').length,14);
});


test('food-focused scored bank stays diverse and light on math',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  const qs=L.stages.filter(s=>s.type==='question');
  const foodSections=new Set(['פתיחה','אנרגיה במזון','גודל מנה וכמות','תוויות ואריזות','קלוריות ≠ איכות','צפיפות אנרגטית','מיתוסים','מאזן אנרגיה','Final Boss']);
  assert.ok(qs.filter(q=>foodSections.has(q.section)).length>=40,'expected at least 40 food-related questions');
  assert.ok(qs.filter(q=>q.questionType==='calculation').length<=6,'too many calculation questions');
  assert.ok(new Set(qs.map(q=>q.section)).size>=10,'question bank should span many topics');
});

test('food contribution block teaches nutrients and body roles',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  assert.equal(L.subtitle,'מדעי התזונה · שיעור 1');
  assert.ok(!L.stages.find(s=>s.type==='intro').body.includes('כיתה ח׳'));
  const qs=L.stages.filter(s=>s.type==='question'&&s.section==='מה האוכל תורם?');
  assert.equal(qs.length,12);
  for(const token of ['סידן','ברזל','ויטמין C','סיבים','שומנים בלתי רוויים']){
    assert.ok(qs.some(q=>(q.prompt+' '+q.explanation+' '+q.options.join(' ')).includes(token)),'missing food contribution topic '+token);
  }
});

test('difficulty mapping is balanced and boss questions stay hard',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  const qs=L.stages.filter(s=>s.type==='question');
  assert.ok(qs.every(q=>['easy','medium','hard'].includes(q.difficulty)),'every scored question needs difficulty metadata');
  const dist=qs.reduce((a,q)=>(a[q.difficulty]++,a),{easy:0,medium:0,hard:0});
  assert.deepEqual(dist,{easy:23,medium:33,hard:16});
  assert.ok(qs.filter(q=>q.section==='Final Boss').every(q=>q.difficulty==='hard'),'Final Boss must stay hard');
});

test('answer positions stay varied across lesson routes',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  for(const m of [20,30,45,90]){
    const qs=L.paths[m].map(i=>L.stages[i]).filter(s=>s.type==='question');
    const seq=qs.map(q=>q.correctIndex);
    let run=1,maxRun=1;
    for(let i=1;i<seq.length;i++){run=seq[i]===seq[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
    assert.ok(maxRun<=2,'too many identical answer positions in '+m+' min route');
  }
  const q90=L.paths[90].map(i=>L.stages[i]).filter(s=>s.type==='question');
  const dist=[0,0,0];q90.forEach(q=>dist[q.correctIndex]++);
  assert.deepEqual(dist,[24,24,24]);
});


test('authored game blocks stay compact and use per-question timers',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  for(const m of [20,30,45,90]){
    const blocks=[];
    let current=null;
    for(const i of L.paths[m]){
      const s=L.stages[i];
      if(s.type!=='question'){current=null;continue;}
      const key=s.gameBlock;
      assert.ok(key,'missing gameBlock on '+s.id);
      if(!current||current.key!==key){current={key,count:0};blocks.push(current);}
      current.count++;
    }
    assert.ok(blocks.every(b=>b.count>=2),'single-question block in '+m+' min route');
    assert.ok(blocks.every(b=>b.count<=5),'oversized block in '+m+' min route');
  }
  assert.match(teacher,/item\?\.durationMs\|\|10000/);
  assert.match(teacher,/remain\/durationMs/);
  assert.match(student,/הזמנים מוגדרים מראש/);
});


test('teacher game start button shows block overview',()=>{
  assert.match(teacher,/game-start-btn/);
  assert.match(teacher,/function gameOverview\(\)/);
  assert.match(teacher,/שאלות במשחק הזה/);
  assert.match(teacher,/מספר המשחק במסלול/);
  assert.match(teacher,/אחרי המשחק יישארו/);
  assert.match(teacher,/▶ התחל משחק/);
});


test('warmup questions always use 10 seconds',()=>{
  const context={window:{}};vm.createContext(context);vm.runInContext(lessonJs,context);
  const L=context.window.NutritionLesson1;
  const warmups=L.stages.filter(s=>s.type==='question'&&String(s.tag||'').includes('חימום'));
  assert.ok(warmups.length>0);
  for(const q of warmups)assert.equal(q.durationMs,10000,'warmup timer must be 10s: '+q.id);
});
