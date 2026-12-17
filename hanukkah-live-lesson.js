(function(){
  const vocabulary = [
    {word:'gather', he:'להתאסף', group:'verb'},
    {word:'prepare', he:'להכין', group:'verb'},
    {word:'grate', he:'לגרר', group:'verb'},
    {word:'fry', he:'לטגן', group:'verb'},
    {word:'serve', he:'להגיש', group:'verb'},
    {word:'prefer', he:'להעדיף', group:'verb'},
    {word:'pack', he:'לארוז', group:'verb'},
    {word:'refill', he:'למלא מחדש', group:'verb'},
    {word:'crispy', he:'פריך', group:'food'},
    {word:'greasy', he:'שמנוני', group:'food'},
    {word:'filling', he:'משביע', group:'food'},
    {word:'starving', he:'רעב מאוד', group:'state'},
    {word:'satisfied', he:'שבע / מסופק', group:'state'},
    {word:'uncomfortable', he:'לא בנוח', group:'state'},
    {word:'leftovers', he:'שאריות', group:'meal'},
    {word:'traditions', he:'מסורות', group:'meal'}
  ];

  const optionMap = {
    gather:['להתאסף','להגיש','לארוז','לטגן'],
    prepare:['להכין','להעדיף','לגרר','למלא מחדש'],
    grate:['לגרר','לטגן','לארוז','להתאסף'],
    fry:['לטגן','להגיש','להכין','להעדיף'],
    serve:['להגיש','לארוז','להתאסף','לגרר'],
    prefer:['להעדיף','להכין','למלא מחדש','לטגן'],
    pack:['לארוז','להגיש','לגרר','להתאסף'],
    refill:['למלא מחדש','להכין','לטגן','להעדיף'],
    crispy:['פריך','שמנוני','משביע','שבע / מסופק'],
    greasy:['שמנוני','פריך','רעב מאוד','לא בנוח'],
    filling:['משביע','שמנוני','שבע / מסופק','פריך'],
    starving:['רעב מאוד','שבע / מסופק','לא בנוח','משביע'],
    satisfied:['שבע / מסופק','רעב מאוד','שמנוני','פריך'],
    uncomfortable:['לא בנוח','משביע','רעב מאוד','שמנוני'],
    leftovers:['שאריות','מסורות','מרכיבים','מנות'],
    traditions:['מסורות','שאריות','מרכיבים','מנות']
  };

  const listenSentenceMap = {
    gather:'We gather around the table for Hanukkah dinner.',
    prepare:'We prepare the meal before the guests arrive.',
    grate:'My uncle grates the potatoes for the latkes.',
    fry:'My aunt fries the latkes in hot oil.',
    serve:'Grandma serves the latkes while they are warm.',
    prefer:'I prefer savory latkes to sweet doughnuts.',
    pack:'We pack the leftovers after dinner.',
    refill:'Dad refills our drinks during the meal.',
    crispy:'The latkes are hot and crispy.',
    greasy:'Too much oil can make the latkes greasy.',
    filling:'The soup and latkes are very filling.',
    starving:'I was starving before the Hanukkah meal.',
    satisfied:'After dinner, I felt satisfied.',
    uncomfortable:'I felt uncomfortable after eating too much.',
    leftovers:'We put the leftovers in the fridge.',
    traditions:'Lighting candles is one of our family traditions.'
  };

  const listenSentenceHeMap = {
    gather:'אנחנו מתאספים סביב השולחן לארוחת חנוכה.',
    prepare:'אנחנו מכינים את הארוחה לפני שהאורחים מגיעים.',
    grate:'דוד שלי מגרר את תפוחי האדמה ללביבות.',
    fry:'דודה שלי מטגנת את הלביבות בשמן חם.',
    serve:'סבתא מגישה את הלביבות כשהן חמות.',
    prefer:'אני מעדיף לביבות מלוחות על פני סופגניות מתוקות.',
    pack:'אנחנו אורזים את השאריות אחרי ארוחת הערב.',
    refill:'אבא ממלא מחדש את השתייה שלנו במהלך הארוחה.',
    crispy:'הלביבות חמות ופריכות.',
    greasy:'יותר מדי שמן יכול להפוך את הלביבות לשמנוניות.',
    filling:'המרק והלביבות מאוד משביעים.',
    starving:'הייתי רעב מאוד לפני ארוחת החנוכה.',
    satisfied:'אחרי ארוחת הערב הרגשתי שבע ומסופק.',
    uncomfortable:'הרגשתי לא בנוח אחרי שאכלתי יותר מדי.',
    leftovers:'אנחנו שמים את השאריות במקרר.',
    traditions:'הדלקת נרות היא אחת המסורות המשפחתיות שלנו.'
  };

  const wordBanks = [
    {
      title:'Word Bank 1 — Getting Ready for Hanukkah',
      paragraph:'On Hanukkah evening, my family [[gathers]] at my grandparents’ house for a special celebration. Everyone helps to [[prepare]] the meal. My uncle [[grates]] the potatoes, my aunt [[fries]] them in hot oil, and my grandmother prepares several traditional dishes. The kitchen smells amazing. The latkes are [[crispy]] on the outside, but a little [[greasy]] because of the oil. By the time dinner is ready, I am absolutely [[starving]].',
      bank:['gathers','prepare','grates','fries','crispy','greasy','starving','satisfied','decorate','salty']
    },
    {
      title:'Word Bank 2 — Around the Table',
      paragraph:'When all the food is ready, we [[gather]] around the table and begin the meal. My grandfather [[serves]] the latkes while my mother brings a fresh salad and warm bread. I usually [[prefer]] savory food, so I choose the latkes before the doughnuts. My cousin says the latkes are too [[greasy]] for him, but I think they are delicious and very [[filling]]. After two latkes, some salad and a bowl of soup, I already feel quite [[satisfied]], but everyone keeps telling me to taste one more dish.',
      bank:['gather','serves','prefer','greasy','filling','satisfied','sweet','refill','exhausted','decorate']
    },
    {
      title:'Word Bank 3 — After the Celebration',
      paragraph:'After the meal, the table is still covered with plates, serving dishes and [[leftovers]]. Some people are completely [[satisfied]] because they ate too much, while others are still tasting the desserts. My grandmother carefully [[packs]] the remaining food into containers so nothing is wasted. My father [[refills]] everyone’s drinks, and my cousins begin to clean the table. Even though I feel slightly [[uncomfortable]] after such a rich meal, I still join them. We talk about family [[traditions]], laugh about old stories and finish the evening together by the candlelight.',
      bank:['leftovers','satisfied','packs','refills','uncomfortable','traditions','gathering','savory','energetic','ingredients']
    }
  ];

  const textReviewSections = [
    {
      title:'Paragraph 1 — Getting Ready for Hanukkah',
      english:wordBanks[0].paragraph.replace(/\[\[|\]\]/g,''),
      translation:'בערב חנוכה, המשפחה שלי מתאספת בבית סבא וסבתא לחגיגה מיוחדת. כולם עוזרים להכין את הארוחה. דוד שלי מגרר את תפוחי האדמה, דודה שלי מטגנת אותם בשמן חם, וסבתא שלי מכינה כמה מאכלים מסורתיים. המטבח מריח נהדר. הלביבות פריכות מבחוץ, אבל מעט שמנוניות בגלל השמן. עד שהארוחה מוכנה, אני כבר רעב מאוד.',
      notes:['gather = להתאסף יחד','crispy = פריך מבחוץ','greasy = שמנוני בגלל הרבה שמן','starving = רעב מאוד, חזק יותר מ-hungry']
    },
    {
      title:'Paragraph 2 — Around the Table',
      english:wordBanks[1].paragraph.replace(/\[\[|\]\]/g,''),
      translation:'כשכל האוכל מוכן, אנחנו מתאספים סביב השולחן ומתחילים בארוחה. סבא שלי מגיש את הלביבות בזמן שאמא שלי מביאה סלט טרי ולחם חם. אני בדרך כלל מעדיף אוכל מלוח, ולכן בוחר בלביבות לפני הסופגניות. בן הדוד שלי אומר שהלביבות שמנוניות מדי בשבילו, אבל לדעתי הן טעימות ומשביעות מאוד. אחרי שתי לביבות, סלט וקערת מרק, אני כבר מרגיש שבע ומסופק, אבל כולם ממשיכים להגיד לי לטעום עוד מנה.',
      notes:['prefer = להעדיף דבר אחד על אחר','savory = מלוח / לא מתוק','filling = משביע','satisfied = שבע ומסופק']
    },
    {
      title:'Paragraph 3 — After the Celebration',
      english:wordBanks[2].paragraph.replace(/\[\[|\]\]/g,''),
      translation:'אחרי הארוחה, השולחן עדיין מכוסה בצלחות, כלי הגשה ושאריות. חלק מהאנשים שבעים לגמרי כי אכלו יותר מדי, בזמן שאחרים עדיין טועמים את הקינוחים. סבתא שלי אורזת בזהירות את האוכל שנשאר בקופסאות כדי ששום דבר לא יתבזבז. אבא שלי ממלא מחדש לכולם את השתייה, ובני הדודים שלי מתחילים לנקות את השולחן. למרות שאני מרגיש מעט לא בנוח אחרי ארוחה כל כך כבדה, אני עדיין מצטרף אליהם. אנחנו מדברים על מסורות משפחתיות, צוחקים על סיפורים ישנים ומסיימים את הערב יחד לאור הנרות.',
      notes:['leftovers = אוכל שנשאר אחרי הארוחה','pack = לארוז לשימוש מאוחר יותר','refill = למלא מחדש','uncomfortable = לא בנוח','traditions = מנהגים שחוזרים שוב ושוב במשפחה']
    }
  ];

  const wordSearchWords = [
    'hanukkah','menorah','candles','dreidel','miracle','traditions','celebration','family',
    'latkes','doughnuts','potatoes','oil','dinner','dessert','leftovers','ingredients',
    'crispy','greasy','starving','filling'
  ];

  const finalRounds = [
    {sentence:'She carefully grates the potatoes.', translation:'היא מגררת בזהירות את תפוחי האדמה.', scrambled:['potatoes','carefully','the','grates','She']},
    {sentence:'We gather around the table for dinner.', translation:'אנחנו מתאספים סביב השולחן לארוחת הערב.', scrambled:['table','dinner','We','the','around','for','gather']},
    {sentence:'The latkes are crispy and filling.', translation:'הלביבות פריכות ומשביעות.', scrambled:['filling','latkes','and','are','The','crispy']},
    {sentence:'My grandmother packs the leftovers after the meal.', translation:'סבתא שלי אורזת את השאריות אחרי הארוחה.', scrambled:['leftovers','the','My','meal','packs','after','grandmother','the']},
    {sentence:'After dinner we pack the leftovers and clean together.', translation:'אחרי ארוחת הערב אנחנו אורזים את השאריות ומנקים יחד.', scrambled:['together','leftovers','After','clean','we','dinner','and','pack','the'], multiplier:2}
  ];

  const speedItems = vocabulary.map(v=>({term:v.word, answer:v.he, options:optionMap[v.word]}));
  const listenItems = vocabulary.map(v=>({term:v.word, answer:v.he, options:optionMap[v.word], sentence:listenSentenceMap[v.word], sentenceHe:listenSentenceHeMap[v.word]}));

  const trueFalseItems = [
    {prompt:'Latkes are usually fried in oil.', answer:'True', options:['True','False'], explanation:'Latkes are traditionally fried in oil, connecting to the Hanukkah oil story.', explanationHe:'לביבות מטוגנות באופן מסורתי בשמן, כחלק מהקשר של חנוכה לסיפור נס השמן.'},
    {prompt:'Leftovers are food that has not been eaten yet.', answer:'True', options:['True','False'], explanation:'Leftovers are food that remains after a meal and can be saved for later.', explanationHe:'שאריות הן אוכל שנשאר אחרי הארוחה ואפשר לשמור אותו לאחר כך.'},
    {prompt:'If you are starving, you are completely full.', answer:'False', options:['True','False'], explanation:'Starving means extremely hungry, not full.', explanationHe:'Starving פירושו רעב מאוד, ולא שבע.'},
    {prompt:'Crispy food is usually soft and wet on the outside.', answer:'False', options:['True','False'], explanation:'Crispy describes food that is pleasantly firm or crunchy on the outside.', explanationHe:'Crispy מתאר אוכל שהוא פריך או קראנצ׳י מבחוץ.'},
    {prompt:'Families can have different Hanukkah traditions.', answer:'True', options:['True','False'], explanation:'Traditions are repeated customs, and different families can celebrate in different ways.', explanationHe:'מסורות הן מנהגים שחוזרים על עצמם, ומשפחות שונות יכולות לחגוג בדרכים שונות.'},
    {prompt:'To refill a drink means to empty the glass.', answer:'False', options:['True','False'], explanation:'To refill means to fill something again after some or all of it has been used.', explanationHe:'To refill פירושו למלא משהו מחדש אחרי שהשתמשו בחלק ממנו או בכולו.'}
  ];

  const mistakeItems = [
    {
      prompt:'My grandmother pack the leftovers after dinner.',
      answer:'pack',
      correction:'packs',
      translation:'סבתא שלי אורזת את השאריות אחרי ארוחת הערב.',
      explanation:'In the Present Simple, a third-person singular subject (he / she / it) takes a verb with -s: grandmother packs.',
      explanationHe:'ב-Present Simple, כשנושא המשפט הוא גוף שלישי יחיד (he / she / it), מוסיפים s לפועל: grandmother packs.',
      options:['My grandmother','pack','the leftovers','after dinner']
    },
    {
      prompt:'We gathers around the table for the meal.',
      answer:'gathers',
      correction:'gather',
      translation:'אנחנו מתאספים סביב השולחן לארוחה.',
      explanation:'With I / you / we / they in the Present Simple, use the base form of the verb without -s: we gather.',
      explanationHe:'ב-Present Simple, עם I / you / we / they משתמשים בצורת הבסיס של הפועל בלי s: we gather.',
      options:['We','gathers','around the table','for the meal']
    },
    {
      prompt:'The latkes is crispy and filling.',
      answer:'is',
      correction:'are',
      translation:'הלביבות פריכות ומשביעות.',
      explanation:'Latkes is plural, so the verb to be must also be plural: the latkes are, not the latkes is.',
      explanationHe:'Latkes הוא שם עצם ברבים, ולכן גם הפועל to be צריך להיות ברבים: the latkes are ולא the latkes is.',
      options:['The latkes','is','crispy','and filling']
    },
    {
      prompt:'My uncle grate the potatoes carefully.',
      answer:'grate',
      correction:'grates',
      translation:'דוד שלי מגרר את תפוחי האדמה בזהירות.',
      explanation:'My uncle is third-person singular, so in the Present Simple the verb takes -s: my uncle grates.',
      explanationHe:'My uncle הוא גוף שלישי יחיד, ולכן ב-Present Simple מוסיפים s לפועל: my uncle grates.',
      options:['My uncle','grate','the potatoes','carefully']
    },
    {
      prompt:'Dad refill everyone’s drinks during dinner.',
      answer:'refill',
      correction:'refills',
      translation:'אבא ממלא מחדש את השתייה של כולם במהלך ארוחת הערב.',
      explanation:'Dad is third-person singular, so the Present Simple verb takes -s: Dad refills.',
      explanationHe:'Dad הוא גוף שלישי יחיד, ולכן ב-Present Simple מוסיפים s לפועל: Dad refills.',
      options:['Dad','refill','everyone’s drinks','during dinner']
    },
    {
      prompt:'I prefers savory food to sweet doughnuts.',
      answer:'prefers',
      correction:'prefer',
      translation:'אני מעדיף אוכל מלוח על פני סופגניות מתוקות.',
      explanation:'With I in the Present Simple, use the base form without -s: I prefer.',
      explanationHe:'עם I ב-Present Simple משתמשים בצורת הבסיס של הפועל בלי s: I prefer.',
      options:['I','prefers','savory food','to sweet doughnuts']
    }
  ];

  const mysteryItems = [
    {clue:'You feel this when you have not eaten for a long time.', clueHe:'כך מרגישים כשלא אכלתם הרבה זמן.', answer:'starving', options:['starving','crispy','satisfied','greasy']},
    {clue:'Food that makes you feel full for a long time.', clueHe:'אוכל שגורם לכם להרגיש שבעים לאורך זמן.', answer:'filling', options:['filling','uncomfortable','leftovers','traditions']},
    {clue:'Food that is crunchy on the outside.', clueHe:'אוכל שהוא פריך מבחוץ.', answer:'crispy', options:['crispy','greasy','starving','satisfied']},
    {clue:'Food that remains after the meal is finished.', clueHe:'אוכל שנשאר אחרי שהארוחה הסתיימה.', answer:'leftovers', options:['leftovers','traditions','ingredients','dessert']},
    {clue:'Things a family does again every holiday or year.', clueHe:'דברים שמשפחה עושה שוב בכל חג או בכל שנה.', answer:'traditions', options:['traditions','leftovers','dinner','potatoes']},
    {clue:'To put food into containers or bags for later.', clueHe:'לשים אוכל בקופסאות או בשקיות כדי לשמור אותו לאחר כך.', answer:'pack', options:['pack','serve','grate','refill']}
  ];

  const stages = [
    ...wordBanks.map((b,i)=>({id:'wordbank-'+(i+1),type:'word_bank',title:b.title,paragraph:b.paragraph,bank:b.bank})),
    {id:'text-review',type:'text_review',title:'Understand the Text',sections:textReviewSections},
    {id:'speed-translation',type:'speed_translation',title:'Speed Translation',durationMs:8000,items:speedItems},
    {id:'word-search',type:'word_search',title:'Hanukkah Word Search',durationMs:150000,words:wordSearchWords},
    {id:'true-false',type:'true_false',title:'True or False',durationMs:8000,items:trueFalseItems},
    {id:'find-mistake',type:'find_mistake',title:'Find the Mistake',durationMs:14000,items:mistakeItems},
    {id:'mystery-word',type:'mystery_word',title:'Mystery Word',durationMs:10000,items:mysteryItems},
    {id:'listen-translate',type:'listen_translate',title:'Listen & Translate',durationMs:15000,items:listenItems},
    {id:'sentence-scramble',type:'sentence_scramble',title:'Hanukkah Final Challenge',durationMs:22000,rounds:finalRounds}
  ];

  function hashSeed(value){
    let h=2166136261>>>0;
    for(const ch of String(value||'')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}
    return h>>>0;
  }
  function rng(seed){
    let x=seed||123456789;
    return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296;};
  }
  function buildWordSearch(words,size=18,seed='hanukkah'){
    const clean=words.map(w=>String(w).toUpperCase().replace(/[^A-Z]/g,'')).filter(Boolean);
    const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
    for(let pass=0;pass<12;pass++){
      const random=rng(hashSeed(seed+'|'+pass+'|'+clean.join('|')));
      const grid=Array.from({length:size},()=>Array(size).fill(''));
      const placements={};
      let ok=true;
      for(const word of [...clean].sort((a,b)=>b.length-a.length)){
        let placed=false;
        for(let attempt=0;attempt<1500&&!placed;attempt++){
          const [dx,dy]=dirs[Math.floor(random()*dirs.length)];
          const x=Math.floor(random()*size),y=Math.floor(random()*size);
          const ex=x+dx*(word.length-1),ey=y+dy*(word.length-1);
          if(ex<0||ey<0||ex>=size||ey>=size)continue;
          let fits=true;
          for(let i=0;i<word.length;i++){
            const c=grid[y+dy*i][x+dx*i];
            if(c&&c!==word[i]){fits=false;break;}
          }
          if(!fits)continue;
          for(let i=0;i<word.length;i++)grid[y+dy*i][x+dx*i]=word[i];
          placements[word]={x1:x,y1:y,x2:ex,y2:ey};
          placed=true;
        }
        if(!placed){ok=false;break;}
      }
      if(!ok)continue;
      const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!grid[y][x])grid[y][x]=letters[Math.floor(random()*letters.length)];
      return {size,grid,placements};
    }
    throw new Error('Could not build word search');
  }

  function normalizeSentence(s){
    return String(s||'').toLowerCase().replace(/[.,!?;:'"’]/g,'').replace(/\s+/g,' ').trim();
  }

  window.HanukkahLesson = Object.freeze({
    title:'Hanukkah Live Challenge',
    vocabulary,
    stages,
    buildWordSearch,
    normalizeSentence
  });
})();