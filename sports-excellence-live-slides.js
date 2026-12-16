(function(){
"use strict";
const U=window.ExcellenceLive,$=U.$;
if(!U.client){$("connectStatus").textContent="החיבור לשרת לא נטען";return}
let channel=null,room="",lastState=null,timer=null;
function stop(){if(timer){clearInterval(timer);timer=null}}
function show(id){["setup","lobby","slide","question","reveal","finished"].forEach(v=>$(v).classList.toggle("hidden",v!==id))}
function send(event,payload){return U.send(channel,event,payload)}
function renderLobbyQR(){
 $("lobbyRoomCode").textContent=room||"------";
 const u=new URL("sports-excellence-live-student.html",location.href);u.searchParams.set("room",room);
 $("lobbyQr").innerHTML="";
 if(window.QRCode)new QRCode($("lobbyQr"),{text:u.href,width:154,height:154});
 else $("lobbyQr").innerHTML="<a href='"+U.esc(u.href)+"'>הצטרפו מכאן</a>";
}
function leaders(rows,el){
 $(el).innerHTML=(rows||[]).slice(0,10).map((v,i)=>"<div class='rank'><span>"+(i+1)+". "+U.esc(v.name)+"</span><b>"+v.score+"</b></div>").join("");
}
function options(q,correct){
 if(q.type==="matching"){
   return "<div class='matchgrid'><div class='list'>"+q.pairs.left.map(x=>"<div class='matchleft'>"+U.esc(x.text)+"</div>").join("")+"</div><div class='list'>"+q.pairs.right.map(x=>"<div class='matchleft'>"+U.esc(x.text)+"</div>").join("")+"</div></div>";
 }
 if(q.type==="timeline"){
   return "<div class='reorder'>"+q.items.map(x=>"<div class='item'>"+U.esc(x.text)+"</div>").join("")+"</div>";
 }
 return "<div class='opts'>"+U.choices(q).map((x,i)=>{
 const good=correct!=null&&(Array.isArray(correct)?correct.includes(i):correct===i);
 return "<div class='opt"+(good?" correct":"")+"'><span class='letter'>"+U.letters[i]+"</span>"+U.esc(x)+"</div>";
 }).join("")+"</div>";
}
function countdown(t){
 stop();
 const draw=()=>{$("timer").textContent=Math.max(0,Math.ceil((t-Date.now())/1000))};
 draw();if(t>Date.now())timer=setInterval(draw,200);
}
function render(st){
 if(!st||st.room!==room)return;
 lastState=st;$("roomBadge").textContent="חדר "+room;
 const s=st.slide;
 if(st.phase==="lobby"||!s){stop();show("lobby");renderLobbyQR();return}
 if(st.phase==="finished"){stop();show("finished");leaders(st.leaderboard,"finalLeaders");return}
 $("stageTitle").textContent=s.stage+" · מסך "+(st.index+1)+" מתוך "+(s.total||35);
 if(st.phase==="slide"){
   stop();show("slide");$("slideTitle").textContent=s.title;$("slideText").innerHTML=U.format(s.text);
   $("takeawayText").textContent=s.takeaway||"";
   $("discussionText").textContent=s.discussion||"";
   $("takeawayBlock").classList.toggle("hidden",!s.takeaway);
   $("discussionBlock").classList.toggle("hidden",!s.discussion);
   return;
 }
 if(st.phase==="question"){
  const q=s.question;if(!q)return;
  show("question");$("qPrompt").textContent=q.prompt;$("qType").textContent=q.type;
  $("qOptions").innerHTML=options(q,null);$("answered").textContent=st.answered||0;$("total").textContent=st.total||0;
  countdown(st.endsAt);return;
 }
 if(st.phase==="reveal"){
  stop();show("reveal");const r=st.result||{},q=s.question;
  $("revealQuestion").textContent=q.prompt;
  $("revealOptions").innerHTML=options(q,r.correct);
  $("answerText").textContent=r.answerText||"";
  $("explanation").textContent=r.explanation||"";
  $("distribution").innerHTML=U.chart(r.distribution||[],q);
  leaders(r.leaderboard,"leaders");
 }
}
function connect(){
 room=$("roomInput").value.trim();
 if(!/^\d{6}$/.test(room)){$("connectStatus").textContent="יש להקליד קוד בן 6 ספרות";return}
 if(channel)U.client.removeChannel(channel);
 channel=U.channelFor(room,"screen-"+U.id());
 channel.on("broadcast",{event:"state"},({payload})=>render(payload))
   .on("broadcast",{event:"progress"},({payload})=>{if(lastState?.phase==="question"&&payload?.room===room&&payload.index===lastState.index){$("answered").textContent=payload.answered||0;$("total").textContent=payload.total||0}})
   .subscribe(async st=>{
     if(st==="SUBSCRIBED"){await channel.track({role:"display",room});show("lobby");$("roomBadge").textContent="חדר "+room;renderLobbyQR();send("state_request",{room})}
     else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"||st==="CLOSED"){show("setup");$("connectStatus").textContent="לא ניתן להתחבר. ודאו שהחדר פתוח והאינטרנט פעיל."}
   });
 $("connectStatus").textContent="מתחבר...";
}
$("connectBtn").onclick=connect;
$("roomInput").addEventListener("keydown",e=>{if(e.key==="Enter")connect()});
const params=new URLSearchParams(location.search),roomParam=params.get("room")||"";
if(/^\d{6}$/.test(roomParam)){$("roomInput").value=roomParam;connect()}
})();