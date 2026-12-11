(()=>{
"use strict";
const d=window.GOGGINS_UNIT;
const $=id=>document.getElementById(id);
if(!d||!d.sections){document.body.insertAdjacentHTML("afterbegin",'<div role="alert" style="padding:18px;background:#622;color:#fff">לא ניתן לטעון את חומר הלימוד. יש לנסות לרענן את העמוד.</div>');return}
const E=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId=id=>d.sections.find(s=>s.id===id);
const missions=[
{
 id:"reality",sec:"2.1",ep:1,
 num:"01",icon:"🧭",title:"הדרך שנתקעה",subtitle:"מתי חשבון נפש הופך לשינוי?",short:"החלום הצבאי, ההדברה וההבנה שמשהו צריך להשתנות.",
 principle:"מראת האחריות",course:"מטרות וכישלון · שיעור 3",skill:"אחריות",
 scenario:"אתם אדם בוגר שעזב מסלול צבאי שרצה בו, עובד בעבודה שאינה תואמת את חלומותיו ומרגיש תקוע. אחרי עוד יום, אתם מבינים שאתם רוצים לשנות את הכיוון.",
 question:"מה הצעד הראשון שהייתם בוחרים?",
 options:[
  "להתעלם מהתחושה ולחכות שהמצב ישתנה מעצמו.",
  "לומר לעצמי שאני כישלון ושאני חייב לשנות הכול מחר.",
  "לכתוב מה לא מתאים לי, לברר מה בשליטתי ולהגדיר צעד ראשון מציאותי."
 ],
 best:2,
 feedback:[
 "התעלמות עשויה להרחיק את ההתמודדות. לעיתים נחוצה הפסקה לחשיבה, אך ללא צעד מוגדר הסיטואציה לא בהכרח תשתנה.",
 "החלטה גדולה יכולה להלהיב, אך כינויי גנאי עלולים לפגוע בדימוי העצמי ואינם תוכנית פעולה.",
 "הבחירה מפרידה בין עובדות לרגשות, ומחברת מטרה לצעד ראשון שאפשר לבדוק."
 ],
 sourceIntro:"על פי תיאורו של גוגינס, אחרי שירות בחיל האוויר הוא עבד בהדברת מזיקים והרגיש שהתרחק מהדרך שרצה לעצמו. הוא החל לתהות אם יש ביכולתו לבחור מסלול אחר.",
 gogPrinciple:"גוגינס קורא לבחינה הכנה של הבחירות וההרגלים שלנו. את הביקורת האישית הקשה שלו איננו צריכים לחקות.",
 sportPrinciple:"בשיעור 3 למדנו שהפסד או קושי אינם זהות. משוב יעיל מתאר מה קרה ומה ננסה לשנות.",
 sportQuestion:"שחקן החטיא ארבע הגשות. איזה משפט יעזור לו להתקדם?",
 sportOptions:["אני פשוט שחקן גרוע.","במשחק הבא אחטיא פחות איכשהו.","אבדוק את טכניקת ההגשה עם המאמן ואתרגל מטרה אחת מדידה."],
 sportBest:2,sportWhy:"אימון מכוון מתחיל בהגדרת מיומנות, משוב ותרגול מתוכנן, לא בהתקפה על זהות השחקן.",
 image:"portrait"
},
{
 id:"spark",sec:"2.2",ep:0,
 num:"02",icon:"🎬",title:"רגע ההשראה",subtitle:"מה עושים אחרי סרטון שמלהיב אותנו?",short:"תוכנית טלוויזיה על Navy SEAL והפער בין רצון לבין מוכנות.",
 principle:"שינוי דורש תוכנית",course:"אימון מכוון · שיעור 2",skill:"תכנון",
 scenario:"אתם צופים בתוכנית על ספורטאי או לוחם שעושה משהו שנראה בלתי אפשרי. אתם מתלהבים ורוצים לנסות להגיע לרמה דומה.",
 question:"איך נכון להפוך השראה לפעולה?",
 options:[
  "כבר מחר להעתיק את האימון הקיצוני שראיתי, גם בלי הכנה.",
  "לברר מה נדרש, לקבל הדרכה ולבנות תהליך מותאם ליכולת ולגיל.",
  "לצפות בעוד ועוד סרטונים, בלי לבצע שום פעולה."
 ],
 best:1,
 feedback:[
 "אימון קיצוני ללא הכנה אינו מעיד על מצוינות ועלול לגרום נזק. השראה אינה הוראה לחיקוי.",
 "זאת התחלה שקולה: היעד עשוי להיות מאתגר, אבל הדרך אליו צריכה להתאים ליכולת ולבריאות.",
 "סרטונים יכולים לעורר עניין, אבל כדי להתקדם נדרשת פעולה מעשית שמתאימה למטרה."
 ],
 sourceIntro:"גוגינס מספר שראה תוכנית של Discovery על שבוע ההכשרה של Navy SEAL. הסרט עורר בו רצון לנסות שוב מסלול תובעני. הוא פנה למגייסים, בדק תנאי קבלה והחל בהכנה — שאותה תיאר בדיעבד כקיצונית ושגבתה מחיר גופני.",
 gogPrinciple:"בגישה של גוגינס, החלטה צריכה להפוך למעשים. עם זאת, חלק מאופן ההכנה שלו אינו מתאים לחיקוי.",
 sportPrinciple:"בשיעור 2 למדנו שהתקדמות מגיעה מתרגול מכוון, משוב, תיקון והגדלת קושי בהדרגה.",
 sportQuestion:"שתי שחקניות מתאמנות 20 דקות. מי צפויה ללמוד באופן יעיל יותר?",
 sportOptions:["זו שמבצעת שוב ושוב בלי לבדוק טעויות.","זו שמזהה שגיאה, מקבלת משוב ומתרגלת תיקון.","אין חשיבות לאופן התרגול, רק לזמן."],
 sportBest:1,sportWhy:"תרגול מכוון ומשוב מאפשרים למקד את המאמץ ולתקן טעויות. משך האימון לבדו אינו מספיק.",
 image:"seal"
},
{
 id:"mirror",sec:"3.1",ep:1,
 num:"03",icon:"🪞",title:"מראת האחריות",subtitle:"איך כותבים יעד בלי להשפיל את עצמנו?",short:"פתקים על המראה, ביקורת כנה ותרגול שמתקדם באמת.",
 principle:"Accountability Mirror",course:"משוב ומטרות · שיעורים 2–3",skill:"משוב",
 scenario:"מחר יש לכם מבחן. בבוחן הקודם לא התכוננתם מספיק. עליכם לכתוב משפט על פתק שתראו מדי יום.",
 question:"איזה פתק הכי יעזור לכם לשפר את ההכנה?",
 options:[
  "אני טיפש, ואני תמיד נכשל.",
  "אני אהיה הכי טוב בכיתה, מהיום והלאה.",
  "אחרי ארוחת ערב אפתור חמש שאלות ואסמן מה עדיין לא הבנתי."
 ],
 best:2,
 feedback:[
 "המשפט מתייחס לזהות ולא למיומנות, ולא מציע דרך שינוי. אין צורך לפגוע בעצמנו כדי לקחת אחריות.",
 "שאיפה גבוהה יכולה להיות מעודדת, אבל ללא פעולה מוגדרת קשה לדעת איך להתחיל.",
 "זהו יעד ברור: זמן, פעולה ומשוב. הוא מאפשר לבדוק התקדמות ולבקש עזרה במידת הצורך."
 ],
 sourceIntro:"גוגינס מספר שבתקופת התיכון הצמיד פתקים עם מטרות למראה. כך הזכיר לעצמו מה עליו לעשות. הסגנון שבו דיבר לעצמו לעיתים היה נוקשה מאוד, אך הכיתה יכולה לאמץ את הבדיקה ואת התזכורת בלי לחקות עלבונות עצמיים.",
 gogPrinciple:"מראת האחריות: להתבונן בכנות במה שעשינו, לזהות פערים ולתת לעצמנו משימה ממשית.",
 sportPrinciple:"משוב איכותי מתייחס לפעולה מסוימת. טעות היא מידע לתיקון, לא הוכחה שערכנו נמוך.",
 sportQuestion:"מאמן אומר: ״שלוש הגשות יצאו ארוכות״. מה כדאי להוסיף?",
 sportOptions:["אין לך עתיד בספורט הזה.","בוא נבדוק את נקודת המגע וננסה שוב.","הכי חשוב לנצח, לא משנה מה."],
 sportBest:1,sportWhy:"השלב הבא אחרי זיהוי טעות הוא הצעת תיקון ממוקד ותרגול, לצד שמירה על כבוד השחקן.",
 image:"portrait"
},
{
 id:"discipline",sec:"4.1",ep:1,
 num:"04",icon:"⏳",title:"משמעת ביום קשה",subtitle:"מתי להתמיד ומתי נכון לעצור?",short:"למידה ארוכה, התמדה, כבוד לגוף ומשמעת חכמה.",
 principle:"משמעת מול מוטיבציה",course:"התמדה ועבודת צוות · שיעורים 1 ו־4",skill:"ויסות מאמץ",
 scenario:"קבעתם לעצמכם עשר דקות תרגול בשפה חדשה בכל ערב. היום אתם לא במצב רוח ללמידה, אבל אתם בריאים ויש לכם זמן קצר פנוי.",
 question:"מה הדרך השקולה לפעול?",
 options:[
  "לתרגל את עשר הדקות שקבעתי, ואז לבדוק מה למדתי.",
  "לחכות עד שאהיה מלא מוטיבציה, גם אם זה לא יקרה השבוע.",
  "לתרגל חמש שעות כדי להוכיח שיש לי משמעת."
 ],
 best:0,
 feedback:[
 "פעולה קטנה ומוגדרת יכולה לעזור ליצור עקביות גם כשהחשק משתנה. במקרה של מחלה, עייפות מסוכנת או פציעה היינו מתאימים או עוצרים.",
 "מוטיבציה אינה מצב קבוע. לפעמים כדאי לבצע צעד קטן שתוכנן מראש.",
 "מאמץ קיצוני אינו בהכרח יעיל. משמעת טובה שומרת גם על איזון ועל שינה ומנוחה."
 ],
 sourceIntro:"גוגינס מספר שבדרך למבחני הקבלה שלו התמיד במשך חודשים בלמידה ובתרגול, לצד עזרה שקיבל ממורה פרטית. ההצלחה לא נבעה מרגע יחיד של התלהבות. מאוחר יותר הוא גם תיאר פציעות — תזכורת לכך שאין לחקות כל בחירה שעשה.",
 gogPrinciple:"משמעת אצל גוגינס היא היכולת לפעול לפי תוכנית גם בלי התלהבות רגעית.",
 sportPrinciple:"מצוינות כוללת רציפות, משוב, עבודת צוות ושמירה על הגוף — לא רק נחישות בכל מחיר.",
 sportQuestion:"שחקן מרגיש כאב חד בקרסול באמצע אימון. מה נכון לעשות?",
 sportOptions:["להמשיך כדי לא לפגוע בניקוד של הקבוצה.","לעצור ולדווח למאמן או למבוגר אחראי.","להסתיר את הכאב כדי להוכיח אופי."],
 sportBest:1,sportWhy:"התעלמות מכאב חד אינה משמעת. עצירה ופנייה לעזרה הן חלק מאחריות אישית וקבוצתית.",
 image:"run"
}
];
let index=0;
const state={answers:{},revealed:{},sportAnswers:{},sportRevealed:{}};
const sourceSec=m=>byId(m.sec);
const sourceEp=m=>sourceSec(m)?.expanded?.episodes?.[m.ep];
const safeHref=url=>/^https:\/\//.test(String(url||""))?String(url):"#";
function appendSources(m){
 const ep=sourceEp(m),keys=ep?.sourceKeys||sourceSec(m)?.sources||[];
 const uniq=[...new Set(keys)].filter(k=>d.refs[k]).slice(0,3);
 return '<div class="source-list"><span class="eyebrow">מקורות לסיפור:</span>'+uniq.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+E(safeHref(d.refs[k].url))+'">'+E(d.refs[k].title)+'</a>').join('')+'</div>';
}
function renderHome(){
 const grid=$("missionGrid");grid.innerHTML=missions.map((m,i)=>'<button type="button" class="tile" data-open="'+i+'" style="display:block;width:100%;text-align:right;color:inherit;cursor:pointer"><span class="corner">'+m.icon+'</span><span class="num">משימה '+m.num+'</span><h3>'+E(m.title)+'</h3><p>'+E(m.short)+'</p></button>').join("");
 const im=d.images.run;if(im){$("heroImage").src=im.src;$("heroImage").onerror=()=>{$("heroImage").style.display="none"};$("heroCredit").innerHTML='<a target="_blank" rel="noopener" href="'+E(safeHref(im.page))+'">'+E(im.caption)+' · '+E(im.credit)+'</a>'}
 grid.addEventListener("click",e=>{const t=e.target.closest("[data-open]");if(t)openMission(Number(t.dataset.open))});
}
function openHome(){
 stopVoice();
 $("home").classList.remove("hidden");$("homeMissions").classList.remove("hidden");$("game").classList.add("hidden");$("complete").classList.add("hidden");
 window.scrollTo({top:0,behavior:"smooth"});
}
function openMission(i){
 if(i<0||i>=missions.length)return;
 stopVoice();index=i;
 $("home").classList.add("hidden");$("homeMissions").classList.add("hidden");$("complete").classList.add("hidden");$("game").classList.remove("hidden");
 renderMission();
 $("game").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderMission(){
 const m=missions[index],n=index+1,chosen=state.answers[m.id],done=!!state.revealed[m.id];
 $("progressText").textContent="תחנה "+n+" מתוך "+missions.length;
 $("trackFill").style.width=(n/missions.length*100)+"%";
 $("statusText").textContent=done?"הסיפור וההסבר נחשפו":Number.isInteger(chosen)?"בחרתם אפשרות — אפשר לחשוף":"בחרו פעולה, ואז חשפו את הסיפור";
 $("missionTag").textContent=m.icon+" "+m.principle;$("courseTag").textContent=m.course;
 $("gameTitle").textContent=m.title;$("gameLead").textContent=m.subtitle;
 $("gameScenario").textContent=m.scenario;$("gameQuestion").textContent=m.question;
 const img=d.images[m.image];$("gamePhoto").src=img?.src||"";$("gamePhoto").alt=img?.caption||"צילום המחשה";$("photoCaption").textContent=(img?.caption||"צילום המחשה")+" · "+(img?.credit||"");
 $("gamePhoto").onerror=()=>{$("gamePhoto").style.opacity=".12"};
 $("gameChoices").innerHTML=m.options.map((o,i)=>'<button type="button" class="choice'+(chosen===i?" chosen":"")+'" aria-pressed="'+(chosen===i)+'" data-choice="'+i+'"'+(done?" disabled":"")+'><span class="letter">'+["א׳","ב׳","ג׳"][i]+'</span><span>'+E(o)+'</span></button>').join("");
 $("revealBtn").disabled=!Number.isInteger(chosen)||done;$("revealBtn").classList.toggle("hidden",done);
 $("nextBtn").classList.toggle("hidden",!done);
 $("nextBtn").textContent=n===missions.length?"סיימו את המסע ←":"לתחנה הבאה ←";
 $("prevBtn").disabled=index===0;
 $("revealArea").classList.toggle("hidden",!done);
 if(done)renderReveal(m);
}
function renderReveal(m){
 const ep=sourceEp(m),chosen=state.answers[m.id],sportChosen=state.sportAnswers[m.id],hasSport=!!state.sportRevealed[m.id];
 const f=m.feedback[chosen]||"התבוננו בהחלטה ובחנו מה עשוי להשתנות.";
 $("revealArea").innerHTML='<h3>מה למדנו מהבחירה?</h3><div class="feedback">'+E(f)+'</div>'+
 '<h3>מה באמת קרה בחייו של גוגינס?</h3><p>'+E(m.sourceIntro)+'</p>'+
 (ep?'<p><strong>מתוך העדות הביוגרפית:</strong> '+E(ep.telling)+'</p>':'')+
 appendSources(m)+
 '<div class="principles"><div class="principle"><strong>עיקרון גוגינס · '+E(m.principle)+'</strong><p>'+E(m.gogPrinciple)+'</p></div><div class="principle"><strong>מצוינות וספורט · '+E(m.course)+'</strong><p>'+E(m.sportPrinciple)+'</p></div></div>'+
 '<div class="sports"><h4>🏐 עכשיו לספורט: מה הייתם עושים?</h4><p>'+E(m.sportQuestion)+'</p><div class="sport-options">'+
 m.sportOptions.map((t,i)=>'<button type="button" data-sport="'+i+'" class="'+(sportChosen===i?"selected":"")+'" aria-pressed="'+(sportChosen===i)+'"'+(hasSport?" disabled":"")+'>'+["א׳","ב׳","ג׳"][i]+' — '+E(t)+'</button>').join("")+
 '</div>'+(hasSport?'<div class="sport-answer"><strong>'+(sportChosen===m.sportBest?"בחרתם החלטה שקולה.":"הנה ההסבר והאפשרות המועדפת:")+'</strong><p>'+E(m.sportWhy)+'</p><p>אפשרות מומלצת: '+E(m.sportOptions[m.sportBest])+'</p></div>':'')+'</div>';
}
function selectChoice(v){
 const m=missions[index];if(state.revealed[m.id]||v<0||v>=m.options.length)return;
 state.answers[m.id]=v;renderMission();
}
function reveal(){
 const m=missions[index];if(!Number.isInteger(state.answers[m.id]))return;
 state.revealed[m.id]=true;renderMission();
 $("revealArea").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function selectSport(v){
 const m=missions[index];if(!state.revealed[m.id]||state.sportRevealed[m.id]||v<0||v>=m.sportOptions.length)return;
 state.sportAnswers[m.id]=v;state.sportRevealed[m.id]=true;renderReveal(m);
}
function next(){
 if(!state.revealed[missions[index].id])return;
 if(index<missions.length-1){openMission(index+1);return}
 const missing=missions.findIndex(m=>!state.revealed[m.id]);if(missing!==-1){openMission(missing);return}
 complete();
}
function complete(){
 stopVoice();$("game").classList.add("hidden");$("home").classList.add("hidden");$("homeMissions").classList.add("hidden");
 $("complete").classList.remove("hidden");
 $("earned").innerHTML=missions.map(m=>'<div class="result"><b>'+m.icon+" "+E(m.skill)+'</b><p>'+E(m.principle)+'</p></div>').join("");
 $("complete").scrollIntoView({behavior:"smooth",block:"start"});
}
function stopVoice(){if("speechSynthesis" in window)window.speechSynthesis.cancel()}
function speak(){
 if(!("speechSynthesis" in window)){alert("הקראה אינה נתמכת בדפדפן הזה.");return}
 stopVoice();const m=missions[index];
 const u=new SpeechSynthesisUtterance(m.scenario+" "+m.question);u.lang="he-IL";u.rate=.92;
 const voices=window.speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang.toLowerCase().startsWith("he"))||null;
 window.speechSynthesis.speak(u);
}
function renderTeacher(){
 const root=$("teacherMissions");
 root.innerHTML=missions.map((m,i)=>'<div class="teacher-card"><span class="eyebrow">משימה '+m.num+' · '+E(m.course)+'</span><h3>'+E(m.title)+'</h3><p><strong>הדילמה:</strong> '+E(m.question)+'</p><p><strong>התשובה המועדפת:</strong> '+E(m.options[m.best])+'</p><p><strong>עיקרון גוגינס:</strong> '+E(m.gogPrinciple)+'</p><p><strong>עיקרון קורס:</strong> '+E(m.sportPrinciple)+'</p><p><strong>שאלת דיון:</strong> '+E(sourceEp(m)?.pause||m.sportQuestion)+'</p><button class="btn primary" data-teacher-go="'+i+'" type="button">פתח משימה זו להקרנה</button></div>').join("");
}
function toggleTeacher(show){
 $("teacherDock").classList.toggle("hidden",!show);
 if(show){renderTeacher();$("closeTeacher").focus()}else $("teacherBtn").focus();
}
function restart(){
 if(!confirm("להתחיל מחדש? ההחלטות שכבר בחרתם יימחקו מהעמוד."))return;
 state.answers={};state.revealed={};state.sportAnswers={};state.sportRevealed={};$("planField").value="";openMission(0);
}
renderHome();
$("startBtn").addEventListener("click",()=>openMission(0));
$("teacherBtn").addEventListener("click",()=>toggleTeacher(true));
$("showTeacherEnd").addEventListener("click",()=>toggleTeacher(true));
$("closeTeacher").addEventListener("click",()=>toggleTeacher(false));
$("teacherDock").addEventListener("click",e=>{if(e.target===$("teacherDock"))toggleTeacher(false);const b=e.target.closest("[data-teacher-go]");if(b){toggleTeacher(false);openMission(Number(b.dataset.teacherGo))}});
$("gameChoices").addEventListener("click",e=>{const b=e.target.closest("[data-choice]");if(b)selectChoice(Number(b.dataset.choice))});
$("revealArea").addEventListener("click",e=>{const b=e.target.closest("[data-sport]");if(b)selectSport(Number(b.dataset.sport))});
$("revealBtn").addEventListener("click",reveal);
$("prevBtn").addEventListener("click",()=>openMission(index-1));
$("nextBtn").addEventListener("click",next);
$("homeBtn").addEventListener("click",openHome);
$("readBtn").addEventListener("click",speak);
$("restartBtn").addEventListener("click",restart);
$("printBtn").addEventListener("click",()=>window.print());
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("teacherDock").classList.contains("hidden"))toggleTeacher(false)});
window.EXCELLENCE_LAB={get missionCount(){return missions.length},get completed(){return missions.filter(m=>state.revealed[m.id]).length},openMission,sourceVersion:d.version};
})();
