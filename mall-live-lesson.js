(function(){
  const vocabulary = [
    {word:'purchase',he:'רכישה / לרכוש',example:'I made a purchase at the clothing store.'},
    {word:'customer',he:'לקוח',example:'The customer asked for help.'},
    {word:'receipt',he:'קבלה',example:'Keep the receipt after you pay.'},
    {word:'refund',he:'החזר כספי',example:'She asked for a refund.'},
    {word:'exchange',he:'החלפה / להחליף',example:'He wanted to exchange the shirt.'},
    {word:'available',he:'זמין / קיים',example:'Is this size available?'},
    {word:'out of stock',he:'אזל מהמלאי',example:'The black shoes were out of stock.'},
    {word:'fitting room',he:'תא מדידה',example:'The fitting room is over there.'},
    {word:'try on',he:'למדוד',example:'Can I try on this jacket?'},
    {word:'fit',he:'להתאים במידה',example:'These jeans fit me well.'},
    {word:'tight',he:'צמוד / הדוק מדי',example:'The shirt is too tight.'},
    {word:'loose',he:'רחב מדי',example:'These pants are too loose.'},
    {word:'suitable',he:'מתאים',example:'This jacket is suitable for winter.'},
    {word:'match',he:'להתאים בצבע / בסגנון',example:'These shoes match your shirt.'},
    {word:'affordable',he:'במחיר סביר',example:'The shoes are affordable.'},
    {word:'overpriced',he:'יקר מדי',example:'The jacket is overpriced.'},
    {word:'bargain',he:'מציאה',example:'This bag was a real bargain.'},
    {word:'discount',he:'הנחה',example:'The store offers a 20% discount.'},
    {word:'budget',he:'תקציב',example:'I have a limited budget.'},
    {word:'compare',he:'להשוות',example:'We compared prices before buying.'},
    {word:'worth',he:'שווה',example:'This phone is worth the price.'},
    {word:'quality',he:'איכות',example:'The jacket is expensive but good quality.'},
    {word:'crowded',he:'עמוס',example:'The mall was very crowded.'},
    {word:'directory',he:'מפת / מדריך הקניון',example:'We checked the directory to find the store.'},
    {word:'queue',he:'תור',example:'We waited in a long queue.'}
  ];

  const expressions = [
    {word:'ask for a discount',he:'לבקש הנחה',example:'It was expensive, so he asked for a discount.'},
    {word:'compare prices',he:'להשוות מחירים',example:'We compared prices before choosing.'},
    {word:'get a refund',he:'לקבל החזר כספי',example:'The product was broken, so she got a refund.'},
    {word:'exchange an item',he:'להחליף מוצר',example:'The shirt was too small, so he exchanged it.'},
    {word:'try something on',he:'למדוד משהו',example:'She tried the dress on before buying it.'},
    {word:'stay within a budget',he:'להישאר במסגרת התקציב',example:'He stayed within his budget.'},
    {word:'be worth the price',he:'להיות שווה את המחיר',example:'The shoes were expensive but worth the price.'},
    {word:'change your mind',he:'לשנות את דעתך',example:'She changed her mind and bought the blue bag.'},
    {word:'wait in a queue',he:'לחכות בתור',example:'We waited in a queue at the cashier.'},
    {word:'make a purchase',he:'לבצע רכישה',example:'He made a purchase and received a receipt.'}
  ];

  const flashcards = [...vocabulary,...expressions];

  const wordBanks = [
    {
      title:'Text 1 — Arriving at the Mall',
      paragraph:'On Saturday afternoon, Maya, Tom and Daniel went to the mall. It was extremely [[crowded]], so they stopped near the entrance and checked the [[directory]] before choosing where to go. Maya had a limited [[budget]] and did not want to spend all her money in one store. The friends decided to [[compare]] prices before buying anything. In the first shop, Maya found an [[affordable]] T-shirt, but Daniel thought a similar jacket was [[overpriced]]. Tom noticed a backpack on sale and called it a real [[bargain]]. Before they left the store, they had to wait in a long [[queue]] at the cashier.',
      translation:'בשבת אחר הצהריים מאיה, טום ודניאל יצאו לקניון. הקניון היה עמוס מאוד, ולכן הם עצרו ליד הכניסה ובדקו את מפת הקניון לפני שבחרו לאן ללכת. למאיה היה תקציב מוגבל והיא לא רצתה להוציא את כל הכסף בחנות אחת. החברים החליטו להשוות מחירים לפני שיקנו משהו. בחנות הראשונה מאיה מצאה חולצה במחיר סביר, אבל דניאל חשב שמעיל דומה יקר מדי. טום הבחין בתיק בהנחה וקרא לו מציאה אמיתית. לפני שיצאו מהחנות הם נאלצו לחכות בתור ארוך בקופה.',
      bank:['crowded','directory','budget','compare','affordable','overpriced','bargain','queue','receipt','tight','refund','quality']
    },
    {
      title:'Text 2 — Shopping for Clothes',
      paragraph:'In the next store, Maya asked whether a blue jacket was [[available]] in her size. The salesperson showed her the [[fitting room]], so she could [[try on]] the jacket. The first one was too [[tight]], while the next size felt slightly [[loose]]. A third jacket seemed to [[fit]] perfectly and was more [[suitable]] for winter. Maya also checked whether the color would [[match]] her shoes. Although the price was higher, the [[quality]] was much better, so she decided to think before buying it.',
      translation:'בחנות הבאה מאיה שאלה אם מעיל כחול קיים במידה שלה. המוכר הראה לה את תא המדידה כדי שתוכל למדוד את המעיל. הראשון היה צמוד מדי, ואילו המידה הבאה הייתה מעט רחבה. מעיל שלישי התאים בדיוק והיה מתאים יותר לחורף. מאיה גם בדקה אם הצבע יתאים לנעליים שלה. למרות שהמחיר היה גבוה יותר, האיכות הייתה טובה בהרבה, ולכן היא החליטה לחשוב לפני שתקנה אותו.',
      bank:['available','fitting room','try on','tight','loose','fit','suitable','match','quality','refund','queue','purchase']
    },
    {
      title:'Text 3 — A Problem After the Purchase',
      paragraph:'Later, Daniel made a [[purchase]] at an electronics store and carefully kept the [[receipt]]. At home, he discovered that the headphones did not work properly. The next day, he returned to the mall as a [[customer]] with a complaint. The same model was [[out of stock]], so the cashier offered him an [[exchange]] for another product or a full [[refund]]. Daniel saw a better model with a small [[discount]]. It cost more, but he believed it was [[worth]] the extra money because of its better quality. He accepted the exchange and left satisfied.',
      translation:'מאוחר יותר דניאל ביצע רכישה בחנות אלקטרוניקה ושמר בזהירות את הקבלה. בבית הוא גילה שהאוזניות אינן פועלות כראוי. למחרת הוא חזר לקניון כלקוח עם תלונה. אותו דגם אזל מהמלאי, ולכן הקופאי הציע לו החלפה למוצר אחר או החזר כספי מלא. דניאל ראה דגם טוב יותר עם הנחה קטנה. הוא עלה יותר, אבל דניאל חשב שהוא שווה את הכסף הנוסף בגלל האיכות הטובה יותר. הוא הסכים להחלפה ויצא מרוצה.',
      bank:['purchase','receipt','customer','out of stock','exchange','refund','discount','worth','available','budget','loose','directory']
    }
  ];

  const textQuestionSets = [
    [
      {prompt:'Why did the friends check the directory?',answer:'To decide where to go',options:['To decide where to go','To get a refund','To find a fitting room','To compare sizes'],explanation:'The mall was crowded, so they used the directory to choose where to go.',memory:true},
      {prompt:'Maya had a limited budget, so she decided to…',answer:'compare prices before buying',options:['compare prices before buying','buy the first item she saw','ask for a refund','leave her receipt at home'],explanation:'A limited budget made her more careful with money.',causeEffect:true},
      {prompt:'Why did Daniel describe the jacket as overpriced?',answer:'He thought it cost too much',options:['He thought it cost too much','It was out of stock','It was too loose','It had no receipt'],explanation:'Overpriced means more expensive than it should be.',memory:true},
      {prompt:'Tom called the backpack a bargain because…',answer:'it was a good deal',options:['it was a good deal','it was too tight','it was broken','it was not available'],explanation:'A bargain is something bought for a very good price.',causeEffect:true},
      {prompt:'What happened before they left the first store?',answer:'They waited in a queue',options:['They waited in a queue','They got a refund','They exchanged a jacket','They used a fitting room'],explanation:'The text says there was a long queue at the cashier.',memory:true}
    ],
    [
      {prompt:'Why did Maya go to the fitting room?',answer:'To try on the jacket',options:['To try on the jacket','To get a refund','To check the directory','To wait in a queue'],explanation:'A fitting room is where customers try clothes on.',memory:true},
      {prompt:'The first jacket was too tight, so Maya…',answer:'tried a different size',options:['tried a different size','asked for a receipt','left the mall','bought it immediately'],explanation:'If clothing is too tight, trying another size is a logical result.',causeEffect:true},
      {prompt:'Which jacket fit Maya best?',answer:'The third jacket',options:['The third jacket','The first jacket','The second jacket','None of them'],explanation:'The third jacket seemed to fit perfectly.',memory:true},
      {prompt:'Why did Maya check the color of the jacket?',answer:'To see if it matched her shoes',options:['To see if it matched her shoes','To see if it was affordable','To ask for a discount','To find the receipt'],explanation:'Match means to look good together in color or style.',memory:true},
      {prompt:'The third jacket cost more, but Maya considered it because…',answer:'the quality was better',options:['the quality was better','it was out of stock','it was too loose','the cashier gave a refund'],explanation:'Higher quality can make a more expensive item worth considering.',causeEffect:true}
    ],
    [
      {prompt:'Why did Daniel keep the receipt?',answer:'He might need proof of purchase',options:['He might need proof of purchase','He wanted a discount','He needed the directory','He wanted to compare sizes'],explanation:'A receipt is useful when returning or exchanging an item.',memory:true},
      {prompt:'The headphones did not work, so Daniel…',answer:'returned to the store',options:['returned to the store','threw away the receipt','bought the same pair online','asked for a fitting room'],explanation:'The broken product caused him to return to the store.',causeEffect:true},
      {prompt:'Why could Daniel not exchange the headphones for the same model?',answer:'It was out of stock',options:['It was out of stock','It was too tight','He had no budget','The mall was crowded'],explanation:'Out of stock means the store has none available.',memory:true},
      {prompt:'What two solutions did the cashier offer?',answer:'An exchange or a refund',options:['An exchange or a refund','A discount or a directory','A fitting room or a queue','A bargain or a budget'],explanation:'The cashier offered another product or the money back.',memory:true},
      {prompt:'Daniel chose the better model because he believed…',answer:'it was worth the extra money',options:['it was worth the extra money','it was the cheapest item','it was too loose','it did not need a receipt'],explanation:'Worth the price means the value or quality justifies the cost.',causeEffect:true}
    ]
  ];

  const causeEffectItems = [
    {prompt:'The jacket was very expensive, so Daniel decided to…',answer:'ask for a discount',options:['ask for a discount','get a refund','wait in a queue','try it on'],explanation:'High price can lead a customer to ask for a lower price.',examMemory:true},
    {prompt:'Maya had only 150 shekels, so she needed to…',answer:'stay within a budget',options:['stay within a budget','exchange an item','make a purchase immediately','change the directory'],explanation:'A budget limits how much money you can spend.',examMemory:true},
    {prompt:'The same shoes cost less in another store, so Tom decided to…',answer:'compare prices',options:['compare prices','get a refund','try something on','wait in a queue'],explanation:'Comparing prices helps you choose the better deal.',examMemory:true},
    {prompt:'The shirt was too small, so Maya decided to…',answer:'exchange the item',options:['exchange the item','ask for a directory','make a purchase','wait in a queue'],explanation:'An exchange replaces one item with another.',examMemory:true},
    {prompt:'The headphones were broken, so Daniel wanted to…',answer:'get a refund',options:['get a refund','try them on','compare sizes','ask for a fitting room'],explanation:'A refund returns the customer’s money.',examMemory:true},
    {prompt:'The dress looked good on the hanger, so before buying it Maya wanted to…',answer:'try it on',options:['try it on','get a refund','compare receipts','exchange the cashier'],explanation:'Customers try clothes on to check size and fit.'},
    {prompt:'The cashier was busy and many people were waiting, so the friends had to…',answer:'wait in a queue',options:['wait in a queue','ask for a refund','change their size','check the quality'],explanation:'A queue is a line of people waiting.'},
    {prompt:'The shoes were expensive but lasted for years, so Maya said they…',answer:'were worth the price',options:['were worth the price','were out of stock','were too loose','needed a refund'],explanation:'Good quality can make an expensive product worth its price.',examMemory:true},
    {prompt:'Tom first wanted the black bag, but then preferred the blue one. He…',answer:'changed his mind',options:['changed his mind','got a refund','made a queue','asked for a receipt'],explanation:'Change your mind means to make a different decision.'},
    {prompt:'Daniel paid for the headphones and received a receipt. He…',answer:'made a purchase',options:['made a purchase','asked for a discount','tried something on','checked the directory'],explanation:'A completed act of buying is a purchase.'},
    {prompt:'Maya asked for a discount because…',answer:'the jacket was overpriced',options:['the jacket was overpriced','the jacket was loose','the store was empty','she lost the directory'],explanation:'This reverses the cause-and-effect pattern.',examMemory:true},
    {prompt:'Daniel got a refund because…',answer:'the product was faulty',options:['the product was faulty','the fitting room was busy','he liked the product','the mall was affordable'],explanation:'A faulty product is a reasonable cause for requesting a refund.',examMemory:true}
  ];

  const situationItems = [
    {prompt:'You want to know whether a shirt comes in a larger size. What would you say?',answer:'Do you have this in a larger size?',options:['Do you have this in a larger size?','Can I get a refund for the mall?','Where is my budget?','Is the queue affordable?'],explanation:'This is the natural question for checking another size.',examMemory:true},
    {prompt:'You want to check how a jacket looks on you. What would you say?',answer:'Can I try it on?',options:['Can I try it on?','Can I refund it on?','Can I queue it?','Can I directory it?'],explanation:'Try it on is the standard phrase for clothes.',examMemory:true},
    {prompt:'An item is too expensive. What could you politely ask?',answer:'Could I get a discount?',options:['Could I get a discount?','Could I get a fitting room back?','Could I get a queue?','Could I become out of stock?'],explanation:'A discount reduces the price.',examMemory:true},
    {prompt:'You want your money back for a broken product. What would you say?',answer:'I would like a refund, please.',options:['I would like a refund, please.','I would like a directory, please.','I would like to be crowded.','I would like a budget size.'],explanation:'Refund is the correct term for money returned.'},
    {prompt:'You cannot find a store in the mall. What should you ask?',answer:'Where can I find the directory?',options:['Where can I find the directory?','Where can I exchange my budget?','Where can I try on a receipt?','Where can I compare a queue?'],explanation:'The directory helps you locate stores.'},
    {prompt:'You paid and want proof of purchase. What should you ask for?',answer:'Can I have the receipt, please?',options:['Can I have the receipt, please?','Can I have the loose, please?','Can I have the crowded, please?','Can I have the quality, please?'],explanation:'A receipt is proof of purchase.'},
    {prompt:'You want to know whether the item is currently in the store. What should you ask?',answer:'Is this item available?',options:['Is this item available?','Is this item a queue?','Is this item a budget?','Is this item a directory?'],explanation:'Available asks whether the store has the item.'},
    {prompt:'The size is wrong and you want another one, not your money back. What should you say?',answer:'I would like to exchange this item.',options:['I would like to exchange this item.','I would like to refund the mall.','I would like to compare the cashier.','I would like to crowd this item.'],explanation:'Exchange is used when replacing an item.'}
  ];

  const mistakeItems = [
    {prompt:'She ask for a discount because the jacket is expensive.',answer:'ask',correction:'asks',options:['She','ask','for a discount','because the jacket is expensive'],explanation:'With he / she / it in the Present Simple, add -s to the verb.',explanationHe:'ב-Present Simple עם he / she / it מוסיפים s לפועל.'},
    {prompt:'We compares prices before we buy anything.',answer:'compares',correction:'compare',options:['We','compares','prices','before we buy anything'],explanation:'With I / you / we / they, use the base verb without -s.',explanationHe:'עם I / you / we / they משתמשים בפועל בלי s.'},
    {prompt:'These jeans is too tight for me.',answer:'is',correction:'are',options:['These jeans','is','too tight','for me'],explanation:'Jeans is treated as plural, so use are.',explanationHe:'Jeans נחשב לרבים ולכן משתמשים ב-are.'},
    {prompt:'I do not have the receipt.',answer:'No mistake',correction:'No mistake',options:['I','do not have','the receipt','No mistake'],explanation:'After do / does / do not / does not, the main verb stays in the base form.',explanationHe:'אחרי do / does / do not / does not הפועל הראשי נשאר בצורת הבסיס.'},
    {prompt:'Does this shirt fits me?',answer:'fits',correction:'fit',options:['Does','this shirt','fits','me'],explanation:'After does, use the base form of the verb: fit.',explanationHe:'אחרי does משתמשים בפועל בצורת הבסיס: fit.'},
    {prompt:'There are a discount on this jacket.',answer:'are',correction:'is',options:['There','are','a discount','on this jacket'],explanation:'A discount is singular, so use there is.',explanationHe:'A discount הוא יחיד ולכן אומרים there is.'},
    {prompt:'The shoes does not match my shirt.',answer:'does not',correction:'do not',options:['The shoes','does not','match','my shirt'],explanation:'Shoes is plural, so use do not, not does not.',explanationHe:'Shoes הוא רבים ולכן משתמשים ב-do not ולא does not.'},
    {prompt:'He want to exchange the headphones.',answer:'want',correction:'wants',options:['He','want','to exchange','the headphones'],explanation:'With he in the Present Simple, add -s: wants.',explanationHe:'עם he ב-Present Simple מוסיפים s: wants.'}
  ];

  const speedTerms = [
    ['receipt','קבלה'],['refund','החזר כספי'],['exchange','החלפה'],['available','זמין / קיים'],
    ['out of stock','אזל מהמלאי'],['fitting room','תא מדידה'],['tight','צמוד מדי'],['loose','רחב מדי'],
    ['affordable','במחיר סביר'],['overpriced','יקר מדי'],['bargain','מציאה'],['budget','תקציב'],
    ['worth','שווה'],['quality','איכות'],['crowded','עמוס'],['queue','תור'],
    ['ask for a discount','לבקש הנחה'],['compare prices','להשוות מחירים'],['get a refund','לקבל החזר כספי'],['stay within a budget','להישאר במסגרת התקציב']
  ];
  const hePool = speedTerms.map(x=>x[1]);
  function optionsFor(index){
    const answer=speedTerms[index][1],out=[answer];
    for(let step=1;out.length<4;step++){
      const v=hePool[(index+step*3)%hePool.length];
      if(!out.includes(v))out.push(v);
    }
    return out;
  }
  const speedItems=speedTerms.map((x,i)=>({term:x[0],answer:x[1],options:optionsFor(i)}));

  const listenSentenceMap = {
    receipt:'Keep the receipt in case you need to return the item.',
    refund:'The customer asked for a refund because the product was broken.',
    exchange:'I would like to exchange this shirt for a larger size.',
    available:'Is this jacket available in black?',
    'out of stock':'Sorry, that model is currently out of stock.',
    'fitting room':'The fitting room is next to the cashier.',
    tight:'These jeans are too tight for me.',
    loose:'This sweater is too loose.',
    affordable:'We found an affordable pair of shoes.',
    overpriced:'That bag is nice, but it is overpriced.',
    bargain:'The headphones were a real bargain.',
    budget:'I need to stay within my budget.',
    worth:'The coat is expensive, but it is worth the price.',
    quality:'The cheaper jacket was lower quality.',
    crowded:'The mall is crowded on Friday afternoon.'
  };
  const listenTerms=Object.keys(listenSentenceMap);
  const listenItems=listenTerms.map((term,i)=>{
    const entry=speedTerms.find(x=>x[0]===term);
    const answer=entry?entry[1]:vocabulary.find(v=>v.word===term)?.he||'';
    const pool=[answer,...hePool.filter(x=>x!==answer)].slice(0,4);
    return {term,answer,options:pool,sentence:listenSentenceMap[term]};
  });

  const wordSearchWords=['receipt','refund','exchange','available','customer','purchase','fitting','tight','loose','suitable','affordable','overpriced','bargain','discount','budget','compare','worth','quality','crowded','queue'];

  const examReview = [
    'ask for a discount = לבקש הנחה',
    'compare prices = להשוות מחירים',
    'get a refund = לקבל החזר כספי',
    'exchange an item = להחליף מוצר',
    'try something on = למדוד משהו',
    'stay within a budget = להישאר במסגרת התקציב',
    'out of stock = אזל מהמלאי',
    'worth the price = שווה את המחיר',
    'receipt = proof of purchase / קבלה',
    'Present Simple: he / she / it → verb + s',
    'After do / does → use the base verb',
    'Plural subject → are / do, not is / does'
  ];

  const miniTestItems = [
    {prompt:'The jacket was expensive, so Maya decided to…',answer:'ask for a discount',options:['ask for a discount','get a refund','wait in a queue','check the directory'],explanation:'This expression appeared in the presentation.',examMemory:true},
    {prompt:'Which word means "יקר מדי"?',answer:'overpriced',options:['overpriced','affordable','suitable','available'],explanation:'Overpriced = more expensive than it should be.',examMemory:true},
    {prompt:'A store has no more of the item. It is…',answer:'out of stock',options:['out of stock','worth the price','a bargain','loose'],explanation:'Out of stock means not currently available.',examMemory:true},
    {prompt:'Why should you keep a receipt?',answer:'You may need it for a return or exchange',options:['You may need it for a return or exchange','It makes clothes fit better','It shows the mall directory','It lowers every price'],explanation:'A receipt is proof of purchase.',examMemory:true},
    {prompt:'Maya has a limited budget. What is the best action?',answer:'Compare prices',options:['Compare prices','Buy the first item','Throw away the receipt','Choose the most overpriced item'],explanation:'Comparing helps her stay within budget.'},
    {prompt:'The jeans are too tight. What should you do?',answer:'Try a larger size',options:['Try a larger size','Ask for a directory','Wait in a queue forever','Get a smaller size'],explanation:'Tight clothing needs a larger size.'},
    {prompt:'Choose the correct sentence.',answer:'She asks for a discount.',options:['She asks for a discount.','She ask for a discount.','She asking for a discount.','She do ask for a discount.'],explanation:'She is third-person singular, so asks is correct.',examMemory:true},
    {prompt:'Choose the correct sentence.',answer:'Does this shirt fit me?',options:['Does this shirt fit me?','Does this shirt fits me?','Do this shirt fits me?','Does this shirt fitting me?'],explanation:'After does, use the base verb fit.',examMemory:true},
    {prompt:'You want your money back. What do you ask for?',answer:'A refund',options:['A refund','A fitting room','A directory','A queue'],explanation:'Refund = money returned to the customer.'},
    {prompt:'Which item did Daniel originally buy in Text 3?',answer:'Headphones',options:['Headphones','A jacket','Shoes','A backpack'],explanation:'This checks memory from the presentation text.',examMemory:true},
    {prompt:'Why did Daniel choose the better model?',answer:'He thought it was worth the extra money',options:['He thought it was worth the extra money','It was too tight','It was the only fitting room','He lost his budget'],explanation:'This checks cause and effect from Text 3.',examMemory:true},
    {prompt:'The mall was crowded, so the friends checked the…',answer:'directory',options:['directory','refund','quality','receipt'],explanation:'This sentence repeats an important detail from Text 1.',examMemory:true}
  ];

  const stages = [
    {id:'flashcards',type:'flashcards',title:'Vocabulary Cards — Learn & Remember',cards:flashcards},
    {id:'text-1',type:'word_bank',title:wordBanks[0].title,...wordBanks[0]},
    {id:'text-q-1',type:'mcq',title:'Text 1 — Memory & Understanding',durationMs:16000,items:textQuestionSets[0]},
    {id:'text-2',type:'word_bank',title:wordBanks[1].title,...wordBanks[1]},
    {id:'text-q-2',type:'mcq',title:'Text 2 — Memory & Understanding',durationMs:16000,items:textQuestionSets[1]},
    {id:'text-3',type:'word_bank',title:wordBanks[2].title,...wordBanks[2]},
    {id:'text-q-3',type:'mcq',title:'Text 3 — Memory & Understanding',durationMs:16000,items:textQuestionSets[2]},
    {id:'cause-effect',type:'mcq',title:'Cause & Effect — What Happens Next?',durationMs:15000,items:causeEffectItems},
    {id:'speed-translation',type:'speed_translation',title:'Speed Translation',durationMs:9000,items:speedItems},
    {id:'word-search',type:'word_search',title:'Mall Word Search',durationMs:150000,words:wordSearchWords},
    {id:'situations',type:'mcq',title:'What Would You Say?',durationMs:16000,items:situationItems},
    {id:'find-mistake',type:'find_mistake',title:'Find the Mistake — Grammar',durationMs:16000,items:mistakeItems},
    {id:'listen-translate',type:'listen_translate',title:'Listen & Translate',durationMs:16000,items:listenItems},
    {id:'exam-memory',type:'exam_review',title:'Exam Memory — Remember This',items:examReview},
    {id:'mini-test',type:'mcq',title:'Mini Test — Exam Preparation',durationMs:20000,items:miniTestItems}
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
  function shuffle(items,seed='mall'){
    const out=[...items],random=rng(hashSeed(seed));
    for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  function buildWordSearch(words,size=18,seed='mall'){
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
          for(let i=0;i<word.length;i++){const c=grid[y+dy*i][x+dx*i];if(c&&c!==word[i]){fits=false;break;}}
          if(!fits)continue;
          for(let i=0;i<word.length;i++)grid[y+dy*i][x+dx*i]=word[i];
          placements[word]={x1:x,y1:y,x2:ex,y2:ey};placed=true;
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

  window.MallLesson = Object.freeze({
    title:'Going to the Mall — Exam Prep',
    vocabulary:[...vocabulary,...expressions],
    flashcards,
    stages,
    shuffle,
    buildWordSearch
  });
})();