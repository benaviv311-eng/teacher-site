(function(){
"use strict";
const U=window.ExcellenceLive,$=U.$,lesson=window.EXCELLENCE_TODAY_LESSON;
if(!U.client||!lesson||!Array.isArray(lesson.screens)){document.body.insertAdjacentHTML("afterbegin","<p role='alert'>לא ניתן לטעון את מערכת השיעור</p>");return}
const slides=lesson.screens;
const hostId=sessionStorage.getItem("excellenceHostId")||U.id();sessionStorage.setItem("excellenceHostId",hostId);
let code="",ch=null,phase="connecting",index=-1,endsAt=0,timer=null,players={},scores={},answers={},points={},ledger={},connected=false,attempt=0,matchRightCache={};
let current=()=>slides[index]||null,question=()=>current()?.question||null;
const el=(id,v)=>{if(v!==undefined)$(id).textContent=String(v);return $(id)};
function link(page){const u=new URL(page,location.href);u.searchParams.set("room",code);return u.href}
function send(event,p){return U.send(ch,event,p)}
function status(text){el("netStatus",text)}
function leaderboard(){return U.scoreboard(players,scores)}
function renderPeople(){
 const list=Object.entries(players);
 el("playerCount",list.length);el("responseCount",Object.keys(answers).length);
 $("playerList").innerHTML=list.length?list.map(([id,x])=>"<div class='item'><span>"+U.esc(x.name)+"</span><strong>"+(scores[id]||0)+"</strong></div>").join(""):"<p class='muted small'>התלמידים יופיעו כאן לאחר שיצטרפו.</p>";
 $("leaderboard").innerHTML=leaderboard().slice(0,12).map((p,i)=>"<div class='rank'><span>"+(i+1)+". "+U.esc(p.name)+"</span><b>"+p.score+"</b></div>").join("")||"<p class='muted small'>הניקוד יופיע אחרי המשחק הראשון.</p>";
}
function syncPresence(){
 if(!ch)return;const states=ch.presenceState(),seen={};
 Object.values(states).flat().forEach(p=>{if(p.role==="student"&&p.playerId&&typeof p.name==="string")seen[p.playerId]={name:U.safeName(p.name)}});
 players={...players,...seen};
 for(const k of Object.keys(players)){if(!seen[k]&&phase==="lobby")delete players[k];if(!Number.isFinite(scores[k]))scores[k]=0}
 renderPeople();
 if(phase==="question")send("progress",{room:code,index,answered:Object.keys(answers).length,total:Object.keys(players).length});
}
function getPublicQuestion(q){
 const safe=U.publicQuestion(q);
 if(q.type==="matching"){
  if(!matchRightCache[q.id]){
    const shuffled=q.pairs.map(p=>({id:U.id(),text:p.right,original:p.id})).sort(()=>Math.random()-.5);
    matchRightCache[q.id]=shuffled;
  }
  safe.pairs.right=matchRightCache[q.id].map(x=>({id:x.id,text:x.text}));
 }
 return safe;
}
function makePublicSlide(){
 const s=current();if(!s)return null;
 return {index,total:slides.length,stage:s.stage,title:s.title,text:s.student,takeaway:s.takeaway||"",discussion:s.discussion||"",topic:s.topic||0,topicTitle:s.topicTitle||"",kind:s.kind,minute:s.targetMinute,question:s.question?getPublicQuestion(s.question):null};
}
function distFor(q){
 if(!q)return[];const n=(q.parts||q.choices||[]).length,dist=Array(n).fill(0);
 Object.values(answers).forEach(a=>{if(Number.isInteger(a.choice)&&a.choice>=0&&a.choice<n)dist[a.choice]++;if(Array.isArray(a.choice))a.choice.forEach(i=>{if(i>=0&&i<n)dist[i]++})});
 return dist;
}
function currentState(){
 const q=question();
 return {room:code,phase,index,slide:makePublicSlide(),endsAt:phase==="question"?endsAt:0,answered:Object.keys(answers).length,total:Object.keys(players).length,result:phase==="reveal"&&q?{correct:q.answer,answerText:U.answerText(q),explanation:q.explanation,distribution:distFor(q),leaderboard:leaderboard(),points}:null,leaderboard:phase==="finished"?leaderboard():null};
}
function pushState(){send("state",currentState())}
function clearClock(){if(timer){clearInterval(timer);timer=null}}
function resetQuestion(){clearClock();endsAt=0;answers={};points={};}
function setPhase(v){phase=v;render();pushState()}
function navTo(i){
 if(i<0||i>=slides.length)return;
 resetQuestion();index=i;phase="slide";render();pushState();
}
function makeRoom(){
 clearClock();if(ch){U.client.removeChannel(ch);ch=null}
 code=U.roomCode();phase="connecting";index=-1;players={};scores={};answers={};points={};ledger={};matchRightCache={};connected=false;
 el("roomCode",code);el("studentLink",link("sports-excellence-live-student.html"));el("slideLink",link("sports-excellence-live-projector.html"));
 $("slidesOpen").href=link("sports-excellence-live-projector.html");
 $("copyStudent").disabled=false;$("copySlides").disabled=false;
 $("qr").innerHTML="";
 if(window.QRCode)new QRCode($("qr"),{text:link("sports-excellence-live-student.html"),width:155,height:155,correctLevel:QRCode.CorrectLevel.M});
 else $("qr").innerHTML="<a href='"+U.esc(link("sports-excellence-live-student.html"))+"'>קישור לתלמידים</a>";
 const my=++attempt;
 ch=U.channelFor(code,"host-"+hostId);
 ch.on("broadcast",{event:"answer"},({payload})=>receiveAnswer(payload))
   .on("broadcast",{event:"join"},()=>pushState())
   .on("broadcast",{event:"state_request"},()=>pushState())
   .on("presence",{event:"sync"},syncPresence)
   .subscribe(async(st)=>{
     if(my!==attempt)return;
     if(st==="SUBSCRIBED"){
       connected=true;status("מחובר · חדר פעיל");await ch.track({role:"host",hostId,room:code});
       phase="lobby";render();pushState()
     }else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"||st==="CLOSED"){connected=false;status("בעיית חיבור לחדר · בדקו אינטרנט או פתחו חדר חדש");render()}
   });
 status("מתחבר לחדר...");render()
}
function startQuestion(){
 const q=question();if(!q||phase!=="slide"||!connected)return;
 resetQuestion();phase="question";endsAt=Date.now()+q.timeSeconds*1000;render();pushState();
 timer=setInterval(()=>{
  const left=Math.max(0,Math.ceil((endsAt-Date.now())/1000));
  el("countdown",left);
  if(left<=0){clearClock();reveal()}
 },160);
}
function receiveAnswer(p){
 const q=question();
 if(!connected||phase!=="question"||!q||!p||p.room!==code||p.questionId!==q.id||!players[p.playerId]||Object.hasOwn(answers,p.playerId)||Date.now()>endsAt+350)return;
 let answer=p.choice;
 if(q.type==="matching"){
  const publicRight=matchRightCache[q.id]||[];
  if(!answer||typeof answer!=="object"||Array.isArray(answer))return;
  const normalized={};
  for(const [left,rightToken] of Object.entries(answer)){
    const match=publicRight.find(x=>x.id===rightToken);
    if(!match)return;
    normalized[left]=match.original;
  }
  answer=normalized;
 }
 if(!U.validateAnswer(q,answer))return;
 answers[p.playerId]={choice:answer,received:Date.now()};
 el("responseCount",Object.keys(answers).length);
 send("progress",{room:code,index,answered:Object.keys(answers).length,total:Object.keys(players).length});
 renderPeople();
}
function reveal(){
 if(phase!=="question")return;clearClock();phase="reveal";const q=question();
 const prior=ledger[q.id]||{};
 for(const [id,old] of Object.entries(prior))scores[id]=(scores[id]||0)-old;
 points={};const newLedger={};
 for(const [id,a] of Object.entries(answers)){
  let gain=0;
  if(q.scored){const accuracy=U.accuracy(q,a.choice),speed=Math.min(1,Math.max(0,(endsAt-a.received)/(q.timeSeconds*1000)));gain=Math.round(accuracy*(500+500*speed))}
  scores[id]=(scores[id]||0)+gain;points[id]=gain;newLedger[id]=gain;
 }
 ledger[q.id]=newLedger;
 render();pushState();
}
function finish(){clearClock();phase="finished";render();pushState()}
function render(){
 el("roomCode",code||"------");
 el("slideCount",index<0?"התחלת שיעור":(index+1)+" / "+slides.length);el("lessonPace",index<0?"":("דקה מומלצת "+current().targetMinute+" מתוך 50 · "+(current().topicTitle||"")) );
 $("prev").disabled=!connected||index<=0;
 $("next").disabled=!connected||index>=slides.length-1;
 $("startQuestion").disabled=!connected||phase!=="slide"||!question();
 $("reveal").disabled=!connected||phase!=="question";
 $("finish").disabled=!connected||index<0;
 $("newRoom").disabled=false;
 $("slidePane").classList.toggle("hidden",index<0);
 $("waitingPane").classList.toggle("hidden",index>=0);
 $("lobbyPane").classList.toggle("hidden",index>=0);
 $("quizActions").classList.toggle("hidden",!question());
 $("resultPane").classList.toggle("hidden",phase!=="reveal");
 if(index<0){el("waitingTitle",phase==="connecting"?"מתחבר לחדר":"החדר פתוח — אפשר להתחיל");return}
 const s=current(),q=question();
 el("slidePhase",s.stage);el("slideTitle",s.title);
 $("slideText").innerHTML=U.format(s.student);
 $("takeawayTeacher").textContent=s.takeaway||"";
 $("discussionTeacher").textContent=s.discussion||"";
 $("teacherTakeawayBox").classList.toggle("hidden",!s.takeaway);
 $("teacherDiscussionBox").classList.toggle("hidden",!s.discussion);
 $("teacherNotes").textContent=s.teacher||"";
 $("questionDetails").classList.toggle("hidden",!q);
 if(q){
  $("questionPreview").textContent=q.prompt;
  el("questionType",q.type+" · "+q.timeSeconds+" שניות");
  $("answersPreview").innerHTML=U.displayOptions(U.publicQuestion(q));
  el("countdown",phase==="question"?Math.max(0,Math.ceil((endsAt-Date.now())/1000)):q.timeSeconds);
  el("responseCount",Object.keys(answers).length);
  if(phase==="reveal"){
   $("resultText").innerHTML="<strong>התשובה:</strong> "+U.esc(U.answerText(q))+"<p>"+U.esc(q.explanation)+"</p>";
   $("distribution").innerHTML=U.chart(distFor(q),q);
  }
 }
 renderPeople();
 el("teacherStage",phase==="slide"?"הסבר / המתנה להפעלת משחק":phase==="question"?"התלמידים עונים":phase==="reveal"?"חשיפת תשובות וניקוד":phase==="finished"?"סיום השיעור":"המתנה");
}
$("newRoom").onclick=()=>{if(confirm("לפתוח חדר חדש? החדר הקודם והניקוד שלו לא יישמרו."))makeRoom()};
$("startLesson").onclick=()=>{if(phase==="lobby")navTo(0)};
$("prev").onclick=()=>navTo(index-1);$("next").onclick=()=>navTo(index+1);
$("nextGame").onclick=()=>{const i=slides.findIndex((s,j)=>j>index&&s.question);if(i>=0)navTo(i)};
$("startQuestion").onclick=startQuestion;$("reveal").onclick=reveal;$("finish").onclick=finish;
$("copyStudent").onclick=()=>navigator.clipboard.writeText(link("sports-excellence-live-student.html")).then(()=>status("קישור התלמידים הועתק")).catch(()=>prompt("העתיקו את הקישור",link("sports-excellence-live-student.html")));
$("copySlides").onclick=()=>navigator.clipboard.writeText(link("sports-excellence-live-projector.html")).then(()=>status("קישור המצגת הועתק")).catch(()=>prompt("העתיקו את הקישור",link("sports-excellence-live-projector.html")));
window.addEventListener("keydown",e=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(e.key==="ArrowLeft")navTo(index+1);if(e.key==="ArrowRight")navTo(index-1)});
window.ExcellenceTeacherTest={getState:()=>currentState(),goTo:navTo,startQuestion,reveal,getScores:()=>scores,getRoom:()=>code};
makeRoom();
})();