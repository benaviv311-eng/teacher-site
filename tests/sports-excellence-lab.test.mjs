import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const read=name=>readFileSync(new URL("../"+name,import.meta.url),"utf8");
const page=read("sports-excellence-lab.html");
const app=read("sports-excellence-lab.js");
const source=read("sports-excellence-goggins-data.js");
const course=read("sports-excellence.html");
const guide=read("sports-excellence-goggins.html");
const dataEnv={window:{}};
vm.runInNewContext(source,dataEnv);
const unit=dataEnv.window.GOGGINS_UNIT;

function fixture(){
  const elements={};
  const el=id=>{
    if(elements[id])return elements[id];
    const classes=new Set(["hidden"]);
    return elements[id]={
      id,textContent:"",innerHTML:"",style:{},dataset:{},value:"",disabled:false,handlers:{},
      classList:{contains:x=>classes.has(x),add:x=>classes.add(x),remove:x=>classes.delete(x),toggle:(x,value)=>{const v=value===undefined?!classes.has(x):value;v?classes.add(x):classes.delete(x)}},
      addEventListener(type,cb){this.handlers[type]=cb},
      scrollIntoView(){},focus(){}
    };
  };
  const doc={getElementById:el,body:{insertAdjacentHTML(){}},addEventListener(){}};
  const win={GOGGINS_UNIT:unit,scrollTo(){},print(){},speechSynthesis:{cancel(){},getVoices(){return[]},speak(){}}};
  vm.runInNewContext(app,{window:win,document:doc,SpeechSynthesisUtterance:function(){},confirm:()=>true,alert:()=>{}});
  return {win,el,clickChoice:n=>el("gameChoices").handlers.click({target:{closest:()=>({dataset:{choice:String(n)}})}}),clickSport:n=>el("revealArea").handlers.click({target:{closest:()=>({dataset:{sport:String(n)}})}})};
}

test("page uses course content and links to teacher guide",()=>{
  assert.match(page,/src="sports-excellence-goggins-data\.js"/);
  assert.match(page,/src="sports-excellence-lab\.js"/);
  assert.match(course,/href="sports-excellence-lab\.html"/);
  assert.match(guide,/href="sports-excellence-lab\.html"/);
  assert.match(page,/lang="he" dir="rtl"/);
  assert.match(page,/id="teacherDock"/);
  assert.match(page,/id="planField"/);
});
test("4 scenarios provide 8 student decisions without remote submission",()=>{
  assert.equal(new Function(app) instanceof Function,true);
  assert.doesNotMatch(app,/localStorage|sessionStorage|indexedDB|XMLHttpRequest|\bfetch\s*\(/);
  const f=fixture();
  assert.equal(f.win.EXCELLENCE_LAB.missionCount,4);
  assert.equal((f.el("missionGrid").innerHTML.match(/data-open=/g)||[]).length,4);
});
test("each mission reveals sourced history, one course principle and sports transfer",()=>{
  const f=fixture(),best=[2,1,2,0];
  for(let i=0;i<4;i++){
    f.win.EXCELLENCE_LAB.openMission(i);
    assert.match(f.el("gameChoices").innerHTML,/data-choice=/);
    f.clickChoice(best[i]);
    assert.equal(f.el("revealBtn").disabled,false);
    f.el("revealBtn").handlers.click();
    assert.match(f.el("revealArea").innerHTML,/מה באמת קרה בחייו של גוגינס/);
    assert.match(f.el("revealArea").innerHTML,/מצוינות וספורט/);
    assert.match(f.el("revealArea").innerHTML,/מקורות לסיפור/);
    f.clickSport(1);
    assert.match(f.el("revealArea").innerHTML,/אפשרות מומלצת/);
  }
  assert.equal(f.win.EXCELLENCE_LAB.completed,4);
  f.win.EXCELLENCE_LAB.openMission(3);
  f.el("nextBtn").handlers.click();
  assert.equal(f.el("complete").classList.contains("hidden"),false);
});
test("teacher mode contains scenario guides and can open a mission",()=>{
  const f=fixture();
  f.el("teacherBtn").handlers.click();
  assert.equal(f.el("teacherDock").classList.contains("hidden"),false);
  assert.equal((f.el("teacherMissions").innerHTML.match(/data-teacher-go=/g)||[]).length,4);
  f.el("closeTeacher").handlers.click();
  assert.equal(f.el("teacherDock").classList.contains("hidden"),true);
});
