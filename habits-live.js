(() => {
'use strict';
const $=id=>document.getElementById(id), host=document.body.dataset.role==='host';
const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n;};
const show=(x,on)=>$(x).hidden=!on;
const status=(s='',bad=false)=>{const n=$('status');n.textContent=s;n.className='notice'+(bad?' error':'');};
const cfg=window.ENGLISH_KAHOOT_LIVE_CONFIG;
if(!cfg||!window.supabase){status('החיבור למשחק לא נטען. רעננו ונסו שוב.',true);return;}
const sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);
const roomTopic=code=>'habits-live-v3:'+code;
const $timer=id=>$(id).textContent='';
const add=(p,...children)=>p.append(...children);
const goal='אחרי ש־___, אני אעשה ___. אם אתקע, במקום ___ אעשה ___.';
const pad=s=>String(s).padStart(2,'0');
function tick(id,ends,total=1){
 const ms=Math.max(0,ends-Date.now()),seconds=Math.ceil(ms/1000),bar=$(id==='hostTimer'?'hostTimeBar':'guestTimeBar');
 $(id).textContent=ends?pad(Math.floor(seconds/60))+':'+pad(seconds%60):'';
 if(bar){bar.hidden=!ends;bar.style.width=Math.min(100,100*ms/(total*1000))+'%';}
}
function board(box,list){
 box.append(el('h3','דירוג'));
 if(!list.length){box.append(el('p','אין עדיין ניקוד.'));return;}
 const ol=el('ol',null,'ranks');
 list.slice(0,10).forEach(row=>ol.append(el('li',row.name+' · '+row.points+' נק׳')));
 box.append(ol);
}
function options(box,q,activate,selected=null,correct=null){
 const list=el('div',null,'answers');
 q.a.forEach((v,i)=>{
  const b=el(activate?'button':'div',null,'choice a'+i+(selected===i?' selected':'')+(correct===null?'':correct===i?' correct':' faded'));
  const symbol=el('span',['▲','◆','●','■'][i],'choice-mark');symbol.setAttribute('aria-hidden','true');
  add(b,symbol,el('span',v,'choice-text'));
  if(activate){b.type='button';b.disabled=selected!==null;b.onclick=()=>activate(i);}
  list.append(b);
 });
 box.append(list);
}
function podium(box,list,id){
 const stage=el('div',null,'podium');
 [1,0,2].forEach((rank)=>{
  const p=list[rank],card=el('div',null,'podium-slot place-'+rank);
  if(p)add(card,el('div',['🥇','🥈','🥉'][rank],'medal'),el('strong',p.name),el('span',p.points+' נק׳'));
  stage.append(card);
 });
 box.append(stage);board(box,list);
 if(id){const me=list.findIndex(x=>x.id===id);if(me>=0)box.append(el('p','המקום שלך: '+(me+1)+' · '+list[me].points+' נק׳','personal-score'));}
}
function revealPanel(box,q,result,list,{guestId,project}={}){
 const personal=guestId?result.responses[guestId]:undefined;
 if(guestId&&!project)box.append(el('h2',personal?personal.choice===result.correct?'✓ נכון!':'✗ הפעם לא':'לא נשלחה תשובה לשאלה הזאת','result-title'));
 else box.append(el('h2','חשיפת התשובה','result-title'));
 add(box,el('p',q.q,'prompt'));
 options(box,q,null,personal?.choice??null,result.correct);
 box.append(el('p',result.explanation,'explanation'));
 if(guestId&&!project)box.append(el('p','+'+(personal?.points??0)+' נק׳ בשאלה','personal-score'));
 const dist=el('div',null,'distribution');
 result.distribution.forEach((n,i)=>dist.append(el('div',['▲','◆','●','■'][i]+' '+n,'dist a'+i)));
 box.append(dist);board(box,list);
}
function channelFor(code,key){return sb.channel(roomTopic(code),{config:{broadcast:{ack:true,self:false},presence:{key}}});}
function publish(c,event,payload){if(!c)return Promise.resolve('error');return c.send({type:'broadcast',event,payload});}
function listen(c,event,fn){c.on('broadcast',{event},({payload})=>fn(payload));}
function guestLink(code,screen=false){
 const u=new URL('habits-live-player.html',location.href);u.searchParams.set('room',code);u.searchParams.set('game','v3');
 if(screen)u.searchParams.set('view','screen');
 return u.href;
}
if(host)runHost();else runGuest();

