import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

class Element {
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.style={};this.value='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 setAttribute(k,v){this.attrs[k]=v;}
 focus(){}
 querySelectorAll(q){return this.children.flatMap(n=>n instanceof Element?n.children.filter(x=>x instanceof Element&&x.tagName==='INPUT'&&x.checked):[]);}
}
const settle=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
test('English-style live question reveal, manual next, scoring, timer and podium',async()=>{
 const rooms=new Map(),states=[],timers=new Map();
 let ts=1000,serial=0;
 function client(){
  const api={
   channel(topic,keyCfg){
    const all=rooms.get(topic)||new Set();rooms.set(topic,all);
    const c={topic,key:keyCfg.config.presence.key,
     presenceState:()=>Object.fromEntries([...all].filter(x=>x.record).map(x=>[x.key,[x.record]])),
     on(kind,arg,fun){(c.onMap[kind+':'+arg.event]??=[]).push(fun);return c;},onMap:{},
     subscribe(fun){all.add(c);queueMicrotask(()=>fun('SUBSCRIBED'));return c;},
     async track(rec){c.record=rec;for(const x of all)for(const f of x.onMap['presence:sync']||[])f();return 'ok';},
     async send({event,payload}){if(event==='state')states.push(structuredClone(payload));for(const x of all)if(x!==c)for(const f of x.onMap['broadcast:'+event]||[])f({payload});return 'ok';}
    };return c;
   },
   removeChannel(c){rooms.get(c.topic)?.delete(c);}
  };return api;
 }
 function page(file,url,role,bank=false){
  const html=readFileSync(file,'utf8'), elements=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(a=>[a[1],new Element()]));
  const doc={body:{dataset:{role}},getElementById:id=>elements[id]||find(id),createElement:t=>new Element(t),createTextNode:s=>s};
  const find=id=>Object.values(elements).flatMap(x=>x.children).find(x=>x?.id===id);
  const c={document:doc,URL,URLSearchParams,location:new URL(url),navigator:{},confirm:()=>true,sessionStorage:{getItem:()=>null,setItem(){}},ENGLISH_KAHOOT_LIVE_CONFIG:{},EnglishKahootLive:{id:()=>String(++serial),roomCode:()=> '482701'},supabase:{createClient:client},QRCode:function(e){e.append(new Element('canvas'));},Date:{now:()=>ts},setInterval:()=>0,clearInterval(){},setTimeout:(fn,ms)=>{const i=++serial;timers.set(i,{fn,ms,c});return i;},clearTimeout:i=>timers.delete(i)};
  c.window=c;vm.createContext(c);
  if(bank)vm.runInContext(readFileSync('habits-live-bank.js','utf8'),c);
  vm.runInContext(readFileSync('habits-live.js','utf8'),c);return {elements,c};
 }
 const ready=page('habits-live.html','https://example.test/habits-live.html?ready=1','host',true);
 await settle();
 assert.equal(ready.elements.lobby.hidden,false);
 assert.equal(ready.elements.builder.hidden,true);
 assert.match(ready.elements.summary.textContent,/40 שאלות/);
 assert.match(ready.elements.pin.textContent,/^\d{6}$/);
 assert.ok(ready.elements.qr.children.length);
 assert.equal(ready.elements.startGame.disabled,true);
 ready.elements.backToBuilder.onclick();
 const h=page('habits-live.html','https://example.test/habits-live.html?builder=1','host',true);
 assert.equal(h.elements.builder.hidden,false);
 const H=h.elements;
 H.manualBuild.onclick();assert.match(H.status.textContent,/בחרו/);
 H.route.value='full';H.autoBuild.onclick();
 await settle();assert.match(H.summary.textContent,/40 שאלות/);assert.ok(H.qr.children.length);
 H.backToBuilder.onclick();assert.equal(H.builder.hidden,false);
 H.route.value='core';H.autoBuild.onclick();
 await settle();assert.match(H.summary.textContent,/13 שאלות/);assert.ok(H.startGame.disabled);
 const p=page('habits-live-player.html',H.joinLink.href,'guest');p.elements.playerName.value='בודק';
 p.elements.joinForm.onsubmit({preventDefault(){}});await settle();
 const s=page('habits-live-player.html',H.projectLink.href,'guest');await settle();
 assert.equal(H.playersCount.textContent,1);
 assert.equal(H.startGame.disabled,false);
 H.startGame.onclick();assert.equal(H.hostGame.hidden,false);
 assert.equal(p.elements.guestContent.children[1].textContent,states.at(-1).question.q);
 assert.equal(s.elements.guestContent.children[1].textContent,states.at(-1).question.q);
 const active=()=>states.findLast(x=>x.phase==='active');
 assert.ok(!('c' in active().question)&&!('e' in active().question));
 H.hostKey.onclick();assert.equal(H.hostContent.children.at(-1).className,'teacher-key');
 assert.equal(s.elements.guestContent.children.find(x=>x.className==='teacher-key'),undefined);
 const q=h.c.HabitsBank.bank.find(q=>q.id===states.at(-1).question.id);
 const btn=p.elements.guestContent.children[2].children.find(x=>x.children?.some(y=>y.textContent===q.a[q.c]));
 assert.ok(btn);await btn.onclick();assert.match(H.hostContent.children.find(x=>x.id==='answerCount').textContent,/^1 /);
 function step(){
  const t=[...timers].find(([,x])=>x.c===h.c && x.ms>5000);
  assert.ok(t,'host timer scheduled');
  ts+=t[1].ms;t[1].fn();
 }
 const early=[...timers].find(([,x])=>x.c===h.c && x.ms===350);
 assert.ok(early,'all answers lead to an automatic reveal');
 ts+=350;early[1].fn();
 const first=states.at(-1);assert.equal(first.phase,'reveal');
 assert.equal(first.result.correctCount,1);
 assert.equal(first.result.distribution.reduce((a,b)=>a+b,0),1);
 assert.ok(first.result.points[first.leaderboard[0].id]>500);
 assert.equal(first.index,1);
 assert.match(p.elements.guestMeta.textContent,/1 מתוך 13/);
 assert.match(p.elements.guestContent.children[0].textContent,/נכון/);
 H.nextRound.onclick();
 assert.equal(states.at(-1).index,2);
 assert.equal(p.elements.guestContent.children[1].textContent,states.at(-1).question.q);
 step();assert.equal(states.at(-1).phase,'reveal');assert.equal(states.at(-1).result.answered,0);
 for(let i=2;i<13;i++){H.nextRound.onclick();step();assert.equal(states.at(-1).phase,'reveal');}
 H.nextRound.onclick();assert.equal(states.at(-1).phase,'finished');
 assert.equal(p.elements.guestContent.children[0].textContent,'המשחק הסתיים');
 assert.equal(s.elements.guestContent.children[0].textContent,'המשחק הסתיים');
 assert.ok(H.hostContent.children.some(x=>x.className==='podium'));
 H.backAfter.onclick();assert.equal(H.builder.hidden,false);
});
