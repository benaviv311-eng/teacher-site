(() => {
'use strict';
const $=id=>document.getElementById(id), host=document.body.dataset.role==='host';
const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n;};
const show=(x,on)=>$(x).hidden=!on;
const status=(s='',bad=false)=>{const n=$('status');n.textContent=s;n.className='notice'+(bad?' error':'');};
const cfg=window.ENGLISH_KAHOOT_LIVE_CONFIG;
if(!cfg||!window.supabase){status('החיבור למשחק לא נטען. רעננו ונסו שוב.',true);return;}
const sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);
const roomTopic=code=>'habits-live-v1:'+code;
const $timer=id=>$(id).textContent='';
const add=(p,...children)=>p.append(...children);
const goal='אחרי ש־___, אני אעשה ___. אם אתקע, במקום ___ אעשה ___.';
const pad=s=>String(s).padStart(2,'0');
function tick(id,ends){
 const seconds=Math.max(0,Math.ceil((ends-Date.now())/1000));
 $(id).textContent=ends?pad(Math.floor(seconds/60))+':'+pad(seconds%60):'';
}
function board(box,list){
 box.append(el('h3','דירוג'));
 if(!list.length){box.append(el('p','אין עדיין ניקוד.'));return;}
 const ol=el('ol',null,'ranks');
 list.slice(0,10).forEach(row=>ol.append(el('li',row.name+' · '+row.points+' נק׳')));
 box.append(ol);
}
function review(box,rows,list){
 const content=el('div',null,'review');
 for(const row of rows){
  const item=el('article');add(item,el('b',row.q),el('p','תשובה: '+row.answer),el('p',row.explanation),el('small',row.correctCount+' תשובות נכונות מתוך '+row.answered+' שנשלחו'));
  content.append(item);
 }
 add(box,el('h2','תשובות והסברים'),content);board(box,list);
}
function options(box,q,activate,selected=null){
 const list=el('div',null,'answers');
 q.a.forEach((v,i)=>{
  const b=el(activate?'button':'div',v,'choice'+(selected===i?' selected':''));
  if(activate){b.type='button';b.disabled=selected!==null;b.onclick=()=>activate(i);}
  list.append(b);
 });
 box.append(list);
}
function channelFor(code,key){return sb.channel(roomTopic(code),{config:{broadcast:{ack:true,self:false},presence:{key}}});}
function publish(c,event,payload){if(!c)return Promise.resolve('error');return c.send({type:'broadcast',event,payload});}
function listen(c,event,fn){c.on('broadcast',{event},({payload})=>fn(payload));}
function guestLink(code,screen=false){
 const u=new URL('habits-live-player.html',location.href);u.searchParams.set('room',code);
 if(screen)u.searchParams.set('view','screen');
 return u.href;
}
if(host)runHost();else runGuest();