function runHost(){
 const B=globalThis.HabitsBank;
 if(!B){status('בנק השאלות לא נטען. רעננו את הדף.',true);return;}
 let ch,room='',ready=false,state='idle',groups=[],gi=0,qi=0,seq=0,endAt=0,timer=null,expiry=null,early=null,keyVisible=false,title='',result=null,lastBuild=null;
 const hostId=window.EnglishKahootLive.id(), players=new Map(), answers=new Map();
 const list=()=>[...players.values()].filter(p=>p.connected);
 const ranking=()=>[...players.values()].filter(p=>p.played||p.connected).sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name,'he')).map(({id,name,points})=>({id,name,points}));
 const group=()=>groups[gi];
 const question=()=>group()?.items[qi];
 const total=()=>groups.reduce((n,g)=>n+g.items.length,0);
 const index=()=>groups.slice(0,gi).reduce((n,g)=>n+g.items.length,0)+qi+1;
 function clearTimers(){clearInterval(timer);clearTimeout(expiry);clearTimeout(early);timer=expiry=early=null;}
 function filter(container,items){
  for(const [value,label] of items){
   const l=el('label'),b=el('input');b.type='checkbox';b.value=value;add(l,b,document.createTextNode(' '+label));$(container).append(l);
  }
 }
 filter('roundFilters',B.rounds.map(r=>[r.id,r.label]));filter('typeFilters',Object.entries(B.types));
 for(const r of B.rounds){const item=el('option',r.label);item.value=r.id;$('topicFilter').append(item);}
 const checks=id=>[...$(id).querySelectorAll('input:checked')].map(e=>e.value);
 for(const [id,area] of [['allRounds','roundFilters'],['allTypes','typeFilters']])$(id).onclick=()=>$(area).querySelectorAll('input').forEach(b=>b.checked=true);
 function matchSettings(q){
  const d=$('difficulty').value;
  return !d||d==='mixed'||(q.t<=20?'easy':q.t>=28?'hard':'medium')===d;
 }
 function configure(xs){
  const time=Number($('paceOverride').value)||0,limit=Number($('questionLimit').value)||0;
  const good=xs.filter(matchSettings), selected=limit&&good.length>limit?balance(good,limit):good;
  return time?selected.map(q=>({...q,t:time})):selected;
 }
 function balance(xs,n){
  const stacks=B.rounds.map(r=>xs.filter(q=>q.round===r.id&&q.id!==40));
  const final=xs.find(q=>q.id===40), out=[];
  while(out.length<n-(final?1:0)&&stacks.some(x=>x.length)){
   for(const stack of stacks)if(out.length<n-(final?1:0)&&stack.length)out.push(stack.shift());
  }
  if(final)out.push(final);return out.sort((a,b)=>a.id-b.id);
 }
 function toBuilder(end=false){
  clearTimers();const old=ch;ch=null;if(old)sb.removeChannel(old);state='idle';ready=false;room='';players.clear();answers.clear();show('builder',true);show('lobby',false);show('hostGame',false);
  status(end?'המשחק נסגר.':'');$('autoBuild').focus();
 }
 function showPlayers(){
  const n=$('playerList');n.replaceChildren();list().forEach(p=>n.append(el('li',p.name)));
  $('playersCount').textContent=list().length;
  $('startGame').disabled=!ready||list().length===0;
 }
 function sync(current){
  if(ch!==current)return;
  const online=new Set();
  for(const p of Object.values(current.presenceState()).flat()){
   if(p.role!=='student'||typeof p.id!=='string'||!p.id||typeof p.name!=='string'||p.name.trim().length<2)continue;
   const old=players.get(p.id);
   players.set(p.id,{id:p.id,name:p.name.trim().slice(0,20),connected:true,points:old?.points||0,played:old?.played||false});online.add(p.id);
  }
  for(const p of players.values())if(!online.has(p.id))p.connected=false;
  showPlayers();sendState();
 }
 function data(){
  const base={room,phase:state,seq,pin:room,round:group()?.label||'',roundNumber:gi+1,roundTotal:groups.length,index:index(),total:total(),count:list().length};
  if(state==='active')return {...base,question:B.publicQuestion(question()),endsAt:endAt};
  if(state==='reveal')return {...base,question:B.publicQuestion(question()),result,leaderboard:ranking()};
  if(state==='finished')return {...base,leaderboard:ranking()};
  return base;
 }
 function sendState(){return publish(ch,'state',data());}
 function startRoom(mode,selected,prepared=false){
  if(!selected.length){status('בחרו לפחות נושא אחד וסוג שאלה אחד שיש ביניהם התאמה.',true);return;}
  groups=B.arrange(selected);
  gi=0;qi=0;seq=0;result=null;players.clear();answers.clear();ready=false;
  lastBuild={mode,selected,prepared};
  title=prepared?'משחק מוכן':mode==='core'?'מסלול קצר':mode==='full'?'מסלול מלא':'בחירה ידנית';
  room=window.EnglishKahootLive.roomCode();state='lobby';
  $('summary').textContent=title+' · '+total()+' שאלות · '+groups.length+' סבבים';
  $('pin').textContent=room;
  $('joinLink').href=guestLink(room);$('projectLink').href=$('projectLive').href=guestLink(room,true);
  $('qr').replaceChildren();
  if(window.QRCode)new window.QRCode($('qr'),{text:$('joinLink').href,width:160,height:160});
  else $('qr').textContent='קוד ה־QR לא נטען. אפשר להשתמש בקישור או בקוד.';
  show('builder',false);show('hostGame',false);show('lobby',true);showPlayers();
  status('מתחבר לחדר…');
  const current=ch=channelFor(room,'host-'+hostId);
  current.on('presence',{event:'sync'},()=>sync(current));
  listen(current,'request',()=>{if(ch===current)sendState();});
  listen(current,'answer',p=>{if(ch===current)receive(p);});
  current.subscribe(async s=>{
   if(ch!==current)return;
   if(s==='SUBSCRIBED'){
    const tracked=await current.track({role:'host',id:hostId});
    if(ch!==current)return;
    ready=tracked==='ok';status(ready?'החדר פתוח. אפשר לשתף את הקוד.':'החדר לא נפתח. חזרו למחולל ונסו שוב.',!ready);
    showPlayers();sendState();
   }else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED'){ready=false;showPlayers();status('החיבור לחדר נקטע. אפשר לחזור למחולל ולפתוח חדר חדש.',true);}
  });
 }
 $('autoBuild').onclick=()=>{
  const mode=$('route').value,topic=Number($('topicFilter').value);
  startRoom(mode,configure(B.select(mode).filter(q=>!topic||q.round===topic)));
 };
 $('manualBuild').onclick=()=>startRoom('manual',configure(B.select('manual',checks('roundFilters').map(Number),checks('typeFilters'))));
 $('newRoom').onclick=()=>{if(!lastBuild)return;const next=lastBuild;toBuilder();startRoom(next.mode,next.selected,next.prepared);};
 $('backToBuilder').onclick=()=>toBuilder();$('backAfter').onclick=()=>toBuilder();
 $('copyLink').onclick=async()=>{try{await navigator.clipboard.writeText($('joinLink').href);status('קישור התלמידים הועתק.');}catch{status('אפשר להעתיק את כתובת קישור התלמידים מתפריט הדפדפן.');}};
 $('startGame').onclick=()=>{if(state!=='lobby'||!ready||!list().length)return;status('');show('lobby',false);show('hostGame',true);openQuestion();};
 $('hostKey').onclick=()=>{keyVisible=!keyVisible;render();};
 $('revealNow').onclick=()=>reveal();
 $('nextRound').onclick=()=>{
  if(state!=='reveal')return;
  if(qi+1<group().items.length){qi++;openQuestion();}
  else if(gi+1<groups.length){gi++;qi=0;openQuestion();}
  else finish();
 };
 $('end').onclick=()=>{if(confirm('לסיים את המשחק ולהציג דירוג סופי?')){if(state==='active')recordQuestion();finish();}};
 function openQuestion(){
  clearTimers();state='active';answers.clear();result=null;seq++;keyVisible=false;endAt=Date.now()+question().t*1000;
  for(const p of list())p.played=true;
  render();sendState();timer=setInterval(()=>tick('hostTimer',endAt,question().t),150);
  expiry=setTimeout(reveal,question().t*1000+350);
 }
 function receive(p){
  const q=question(), id=p?.id;
  if(state!=='active'||p?.seq!==seq||p?.qid!==q.id||!players.get(id)?.connected||answers.has(id)||!Number.isInteger(p.choice)||p.choice<0||p.choice>=q.a.length||Date.now()>endAt+300)return;
  answers.set(id,{choice:p.choice,remaining:endAt-Date.now()});players.get(id).played=true;
  $('answerCount').textContent=answers.size+' תשובות התקבלו';
  publish(ch,'answer_ok',{room,id,seq});
  const online=list(), current=seq;
  if(online.length&&online.every(w=>answers.has(w.id))&&!early)early=setTimeout(()=>{if(current===seq)reveal();},350);
 }
 function recordQuestion(){
  if(result)return;
  const q=question(),distribution=q.a.map(()=>0),responses=Object.create(null),points=Object.create(null);let correctCount=0;
  for(const [id,a] of answers){
   const correct=a.choice===q.c,point=B.score(correct,a.remaining,q.t*1000);
   distribution[a.choice]++;if(correct)correctCount++;players.get(id).points+=point;
   responses[id]={choice:a.choice,points:point};points[id]=point;
  }
  result={correct:q.c,explanation:q.e,distribution,responses,points,correctCount,answered:answers.size};
 }
 function reveal(){
  if(state!=='active')return;clearTimers();recordQuestion();state='reveal';endAt=0;seq++;render();sendState();
 }
 function finish(){clearTimers();state='finished';endAt=0;seq++;render();sendState();}
 function render(){
  const box=$('hostContent');box.replaceChildren();
  $('hostMeta').textContent=state==='finished'?'סיכום המשחק':group().label+' · סבב '+(gi+1)+'/'+groups.length+' · שאלה '+index()+' מתוך '+total();
  tick('hostTimer',state==='active'?endAt:0,question()?.t);
  show('hostKey',state==='active');show('revealNow',state==='active');show('end',state==='active'||state==='reveal');
  show('nextRound',state==='reveal');show('backAfter',state==='finished');show('newRoom',state==='finished');
  if(state==='active'){
   const q=question();add(box,el('small','שאלה '+index()+' מתוך '+total()),el('h2',q.q,'prompt'));options(box,q);
   const count=el('p',answers.size+' תשובות התקבלו');count.id='answerCount';box.append(count);
   $('hostKey').textContent=keyVisible?'הסתר תשובה למורה':'הצג תשובה למורה';$('hostKey').setAttribute('aria-expanded',keyVisible);
   if(keyVisible){const card=el('div',null,'teacher-key');add(card,el('b','למורה בלבד: '+q.a[q.c]),el('p',q.e));box.append(card);}
  }else if(state==='reveal'){
   $('nextRound').textContent=qi+1<group().items.length?'השאלה הבאה':gi+1<groups.length?'השאלה הבאה · סבב חדש':'סיים והצג דירוג';
   revealPanel(box,B.publicQuestion(question()),result,ranking());
  }else if(state==='finished'){
   add(box,el('h2','המשחק הסתיים'),el('p','עכשיו בונים הרגל אחד: '+goal));podium(box,ranking());
  }
 }
 if(new URLSearchParams(location.search).get('builder')==='1')show('builder',true);
 else startRoom('full',B.select('full'),true);
}

