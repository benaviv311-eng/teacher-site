/* Shared live room utilities; reused Supabase configuration from the existing English classroom game. */
window.ExcellenceLive=(function(){
"use strict";
const cfg=window.ENGLISH_KAHOOT_LIVE_CONFIG;
const client=window.supabase&&cfg?window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey):null;
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeName=n=>String(n||"").trim().slice(0,26).replace(/[<>]/g,"");
const roomCode=()=>String(Math.floor(100000+Math.random()*900000));
const id=()=>window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"pl-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
const topic=code=>"beit-or-excellence-live:"+code;
const letters=["א","ב","ג","ד","ה","ו"];
function format(md){
 const lines=String(md||"").split("\n"),result=[];let paragraph=[];
 const flush=()=>{if(paragraph.length){result.push("<p>"+style(paragraph.join(" "))+"</p>");paragraph=[]}};
 function style(x){return esc(x).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}
 for(const v of lines){const x=v.trim();if(!x){flush();continue}const h=x.match(/^(#{1,3})\s+(.+)$/);if(h){flush();result.push("<h"+h[1].length+">"+style(h[2])+"</h"+h[1].length+">");continue}const l=x.match(/^\d+[.)]\s+(.+)/);if(l){flush();result.push("<p>• "+style(l[1])+"</p>");continue}paragraph.push(x)}
 flush();return result.join("");
}
const scoreboard=(players,scores)=>Object.entries(players).map(([id,p])=>({id,name:p.name,score:scores[id]||0})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,"he"));
function channelFor(code,presenceKey){
 return client.channel(topic(code),{config:{broadcast:{ack:true,self:true},presence:{key:presenceKey},private:false}});
}
function send(ch,event,payload){if(!ch)return Promise.resolve();return ch.send({type:"broadcast",event,payload}).catch(e=>{console.warn("Realtime delivery",e)})}
function publicQuestion(q){
 const r={id:q.id,type:q.type,prompt:q.prompt,timeSeconds:q.timeSeconds,scored:q.scored};
 if(q.choices)r.choices=[...q.choices];
 if(q.parts)r.parts=[...q.parts];
 if(q.pairs)r.pairs={left:q.pairs.map(x=>({id:x.id,text:x.left})),right:q.pairs.slice().reverse().map(x=>({id:x.id,text:x.right}))};
 if(q.items)r.items=q.items.map(x=>({id:x.id,text:x.text}));
 return r;
}
function choices(q){return q.parts||q.choices||[]}
function validateAnswer(q,a){
 if(q.type==="matching"){const keys=q.pairs.map(p=>p.id),keys2=Object.keys(a||{});return !!a&&!Array.isArray(a)&&typeof a==="object"&&keys2.length===keys.length&&keys.every(k=>keys.includes(a[k]))&&new Set(Object.values(a)).size===keys.length}
 if(q.type==="timeline")return Array.isArray(a)&&a.length===q.items.length&&new Set(a).size===a.length&&a.every(v=>q.items.some(x=>x.id===v));
 if(q.type==="best_two")return Array.isArray(a)&&a.length===2&&new Set(a).size===2&&a.every(x=>Number.isInteger(x)&&x>=0&&x<q.choices.length);
 return Number.isInteger(a)&&a>=0&&a<choices(q).length;
}
function accuracy(q,a){
 if(q.type==="decision")return 0;
 if(q.type==="matching")return q.pairs.filter(p=>a[p.id]===q.answer[p.id]).length/q.pairs.length;
 if(q.type==="timeline")return q.answer.filter((id,i)=>a[i]===id).length/q.answer.length;
 if(q.type==="best_two"){const set=new Set(q.answer);return a.filter(i=>set.has(i)).length/q.answer.length}
 return a===q.answer?1:0;
}
function answerText(q){
 if(q.type==="decision")return "דילמה לדיון — אין תשובה אחת נכונה";
 if(q.type==="matching")return q.pairs.map(p=>p.left+" ↔ "+p.right).join(" | ");
 if(q.type==="timeline")return q.answer.map(id=>q.items.find(x=>x.id===id)?.text||id).join(" ← ");
 if(q.type==="spot_error")return q.parts[q.answer]+" — תיקון: "+q.correction;
 if(Array.isArray(q.answer))return q.answer.map(i=>q.choices[i]).join(" וגם ");
 return choices(q)[q.answer];
}
function chart(dist,q){
 if(q.type==="matching"||q.type==="timeline")return "<div class='muted small'>במשימת סדר או התאמות מוצג מספר העונים והניקוד, ולא בחירה בודדת.</div>";
 const texts=choices(q);return "<div class='list'>"+texts.map((x,i)=>"<div class='item'><span>"+letters[i]+" · "+esc(x)+"</span><b>"+(dist[i]||0)+"</b></div>").join("")+"</div>";
}
function displayOptions(q,correct,selected){
 if(q.type==="matching"){
  const left=q.pairs.left,right=q.pairs.right;return "<div class='matchgrid'>"+left.map(l=>"<div class='matchleft'>"+esc(l.text)+"</div><div class='matchleft'>"+esc(right.find(r=>r.id===l.id)?.text||"")+"</div>").join("")+"</div>";
 }
 if(q.type==="timeline"){
  return "<div class='reorder'>"+q.items.map((x,i)=>"<div class='item'>"+esc(x.text)+"</div>").join("")+"</div>";
 }
 return "<div class='opts'>"+choices(q).map((t,i)=>"<div class='opt"+(correct!=null&&(Array.isArray(correct)?correct.includes(i):correct===i)?" correct":"")+(selected!=null&&(Array.isArray(selected)?selected.includes(i):selected===i)?" selected":"")+"'><span class='letter'>"+letters[i]+"</span>"+esc(t)+"</div>").join("")+"</div>";
}
return {cfg,client,$,esc,safeName,roomCode,id,topic,letters,format,scoreboard,channelFor,send,publicQuestion,validateAnswer,accuracy,answerText,choices,chart,displayOptions};
})();
