(() => {
const WORDS = [
  {word:'lion',he:'אריה',category:'Animals',pos:'noun',level:1,definition:'A large wild cat with a mane.',sentence:'The ___ is a large wild cat.'},
  {word:'rabbit',he:'ארנב',category:'Animals',pos:'noun',level:1,definition:'A small animal with long ears.',sentence:'The ___ has long ears and can jump.'},
  {word:'elephant',he:'פיל',category:'Animals',pos:'noun',level:1,definition:'A very large animal with a trunk.',sentence:'The ___ uses its trunk to drink.'},
  {word:'giraffe',he:'ג׳ירפה',category:'Animals',pos:'noun',level:1,definition:'A very tall animal with a long neck.',sentence:'The ___ can reach leaves high in trees.'},
  {word:'crocodile',he:'תנין',category:'Animals',pos:'noun',level:2,definition:'A large reptile with strong jaws.',sentence:'The ___ has sharp teeth and lives near water.'},
  {word:'dolphin',he:'דולפין',category:'Animals',pos:'noun',level:2,definition:'An intelligent sea mammal.',sentence:'The ___ swims quickly and lives in the sea.'},

  {word:'bread',he:'לחם',category:'Food',pos:'noun',level:1,definition:'A baked food made from flour.',sentence:'I made a sandwich with ___.'},
  {word:'cheese',he:'גבינה',category:'Food',pos:'noun',level:1,definition:'A food made from milk.',sentence:'She put ___ in her sandwich.'},
  {word:'apple',he:'תפוח',category:'Food',pos:'noun',level:1,definition:'A round fruit that can be red or green.',sentence:'He ate an ___ after lunch.'},
  {word:'vegetables',he:'ירקות',category:'Food',pos:'noun',level:1,definition:'Plants such as carrots, tomatoes and cucumbers that we eat.',sentence:'We eat ___ with dinner.'},
  {word:'breakfast',he:'ארוחת בוקר',category:'Food',pos:'noun',level:2,definition:'The first meal of the day.',sentence:'I eat ___ before school.'},
  {word:'delicious',he:'טעים',category:'Food',pos:'adjective',level:2,definition:'Very pleasant to taste.',sentence:'The soup was ___.'},

  {word:'teacher',he:'מורה',category:'School',pos:'noun',level:1,definition:'A person who helps students learn.',sentence:'The ___ explained the new lesson.'},
  {word:'student',he:'תלמיד',category:'School',pos:'noun',level:1,definition:'A person who studies at school.',sentence:'Every ___ opened the workbook.'},
  {word:'homework',he:'שיעורי בית',category:'School',pos:'noun',level:1,definition:'School work that you do at home.',sentence:'I finished my ___ before dinner.'},
  {word:'library',he:'ספרייה',category:'School',pos:'noun',level:2,definition:'A place where people can read or borrow books.',sentence:'We went to the ___ to find a book.'},
  {word:'schedule',he:'לוח זמנים',category:'School',pos:'noun',level:2,definition:'A plan that shows times and activities.',sentence:'Check the ___ to see when English starts.'},
  {word:'exam',he:'מבחן',category:'School',pos:'noun',level:2,definition:'A test of what you know.',sentence:'We studied hard for the ___.'},
  {word:'study',he:'ללמוד',category:'School',pos:'verb',level:1,definition:'To spend time learning about a subject.',sentence:'I ___ English before the test.'},
  {word:'read',he:'לקרוא',category:'School',pos:'verb',level:1,definition:'To look at and understand written words.',sentence:'We ___ a short story in class.'},
  {word:'write',he:'לכתוב',category:'School',pos:'verb',level:1,definition:'To make words or sentences with letters.',sentence:'Please ___ your answer in the notebook.'},

  {word:'volleyball',he:'כדורעף',category:'Sports',pos:'noun',level:1,definition:'A sport where teams hit a ball over a net.',sentence:'We play ___ in the gym.'},
  {word:'coach',he:'מאמן',category:'Sports',pos:'noun',level:1,definition:'A person who trains athletes or a team.',sentence:'The ___ showed us a new exercise.'},
  {word:'training',he:'אימון',category:'Sports',pos:'noun',level:1,definition:'Practice that helps improve performance.',sentence:'Our ___ starts at five o’clock.'},
  {word:'serve',he:'להגיש',category:'Sports',pos:'verb',level:2,definition:'To start a point by hitting the ball into play.',sentence:'The player will ___ from behind the line.'},
  {word:'jump',he:'לקפוץ',category:'Sports',pos:'verb',level:1,definition:'To push yourself off the ground.',sentence:'You need to ___ to reach the ball.'},
  {word:'exhausted',he:'מותש',category:'Sports',pos:'adjective',level:2,definition:'Extremely tired.',sentence:'After the long match, I felt ___.'},
  {word:'run',he:'לרוץ',category:'Sports',pos:'verb',level:1,definition:'To move quickly on foot.',sentence:'We ___ around the court to warm up.'},
  {word:'swim',he:'לשחות',category:'Sports',pos:'verb',level:1,definition:'To move through water using your body.',sentence:'They ___ in the pool every Friday.'},
  {word:'play',he:'לשחק',category:'Sports',pos:'verb',level:1,definition:'To take part in a game or sport.',sentence:'We ___ volleyball after school.'},

  {word:'doctor',he:'רופא',category:'Jobs',pos:'noun',level:1,definition:'A person who treats sick or injured people.',sentence:'The ___ checked my arm.'},
  {word:'chef',he:'שף',category:'Jobs',pos:'noun',level:1,definition:'A professional cook.',sentence:'The ___ prepared dinner in the restaurant.'},
  {word:'pilot',he:'טייס',category:'Jobs',pos:'noun',level:1,definition:'A person who flies an airplane.',sentence:'The ___ flew the plane to London.'},
  {word:'firefighter',he:'כבאי',category:'Jobs',pos:'noun',level:2,definition:'A person whose job is to put out fires.',sentence:'The ___ entered the building to help.'},
  {word:'mechanic',he:'מכונאי',category:'Jobs',pos:'noun',level:2,definition:'A person who repairs machines or cars.',sentence:'The ___ fixed our car.'},
  {word:'photographer',he:'צלם',category:'Jobs',pos:'noun',level:2,definition:'A person who takes photographs professionally.',sentence:'The ___ took pictures at the event.'},

  {word:'friendly',he:'ידידותי',category:'Personality',pos:'adjective',level:1,definition:'Kind and pleasant toward other people.',sentence:'Our new classmate is very ___.',opposite:'unfriendly'},
  {word:'brave',he:'אמיץ',category:'Personality',pos:'adjective',level:1,definition:'Not afraid to face danger or difficulty.',sentence:'The ___ firefighter entered the building.',opposite:'cowardly'},
  {word:'patient',he:'סבלני',category:'Personality',pos:'adjective',level:2,definition:'Able to wait calmly.',sentence:'A good teacher is often ___.',opposite:'impatient'},
  {word:'honest',he:'ישר',category:'Personality',pos:'adjective',level:2,definition:'Someone who tells the truth.',sentence:'She was ___ and told us what happened.',opposite:'dishonest'},
  {word:'generous',he:'נדיב',category:'Personality',pos:'adjective',level:2,definition:'Willing to give or share with others.',sentence:'It was ___ of him to donate the books.',opposite:'selfish'},
  {word:'quiet',he:'שקט',category:'Personality',pos:'adjective',level:1,definition:'Making little or no noise.',sentence:'The room became ___ during the test.',opposite:'noisy'},

  {word:'mother',he:'אמא',category:'Family',pos:'noun',level:1,definition:'A female parent.',sentence:'My ___ makes breakfast in the morning.'},
  {word:'brother',he:'אח',category:'Family',pos:'noun',level:1,definition:'A male sibling.',sentence:'My ___ is older than me.'},
  {word:'sister',he:'אחות',category:'Family',pos:'noun',level:1,definition:'A female sibling.',sentence:'My ___ and I walk to school together.'},
  {word:'grandmother',he:'סבתא',category:'Family',pos:'noun',level:1,definition:'The mother of your mother or father.',sentence:'My ___ tells great stories.'},
  {word:'parents',he:'הורים',category:'Family',pos:'noun',level:2,definition:'A mother and father, or people who raise a child.',sentence:'My ___ came to the school meeting.'},
  {word:'cousin',he:'בן/בת דוד',category:'Family',pos:'noun',level:2,definition:'The child of your aunt or uncle.',sentence:'My ___ visits us during the holidays.'},

  {word:'kitchen',he:'מטבח',category:'Home',pos:'noun',level:1,definition:'The room where food is prepared.',sentence:'We cook dinner in the ___.'},
  {word:'bedroom',he:'חדר שינה',category:'Home',pos:'noun',level:1,definition:'A room where someone sleeps.',sentence:'My bed is in my ___.'},
  {word:'sofa',he:'ספה',category:'Home',pos:'noun',level:1,definition:'A long comfortable seat for several people.',sentence:'We sat on the ___ to watch TV.'},
  {word:'mirror',he:'מראה',category:'Home',pos:'noun',level:1,definition:'A surface that shows your reflection.',sentence:'I looked in the ___ before leaving.'},
  {word:'blanket',he:'שמיכה',category:'Home',pos:'noun',level:2,definition:'A warm covering used on a bed.',sentence:'I used a ___ because the room was cold.'},
  {word:'shelf',he:'מדף',category:'Home',pos:'noun',level:2,definition:'A flat surface used to hold objects.',sentence:'The books are on the ___.'},
  {word:'cook',he:'לבשל',category:'Home',pos:'verb',level:1,definition:'To prepare food using heat.',sentence:'We ___ dinner in the kitchen.'},
  {word:'sleep',he:'לישון',category:'Home',pos:'verb',level:1,definition:'To rest with your eyes closed.',sentence:'I usually ___ eight hours at night.'},
  {word:'clean',he:'לנקות',category:'Home',pos:'verb',level:1,definition:'To remove dirt and make something tidy.',sentence:'We ___ the room before guests arrive.'},

  {word:'airport',he:'שדה תעופה',category:'Travel',pos:'noun',level:1,definition:'A place where airplanes arrive and leave.',sentence:'We arrived at the ___ two hours before the flight.'},
  {word:'ticket',he:'כרטיס',category:'Travel',pos:'noun',level:1,definition:'A document that lets you travel or enter somewhere.',sentence:'I showed my ___ before getting on the train.'},
  {word:'suitcase',he:'מזוודה',category:'Travel',pos:'noun',level:1,definition:'A case used to carry clothes when traveling.',sentence:'I packed my clothes in a ___.'},
  {word:'passport',he:'דרכון',category:'Travel',pos:'noun',level:2,definition:'An official document used for international travel.',sentence:'Do not forget your ___ at the airport.'},
  {word:'postcard',he:'גלויה',category:'Travel',pos:'noun',level:2,definition:'A card sent or bought during a trip.',sentence:'Tom bought a giraffe ___ at the zoo.'},
  {word:'journey',he:'מסע',category:'Travel',pos:'noun',level:2,definition:'The act of traveling from one place to another.',sentence:'The long ___ took six hours.'},
  {word:'travel',he:'לטייל / לנסוע',category:'Travel',pos:'verb',level:1,definition:'To go from one place to another.',sentence:'We ___ by train when we visit the city.'},
  {word:'walk',he:'ללכת',category:'Travel',pos:'verb',level:1,definition:'To move on foot at a normal speed.',sentence:'We ___ from the hotel to the museum.'},
  {word:'pack',he:'לארוז',category:'Travel',pos:'verb',level:2,definition:'To put things into a bag or suitcase for a trip.',sentence:'I ___ my clothes before the flight.'},

  {word:'sunny',he:'שמשי',category:'Weather',pos:'adjective',level:1,definition:'Bright with a lot of sunshine.',sentence:'It is ___ today, so we can go outside.',opposite:'cloudy'},
  {word:'cold',he:'קר',category:'Weather',pos:'adjective',level:1,definition:'Having a low temperature.',sentence:'The wind was very ___.',opposite:'hot'},
  {word:'hot',he:'חם',category:'Weather',pos:'adjective',level:1,definition:'Having a high temperature.',sentence:'It is very ___ in August.',opposite:'cold'},
  {word:'windy',he:'סוער ברוח',category:'Weather',pos:'adjective',level:2,definition:'Having a lot of wind.',sentence:'It was so ___ that my hat flew away.',opposite:'calm'},
  {word:'dry',he:'יבש',category:'Weather',pos:'adjective',level:2,definition:'With little or no rain or moisture.',sentence:'The desert is usually very ___.',opposite:'wet'},
  {word:'stormy',he:'סוער',category:'Weather',pos:'adjective',level:2,definition:'With strong wind, rain, thunder or lightning.',sentence:'The weather became ___ in the evening.',opposite:'calm'}
];

const TYPES = [
  {key:'sentence',label:'Complete the Sentence'},
  {key:'translation',label:'Translation'},
  {key:'opposite',label:'Opposites'},
  {key:'semantic',label:'Semantic Field'},
  {key:'definition',label:'English Definition'},
  {key:'spelling',label:'Spelling'},
  {key:'category',label:'Word Category'},
  {key:'pos',label:'Part of Speech'}
];
const CATEGORIES=[...new Set(WORDS.map(w=>w.category))];

function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function unique(a){return [...new Set(a)];}
function pick(a,n){return shuffle(a).slice(0,n);}
function difficultyWords(words,d){
  if(d==='easy') return words.filter(w=>w.level===1);
  if(d==='medium') return words.filter(w=>w.level<=2);
  if(d==='hard') {
    const harder=words.filter(w=>w.level>=2);
    return harder.length>=4?harder:words;
  }
  return words;
}
function samePosDistractors(target,pool,n=3){
  let a=pool.filter(w=>w.word!==target.word&&w.pos===target.pos).map(w=>w.word);
  if(a.length<n)a=a.concat(pool.filter(w=>w.word!==target.word).map(w=>w.word));
  return pick(unique(a),n);
}
function spellingVariants(word){
  const out=[];
  if(word.length>3){
    const i=Math.max(1,Math.floor(word.length/2)-1);
    out.push(word.slice(0,i)+word[i+1]+word[i]+word.slice(i+2));
    out.push(word.slice(0,i)+word.slice(i+1));
    out.push(word.slice(0,i)+word[i]+word.slice(i));
  }
  const vowels={a:'e',e:'a',i:'e',o:'a',u:'o'};
  let changed=false,chars=[...word];
  for(let i=0;i<chars.length;i++){if(vowels[chars[i]]){chars[i]=vowels[chars[i]];changed=true;break;}}
  if(changed)out.push(chars.join(''));
  out.push(word+'e',word.slice(0,-1)+'y');
  return pick(unique(out.filter(x=>x!==word)),3);
}
function mixAnswers(correct,distractors){
  const items=shuffle([{text:correct,ok:true},...distractors.slice(0,3).map(text=>({text,ok:false}))]);
  return {a:items.map(x=>x.text),c:items.findIndex(x=>x.ok)};
}
function makeQuestion(type,w,pool,time){
  if(type==='translation'){
    const d=pick(unique(pool.filter(x=>x.word!==w.word).map(x=>x.he)),3);if(d.length<3)return null;
    return {type,category:w.category,q:'What is the Hebrew meaning of '+w.word.toUpperCase()+'?',...mixAnswers(w.he,d),t:time,e:w.word.toUpperCase()+' = '+w.he+'.'};
  }
  if(type==='sentence'){
    const d=samePosDistractors(w,pool,3);if(d.length<3)return null;
    return {type,category:w.category,q:w.sentence,...mixAnswers(w.word,d),t:time,e:w.word.toUpperCase()+' fits both the meaning and the grammar.'};
  }
  if(type==='opposite'){
    if(!w.opposite)return null;
    const d=pick(unique(pool.filter(x=>x.word!==w.word).flatMap(x=>[x.word,x.opposite]).filter(Boolean).filter(x=>x!==w.opposite)),3);if(d.length<3)return null;
    return {type,category:w.category,q:'What is the opposite of '+w.word.toUpperCase()+'?',...mixAnswers(w.opposite,d),t:time,e:w.word.toUpperCase()+' ↔ '+w.opposite.toUpperCase()+'.'};
  }
  if(type==='semantic'){
    const same=pool.filter(x=>x.category===w.category&&x.word!==w.word);
    const others=pool.filter(x=>x.category!==w.category);
    if(same.length<3||others.length<3)return null;
    const context=pick(same,3).map(x=>x.word).join(' · ');
    const d=pick(unique(others.map(x=>x.word)),3);
    return {type,category:w.category,q:'Which word belongs to the same semantic field: '+context+'?',...mixAnswers(w.word,d),t:time,e:w.word.toUpperCase()+' belongs to the '+w.category+' semantic field.'};
  }
  if(type==='definition'){
    const d=pick(unique(pool.filter(x=>x.word!==w.word).map(x=>x.definition)),3);if(d.length<3)return null;
    return {type,category:w.category,q:w.word.toUpperCase(),...mixAnswers(w.definition,d),t:time,e:w.word.toUpperCase()+': '+w.definition};
  }
  if(type==='spelling'){
    const d=spellingVariants(w.word);if(d.length<3)return null;
    return {type,category:w.category,q:'Which spelling is correct?',...mixAnswers(w.word,d),t:time,e:'Correct spelling: '+w.word.toUpperCase()+'.'};
  }
  if(type==='category'){
    const d=pick(CATEGORIES.filter(c=>c!==w.category),3);if(d.length<3)return null;
    return {type,category:w.category,q:'Which category does '+w.word.toUpperCase()+' belong to?',...mixAnswers(w.category,d),t:time,e:w.word.toUpperCase()+' belongs to '+w.category+'.'};
  }
  if(type==='pos'){
    const labels={noun:'Noun',verb:'Verb',adjective:'Adjective',adverb:'Adverb'};
    const correct=labels[w.pos]||w.pos;
    const all=['Noun','Verb','Adjective','Adverb'];
    return {type,category:w.category,q:'What part of speech is '+w.word.toUpperCase()+'?',...mixAnswers(correct,all.filter(x=>x!==correct)),t:time,e:w.word.toUpperCase()+' is a '+correct.toLowerCase()+'.'};
  }
  return null;
}

const CATEGORY_ALIASES = {
  Animals:['animals','animal','חיות','בעלי חיים'],
  Food:['food','foods','אוכל','מזון'],
  School:['school','בית ספר','לימודים'],
  Sports:['sports','sport','ספורט'],
  Jobs:['jobs','job','professions','profession','מקצועות','מקצוע'],
  Personality:['personality','traits','אופי','תכונות'],
  Family:['family','משפחה'],
  Home:['home','house','בית'],
  Travel:['travel','trip','trips','טיול','טיולים','נסיעות'],
  Weather:['weather','מזג אוויר']
};
const POS_ALIASES = {
  verb:['verbs','verb','פעלים','פועל'],
  noun:['nouns','noun','שמות עצם','שם עצם'],
  adjective:['adjectives','adjective','תארים','שמות תואר','שם תואר']
};
function normalizeTopicPrompt(prompt){
  return String(prompt||'').trim().toLowerCase().replace(/[־–—]/g,'-');
}
function wordFilter(words,config){
  let out=[...words];
  if(config.categories&&config.categories.length) out=out.filter(w=>config.categories.includes(w.category));
  if(config.pos) out=out.filter(w=>w.pos===config.pos);
  return out;
}
function resolveTopicPrompt(prompt){
  const text=normalizeTopicPrompt(prompt);
  if(!text)return null;
  const categories=[];
  for(const [category,aliases] of Object.entries(CATEGORY_ALIASES)){
    if(aliases.some(alias=>text.includes(alias)))categories.push(category);
  }
  let pos=null;
  for(const [key,aliases] of Object.entries(POS_ALIASES)){
    if(aliases.some(alias=>text.includes(alias))){pos=key;break;}
  }
  if(!categories.length&&!pos)return null;
  let recommendedTypes;
  if(pos==='verb') recommendedTypes=['sentence','translation','definition','spelling','pos'];
  else if(pos==='adjective') recommendedTypes=['sentence','translation','opposite','definition','spelling'];
  else if(pos==='noun') recommendedTypes=['sentence','translation','semantic','definition','spelling'];
  else recommendedTypes=['sentence','translation','semantic','definition','spelling','category'];
  const preview=wordFilter(WORDS,{categories,pos});
  return {
    prompt:String(prompt).trim(),
    categories,
    pos,
    recommendedTypes,
    matchedWords:preview.length,
    label:[pos?pos+'s':'',...categories].filter(Boolean).join(' · ')
  };
}
function generateQuestionPool(config){
  const types=config.types&&config.types.length?config.types:TYPES.slice(0,5).map(t=>t.key);
  let targets=wordFilter(WORDS,config);
  targets=difficultyWords(targets,config.difficulty||'mixed');
  const distractorPool=difficultyWords(WORDS,config.difficulty||'mixed');
  const time=Number(config.time)||20;
  const out=[];
  for(const type of types){
    for(const w of targets){
      const q=makeQuestion(type,w,distractorPool,time);
      if(q)out.push(q);
    }
  }
  return out;
}
function buildGeneratedDeck(config){
  const target=Math.max(5,Math.min(40,Number(config.count)||20));
  const pool=generateQuestionPool(config);
  if(!pool.length)return [];
  const types=config.types&&config.types.length?config.types:TYPES.slice(0,5).map(t=>t.key);
  const buckets=Object.fromEntries(types.map(t=>[t,shuffle(pool.filter(q=>q.type===t))]));
  const deck=[];
  let i=0;
  while(deck.length<target&&i<target*types.length*2){
    const t=types[i%types.length],b=buckets[t];
    if(b&&b.length)deck.push(b.shift());
    i++;
    if(Object.values(buckets).every(x=>!x.length))break;
  }
  return shuffle(deck.slice(0,target));
}

window.EnglishKahootGenerator={WORDS,TYPES,CATEGORIES,wordFilter,resolveTopicPrompt,generateQuestionPool,buildGeneratedDeck};
})();