/* Independent source-backed Goggins classroom presentation.
 * Only learning content and progressive explanations. No quizzes or scoring.
 */
(function(){
"use strict";
const lesson=window.EXCELLENCE_TODAY_LESSON;
const slides=Array.isArray(lesson?.screens)?lesson.screens:[];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inline=s=>esc(s).replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>");
const revealed=new Set();
let index=0;
if(!slides.length){$("slideTitle").textContent="שגיאה בטעינת תוכן המצגת";return}
function prose(str){
 const result=[];let paragraph=[];
 const flush=()=>{if(paragraph.length){result.push("<p>"+inline(paragraph.join(" "))+"</p>");paragraph=[]}};
 for(const line of String(str||"").split(/\r?\n/)){
  const s=line.trim();if(!s){flush();continue}
  const heading=s.match(/^(#{1,3})\s+(.+)$/);
  if(heading){flush();const depth=Math.min(3,heading[1].length);result.push("<h"+depth+">"+inline(heading[2])+"</h"+depth+">");continue}
  const bullet=s.match(/^(?:[-•]|\d+[.)])\s+(.+)$/);
  if(bullet){flush();result.push("<p>• "+inline(bullet[1])+"</p>");continue}
  paragraph.push(s);
 }
 flush();return result.join("");
}
function showSlide(){
 index=Math.min(slides.length-1,Math.max(0,index));
 const s=slides[index];
 $("slideTitle").textContent=s.title||"לומדים פסיכולוגיה";
 $("stageTag").textContent=s.stage||"שיעור גוגינס";
 $("slideNumber").textContent=String(index+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
 $("slideCount").textContent=(index+1)+" מתוך "+slides.length;
 $("progressFill").style.width=((index+1)*100/slides.length)+"%";
 $("previous").disabled=index<=0;
 $("next").disabled=index>=slides.length-1;
 $("contentText").innerHTML=prose(s.student||"");
 $("takeaway").textContent=s.takeaway||"";
 $("discussion").textContent=s.discussion||"";
 $("takeawayPanel").classList.toggle("hidden",!s.takeaway);
 $("discussionPanel").classList.toggle("hidden",!s.discussion);
 $("contentSlide").classList.toggle("single",!s.takeaway&&!s.discussion&&!s.visual);
 $("visualBox").classList.toggle("hidden",!s.visual);
 if(s.visual){$("visualImage").src=s.visual;$("visualCaption").textContent=s.visualCaption||"תיעוד מן המקור";}
 else $("visualImage").removeAttribute?.("src");
 $("sourceArea").classList.toggle("hidden",!s.sourceUrl);
 if(s.sourceUrl){$("sourceLink").href=s.sourceUrl;$("sourceLink").textContent=s.sourceKind||"מקור לעיון נוסף";}
 $("revealArea").classList.toggle("hidden",!s.revealText);
 $("revealCard").textContent=s.revealText||"";
 $("revealCard").classList.toggle("hidden",!revealed.has(index));
 $("revealAction").classList.toggle("hidden",revealed.has(index));
 $("revealAction").textContent="חשוף הסבר נוסף";
 $("topicSelect").value=String(s.topic??0);
 const nextUrl=new URL(location.href);
 nextUrl.searchParams.set("slide",String(index+1));
 try{history.replaceState(null,"",nextUrl.href)}catch(e){/* Local file:// supports reading without URL updates. */}
 $("frame").scrollTop=0;
}
function go(n){index=Math.max(0,Math.min(slides.length-1,n));showSlide()}
$("previous").onclick=()=>go(index-1);
$("next").onclick=()=>go(index+1);
$("revealAction").onclick=()=>{revealed.add(index);$("revealCard").classList.remove("hidden");$("revealAction").classList.add("hidden")};
$("restart").onclick=()=>{revealed.clear();go(0)};
$("topicSelect").onchange=()=>{const n=slides.findIndex(s=>String(s.topic??0)===$("topicSelect").value);if(n>=0)go(n)};
$("fullscreen").onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else $("frame").requestFullscreen?.()};
document.addEventListener("keydown",e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;
 if(e.key==="ArrowLeft"){e.preventDefault();go(index+1)}
 if(e.key==="ArrowRight"){e.preventDefault();go(index-1)}
});
const items=[{id:0,name:"פתיחה"},...(lesson.topics||[]),{id:10,name:"סיכום"}];
$("topicSelect").innerHTML=items.map(item=>"<option value='"+item.id+"'>"+esc(item.id===0?"פתיחה":item.id===10?"סיכום":item.id+". "+item.name)+"</option>").join("");
const first=Number(new URLSearchParams(location.search).get("slide")||1);
index=Number.isInteger(first)&&first>0&&first<=slides.length?first-1:0;
showSlide();
window.ExcellenceSitePresentation={getSlide:()=>index+1,getCount:()=>slides.length,getQuizCount:()=>0,goTo:n=>go(n-1),getCurrentTitle:()=>slides[index].title,hasRevealed:()=>revealed.has(index)};
})();