function runGuest(){
 const params=new URLSearchParams(location.search),screen=params.get('view')==='screen';
 let ch,room='',name='',current=null,connected=false,wait=null,sending=false;
 const id=sessionStorage.getItem('habitsLivePlayerId')||window.EnglishKahootLive.id();sessionStorage.setItem('habitsLivePlayerId',id);
 const localAnswers=new Map();
 if(screen){$('guestRole').textContent='מסך הקרנה · בלי תשובות לפני הסקירה';show('nameWrap',false);}
 $('roomInput').value=(params.get('room')||'').replace(/\D/g,'').slice(0,6);
 if(!screen)$('playerName').value=sessionStorage.getItem('habitsLivePlayerName')||'';
 $('joinForm').onsubmit=e=>{e.preventDefault();connect();};
 function reset(message){
  const old=ch;ch=null;if(old)sb.removeChannel(old);connected=false;clearTimeout(wait);show('joinForm',true);show('guestGame',false);status(message,true);
 }
 function connect(){
  room=$('roomInput').value.trim();name=$('playerName').value.trim();
  if(!/^\d{6}$/.test(room)||(!screen&&name.length<2)){status('נדרש קוד בן 6 ספרות ושם של שתי אותיות לפחות.',true);return;}
  if(!screen)sessionStorage.setItem('habitsLivePlayerName',name);
  if(ch)sb.removeChannel(ch);current=null;localAnswers.clear();sending=false;connected=false;clearTimeout(wait);
  status('מתחבר לחדר…');
  const c=ch=channelFor(room,(screen?'screen-':'student-')+id);
  listen(c,'state',p=>{
   if(ch!==c||p?.room!==room||(current&&p.seq<current.seq))return;
   clearTimeout(wait);if(!current||current.seq!==p.seq)sending=false;
   current=p;connected=true;status('');show('joinForm',false);show('guestGame',true);render();
  });
  listen(c,'answer_ok',p=>{if(ch===c&&p?.room===room&&p.id===id&&p.seq===current?.seq)status('התשובה התקבלה.');});
  c.subscribe(async s=>{
   if(ch!==c)return;
   if(s==='SUBSCRIBED'){
    if(!screen){const outcome=await c.track({role:'student',id,name});if(ch!==c)return;if(outcome!=='ok'){reset('לא הצלחנו להצטרף לחדר. נסו שוב.');return;}}
    publish(c,'request',{room});
    for(const ms of [500,1500,3200])setTimeout(()=>{if(ch===c&&!connected)publish(c,'request',{room});},ms);
    clearTimeout(wait);wait=setTimeout(()=>{if(ch===c&&!connected)reset('לא נמצא חדר פעיל עם הקוד הזה. בדקו מול המורה.');},7500);
   }else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED'){reset('החיבור נקטע. בדקו את הקוד או נסו שוב.');}
  });
 }
 async function choose(choice){
  if(!current||current.phase!=='active'||sending||Date.now()>current.endsAt||localAnswers.has(current.seq))return;
  const seq=current.seq;sending=true;localAnswers.set(seq,choice);render();
  const result=await publish(ch,'answer',{room,id,seq,qid:current.question.id,choice});
  if(current?.seq!==seq)return;
  sending=false;
  if(result!=='ok'){localAnswers.delete(seq);render();status('התשובה לא נשלחה. אפשר לנסות שוב אם נשאר זמן.',true);}
 }
 function render(){
  const p=current,box=$('guestContent');if(!p)return;
  box.replaceChildren();$('guestMeta').textContent=p.phase==='lobby'?'קוד '+room:p.phase==='finished'?'תוצאות סופיות':p.round+' · שאלה '+p.index+' מתוך '+p.total;
  tick('guestTimer',p.phase==='active'?p.endsAt:0,p.question?.t);
  if(p.phase==='lobby'){add(box,el('h2','מחכים שהמורה יתחיל'),el('p',p.count+' משתתפים מחוברים'));return;}
  if(p.phase==='active'){
   add(box,el('small','שאלה '+p.index+' מתוך '+p.total),el('h2',p.question.q,'prompt'));
   options(box,p.question,screen?null:choose,localAnswers.get(p.seq)??null);
   if(localAnswers.has(p.seq))box.append(el('p','הבחירה ננעלה. התשובה תיחשף בסיום השאלה.'));
  }else if(p.phase==='reveal'){
   revealPanel(box,p.question,p.result,p.leaderboard||[],{guestId:screen?undefined:id,project:screen});
   box.append(el('p','מחכים שהמורה יעביר לשאלה הבאה.'));
  }else if(p.phase==='finished'){
   add(box,el('h2','המשחק הסתיים'),el('p','עכשיו בונים הרגל אחד: '+goal));podium(box,p.leaderboard||[],screen?null:id);
  }
 }
 setInterval(()=>{if(current?.phase==='active')tick('guestTimer',current.endsAt,current.question?.t);},150);
 if(screen&&$('roomInput').value)connect();
}
})();
