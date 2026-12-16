/* Site-native interactive slideshow. No realtime room, student client or teacher session required. */
(function(){
"use strict";
const d=window.EXCELLENCE_TODAY_LESSON;
const slides=Array.isArray(d?.screens)?d.screens:[];
const $=id=>document.getElementById(id);
if(!slides.length){$("slideTitle").textContent="לא ניתן לטעון את תוכן המצגת";return}
const letters=["א","ב","ג","ד","ה","ו"];
const modes={true_false:"נכון או לא נכון",single_choice:"אמריקאית",best_two:"בחרו שתי תשובות",matching:"התאמת זוגות",spot_error:"מצא את הטעות",decision:"דילמה לדיון",fill_blank:"השלמת משפט",timeline:"סדר אירועים"};
const escapeHTML=x=>String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rich=x=>escapeHTML(x).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>");
function markdown(src){
 let result=[],paragraph=[];
 function flush(){if(paragraph.length){result.push("<p>"+rich(paragraph.join(" "))+"</p>");paragraph=[]}}
 for(const line of String(src||"").split(/\r?\n/)){
  const t=line.trim();
  if(!t){flush();continue}
  const h=t.match(/^(#{1,3})\s+(.+)$/);
  if(h){flush();result.push("<h"+h[1].length+">"+rich(h[2])+"</h"+h[1].length+">");continue}
  const li=t.match(/^(?:[-•]|\d+[.)])\s+(.+)$/);
  if(li){flush();result.push("<p>• "+rich(li[1])+"</p>");continue}
  paragraph.push(t);
 }
 flush();return result.join("");
}
let idx=0,interval=null,endAt=0;
const expanded=new Set();
const records={};
const question=()=>slides[idx]?.question||null;
function stop(){if(interval){clearInterval(interval);interval=null}endAt=0}
function newResponse(q){
 return {answer:q.type==="best_two"?[]:q.type==="matching"?{}:q.type==="timeline"?q.items.map(x=>x.id):null,revealed:false,remaining:q.timeSeconds||25,expired:false,hasAttempt:false};
}
function response(){if(!records[idx])records[idx]=newResponse(question());return records[idx]}
function takeAnswer(q,r){
 if(q.type==="matching"){
   const keys=q.pairs.map(x=>x.id);
   return keys.length===Object.keys(r.answer||{}).length && keys.every(k=>keys.includes(r.answer[k])) && new Set(Object.values(r.answer)).size===keys.length;
 }
 if(q.type==="timeline")return Array.isArray(r.answer)&&r.answer.length===q.items.length&&new Set(r.answer).size===r.answer.length;
 if(q.type==="best_two")return Array.isArray(r.answer)&&r.answer.length===2;
 return Number.isInteger(r.answer)&&r.answer>=0&&(q.parts||q.choices||[]).length>r.answer;
}
function correctness(q,a){
 if(q.type==="decision")return null;
 if(q.type==="matching")return q.pairs.filter(p=>a?.[p.id]===q.answer[p.id]).length/q.pairs.length;
 if(q.type==="timeline")return q.answer.filter((k,i)=>a?.[i]===k).length/q.answer.length;
 if(q.type==="best_two"){
  if(!Array.isArray(a)||a.length!==2)return 0;
  const n=a.filter(x=>q.answer.includes(x)).length;
  return n===2?1:n===1?.25:0;
 }
 return a===q.answer?1:0;
}
function answerKey(q){
 if(q.type==="decision")return "זו דילמה: אין תשובה יחידה שנכונה בכל מצב.";
 if(q.type==="matching")return q.pairs.map(p=>p.left+" ↔ "+p.right).join("; ");
 if(q.type==="timeline")return q.answer.map(id=>q.items.find(p=>p.id===id)?.text||id).join(" ← ");
 if(q.type==="spot_error")return q.parts[q.answer]+". התיקון: "+q.correction;
 if(Array.isArray(q.answer))return q.answer.map(i=>q.choices[i]).join(" וגם ");
 return (q.parts||q.choices)[q.answer];
}
function drawOptions(){
 const q=question(),r=response(),box=$("answerOptions");
 if(q.type==="matching"){
  const right=[...q.pairs].reverse();
  box.innerHTML="<div class='matchlabels'><span>מושג</span><span>בחרו פירוש</span></div><div class='pairs'>"+
    q.pairs.map(p=>"<div class='pairlabel'>"+escapeHTML(p.left)+"</div><select class='pairselect' data-match='"+escapeHTML(p.id)+"' "+(r.revealed?"disabled":"")+" aria-label='התאמה עבור "+escapeHTML(p.left)+"'><option value=''>בחרו התאמה</option>"+
    right.map(x=>"<option value='"+escapeHTML(x.id)+"' "+(r.answer[p.id]===x.id?"selected":"")+">"+escapeHTML(x.right)+"</option>").join("")+"</select>").join("")+"</div>";
 } else if(q.type==="timeline"){
  box.innerHTML="<div class='reorder'>"+r.answer.map((id,i)=>{
   const item=q.items.find(x=>x.id===id);
   return "<div class='orderrow'><span>"+(i+1)+". "+escapeHTML(item?.text||id)+"</span><div><button class='move' type='button' data-pos='"+i+"' data-move='-1' "+(r.revealed||i===0?"disabled":"")+">↑</button><button class='move' type='button' data-pos='"+i+"' data-move='1' "+(r.revealed||i===r.answer.length-1?"disabled":"")+">↓</button></div></div>";
  }).join("")+"</div>";
 }else{
  const options=q.parts||q.choices||[];
  box.innerHTML="<div class='options'>"+options.map((text,i)=>{
   const selected=Array.isArray(r.answer)?r.answer.includes(i):r.answer===i;
   const right=q.type!=="decision" && (Array.isArray(q.answer)?q.answer.includes(i):q.answer===i);
   const css=(selected?" selected":"")+(r.revealed&&right?" correct":"")+(r.revealed&&q.type!=="decision"&&!right?" wrong":"");
   return "<button class='option"+css+"' type='button' data-choice='"+i+"' aria-pressed='"+selected+"' "+(r.revealed?"disabled":"")+"><span class='letter'>"+letters[i]+"</span><span>"+escapeHTML(text)+"</span></button>";
  }).join("")+"</div>";
 }
}
function drawTimer(){
 const q=question();if(!q)return;
 const r=response();$("countdown").textContent=String(r.remaining).padStart(2,"0");
 $("startTimer").disabled=!!interval||r.revealed;
 $("startTimer").textContent=interval?"הטיימר פועל":r.expired?"הזמן הסתיים":r.remaining<q.timeSeconds?"המשך טיימר":"הפעל טיימר";
 $("checkAnswer").disabled=r.revealed;
 $("gameStatus").textContent=r.revealed?"התשובה וההסבר מוצגים":r.expired?"הזמן הסתיים — צפו בהסבר":interval?"הזמן רץ":r.hasAttempt?"נבחרה תשובה — אפשר לבדוק":"אפשר לענות כאן או להקריא את השאלה לכיתה";
}
function evaluate(onTimeout){
 const q=question();if(!q)return;
 const r=response();if(r.revealed)return;
 const complete=takeAnswer(q,r);
 if(!complete&&!onTimeout){$("gameStatus").textContent="לא נבחרה תשובה מלאה; נציג את הפתרון וההסבר.";}
 stop();r.revealed=true;r.hasAttempt=complete||r.hasAttempt;
 const score=complete?correctness(q,r.answer):0;
 let result=q.type==="decision"?"דילמה לדיון — אין ציון לתשובה":!complete?"מוצג פתרון ללא תשובה מלאה":score===1?"תשובה נכונה!":score>0?"יש חלקים נכונים — בדקו את הפתרון":"נבדוק מה אפשר ללמוד מן התשובה";
 const detail=answerKey(q);
 $("feedback").innerHTML="<div class='feedresult'>"+escapeHTML(result)+"</div><strong>פתרון והסבר:</strong><div>"+escapeHTML(detail)+"</div><p>"+escapeHTML(q.explanation)+"</p>";
 $("feedback").classList.remove("hidden");
 drawOptions();drawTimer();
}
function render(){
 stop();
 idx=Math.max(0,Math.min(slides.length-1,idx));
 const s=slides[idx];
 $("slideNumber").textContent=String(idx+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
 $("slideCount").textContent=(idx+1)+" מתוך "+slides.length;
 $("stageTag").textContent=s.stage||"מצוינות וספורט";
 $("slideTitle").textContent=s.title||"מצגת";
 $("progressFill").style.width=((idx+1)/slides.length*100)+"%";
 $("previous").disabled=idx===0;$("next").disabled=idx===slides.length-1;
 $("contentSlide").classList.toggle("hidden",s.kind==="quiz");
 $("quizSlide").classList.toggle("hidden",s.kind!=="quiz");
 if(s.kind==="quiz"){
  $("gameType").textContent=(modes[s.question.type]||"משחק")+" · "+s.question.timeSeconds+" שניות";
  $("question").textContent=s.question.prompt;
  const r=response();
  $("feedback").classList.toggle("hidden",!r.revealed);
  if(r.revealed){
   const score=takeAnswer(s.question,r)?correctness(s.question,r.answer):0;
   $("feedback").innerHTML="<div class='feedresult'>"+escapeHTML(s.question.type==="decision"?"דילמה לדיון — ללא ניקוד":score===1?"תשובה נכונה!":score>0?"הצלחתם בחלק מן המשימה":"הסבר ופתרון")+"</div><strong>פתרון:</strong> "+escapeHTML(answerKey(s.question))+"<p>"+escapeHTML(s.question.explanation)+"</p>";
  }
  drawOptions();drawTimer();
 }else{
  $("contentText").innerHTML=markdown(s.student||"");
  $("visualBox").classList.toggle("hidden",!s.visual);
  if(s.visual){$("visualImage").src=s.visual;$("visualCaption").textContent=s.visualCaption||"צילום תיעודי";}
  $("sourceArea").classList.toggle("hidden",!s.sourceUrl);
  if(s.sourceUrl){$("sourceLink").href=s.sourceUrl;$("sourceLink").textContent=s.sourceKind||"קישור למקור";}
  $("revealArea").classList.toggle("hidden",!s.revealText);
  $("revealCard").classList.toggle("hidden",!expanded.has(idx));
  $("revealCard").textContent=s.revealText||"";
  $("revealAction").classList.toggle("hidden",expanded.has(idx));
  $("takeaway").textContent=s.takeaway||"";
  $("discussion").textContent=s.discussion||"";
  $("takeawayPanel").classList.toggle("hidden",!s.takeaway);
  $("discussionPanel").classList.toggle("hidden",!s.discussion);
  $("contentSlide").classList.toggle("single",!s.takeaway&&!s.discussion);
 }
 const tSelect=$("topicSelect");tSelect.value=String(s.topic||0);
 const url=new URL(location.href);url.searchParams.set("slide",idx+1);
 try{history.replaceState(null,"",url.href)}catch(e){/* Offline file:// presentations may not permit history mutation. */}
 $("frame").scrollTop=0;
}
function go(next){
 const old=question();
 if(old&&records[idx]&&!records[idx].revealed){const r=records[idx];if(interval)r.expired=false}
 stop();
 idx=Math.max(0,Math.min(slides.length-1,next));render();
}
function startTimer(){
 const q=question();if(!q)return;
 const r=response();if(interval||r.revealed)return;
 if(r.remaining<=0)r.remaining=q.timeSeconds;
 endAt=Date.now()+r.remaining*1000;
 const tick=()=>{
  r.remaining=Math.max(0,Math.ceil((endAt-Date.now())/1000));
  $("countdown").textContent=String(r.remaining).padStart(2,"0");
  if(r.remaining<=0){r.expired=true;stop();evaluate(true)}
 };
 interval=setInterval(tick,150);drawTimer();
}
$("answerOptions").addEventListener("click",event=>{
 const q=question();if(!q)return;
 const r=response();if(r.revealed||r.expired)return;
 const hit=event.target.closest("[data-choice]");
 if(hit){
  const n=Number(hit.dataset.choice);
  if(q.type==="best_two"){
    let values=[...r.answer];
    if(values.includes(n))values=values.filter(v=>v!==n);
    else if(values.length<2)values.push(n);
    r.answer=values;
  }else r.answer=n;
  r.hasAttempt=true;drawOptions();drawTimer();return;
 }
 const move=event.target.closest("[data-move]");
 if(move&&q.type==="timeline"){
  const a=[...r.answer],i=Number(move.dataset.pos),j=i+Number(move.dataset.move);
  if(j>=0&&j<a.length){[a[i],a[j]]=[a[j],a[i]];r.answer=a;r.hasAttempt=true;drawOptions();drawTimer()}
 }
});
$("answerOptions").addEventListener("change",event=>{
 const q=question();if(q?.type!=="matching")return;
 const select=event.target.closest("[data-match]");
 if(!select)return;const r=response();if(r.revealed||r.expired)return;
 r.answer={...r.answer,[select.dataset.match]:select.value};r.hasAttempt=true;drawTimer();
});
$("previous").onclick=()=>go(idx-1);
$("next").onclick=()=>go(idx+1);
$("startTimer").onclick=startTimer;
$("checkAnswer").onclick=()=>evaluate(false);
$("retry").onclick=()=>{stop();records[idx]=newResponse(question());$("feedback").classList.add("hidden");render()};
$("revealAction").onclick=()=>{expanded.add(idx);$("revealCard").classList.remove("hidden");$("revealAction").classList.add("hidden")};
$("restart").onclick=()=>{stop();for(const key of Object.keys(records))delete records[key];expanded.clear();go(0)};
$("topicSelect").onchange=v=>{const topic=Number($("topicSelect").value);const n=slides.findIndex(s=>s.topic===topic);if(n>=0)go(n)};
$("fullscreen").onclick=()=>{
 if(document.fullscreenElement)document.exitFullscreen?.();
 else $("frame").requestFullscreen?.();
};
document.addEventListener("keydown",event=>{
 if(event.altKey||event.ctrlKey||event.metaKey)return;
 if(["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;
 if(event.key==="ArrowLeft"){event.preventDefault();go(idx+1)}
 if(event.key==="ArrowRight"){event.preventDefault();go(idx-1)}
});
const values=[{id:0,name:"פתיחה"},...(d.topics||[]).map(x=>({id:x.id,name:x.name})),{id:7,name:"סיכום"}];
$("topicSelect").innerHTML=values.map(x=>"<option value='"+x.id+"'>"+escapeHTML(x.id?x.id===7?"סיום":x.id+". "+x.name:"פתיחה")+"</option>").join("");
const params=new URLSearchParams(location.search),start=Number(params.get("slide")||1);
idx=Number.isInteger(start)&&start>=1&&start<=slides.length?start-1:0;
render();
window.ExcellenceSitePresentation={getSlide:()=>idx+1,getCount:()=>slides.length,goTo:n=>go(n-1),getQuizCount:()=>slides.filter(x=>x.kind==="quiz").length};
})();