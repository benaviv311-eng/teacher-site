(function(){
"use strict";
const U=window.ExcellenceLive,$=U.$;
if(!U.client){$("joinError").textContent="ספריית החיבור לא נטענה. בדקו חיבור לרשת.";return}
let channel=null,code="",playerId=sessionStorage.getItem("gogginsQuizStudentId")||U.id(),name="",lastState=null,choice=null,sent=false,activeKey="",timerId=null,questionPublic=null;
sessionStorage.setItem("gogginsQuizStudentId",playerId);
function show(id){["join","waiting","content","question","reveal","finished"].forEach(x=>$(x).classList.toggle("hidden",id!==x))}
function msg(t){$("joinError").textContent=t;$("joinError").classList.toggle("hidden",!t)}
function broadcast(event,p){return U.send(channel,event,p)}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function renderLeader(rows,target){
 $(target).innerHTML=(rows||[]).slice(0,12).map((p,i)=>"<div class='rank'><span>"+(i+1)+". "+U.esc(p.name)+(p.id===playerId?" 👤":"")+"</span><b>"+p.score+"</b></div>").join("")||"<p class='muted'>אין עדיין ניקוד.</p>";
}
function applyState(st){
 if(!st||st.room!==code)return;
 lastState=st;
 $("roomLabel").textContent="חדר "+code;
 const s=st.slide;
 if(st.phase==="lobby"||st.phase==="connecting"){stopTimer();show("waiting");$("waitMessage").textContent="הצטרפת לחדר. המורה יתחיל את משחק גוגינס.";return}
 if(st.phase==="finished"){stopTimer();show("finished");renderLeader(st.leaderboard,"finalLeaders");return}
 if(!s){stopTimer();show("waiting");return}
 if(st.phase==="slide"){stopTimer();show("content");$("contentStage").textContent=s.stage;$("contentTitle").textContent=s.title;$("contentText").innerHTML=U.format(s.text);
 $("studentTakeaway").textContent=s.takeaway||"";
 $("studentDiscussion").textContent=s.discussion||"";
 $("studentTakeawayBox").classList.toggle("hidden",!s.takeaway);
 $("studentDiscussionBox").classList.toggle("hidden",!s.discussion);return}
 if(st.phase==="question"){
  const q=s.question;if(!q)return;
  const key=q.id+"|"+st.endsAt;
  if(activeKey!==key){activeKey=key;sent=false;choice=q.type==="timeline"?q.items.map(x=>x.id):q.type==="matching"?{}:q.type==="best_two"?[]:null}
  questionPublic=q;show("question");$("qStage").textContent=s.stage;$("qPrompt").textContent=q.prompt;$("qType").textContent=({
    true_false:"נכון / לא נכון",single_choice:"אמריקאית",best_two:"שתי תשובות",fill_blank:"השלמת משפט",spot_error:"מצא את הטעות",timeline:"סידור אירועים",matching:"התאמת זוגות",decision:"מה היית עושה?"
  }[q.type]||q.type);
  paintAnswers();
  $("qStatus").textContent=sent?"התשובה נשלחה ✓":"בחרו תשובה ושלחו לפני סיום הזמן";
  if(sent){$("submit").disabled=true}else $("submit").disabled=false;
  runTimer(st.endsAt);return;
 }
 if(st.phase==="reveal"){
  stopTimer();show("reveal");const q=s.question,r=st.result||{};
  $("revealPrompt").textContent=q?.prompt||s.title;
  $("correctAnswer").textContent=r.answerText||"";
  $("revealExplain").textContent=r.explanation||"";
  const pts=(r.points||{})[playerId]||0;
  $("personalPoints").textContent=q?.scored?"+"+pts+" נקודות":"דילמה ללא ניקוד";
  renderLeader(r.leaderboard,"revealLeaders");return;
 }
}
function runTimer(endsAt){
 stopTimer();const draw=()=>{
  const left=Math.max(0,Math.ceil((endsAt-Date.now())/1000));
  $("remaining").textContent=left;
  if(left<=0){
    stopTimer();$("submit").disabled=true;
    $("qStatus").textContent=sent?"התשובה נשלחה. מחכים לחשיפה.":"הזמן הסתיים. מחכים להסבר של המורה.";
  }
 };
 draw();if(Date.now()<endsAt)timerId=setInterval(draw,200);
}
function selectedIndex(i){return Array.isArray(choice)?choice.includes(i):choice===i}
function paintAnswers(){
 const q=questionPublic;if(!q)return;
 const box=$("answers");
 if(q.type==="timeline"){
  box.innerHTML="<div class='reorder'>"+choice.map((id,i)=>{const v=q.items.find(x=>x.id===id);return "<div class='item'><span>"+(i+1)+". "+U.esc(v?.text||id)+"</span><div class='row'><button type='button' class='choice-reorder' data-dir='-1' data-pos='"+i+"' "+(i===0?"disabled":"")+">↑</button><button type='button' class='choice-reorder' data-dir='1' data-pos='"+i+"' "+(i===choice.length-1?"disabled":"")+">↓</button></div></div>"}).join("")+"</div>";
 }else if(q.type==="matching"){
  box.innerHTML="<div class='matchgrid'>"+q.pairs.left.map(l=>"<div class='matchleft'>"+U.esc(l.text)+"</div><div class='matchright'><select data-match='"+U.esc(l.id)+"'><option value=''>בחרו התאמה</option>"+q.pairs.right.map(r=>"<option value='"+U.esc(r.id)+"' "+(choice[l.id]===r.id?"selected":"")+">"+U.esc(r.text)+"</option>").join("")+"</select></div>").join("")+"</div>";
 }else{
  const rows=U.choices(q);
  box.innerHTML="<div class='opts'>"+rows.map((a,i)=>"<button class='opt"+(selectedIndex(i)?" selected":"")+"' type='button' data-i='"+i+"' aria-pressed='"+selectedIndex(i)+"' "+(sent?"disabled":"")+"><span class='letter'>"+U.letters[i]+"</span><span>"+U.esc(a)+"</span></button>").join("")+"</div>";
 }
 $("submit").disabled=sent||Date.now()>=lastState.endsAt;
}
$("answers").addEventListener("click",e=>{
 if(sent||!questionPublic||!lastState||Date.now()>=lastState.endsAt)return;
 const opt=e.target.closest("[data-i]");
 if(opt){
  const i=Number(opt.dataset.i);
  if(questionPublic.type==="best_two"){
   const a=Array.isArray(choice)?[...choice]:[];
   if(a.includes(i))choice=a.filter(x=>x!==i);
   else if(a.length<2)choice=[...a,i];
  }else choice=i;paintAnswers();return;
 }
 const bt=e.target.closest("[data-dir]");
 if(bt&&Array.isArray(choice)){
  const p=Number(bt.dataset.pos),v=p+Number(bt.dataset.dir);
  if(v>=0&&v<choice.length){const a=[...choice];[a[p],a[v]]=[a[v],a[p]];choice=a;paintAnswers()}
 }
});
$("answers").addEventListener("change",e=>{
 if(sent||!questionPublic||Date.now()>=lastState.endsAt)return;
 const select=e.target.closest("[data-match]");
 if(select){choice={...choice,[select.dataset.match]:select.value};}
});
$("submit").onclick=()=>{
 const q=questionPublic;if(!q||sent||!lastState||lastState.phase!=="question"||Date.now()>=lastState.endsAt)return;
 if(!U.validateAnswer(q,choice)){
  $("qStatus").textContent=q.type==="best_two"?"בחרו בדיוק שתי תשובות":q.type==="matching"?"התאימו את כל הזוגות, כל פירוש פעם אחת":q.type==="timeline"?"סדרו את כל האירועים":"בחרו תשובה";return;
 }
 sent=true;$("submit").disabled=true;$("qStatus").textContent="התשובה נשלחה ✓";
 broadcast("answer",{room:code,playerId,questionId:q.id,choice});
};
function connect(){
 const input=$("roomInput").value.trim(),nm=U.safeName($("nameInput").value);
 if(!/^\d{6}$/.test(input)){msg("יש להזין קוד חדר בן שש ספרות.");return}
 if(nm.length<2){msg("יש להזין שם בן שתי אותיות לפחות.");return}
 code=input;name=nm;msg("");
 sessionStorage.setItem("gogginsQuizStudentName",name);
 if(channel)U.client.removeChannel(channel);
 channel=U.channelFor(code,"student-"+playerId);
 channel.on("broadcast",{event:"state"},({payload})=>applyState(payload))
   .subscribe(async status=>{
     if(status==="SUBSCRIBED"){
       await channel.track({role:"student",playerId,name,room:code});
       show("waiting");$("roomLabel").textContent="חדר "+code;$("waitMessage").textContent="מחובר. מחכים למורה...";
       broadcast("join",{room:code,playerId});broadcast("state_request",{room:code,playerId});
     }else if(status==="CHANNEL_ERROR"||status==="TIMED_OUT"||status==="CLOSED"){
       show("join");msg("לא הצלחנו להתחבר לחדר. בדקו קוד וחיבור אינטרנט.");
     }
   });
 show("waiting");$("waitMessage").textContent="מתחבר לחדר...";
}
$("joinBtn").onclick=connect;
$("nameInput").addEventListener("keydown",e=>{if(e.key==="Enter")connect()});
const params=new URLSearchParams(location.search);
$("roomInput").value=params.get("room")||"";
$("nameInput").value=sessionStorage.getItem("gogginsQuizStudentName")||"";
})();