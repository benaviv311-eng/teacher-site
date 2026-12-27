(function(root){
'use strict';
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function remainingTime(state,field='endsAt',elapsed=0){const deadline=Number(state?.[field]);if(!deadline)return 0;const now=Number(state?.hostNow);return Math.max(0,deadline-(Number.isFinite(now)?now+Math.max(0,elapsed):Date.now()));}
const names={translation:'Translation',match:'Match the Opposites',sentence:'Complete the Sentence',semantic:'Odd One Out'};
function buildDeck(bank,opts={}){
 const mix=opts.shuffle||shuffle,sec=Math.max(8,Math.min(60,Number(opts.questionSeconds)||18));
 function q(kind,prompt,correct,distractors,explanation,seconds=sec){return {kind,prompt,correct,options:mix([correct,...distractors]),explanation,seconds};}
 const pairCards=bank.pairs.map(p=>p.map(word=>({id:globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)+Date.now().toString(36),word})));
 return [
  ...mix(bank.vocab.map(([term,answer,...others])=>q('translation',term,answer,others,term+' = '+answer))),
  {kind:'match',prompt:'Match all 15 pairs of opposites!',seconds:60,pairs:pairCards.map(p=>p.map(c=>c.id)),cards:mix(pairCards.flat())},
  ...mix(bank.sentences.map(([prompt,answer,...others])=>q('sentence',prompt,answer,others,answer,sec))),
  ...mix(bank.semantic.map(([words,answer,why])=>q('semantic','Which word or phrase does not belong?',answer,words.split(' · ').filter(x=>x!==answer),why,sec)))
 ];
}
class Game{
 constructor(deck,clock=Date.now){if(!Array.isArray(deck)||!deck.length)throw Error('Empty deck');this.deck=deck;this.clock=clock;this.players=new Map;this.phase='lobby';this.index=-1;this.endsAt=0;this.startedAt=0;this.responses=new Map;this.points=new Map;this.advanceAt=0;this.roundReview=[];}
 join(id,name){if(typeof id!=='string'||id.length<1||id.length>100||typeof name!=='string'||!name.trim()||name.length>40)return false;const p=this.players.get(id);if(p){p.name=name.trim();return true;}if(this.phase!=='lobby')return false;this.players.set(id,{name:name.trim(),score:0});return true;}
 leave(id){if(this.phase==='lobby')this.players.delete(id);}
 get current(){return this.deck[this.index];}
 start(){if(this.phase!=='lobby'||!this.players.size)return false;return this.begin(0);}
 begin(i){if(i>=this.deck.length){this.phase='finished';return true;}if(this.current?.kind!==this.deck[i].kind)this.roundReview=[];this.index=i;this.phase='question';this.advanceAt=0;this.startedAt=this.clock();this.endsAt=this.startedAt+this.current.seconds*1000;this.responses=new Map;this.points=new Map;return true;}
 active(id,i){return this.phase==='question'&&this.index===i&&this.players.has(id)&&this.clock()<=this.endsAt;}
 answer(id,i,choice){const q=this.current;if(!this.active(id,i)||q.kind==='match'||this.responses.has(id)||!Number.isInteger(choice)||choice<0||choice>=q.options.length)return {ok:false};
  this.responses.set(id,{choice,at:this.clock()});return {ok:true};}
 match(id,i,a,b){const q=this.current;if(!this.active(id,i)||q.kind!=='match'||a===b||!q.cards.some(c=>c.id===a)||!q.cards.some(c=>c.id===b))return {ok:false};
  let r=this.responses.get(id);if(!r){r={matched:new Set,completedAt:null,attempts:0};this.responses.set(id,r);}
  if(r.matched.has(a)||r.matched.has(b))return {ok:false};
  r.attempts++;
  const correct=q.pairs.some(p=>p.includes(a)&&p.includes(b));
  if(correct){r.matched.add(a);r.matched.add(b);if(r.matched.size===q.cards.length)r.completedAt=this.clock();}
  return {ok:true,correct,matched:[...r.matched],completedAt:r.completedAt};}
 allDone(){const q=this.current;if(!q||!this.players.size||this.phase!=='question')return false;
  return [...this.players.keys()].every(id=>q.kind==='match'?(this.responses.get(id)?.matched?.size===q.cards.length):this.responses.has(id));}
 reveal(){if(this.phase!=='question')return false;const q=this.current;this.phase='reveal';
  for(const [id,p] of this.players){const r=this.responses.get(id);let pts=0;
   if(q.kind==='match'&&r){pts=(r.matched.size/2)*100;if(r.completedAt!==null)pts+=Math.round(Math.max(0,Math.min(1,(this.endsAt-r.completedAt)/(q.seconds*1000)))*500);}
   else if(r&&q.options[r.choice]===q.correct){pts=500+Math.round(Math.max(0,Math.min(1,(this.endsAt-r.at)/(q.seconds*1000)))*500);}
   this.points.set(id,pts);p.score+=pts;
  }
  const correctCount=q.kind==='match'?[...this.responses.values()].reduce((n,r)=>n+(r.matched?.size||0)/2,0):[...this.responses.values()].filter(r=>q.options[r.choice]===q.correct).length;
  const words=q.kind==='match'?new Map(q.cards.map(c=>[c.id,c.word])):null;
  this.roundReview.push({prompt:q.prompt,correct:q.kind==='match'?q.pairs.map(p=>p.map(id=>words.get(id)).join(' ↔ ')).join(' · '):q.correct,explanation:q.explanation||'',correctCount,possible:this.players.size*(q.kind==='match'?q.pairs.length:1)});
  this.advanceAt=this.deck[this.index+1]?.kind===q.kind?this.clock()+3500:0;
  return true;}
 tick(){if(this.phase==='question'&&this.clock()>=this.endsAt)return this.reveal();if(this.phase==='reveal'&&this.advanceAt&&this.clock()>=this.advanceAt)return this.next();return false;}
 next(){if(this.phase!=='reveal')return false;return this.begin(this.index+1);}
 finish(){if(this.phase==='question')this.reveal();this.phase='finished';}
 leaderboard(){return [...this.players].map(([id,p])=>({id,name:p.name,score:p.score})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));}
 snapshot(id=null){const q=this.current,own=this.responses.get(id),reveal=this.phase==='reveal';let question=null;
  if(q){question={kind:q.kind,prompt:q.prompt,seconds:q.seconds};if(q.kind==='match'){question.cards=q.cards;if(reveal)question.pairs=q.pairs;}
   else{question.options=q.options;if(reveal){question.correct=q.correct;question.explanation=q.explanation;}}}
  const dist=q&&q.kind!=='match'&&reveal?q.options.map((_,i)=>[...this.responses.values()].filter(r=>r.choice===i).length):null;
  const roundSummary=reveal&&!this.advanceAt?{kind:q.kind,questions:this.roundReview.length,review:this.roundReview}:null;
  return {phase:this.phase,index:this.index,total:this.deck.length,endsAt:this.endsAt,hostNow:this.clock(),advanceAt:this.advanceAt,roundSummary,question,leaderboard:this.leaderboard(),count:this.players.size,submitted:q?.kind==='match'?[...this.responses.values()].filter(r=>r.completedAt!==null).length:this.responses.size,selected:own?.choice??null,matched:[...(own?.matched||[])],myPoints:this.points.get(id)||0,score:this.players.get(id)?.score||0,distribution:dist,joined:this.players.has(id),round:q?names[q.kind]:''};
 }
}
const api={shuffle,buildDeck,Game,names,remainingTime};if(typeof module==='object'&&module.exports)module.exports=api;else root.MallGameDayEngine=api;
})(typeof window==='undefined'?globalThis:window);