function runHost(){
 const B=globalThis.HabitsBank;
 if(!B){status('בנק השאלות לא נטען. רעננו את הדף.',true);return;}
 let ch,room='',ready=false,state='idle',groups=[],gi=0,qi=0,seq=0,endAt=0,timer=null,expiry=null,keyVisible=false,title='',marks=[],summary=[];
 const hostId=window.EnglishKahootLive.id(), players=new Map(), answers=new Map();
 const list=()=>[...players.values()].filter(p=>p.connected);
 const ranking=()=>[...players.values()].filter(p=>p.played||p.connected).sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name,'he')).map(({id,name,points})=>({id,name,points}));
 const group=()=>groups[gi];
 const question=()=>group()?.items[qi];
 const total=()=>groups.reduce((n,g)=>n+g.items.length,0);
 const index=()=>groups.slice(0,gi).reduce((n,g)=>n+g.items.length,0)+qi+1;
 function clearTimers(){clearInterval(timer);clearTimeout(expiry);timer=expiry=null;}
 function filter(container,items){
  for(const [value,label] of items){
   const l=el('label'),b=el('input');b.type='checkbox';b.value=value;add(l,b,document.createTextNode(' '+label));$(container).append(l);
  }
 }
 filter('roundFilters',B.rounds.map(r=>[r.id,r.label]));filter('typeFilters',Object.entries(B.types));
 const checks=id=>[...$(id).querySelectorAll('input:checked')].map(e=>e.value);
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
  if(state==='review'||state==='finished')return {...base,rows:state==='review'?marks:[],leaderboard:ranking()};
  return base;
 }
 function sendState(){return publish(ch,'state',data());}
 function startRoom(mode,selected,prepared=false){
  if(!selected.length){status('בחרו לפחות נושא אחד וסוג שאלה אחד שיש ביניהם התאמה.',true);return;}
  groups=B.rounds.map(r=>({...r,items:selected.filter(q=>q.round===r.id).map(q=>B.shuffleQuestion(q))})).filter(g=>g.items.length);
  gi=0;qi=0;seq=0;marks=[];players.clear();answers.clear();ready=false;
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
 $('autoBuild').onclick=()=>{const mode=$('route').value;startRoom(mode,B.select(mode));};
 $('manualBuild').onclick=()=>startRoom('manual',B.select('manual',checks('roundFilters').map(Number),checks('typeFilters')));
 $('backToBuilder').onclick=()=>toBuilder();$('backAfter').onclick=()=>toBuilder();
 $('copyLink').onclick=async()=>{try{await navigator.clipboard.writeText($('joinLink').href);status('קישור התלמידים הועתק.');}catch{status('אפשר להעתיק את כתובת קישור התלמידים מתפריט הדפדפן.');}};
 $('startGame').onclick=()=>{if(state!=='lobby'||!ready||!list().length)return;status('');show('lobby',false);show('hostGame',true);openQuestion();};
 $('hostKey').onclick=()=>{keyVisible=!keyVisible;render();};
 $('nextRound').onclick=()=>{if(state!=='review')return;if(gi+1>=groups.length){finish();return;}gi++;qi=0;marks=[];openQuestion();};
 $('end').onclick=()=>{if(confirm('לסיים את המשחק ולהציג דירוג סופי?')){if(state==='active')recordQuestion();finish();}};
 function openQuestion(){
  clearTimers();state='active';answers.clear();seq++;keyVisible=false;endAt=Date.now()+question().t*1000;
  for(const p of list())p.played=true;
  render();sendState();timer=setInterval(()=>tick('hostTimer',endAt),200);
  expiry=setTimeout(nextQuestion,question().t*1000+350);
 }
 function receive(p){
  const q=question(), id=p?.id;
  if(state!=='active'||p?.seq!==seq||p?.qid!==q.id||!players.get(id)?.connected||answers.has(id)||!Number.isInteger(p.choice)||p.choice<0||p.choice>=q.a.length||Date.now()>endAt+300)return;
  const result=B.score(p.choice===q.c,endAt-Date.now(),q.t*1000);
  answers.set(id,{correct:p.choice===q.c});const who=players.get(id);who.points+=result;who.played=true;
  $('answerCount').textContent=answers.size+' תשובות התקבלו';
  publish(ch,'answer_ok',{room,id,seq});
 }
 function recordQuestion(){
  const q=question();if(!q)return;
  marks.push({q:q.q,answer:q.a[q.c],explanation:q.e,correctCount:[...answers.values()].filter(v=>v.correct).length,answered:answers.size});answers.clear();
 }
 function nextQuestion(){
  if(state!=='active')return;clearTimers();recordQuestion();
  if(qi+1<group().items.length){qi++;openQuestion();return;}
  state='review';endAt=0;seq++;render();sendState();
 }
 function finish(){clearTimers();state='finished';endAt=0;seq++;render();sendState();}
 function render(){
  const box=$('hostContent');box.replaceChildren();
  $('hostMeta').textContent=state==='finished'?'סיכום המשחק':group().label+' · סבב '+(gi+1)+'/'+groups.length;
  tick('hostTimer',state==='active'?endAt:0);
  show('hostKey',state==='active');show('end',state==='active'||state==='review');
  show('nextRound',state==='review');show('backAfter',state==='finished');
  if(state==='active'){
   const q=question();add(box,el('small','שאלה '+index()+' מתוך '+total()),el('h2',q.q,'prompt'));options(box,q);
   const count=el('p',answers.size+' תשובות התקבלו');count.id='answerCount';box.append(count);
   $('hostKey').textContent=keyVisible?'הסתר תשובה למורה':'הצג תשובה למורה';$('hostKey').setAttribute('aria-expanded',keyVisible);
   if(keyVisible){const card=el('div',null,'teacher-key');add(card,el('b','למורה בלבד: '+q.a[q.c]),el('p',q.e));box.append(card);}
  }else if(state==='review'){
   $('nextRound').textContent=gi+1<groups.length?'התחל את הסבב הבא':'סיים והצג דירוג';
   review(box,marks,ranking());
  }else if(state==='finished'){
   add(box,el('h2','המשחק הסתיים'),el('p','עכשיו בונים הרגל אחד: '+goal));board(box,ranking());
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
  box.replaceChildren();$('guestMeta').textContent=p.phase==='lobby'?'קוד '+room:p.phase==='finished'?'תוצאות סופיות':p.round;
  tick('guestTimer',p.phase==='active'?p.endsAt:0);
  if(p.phase==='lobby'){add(box,el('h2','מחכים שהמורה יתחיל'),el('p',p.count+' משתתפים מחוברים'));return;}
  if(p.phase==='active'){
   add(box,el('small','שאלה '+p.index+' מתוך '+p.total),el('h2',p.question.q,'prompt'));
   options(box,p.question,screen?null:choose,localAnswers.get(p.seq)??null);
   if(localAnswers.has(p.seq))box.append(el('p','הבחירה ננעלה. התשובות ייחשפו בסוף הסבב.'));
  }else if(p.phase==='review'){review(box,p.rows||[],p.leaderboard||[]);box.append(el('p','מחכים שהמורה יפתח את הסבב הבא.'));}
  else if(p.phase==='finished'){add(box,el('h2','המשחק הסתיים'),el('p','עכשיו בונים הרגל אחד: '+goal));board(box,p.leaderboard||[]);}
 }
 setInterval(()=>{if(current?.phase==='active')tick('guestTimer',current.endsAt);},200);
 if(screen&&$('roomInput').value)connect();
}
})();
