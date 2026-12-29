(function(){
'use strict';
const E=window.MallGameDayEngine,B=window.AdvertisingKahootBank,U=window.EnglishKahootLive,cfg=window.ENGLISH_KAHOOT_LIVE_CONFIG,$=id=>document.getElementById(id);
for(const r of B.rounds)E.names[r.id]=r.label;
class QuizGame extends E.Game{reveal(){const ok=super.reveal();if(ok&&this.advanceAt)this.advanceAt=this.clock()+6500;return ok;}}
const params=new URLSearchParams(location.search),student=params.get('role')==='student',role=student?'student':'host';
document.body.dataset.role=role;$('roleBadge').textContent=student?'תלמיד':'מורה';
$('hostSetup').hidden=student;$('studentSetup').hidden=!student;$('teacherLobby').hidden=student;$('studentLobby').hidden=!student;
$('setupTitle').textContent=student?'הצטרפות למשחק':'פתיחת משחק חי';$('switchMode').href=student?'advertising-kahoot.html':'?role=student';$('switchMode').textContent=student?'מסך מורה ↗':'מסך תלמיד ↗';
$('again').href=student?'?role=student':'advertising-kahoot.html';
const safe=(key,value)=>{try{if(value===undefined)return sessionStorage.getItem(key)||'';sessionStorage.setItem(key,value);}catch{}return '';};
const pid=safe('adQuizPlayerId')||U.id();safe('adQuizPlayerId',pid);
$('room').value=params.get('room')||safe('adQuizRoom');$('name').value=params.get('name')||safe('adQuizName');
let client=null,channel=null,game=null,code='',nick='',s=null,connected=false,pending=false,timeoutId=null,joinTimeout=null,pendingId=null,requestSeq=0,currentHost=null,connectionGeneration=0;
const esc=U.esc,topic=c=>cfg.channelPrefix+'advertising-v1:'+c;
function send(event,payload){if(!channel||!connected)return Promise.resolve('error');return channel.send({type:'broadcast',event,payload});}
function show(phase){document.body.dataset.phase=phase;for(const x of ['setup','lobby','game','final'])$(x).hidden=x!==(phase==='question'||phase==='reveal'?'game':phase==='finished'?'final':phase);$('hero').hidden=['question','reveal','finished'].includes(phase);}
function status(t,kind=''){$('status').textContent=t;$('status').className='feedback '+kind;}
function conn(t){$('connection').textContent=t;}
function ranks(el,list){el.innerHTML=(list||[]).slice(0,50).map((p,i)=>'<div class="rank '+(p.id===pid?'me':'')+'"><b>#'+(i+1)+'</b><span>'+esc(p.name)+'</span><b>'+p.score+'</b></div>').join('')||'<p class="muted">עדיין אין תלמידים.</p>';}
function joinLink(){const u=new URL('advertising-kahoot.html',location.href);u.searchParams.set('role','student');u.searchParams.set('room',code);return u.href;}
function reportConnectionError(){connected=false;show('setup');$(student?'join':'create').disabled=false;conn(student?'לא הצלחנו להתחבר למורה. בדקו את הקוד ונסו שוב.':'החיבור נכשל. נסו לפתוח חדר שוב.');}
function connectRoom(){
 if(!window.supabase){conn('החיבור למשחק אינו זמין. רעננו את העמוד ונסו שוב.');$(student?'join':'create').disabled=false;return;}
 if(!client)client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);
 const gen=++connectionGeneration;connected=false;currentHost=null;if(channel)client.removeChannel(channel);
 const ch=client.channel(topic(code),{config:{broadcast:{ack:true,self:false},presence:{key:role+'-'+pid},private:false}});channel=ch;
 if(student){
  ch.on('broadcast',{event:'state'},({payload})=>{if(gen===connectionGeneration)receiveState(payload);})
    .on('broadcast',{event:'sync'},({payload})=>{if(gen===connectionGeneration)receiveSync(payload);});
 }else{
  ch.on('presence',{event:'sync'},()=>{if(gen!==connectionGeneration||game.phase!=='lobby'||!ch.presenceState)return;const alive=new Set(Object.values(ch.presenceState()).flat().filter(p=>p.role==='student').map(p=>p.id));let changed=false;for(const id of game.players.keys())if(!alive.has(id)){game.leave(id);changed=true;}if(changed)broadcastState();})
    .on('broadcast',{event:'join'},({payload})=>{if(gen!==connectionGeneration||!payload)return;const ok=game.join(payload.id,String(payload.name||'').slice(0,24));syncTo(payload.id,ok?'':'המשחק כבר התחיל.');broadcastState();})
    .on('broadcast',{event:'state_request'},({payload})=>{if(gen===connectionGeneration&&payload?.id)syncTo(payload.id,game.players.has(payload.id)?'':'יש להצטרף לחדר מחדש.');})
    .on('broadcast',{event:'action'},({payload})=>{if(gen===connectionGeneration)handleAction(payload);});
 }
 ch.subscribe(async result=>{
  if(gen!==connectionGeneration)return;
  if(result==='SUBSCRIBED'){
   connected=true;conn('');
   if(student){await ch.track?.({role:'student',id:pid,name:nick});clearTimeout(joinTimeout);joinTimeout=setTimeout(()=>{if(!s?.joined)reportConnectionError();},10000);await send('join',{id:pid,name:nick});}
   else{await ch.track?.({role:'host',id:pid});show('lobby');broadcastState();}
  }else if(result==='CHANNEL_ERROR'||result==='TIMED_OUT')reportConnectionError();
 });
}
function createRoom(){
 if(student)return;
 game=new QuizGame(B.buildDeck({limit:Number($('questionLimit').value),seconds:Number($('questionSeconds').value)}));code=U.roomCode();$('code').textContent=code;$('joinLink').href=joinLink();$('qr').replaceChildren();
 if(window.QRCode)new window.QRCode($('qr'),{text:joinLink(),width:155,height:155});else $('qr').textContent='שתפו את הקישור לתלמידים';
 $('create').disabled=true;conn('מתחבר…');connectRoom();
}
function joinRoom(){
 if(!student)return;code=$('room').value.trim();nick=$('name').value.trim().slice(0,24);
 if(!/^\d{6}$/.test(code)){conn('יש להזין קוד חדר בן שש ספרות.');return;}if(nick.length<2){conn('יש להזין שם או כינוי באורך שני תווים לפחות.');return;}
 safe('adQuizRoom',code);safe('adQuizName',nick);s=null;pending=false;
 $('join').disabled=true;conn('מתחבר למורה…');connectRoom();
}
function publicState(){return game.snapshot(null);}
function broadcastState(){
 if(!game)return;const state=publicState();
 if(game.phase==='reveal')state.results=Object.fromEntries([...game.players.keys()].map(id=>[id,{points:game.points.get(id)||0,selected:game.responses.get(id)?.choice??null}]));
 send('state',{host:pid,state});render(state);
}
function syncTo(id,error='',extra={}){if(typeof id!=='string'||id.length>100)return;return send('sync',{host:pid,to:id,state:game.snapshot(id),error,...extra});}
function handleAction(p){
 if(!game||!p||typeof p.id!=='string'||!game.players.has(p.id))return;
 const result=p.type==='answer'?game.answer(p.id,p.index,p.choice):{ok:false};
 syncTo(p.id,'',{feedback:{...result,requestId:p.requestId}});renderHostParticipation(publicState());
 // Preserve the teacher's full timer even after all players answer.
}
function acceptGameMessage(p){return !!(p&&typeof p.host==='string'&&p.state&&(!currentHost||currentHost===p.host));}
function isStale(n){return s&&((s.phase==='finished'&&n.phase!=='finished')||n.index<s.index||(n.index===s.index&&s.phase==='reveal'&&n.phase==='question'));}
function receiveState(p){
 if(!acceptGameMessage(p)||!currentHost||!s?.joined)return;const n=p.state;if(isStale(n))return;
 const same=s.index===n.index,own=n.results?.[pid];
 n.joined=true;n.selected=own?own.selected:same?s.selected:null;n.myPoints=own?.points||0;n.score=(n.leaderboard||[]).find(x=>x.id===pid)?.score||0;
 const changed=!same||s.phase!==n.phase;if(changed){pending=false;clearTimeout(timeoutId);}render(n,changed);
}
function receiveSync(p){
 if(p?.to!==pid||!acceptGameMessage(p))return;
 if(p.error){clearTimeout(joinTimeout);$('join').disabled=false;show('setup');conn(p.error);return;}
 currentHost=p.host;clearTimeout(joinTimeout);$('join').disabled=false;
 const n=p.state;if(!n.joined||isStale(n))return;
 const changed=!s||s.index!==n.index||s.phase!==n.phase;if(changed){pending=false;clearTimeout(timeoutId);}
 if(p.feedback?.requestId===pendingId){pending=false;clearTimeout(timeoutId);pendingId=null;render(n,changed);if(n.phase==='question')status(n.selected!==null?'התשובה נקלטה ✓':'התשובה לא נקלטה. אפשר לנסות שוב אם נותר זמן.',n.selected!==null?'success':'error');}
 else render(n,changed);
}
function renderHostParticipation(n){$('participation').textContent=n.submitted+' / '+n.count+' ענו';}
function remaining(n,field='endsAt'){return student?E.remainingTime(n,field,performance.now()-(n.receivedAt??performance.now())):Math.max(0,Number(n[field])-Date.now());}
function renderReview(n){
 const el=$('roundReview'),r=n.roundSummary;el.hidden=!r;if(!r)return;
 const info=B.rounds.find(x=>x.id===r.kind),rows=r.review.map(v=>'<li><b>'+esc(v.prompt)+'</b><div>'+esc(v.correct)+'</div><small>'+esc(v.explanation)+' · '+v.correctCount+' / '+v.possible+' נכונות</small></li>').join('');
 el.innerHTML='<h3>סיכום: '+esc(info.label)+'</h3><p>'+esc(info.summary)+'</p><details'+(!student?' open':'')+'><summary>בדיקת תשובות · '+r.questions+' שאלות</summary><ol>'+rows+'</ol></details><p class="muted">'+(student?'ממתינים להמשך מהמורה.':'הסבירו את הסבב לפני המעבר.')+'</p>';
}
function render(n,changed=true){
 if(!n)return;if(student)n.receivedAt=performance.now();s=n;show(n.phase);
 if(n.phase==='lobby'){
  if(student)$('hello').textContent='שלום '+nick+'! חדר '+code;
  else{$('count').textContent=String(n.count);ranks($('players'),n.leaderboard);$('start').disabled=!connected||n.count===0;}
  return;
 }
 if(n.phase==='finished'){
  $('round').textContent='תוצאות סופיות';const top=(n.leaderboard||[]).slice(0,3);
  $('podium').innerHTML=top.map((p,i)=>'<div class="pod"><div class="medal">'+['🥇','🥈','🥉'][i]+'</div>'+esc(p.name)+'<br>'+p.score+' נק׳</div>').join('');
  ranks($('finalRanks'),n.leaderboard);$('finalScore').textContent=student?'הניקוד שלך: '+n.score+' נקודות':'';return;
 }
 const q=n.question;if(!q)return;
 $('round').textContent=B.rounds.find(r=>r.id===q.kind)?.label||'';$('counter').textContent='סבב '+(B.rounds.findIndex(r=>r.id===q.kind)+1)+' מתוך 5 · שאלה '+(n.index+1)+' / '+n.total;$('ownScore').textContent=student?n.score+' נק׳':'חדר '+code;
 $('timerRow').hidden=n.phase!=='question';$('prompt').textContent=q.prompt;
 $('controls').hidden=student;$('reveal').hidden=n.phase!=='question';$('next').hidden=n.phase!=='reveal';$('next').textContent=n.roundSummary?(n.index===n.total-1?'תוצאות סופיות':'לסבב הבא'):'הבא עכשיו';
 renderReview(n);$('autoNext').hidden=n.phase!=='reveal'||!n.advanceAt;ranks($('leaderboard'),n.leaderboard);if(!student)renderHostParticipation(n);
 renderBoard(n);drawTimer();
 if(n.phase==='reveal'){
  const correct=student&&q.options[n.selected]===q.correct;
  status(student?(n.selected===null?'לא נשלחה תשובה.':correct?'נכון!':'לא הפעם.')+' · '+n.myPoints+' נק׳ · '+q.explanation:'תשובה נכונה: '+q.correct+' · '+q.explanation,correct||!student?'success':'');
 }else if(changed)status(student?n.selected!==null?'התשובה נקלטה ✓':'בחרו תשובה אחת.':'התלמידים עונים במכשירים שלהם.');
}
function renderBoard(n){
 if(!n?.question)return;const q=n.question,el=$('board'),reveal=n.phase==='reveal';el.replaceChildren();
 q.options.forEach((word,i)=>{
  const b=document.createElement(student&&!reveal?'button':'div');b.className='choice c'+i+(reveal&&word===q.correct?' correct':reveal?' wrong':'')+(student&&n.selected===i?' selected':'');
  const mark=document.createElement('span');mark.className='shape';mark.setAttribute('aria-hidden','true');mark.textContent=['▲','◆','●','■'][i];const t=document.createElement('span');t.textContent=word;t.dir='auto';b.append(mark,t);
  if(student&&!reveal){b.type='button';b.disabled=pending||n.selected!==null||remaining(n)<=0;b.onclick=()=>submit(i);}
  if(!student&&reveal&&Array.isArray(n.distribution)){const c=document.createElement('small');c.textContent=' · '+n.distribution[i];b.append(c);}el.append(b);
 });
}
function submit(choice){
 if(!student||pending||!s||s.phase!=='question'||remaining(s)<=0)return;
 pending=true;pendingId=pid+'-'+(++requestSeq);renderBoard(s);const idx=s.index;
 send('action',{id:pid,index:idx,type:'answer',requestId:pendingId,choice}).then(res=>{if(res!=='ok'&&pending&&s?.index===idx)send('state_request',{id:pid});});
 clearTimeout(timeoutId);timeoutId=setTimeout(()=>{if(s?.index===idx&&pending){pending=false;pendingId=null;send('state_request',{id:pid});renderBoard(s);status('החיבור איטי. נסו שוב או המתינו למורה.');}},4000);
}
function drawTimer(){
 if(!s?.question)return;
 if(s.phase==='reveal'){$('autoNext').hidden=!s.advanceAt;if(s.advanceAt)$('autoNext').textContent='השאלה הבאה בעוד '+Math.ceil(remaining(s,'advanceAt')/1000)+' שניות';if(!student&&game?.tick())broadcastState();return;}
 if(s.phase!=='question')return;const ms=remaining(s);$('timer').textContent=Math.ceil(ms/1000);$('timeBar').style.width=(100*ms/(s.question.seconds*1000))+'%';
 if(ms<=0){if(!student&&game?.tick())broadcastState();else if(student){for(const x of $('board').querySelectorAll('button'))x.disabled=true;if(!pending&&s.selected===null)status('הזמן נגמר!');}}
}
setInterval(drawTimer,150);
$('create').onclick=createRoom;$('join').onclick=joinRoom;$('name').addEventListener('keydown',e=>{if(e.key==='Enter')joinRoom();});$('room').addEventListener('keydown',e=>{if(e.key==='Enter')$('name').focus();});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(joinLink());$('copy').textContent='הועתק ✓';}catch{$('joinLink').focus();}};
$('start').onclick=()=>{if(game?.start())broadcastState();};$('reveal').onclick=()=>{if(game?.reveal())broadcastState();};$('next').onclick=()=>{if(game?.next())broadcastState();};$('end').onclick=()=>{if(game){game.finish();broadcastState();}};
$('fullscreen').hidden=student||!document.documentElement.requestFullscreen;$('fullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();};
show('setup');
})();
