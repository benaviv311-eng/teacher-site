(function(){
'use strict';
const E=window.MallGameDayEngine,B=window.MallGameDayBank,U=window.EnglishKahootLive,cfg=window.ENGLISH_KAHOOT_LIVE_CONFIG,$=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),student=params.get('role')==='student',role=student?'student':'host';
document.body.dataset.role=role;$('roleBadge').textContent=role==='host'?'TEACHER':'STUDENT';
$('hostSetup').hidden=student;$('studentSetup').hidden=!student;$('teacherLobby').hidden=student;$('studentLobby').hidden=!student;
$('setupTitle').textContent=student?'Join the game':'Create a live game';$('switchMode').href=student?'mall-game-day.html?v=3':'?role=student&v=3';$('switchMode').textContent=student?'Teacher screen ↗':'Student screen ↗';
$('again').href=student?'?role=student&v=3':'mall-game-day.html?v=3';
const safe=(key,value)=>{try{if(value===undefined)return sessionStorage.getItem(key)||'';sessionStorage.setItem(key,value);}catch{}return '';};
const pid=safe('mallDayPlayerId')||U.id();safe('mallDayPlayerId',pid);
$('room').value=params.get('room')||safe('mallDayRoom');$('name').value=params.get('name')||safe('mallDayName');
let client=null,channel=null,game=null,code='',nick='',s=null,connected=false,pending=false,selection=null,wrong=new Set,flashTimer=null,timeoutId=null,joinTimeout=null,pendingId=null,requestSeq=0,currentHost=null,connectionGeneration=0,lastRoundKey='';
const esc=U.esc,topic=c=>cfg.channelPrefix+'mall-day:'+c;
function send(event,payload){if(!channel||!connected)return Promise.resolve('error');return channel.send({type:'broadcast',event,payload});}
function show(phase){document.body.dataset.phase=phase;for(const x of ['setup','lobby','game','final'])$(x).hidden=x!==(phase==='question'||phase==='reveal'?'game':phase==='finished'?'final':phase);$('hero').hidden=phase==='question'||phase==='reveal'||phase==='finished';}
function status(t,kind=''){$('status').textContent=t;$('status').className='feedback '+kind;}
function conn(t){$('connection').textContent=t;}
function ranks(el,list){el.innerHTML=(list||[]).slice(0,50).map((p,i)=>'<div class="rank '+(p.id===pid?'me':'')+'"><b>#'+(i+1)+'</b><span>'+esc(p.name)+'</span><b>'+p.score+'</b></div>').join('')||'<p class="muted">No players yet.</p>';}
function joinLink(){const u=new URL('mall-game-day.html',location.href);u.searchParams.set('role','student');u.searchParams.set('room',code);u.searchParams.set('v','3');return u.href;}
function reportConnectionError(){connected=false;if(student){show('setup');$('join').disabled=false;conn('Could not connect to the teacher. Check the code and try again.');}else{show('setup');$('create').disabled=false;conn('Connection failed. Please try creating the room again.');}}
function connectRoom(){
 if(!window.supabase){conn('Game connection unavailable. Reload and try again.');return;}
 if(!client)client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);
 const gen=++connectionGeneration;connected=false;currentHost=null;if(channel)client.removeChannel(channel);
 const ch=client.channel(topic(code),{config:{broadcast:{ack:true,self:false},presence:{key:role+'-'+pid},private:false}});channel=ch;
 if(student){
  ch.on('broadcast',{event:'state'},({payload})=>{if(gen===connectionGeneration)receiveState(payload);})
    .on('broadcast',{event:'sync'},({payload})=>{if(gen===connectionGeneration)receiveSync(payload);});
 }else{
  ch.on('presence',{event:'sync'},()=>{if(gen!==connectionGeneration||game.phase!=='lobby'||!ch.presenceState)return;const alive=new Set(Object.values(ch.presenceState()).flat().filter(p=>p.role==='student').map(p=>p.id));let changed=false;for(const id of game.players.keys())if(!alive.has(id)){game.leave(id);changed=true;}if(changed)broadcastState();}).on('broadcast',{event:'join'},({payload})=>{if(gen!==connectionGeneration||!payload)return;const ok=game.join(payload.id,String(payload.name||'').slice(0,24));syncTo(payload.id,ok?'':'This game has already started.');broadcastState();})
    .on('broadcast',{event:'state_request'},({payload})=>{if(gen===connectionGeneration&&payload?.id)syncTo(payload.id,game.players.has(payload.id)?'':'Join again to enter the room.');})
    .on('broadcast',{event:'action'},({payload})=>{if(gen===connectionGeneration)handleAction(payload);});
 }
 ch.subscribe(async result=>{
  if(gen!==connectionGeneration)return;
  if(result==='SUBSCRIBED'){
   connected=true;conn('');
   if(student){await ch.track?.({role:'student',id:pid,name:nick});await send('join',{id:pid,name:nick});clearTimeout(joinTimeout);joinTimeout=setTimeout(()=>{if(!s?.joined){reportConnectionError();}},9000);}
   else{await ch.track?.({role:'host',id:pid});show('lobby');broadcastState();}
  }else if(result==='CHANNEL_ERROR'||result==='TIMED_OUT'){reportConnectionError();}
 });
}
function createRoom(){
 if(student)return;
 const deck=E.buildDeck(B,{questionSeconds:Number($('questionSeconds').value)});
 game=new E.Game(deck);code=U.roomCode();$('code').textContent=code;$('joinLink').href=joinLink();$('qr').replaceChildren();
 if(window.QRCode)new window.QRCode($('qr'),{text:joinLink(),width:155,height:155});else $('qr').textContent='Share the student link';
 $('create').disabled=true;conn('Connecting…');connectRoom();
}
function joinRoom(){
 if(!student)return;code=$('room').value.trim();nick=$('name').value.trim().slice(0,24);
 if(!/^\d{6}$/.test(code)){conn('Enter the six-digit room code.');return;}if(nick.length<2){conn('Enter a nickname of at least 2 characters.');return;}
 safe('mallDayRoom',code);safe('mallDayName',nick);s=null;pending=false;selection=null;wrong.clear();lastRoundKey='';
 $('join').disabled=true;conn('Connecting to the teacher…');connectRoom();
}
function publicState(){return game.snapshot(null);}
function broadcastState(){
 if(!game)return;
 const state=publicState();
 // One common packet for the entire class, with individual scores only on reveal.
 if(game.phase==='reveal')state.results=Object.fromEntries([...game.players.keys()].map(id=>[id,{points:game.points.get(id)||0,selected:game.responses.get(id)?.choice??null,matched:[...(game.responses.get(id)?.matched||[])]}]));
 send('state',{host:pid,state});render(state);
}
function syncTo(id,error='',extra={}){
 if(typeof id!=='string'||id.length>100)return;
 return send('sync',{host:pid,to:id,state:game.snapshot(id),error,...extra});
}
function handleAction(p){
 if(!game||!p||typeof p.id!=='string'||!game.players.has(p.id))return;
 const result=p.type==='answer'?game.answer(p.id,p.index,p.choice):p.type==='match'?game.match(p.id,p.index,p.a,p.b):{ok:false};
 syncTo(p.id,'',{feedback:{...result,requestId:p.requestId,type:p.type,a:p.a,b:p.b}});
 // Host view updates participation without resending a public state on each click.
 renderHostParticipation(publicState());
 if(game.allDone())setTimeout(()=>{if(game?.phase==='question'&&game.allDone()){game.reveal();broadcastState();}},400);
}
function acceptGameMessage(p){if(!p||typeof p.host!=='string'||!p.state)return false;if(currentHost&&currentHost!==p.host)return false;return true;}
function receiveState(p){
 if(!acceptGameMessage(p)||!currentHost||!s?.joined)return;
 const n=p.state;
 if(s.phase==='finished'&&n.phase!=='finished')return;if(s.index>n.index&&n.phase!=='lobby')return;if(s.index===n.index&&s.phase==='reveal'&&n.phase==='question')return;
 const same=s.index===n.index, own=n.results?.[pid];
 n.joined=true;n.selected=same?s.selected:null;n.matched=same?s.matched:[];n.myPoints=own?.points||0;n.score=(n.leaderboard||[]).find(x=>x.id===pid)?.score||0;
 if(own){n.selected=own.selected;n.matched=own.matched;}
 const changed=!same||s.phase!==n.phase;if(changed){pending=false;selection=null;wrong.clear();clearTimeout(timeoutId);}
 render(n,changed);
}
function receiveSync(p){
 if(p?.to!==pid||!acceptGameMessage(p))return;
 if(p.error){
  clearTimeout(joinTimeout);$('join').disabled=false;show('setup');conn(p.error);return;
 }
 currentHost=p.host;clearTimeout(joinTimeout);$('join').disabled=false;
 const n=p.state;if(!n.joined)return;
 if(s&&((s.phase==='finished'&&n.phase!=='finished')||n.index<s.index||(n.index===s.index&&s.phase==='reveal'&&n.phase==='question')))return;
 const f=p.feedback,changed=!s||s.index!==n.index||s.phase!==n.phase;
 if(changed){pending=false;selection=null;wrong.clear();clearTimeout(timeoutId);}
 if(f&&f.requestId===pendingId){pending=false;clearTimeout(timeoutId);pendingId=null;selection=null;
  if(n.phase==='question'&&f.type==='match'&&f.ok&&!f.correct){wrong=new Set([f.a,f.b]);clearTimeout(flashTimer);flashTimer=setTimeout(()=>{wrong.clear();renderBoard(s);},650);}
  render(n,changed);
  if(n.phase==='question'){if(f.type==='match'){if(f.ok&&!f.correct)status('Try again — '+(n.matched.length/2)+' / 15','error');else status((n.matched.length/2)+' / 15 pairs'+(n.matched.length===30?' — Great work!':''),'success');}
   else if(n.selected!==null)status('Answer sent ✓','success');else status('Time is up.');}
 }else render(n,changed);
}
const explanations={
 translation:{title:'Translation · תרגום',text:'מזהים את המשמעות המדויקת של מילה או ביטוי. למשל: receipt = קבלה; refund = החזר כספי. שימו לב להבדל ביניהם.'},
 match:{title:'Opposites · הפכים',text:'הפכים עוזרים לזכור מילים בזוגות: tight ↔ loose, in stock ↔ out of stock. התאמה נכונה חשובה יותר מניחוש מהיר.'},
 sentence:{title:'Complete the Sentence · השלמת משפט',text:'משתמשים ברמזים במשפט כדי להבין מה חסר. אם המוצר לא עובד ורוצים את הכסף חזרה, הביטוי הוא get a refund.'},
 semantic:{title:'Odd One Out · שדה סמנטי',text:'מחפשים מה משותף לשלוש מילים. לדוגמה, affordable, overpriced, bargain קשורות למחיר; crowded קשורה לעומס אנשים.'}
};
function renderReview(n){
 const el=$('roundReview'),r=n.roundSummary;el.hidden=!r;if(!r)return;
 const info=explanations[r.kind],rows=r.review.map(v=>'<li><b>'+esc(v.prompt)+'</b><div dir="auto">'+esc(v.correct)+'</div>'+(v.explanation&&v.explanation!==v.correct?'<small dir="auto">'+esc(v.explanation)+'</small>':'')+'<small> · '+v.correctCount+' / '+v.possible+' correct</small></li>').join('');
 el.innerHTML='<h3>'+esc(info.title)+'</h3><p dir="rtl">'+esc(info.text)+'</p><details'+(!student?' open':'')+'><summary>Review answers · '+r.questions+' question'+(r.questions===1?'':'s')+'</summary><ol>'+rows+'</ol></details><p class="muted">'+(student?'Waiting for the teacher to continue.':'Explain the results, then start the next game.')+'</p>';
}
function renderHostParticipation(n){$('participation').textContent=n.question?.kind==='match'?n.submitted+' / '+n.count+' completed all pairs':n.submitted+' / '+n.count+' answered';}
function remaining(n,field='endsAt'){return student?E.remainingTime(n,field,performance.now()-(n.receivedAt??performance.now())):Math.max(0,Number(n[field])-Date.now());}
function render(n,changed=true){
 if(!n)return;if(student)n.receivedAt=performance.now();s=n;
 show(n.phase);
 if(n.phase==='lobby'){
  if(student){$('hello').textContent='Hi, '+nick+'! Room '+code;}
  else{$('count').textContent=String(n.count);ranks($('players'),n.leaderboard);$('start').disabled=!connected||n.count===0;}
  return;
 }
 if(n.phase==='finished'){
  $('round').textContent='Final results';const top=(n.leaderboard||[]).slice(0,3);$('podium').innerHTML=top.map((p,i)=>'<div class="pod"><div class="medal">'+['🥇','🥈','🥉'][i]+'</div>'+esc(p.name)+'<br>'+p.score+' pts</div>').join('');ranks($('finalRanks'),n.leaderboard);$('finalScore').textContent=student?'Your score: '+n.score+' points':'';return;
 }
 const q=n.question;if(!q)return;
 $('round').textContent=n.round;$('counter').textContent='Round '+({translation:1,match:2,sentence:3,semantic:4}[q.kind])+' of 4 · '+(n.index+1)+' / '+n.total;
 $('ownScore').textContent=student?n.score+' pts':'Room '+code;
 $('timerRow').hidden=n.phase!=='question';$('prompt').textContent=q.prompt;
 $('controls').hidden=student;$('reveal').hidden=n.phase!=='question';$('next').hidden=n.phase!=='reveal';$('skip').hidden=student||n.phase!=='reveal'||q.kind!=='translation';
 $('next').textContent=n.roundSummary?(n.index===n.total-1?'Final results':'Next game'):'Next now';renderReview(n);$('autoNext').hidden=n.phase!=='reveal'||!n.advanceAt;ranks($('leaderboard'),n.leaderboard);if(!student)renderHostParticipation(n);
 renderBoard(n);drawTimer();
 if(n.phase==='reveal'){
  if(student){
   if(q.kind==='match')status('Your result: '+(n.matched.length/2)+' / 15 · +'+n.myPoints+' points','success');
   else status((n.selected===null?'Time is up.':q.options[n.selected]===q.correct?'Correct!':'Not this time.')+' Answer: '+q.correct+' · +'+n.myPoints+' points'+(q.explanation?' · '+q.explanation:''),q.options[n.selected]===q.correct?'success':'');
  }else status(q.kind==='match'?'15 correct pairs. Scores include matching accuracy and completion speed.':'Correct answer: '+q.correct+(q.explanation?' · '+q.explanation:''),'success');
 }else if(changed){
  status(q.kind==='match'?(student?'Tap two opposite words. '+(n.matched.length/2)+' / 15 pairs':'Students are matching 15 pairs on their own devices.'):student?n.selected!==null?'Answer sent ✓':'Choose one answer.':'Students answer on their devices.');
 }
}
function renderBoard(n){
 if(!n||!n.question)return;const q=n.question,el=$('board'),reveal=n.phase==='reveal';el.replaceChildren();el.classList.toggle('match-board',q.kind==='match');
 if(q.kind==='match'){
  if(reveal){el.classList.remove('match-board');const words=new Map(q.cards.map(c=>[c.id,c.word]));for(const p of q.pairs||[]){const div=document.createElement('div');div.className='word-card';div.textContent=words.get(p[0])+' ↔ '+words.get(p[1]);el.append(div);}return;}
  const matched=new Set(n.matched||[]);for(const c of q.cards){
   if(student&&matched.has(c.id))continue;
   const b=document.createElement(student?'button':'div');b.className='word-card'+(selection===c.id?' active':'')+(wrong.has(c.id)?' error':'');b.textContent=c.word;b.dataset.card=c.id;if(student){b.type='button';b.disabled=pending||remaining(n)<=0;b.onclick=()=>selectCard(c.id);}el.append(b);
  }return;
 }
 q.options.forEach((word,i)=>{
  const b=document.createElement(student&&!reveal?'button':'div');b.className='choice c'+i+(reveal&&word===q.correct?' correct':reveal?' wrong':'')+(student&&n.selected===i?' selected':'');
  const mark=document.createElement('span');mark.className='shape';mark.setAttribute('aria-hidden','true');mark.textContent=['▲','◆','●','■'][i];const t=document.createElement('span');t.textContent=word;t.dir='auto';b.append(mark,t);
  if(student&&!reveal){b.type='button';b.disabled=pending||n.selected!==null||remaining(n)<=0;b.onclick=()=>submit('answer',{choice:i});}
  if(!student&&reveal&&Array.isArray(n.distribution)){const c=document.createElement('small');c.textContent=' · '+n.distribution[i];b.append(c);}el.append(b);
 });
}
function submit(type,fields){
 if(!student||pending||!s||s.phase!=='question'||remaining(s)<=0)return;
 pending=true;pendingId=pid+'-'+(++requestSeq);renderBoard(s);const idx=s.index;
 send('action',{id:pid,index:idx,type,requestId:pendingId,...fields}).then(res=>{if(res!=='ok'&&pending&&s?.index===idx)send('state_request',{id:pid});});
 clearTimeout(timeoutId);timeoutId=setTimeout(()=>{if(s?.index===idx&&pending){pending=false;pendingId=null;selection=null;send('state_request',{id:pid});renderBoard(s);status('Connection slow — try again or wait for the teacher.');}},4000);
}
function selectCard(id){if(pending||wrong.size||!s||remaining(s)<=0)return;if(selection===id){selection=null;renderBoard(s);return;}if(!selection){selection=id;renderBoard(s);return;}submit('match',{a:selection,b:id});}
function drawTimer(){
 if(!s||!s.question)return;
 if(s.phase==='reveal'){$('autoNext').hidden=!s.advanceAt;if(s.advanceAt)$('autoNext').textContent='Next question in '+Math.ceil(remaining(s,'advanceAt')/1000)+'s';if(!student&&game?.tick())broadcastState();return;}
 if(s.phase!=='question')return;const ms=remaining(s);$('timer').textContent=Math.ceil(ms/1000);$('timeBar').style.width=(100*ms/(s.question.seconds*1000))+'%';
 if(ms<=0){if(!student&&game?.tick()){broadcastState();}else if(student){for(const x of $('board').querySelectorAll('button'))x.disabled=true;if(!pending&&s.selected===null&&s.matched.length!==30)status('Time is up!');}}
}
setInterval(drawTimer,150);
$('create').onclick=createRoom;$('join').onclick=joinRoom;$('name').addEventListener('keydown',e=>{if(e.key==='Enter')joinRoom();});$('room').addEventListener('keydown',e=>{if(e.key==='Enter')$('name').focus();});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(joinLink());$('copy').textContent='Copied ✓';}catch{$('joinLink').focus();}};
$('start').onclick=()=>{if(game?.start())broadcastState();};$('reveal').onclick=()=>{if(game?.reveal())broadcastState();};$('next').onclick=()=>{if(game?.next())broadcastState();};
$('skip').onclick=()=>{if(game?.phase==='reveal'){const i=game.deck.findIndex(q=>q.kind==='match');if(i>game.index){game.begin(i);broadcastState();}}};
$('end').onclick=()=>{if(game){game.finish();broadcastState();}};
$('fullscreen').hidden=student||!document.documentElement.requestFullscreen;
$('fullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();};
show('setup');
if(student&&params.get('autojoin')==='1'&&/^\d{6}$/.test($('room').value)&&$('name').value.trim().length>=2)joinRoom();
})();
