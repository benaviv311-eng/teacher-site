/* DRAFT PUBLIC TEACHER REVIEW BANK; NEVER LOAD ANSWER KEYS INTO LIVE STUDENT CLIENT. */
window.EXCELLENCE_QUESTION_BANK = {
  "version": "2026-12-16-draft-85-qa2",
  "status": "teacher-review-required",
  "live": false,
  "notForStudentClient": true,
  "notes": "This is a PUBLIC teacher review draft. In the actual live classroom, answer keys must not be loaded into the student client; scoring and room control require trusted authority.",
  "sourceScope": "17 Excellence Lab chapters, original sports lessons and canonical Goggins data",
  "scoring": "Each scored question worth max 1000; accuracy and time apply; decision is unscored.",
  "timeSeconds": {
    "true_false": 15,
    "single_choice": 25,
    "best_two": 35,
    "timeline": 45,
    "matching": 50,
    "fill_blank": 25,
    "decision": 45,
    "spot_error": 40
  },
  "breakdown": {
    "chapters": 17,
    "questions": 85,
    "lessonIntegrated": 34,
    "review": 51
  },
  "questions": [
    {
      "id": "EX01-01",
      "chapter": 1,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 2,
      "prompt": "מצוינות עשויה להיות מושפעת גם מאיכות האימון וגם מההזדמנויות שזמינות לספורטאי.",
      "explanation": "כישרון הוא רק אחד הגורמים; תרגול ומשוב, תנאים והזדמנויות יכולים להשפיע על התפתחות.",
      "sourceDoc": "docs/excellence-lab-chapter-01.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX01-02",
      "chapter": 1,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 2,
      "prompt": "אילו שתי פעולות נותנות מידע ברור על התקדמות באימון?",
      "explanation": "מדד מוגדר ומשוב ממוקד מאפשרים להבין מה עובד ומה כדאי לשנות.",
      "sourceDoc": "docs/excellence-lab-chapter-01.md",
      "choices": [
        "לבקש משוב על פרט מסוים בביצוע",
        "להבטיח שלא אטעה אף פעם",
        "להשוות את הערך העצמי למספר הנקודות",
        "לספור פגיעות באזור מטרה שהוגדר",
        "לחזור על אותה פעולה בלי לבדוק תוצאה"
      ],
      "answer": [
        0,
        3
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX01-03",
      "chapter": 1,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "מה אפשר לדעת בוודאות על שני הספורטאים מן הדוגמה בפרק?",
      "explanation": "הדוגמה מתארת רק חלק מהגורמים; אין בה מידע שמאפשר תחזית ודאית.",
      "sourceDoc": "docs/excellence-lab-chapter-01.md",
      "choices": [
        "המוכשר ינצח בעוד שלוש שנים",
        "המתמיד ינצח בעוד שלוש שנים",
        "אי אפשר לנבא בוודאות מי יהיה הטוב יותר",
        "לשניהם יהיו בדיוק אותן הזדמנויות"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX01-04",
      "chapter": 1,
      "sequence": 4,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו כל מושג להיבט שהוא מתאר.",
      "explanation": "אלה גורמים שונים, ולא ניתן להחליף אחד באחר באופן אוטומטי.",
      "sourceDoc": "docs/excellence-lab-chapter-01.md",
      "pairs": [
        {
          "id": "a",
          "left": "כישרון",
          "right": "נקודת פתיחה אפשרית"
        },
        {
          "id": "b",
          "left": "משוב",
          "right": "מידע על הביצוע"
        },
        {
          "id": "c",
          "left": "התמדה",
          "right": "חזרה לפעולה לאורך זמן"
        },
        {
          "id": "d",
          "left": "הזדמנות",
          "right": "תנאי שמאפשר להשתתף ולהתפתח"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX01-05",
      "chapter": 1,
      "sequence": 5,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 3,
      "prompt": "ארבע אמירות על מצוינות — איזו שגויה?",
      "explanation": "לא לכולם אותם תנאים, משאבים או אפשרויות. אין להסיק על ערך האדם מתוך נקודת הפתיחה שלו.",
      "sourceDoc": "docs/excellence-lab-chapter-01.md",
      "parts": [
        "לכל תלמיד יש בדיוק אותן הזדמנויות להצליח.",
        "שיפור עשוי לדרוש תרגול לאורך זמן.",
        "משוב יכול להראות במה כדאי להתמקד.",
        "כישרון עשוי להשפיע על רמת הביצוע."
      ],
      "answer": 0,
      "correction": "תנאים והזדמנויות משתנים בין תלמידים; חשוב להכיר בפערים ולסייע לצמצם אותם.",
      "shuffleOnPlay": true
    },
    {
      "id": "EX02-01",
      "chapter": 2,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 2,
      "prompt": "התאימו את ארבעת מושגי האימון לדוגמאות.",
      "explanation": "משוב מתאר מידע על הניסיון; תיקון הוא הפעולה שמבצעים בעקבותיו.",
      "sourceDoc": "docs/excellence-lab-chapter-02.md",
      "pairs": [
        {
          "id": "a",
          "left": "זמן",
          "right": "חזרה קבועה על תרגול לאורך השבוע"
        },
        {
          "id": "b",
          "left": "קושי",
          "right": "בחירת מרחק קליעה שמתאים לרמה"
        },
        {
          "id": "c",
          "left": "משוב",
          "right": "הכדור נחת קצר מהמטרה"
        },
        {
          "id": "d",
          "left": "תיקון",
          "right": "בניסיון הבא נשנה את גובה השחרור"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX02-02",
      "chapter": 2,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 2,
      "prompt": "מצאו את הטעות בתוכנית האימון.",
      "explanation": "ריבוי חזרות לבדו אינו מחליף בדיקה ותיקון. לעיתים חזרה מועילה, אבל לא כשמתעלמים באופן שיטתי ממידע חדש.",
      "sourceDoc": "docs/excellence-lab-chapter-02.md",
      "parts": [
        "מגדירים מטרה מדויקת להגשה.",
        "כשמחטיאים, חוזרים לנסות בדיוק באותה צורה בלי לבדוק למה.",
        "בוחרים רמת קושי מתאימה.",
        "מבקשים משוב על הביצוע."
      ],
      "answer": 1,
      "correction": "לאחר החטאה בודקים מה קרה ומחליטים אם לשנות רכיב בביצוע, במשימה או במשוב.",
      "shuffleOnPlay": true
    },
    {
      "id": "EX02-03",
      "chapter": 2,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "רמת הקושי שמתאימה ללומד אחד לא חייבת להתאים ללומד אחר.",
      "explanation": "קושי מותאם תלוי ברמה האישית, במטרה ובסיוע הזמין.",
      "sourceDoc": "docs/excellence-lab-chapter-02.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX02-04",
      "chapter": 2,
      "sequence": 4,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "המאמן אומר לשחקן 'הכדור נחת רחוק מדי'. מה הוא נתן?",
      "explanation": "זיהוי מקום הנחיתה הוא מידע על הביצוע. שינוי בפעולה בעקבותיו יהיה תיקון.",
      "sourceDoc": "docs/excellence-lab-chapter-02.md",
      "choices": [
        "משוב על התוצאה",
        "תיקון בפעולה",
        "הוכחה שאין כישרון",
        "החלטה על המטרה הבאה"
      ],
      "answer": 0,
      "shuffleOnPlay": true
    },
    {
      "id": "EX02-05",
      "chapter": 2,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "תלמיד מחטיא שוב ושוב מהמרחק הרחוק בכוס. איזה שינוי כדאי לבדוק?",
      "explanation": "האפשרויות יכולות להיות מתאימות בנסיבות שונות. נבחן מה התלמיד מנסה ללמוד, את רמת הקושי ואת המשוב שהיה לו.",
      "sourceDoc": "docs/excellence-lab-chapter-02.md",
      "choices": [
        "לקרב מעט את המטרה ולבדוק הצלחות",
        "לבקש מחבר לראות את גובה השחרור",
        "להמשיך ללא שינוי מתוך בחירה מודעת",
        "לעבור לפעילות אחרת היום"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX03-01",
      "chapter": 3,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "אחרי החטאה, איזה משפט מתאר עובדה ולא זהות או תחזית?",
      "explanation": "זהו תיאור ביצוע שאפשר לבדוק. השאר הם תוויות או ניבויים שלא ניתן לבסס מן האירוע.",
      "sourceDoc": "docs/excellence-lab-chapter-03.md",
      "choices": [
        "אני שחקן גרוע",
        "לעולם לא אצליח",
        "כל הקבוצה יודעת שאין לי כישרון",
        "שלוש הגשות שלי יצאו מעבר לקו האחורי"
      ],
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX03-02",
      "chapter": 3,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "שחקנית מתאכזבת לאחר טעות מכרעת. מה מאמן יכול לעשות כעת?",
      "explanation": "אין תגובה אחת שמתאימה לכל רגע ולכל שחקנית. נבחן יחס מכבד, הקשבה, משוב ותזמון.",
      "sourceDoc": "docs/excellence-lab-chapter-03.md",
      "choices": [
        "לתת לה זמן קצר להירגע ואז להציע משוב",
        "לברר אם היא רוצה להתייחס למהלך כעת או אחרי המשחק",
        "להציע משימת תרגול אחת לאימון הבא",
        "להמשיך בניהול המשחק ולחזור לכך מאוחר יותר"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX03-03",
      "chapter": 3,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "אפשר להרגיש פחד או מבוכה ובכל זאת לפעול באופן שקול.",
      "explanation": "גם ספורטאים מיומנים חווים פחד. ביטחון אינו מחייב היעדר רגשות קשים.",
      "sourceDoc": "docs/excellence-lab-chapter-03.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX03-04",
      "chapter": 3,
      "sequence": 4,
      "placement": "review",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 3,
      "prompt": "אילו שתי שאלות יעזרו ביותר ללמוד מהפסד קבוצתי?",
      "explanation": "ניתוח מצב מסוים ובניית תרגול מתאים הופכים כישלון למידע שאפשר לפעול לפיו.",
      "sourceDoc": "docs/excellence-lab-chapter-03.md",
      "choices": [
        "איך מוחקים את התוצאה מהלוח?",
        "באיזה מצב הגנתי חזרנו על אותה טעות?",
        "מי האדם הכי חלש בקבוצה?",
        "איזה תרגיל ננסה באימון הבא?",
        "למה אנחנו תמיד כישלון?"
      ],
      "answer": [
        1,
        3
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX03-05",
      "chapter": 3,
      "sequence": 5,
      "placement": "review",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "המשפט 'נכשלתי בהגשה' מתאר ___; המשפט 'אני כישלון' מתייג את האדם.",
      "explanation": "הגשה שלא הצליחה היא אירוע. היא אינה הגדרה של ערך האדם.",
      "sourceDoc": "docs/excellence-lab-chapter-03.md",
      "choices": [
        "את התוצאה של פעולה",
        "תכונה קבועה של כל האדם",
        "הבטחה להצלחה בעתיד",
        "תוצאה של משחק שלם"
      ],
      "answer": 0,
      "shuffleOnPlay": true
    },
    {
      "id": "EX04-01",
      "chapter": 4,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 2,
      "prompt": "התאימו כל עיקרון קבוצתי להתנהגות.",
      "explanation": "שיתוף פעולה מחייב יותר מכישרון של כל שחקן בנפרד.",
      "sourceDoc": "docs/excellence-lab-chapter-04.md",
      "pairs": [
        {
          "id": "a",
          "left": "אמון",
          "right": "ממשיכים לתמוך בחבר גם אחרי טעות"
        },
        {
          "id": "b",
          "left": "תפקיד",
          "right": "יודעים מי אחראי על כיסוי האמצע"
        },
        {
          "id": "c",
          "left": "תקשורת",
          "right": "מעבירים מסר ברור בזמן הנכון"
        },
        {
          "id": "d",
          "left": "אחריות",
          "right": "בודקים יחד מה לשנות במקום לחפש אשם"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX04-02",
      "chapter": 4,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "שתי שחקניות צעקו 'שלי' והתנגשו בדרך לכדור. מה כדאי לעשות בהמשך?",
      "explanation": "יש כמה דרכים טובות לשפר תיאום. כדאי לבחור לפי מה שקרה בפועל ולהתאים את ההדרכה לקבוצה.",
      "sourceDoc": "docs/excellence-lab-chapter-04.md",
      "choices": [
        "להבהיר מי אחראית לאזור החפיפה",
        "לתרגל קריאת כדור ותקשורת לפני המשחק הבא",
        "להקשיב לשחקניות ולברר מה בלבל אותן",
        "לקבוע קריאה מוסכמת שתפחית החלטות כפולות"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX04-03",
      "chapter": 4,
      "sequence": 3,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 1,
      "prompt": "איזו הנחיה בפסק זמן פוגעת בעיקרון תקשורת מועילה?",
      "explanation": "עודף הוראות עלול להעמיס. בפסק זמן קצר עדיף למקד במשימה ברורה בהתאם להקשר.",
      "sourceDoc": "docs/excellence-lab-chapter-04.md",
      "parts": [
        "נגדיר מי מכסה את המרכז.",
        "נבחר פעולה אחת לנקודה הבאה.",
        "נסביר בו־זמנית שבעה תיקונים לאותו שחקן רגע לפני הגשה.",
        "נקשיב למוסר לגבי מה שראה במגרש."
      ],
      "answer": 2,
      "correction": "יש לבחור מסר קצר ורלוונטי שניתן ליישם בזמן שנותר.",
      "shuffleOnPlay": true
    },
    {
      "id": "EX04-04",
      "chapter": 4,
      "sequence": 4,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "שתי שחקניות צועקות 'שלי' לאותו כדור. מה אפשר להסיק?",
      "explanation": "קול נשמע, אך לא בהכרח נוצר תיאום. יש לבחון תפקידים וקריאות מוסכמות.",
      "sourceDoc": "docs/excellence-lab-chapter-04.md",
      "choices": [
        "אין אף תקשורת",
        "הייתה קריאה, אך ייתכן שחסרה מוסכמה תפקידית",
        "שתיהן בהכרח אשמות באותה מידה",
        "הקבוצה תפסיד את כל המשחק"
      ],
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX04-05",
      "chapter": 4,
      "sequence": 5,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 3,
      "prompt": "גם כששחקן בולט בהישג אישי, תיאום ועבודה משותפת חשובים לקבוצה.",
      "explanation": "בספורט קבוצתי השחקנים נדרשים לתפקידים, תקשורת ואמון, גם כשלאחד מהם יכולת גבוהה במיוחד.",
      "sourceDoc": "docs/excellence-lab-chapter-04.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX05-01",
      "chapter": 5,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "בגמר NBA 1997, מה עשה מייקל ג'ורדן כשסטיב קר נותר פנוי?",
      "explanation": "במשחק 6 מול יוטה ג'ורדן מסר לקר, שקלע זריקה מכרעת. זו דוגמה לקריאת מצב ולמוכנות של שחקן.",
      "sourceDoc": "docs/excellence-lab-chapter-05.md",
      "choices": [
        "ניסה לקלוע בכל מחיר למרות ההגנה",
        "מסר לקר, שקלע את הזריקה",
        "ביקש להחליף את קר",
        "ויתר על ההתקפה ולא ניסה לקלוע"
      ],
      "answer": 1,
      "externalSource": "https://www.nba.com/news/history-finals-moments-steve-kerr-jumper-1997",
      "shuffleOnPlay": true
    },
    {
      "id": "EX05-02",
      "chapter": 5,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 2,
      "prompt": "איזו קביעה על לחץ והחלטות אינה נכונה?",
      "explanation": "מזל, יריב וביצוע משפיעים על התוצאה; לא כל החטאה מעידה על החלטה לא טובה.",
      "sourceDoc": "docs/excellence-lab-chapter-05.md",
      "parts": [
        "תרגול מצבים דומים עשוי לעזור לקבל החלטה.",
        "הוראה קצרה יכולה לפעמים למקד שחקן.",
        "אפשר ללמוד גם מבחירה שלא הצליחה בפועל.",
        "אם הכדור הוחטא, ההחלטה שהתקבלה בהכרח הייתה שגויה."
      ],
      "answer": 3,
      "correction": "מנתחים החלטה לפי המידע שהיה זמין בזמן הבחירה, ולא רק לפי תוצאת הזריקה.",
      "shuffleOnPlay": true
    },
    {
      "id": "EX05-03",
      "chapter": 5,
      "sequence": 3,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 1,
      "prompt": "התאימו את עקרונות הפעולה ברגע לחץ.",
      "explanation": "העקרונות אינם מסירים בהכרח את הלחץ אלא עוזרים לפעול בתוכו.",
      "sourceDoc": "docs/excellence-lab-chapter-05.md",
      "pairs": [
        {
          "id": "a",
          "left": "הכנה",
          "right": "תרגול מצב הדומה למצב המשחק"
        },
        {
          "id": "b",
          "left": "מיקוד",
          "right": "בחירת רמז ביצועי אחד רלוונטי"
        },
        {
          "id": "c",
          "left": "תקשורת",
          "right": "הבנת האפשרויות והתפקידים"
        },
        {
          "id": "d",
          "left": "התאוששות",
          "right": "חזרה למהלך הבא אחרי שגיאה"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX05-04",
      "chapter": 5,
      "sequence": 4,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 3,
      "prompt": "Cooler, Closer ו־Cleaner הם שלושה אבחוני אישיות מדעיים קבועים.",
      "explanation": "אלה תיאורי גישות פעולה מספרו של טים גרובר, לא אבחון מדעי של תלמידים.",
      "sourceDoc": "docs/excellence-lab-chapter-05.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX05-05",
      "chapter": 5,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "מאמנת רואה ששחקנית לחוצה לפני הגשה. מה עשוי לעזור?",
      "explanation": "התגובה תלויה בשחקנית ובמצב. אין דרך אחת שמתאימה לכולם; חשוב לא להעמיס הוראות חדשות.",
      "sourceDoc": "docs/excellence-lab-chapter-05.md",
      "choices": [
        "לתת לה רמז ביצועי קצר שכבר תורגל",
        "לאפשר לה רגע של שקט בלי הוראות",
        "לבדוק מה היא מעדיפה לשמוע לפני ההגשה",
        "להסתפק בתמיכה ולעבד את הטכניקה אחר כך"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX06-01",
      "chapter": 6,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 2,
      "prompt": "אם שיקגו הפסידה במשחק שבו ג'ורדן קלע 63 נקודות, לא ייתכן שהיה לו הישג אישי מרשים.",
      "explanation": "ג'ורדן קלע 63 נקודות בפלייאוף 1986 למרות הפסד קבוצתי. אפשר להבחין בין תוצאה קבוצתית להישג אישי.",
      "sourceDoc": "docs/excellence-lab-chapter-06.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "externalSource": "https://www.nba.com/news/legendary-moments-history-michael-jordan-63-points-celtics-1986-playoffs",
      "shuffleOnPlay": false
    },
    {
      "id": "EX06-02",
      "chapter": 6,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 2,
      "prompt": "אילו שני נתונים יכולים למדוד התקדמות של שחקן גם אם הקבוצה הפסידה?",
      "explanation": "שיפור בביצוע ובתיאום יכול להימדד לאורך זמן, בלי לשנות את עובדת ההפסד.",
      "sourceDoc": "docs/excellence-lab-chapter-06.md",
      "choices": [
        "רק העובדה שהקבוצה לא ניצחה",
        "מספר מצבים שבהם קרא לכדור בזמן בהשוואה למשחק הקודם",
        "האם הוא מפורסם יותר מהיריב",
        "כמה עצוב הוא חש בסיום",
        "השינוי באחוזי ההגשות המוצלחות שלו לאורך חודש"
      ],
      "answer": [
        1,
        4
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX06-03",
      "chapter": 6,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "מה מלמד לוח התוצאות של המשחק לבדו?",
      "explanation": "לוח התוצאות קובע ניצחון רשמי; הוא אינו נותן תמונה מלאה של ביצוע ולמידה.",
      "sourceDoc": "docs/excellence-lab-chapter-06.md",
      "choices": [
        "את כל תהליך הלמידה של כל שחקן",
        "את הערך של השחקנים כבני אדם",
        "מי ניצח לפי חוקי המשחק",
        "מי בהכרח יתאמן טוב יותר בעתיד"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX06-04",
      "chapter": 6,
      "sequence": 4,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 3,
      "prompt": "איזו אמירה מערבבת בין ניצחון לערך עצמי?",
      "explanation": "הפסד יכול להיות מאכזב, אך אינו הגדרה של אדם.",
      "sourceDoc": "docs/excellence-lab-chapter-06.md",
      "parts": [
        "מי שמפסיד הוא בהכרח אדם פחות טוב.",
        "הקבוצה ניצחה 3:0 לפי חוקי המשחק.",
        "השחקן שיפר הגשות ביחס לחודש שעבר.",
        "אפשר להיות מרוצים מהתקדמות גם אחרי הפסד."
      ],
      "answer": 0,
      "correction": "תוצאה תחרותית אינה קובעת את ערך האדם.",
      "shuffleOnPlay": true
    },
    {
      "id": "EX06-05",
      "chapter": 6,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "קבוצה ניצחה אף שהתקשתה בתיאום. איזה סיכום מאמן יכול לבחור?",
      "explanation": "אפשר לחגוג הישג וללמוד מטעויות באותו זמן. הסדר והדגש תלויים בסיטואציה.",
      "sourceDoc": "docs/excellence-lab-chapter-06.md",
      "choices": [
        "לחגוג את הניצחון ואז לנתח את התיאום",
        "להודות לשחקנים ולתכנן תרגיל לשיפור",
        "להפריד בין תוצאה רשמית לבין איכות ביצוע",
        "לקבוע מועד לסיכום כשהשחקנים פנויים יותר"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX07-01",
      "chapter": 7,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "על סמך צילום של גוגינס רץ במרוץ, מה אפשר להסיק בוודאות על ילדותו?",
      "explanation": "צילום של הישג בבגרות אינו מלמד באופן ודאי על ילדות, בית או תחושת שייכות.",
      "sourceDoc": "docs/excellence-lab-chapter-07.md",
      "choices": [
        "אי אפשר להסיק על הילדות מתוך הצילום בלבד",
        "הוא גדל במשפחה עשירה",
        "הוא תמיד הרגיש בטוח",
        "הוא התאמן כל יום מגיל ארבע"
      ],
      "answer": 0,
      "shuffleOnPlay": true
    },
    {
      "id": "EX07-02",
      "chapter": 7,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "timeline",
      "timeSeconds": 45,
      "scored": true,
      "difficulty": 2,
      "prompt": "סדרו את ארבעת שלבי סיפור ילדותו של גוגינס, כפי שנלמדו בפרק.",
      "explanation": "לפי עדותו, אביו ניהל את מתחם ההחלקה, הוא עבד שם בילדותו, ולאחר מכן עזבה אמו את הבית והם עברו לאינדיאנה.",
      "sourceDoc": "docs/excellence-lab-chapter-07.md",
      "items": [
        {
          "id": "c",
          "text": "אמו עזבה את הבית עם הילדים"
        },
        {
          "id": "a",
          "text": "אביו הפעיל את מתחם ההחלקה Skateland"
        },
        {
          "id": "d",
          "text": "המשפחה הגיעה למקום חדש באינדיאנה"
        },
        {
          "id": "b",
          "text": "גוגינס עבד במתחם בשנות ילדותו"
        }
      ],
      "answer": [
        "a",
        "b",
        "c",
        "d"
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX07-03",
      "chapter": 7,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "לפי עדותו של גוגינס, עבודתו בילדות במתחם ההחלקה התנהלה לעיתים עד שעות מאוחרות ופגעה בשינה.",
      "explanation": "זהו חלק מסיפור חייו כפי שהוא מספר אותו. הדיון החינוכי מתייחס לצורך של ילדים בשינה ובביטחון.",
      "sourceDoc": "docs/excellence-lab-chapter-07.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX07-04",
      "chapter": 7,
      "sequence": 4,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו בין מושג לבין הדרך הנכונה להתייחס למקור.",
      "explanation": "הפרדה בין סוגי המקורות מונעת הצגת השערות כעובדות.",
      "sourceDoc": "docs/excellence-lab-chapter-07.md",
      "pairs": [
        {
          "id": "a",
          "left": "עדות אישית",
          "right": "מה האדם מספר על חוויותיו"
        },
        {
          "id": "b",
          "left": "תיעוד חיצוני",
          "right": "ראיה שמגיעה ממקור נוסף"
        },
        {
          "id": "c",
          "left": "השערה",
          "right": "מסקנה שעדיין דורשת בדיקה"
        },
        {
          "id": "d",
          "left": "פרשנות חינוכית",
          "right": "משמעות שמציעים ללמידה בכיתה"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX07-05",
      "chapter": 7,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "מאמן פוגש שחקן חדש ששותק ומתקשה להשתתף. כיצד אפשר לסייע?",
      "explanation": "אין לנו מידע לאבחן את השחקן. ניתן ליצור סביבה בטוחה ותומכת בלי לדרוש ממנו לספר על משפחתו.",
      "sourceDoc": "docs/excellence-lab-chapter-07.md",
      "choices": [
        "להסביר את המשימה בצורה ברורה ולהציע בחירה מותאמת",
        "לברר בשיחה פרטית אם משהו באימון מקשה עליו",
        "לשמור על כללי כבוד שתקפים לכל הקבוצה",
        "להיעזר באיש צוות כשנדרשת תמיכה נוספת"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX08-01",
      "chapter": 8,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 2,
      "prompt": "איום גזעני בבית הספר מחייב תגובה של המבוגרים והמערכת ולא האשמת הנפגע.",
      "explanation": "האחריות על הפגיעה אינה מוטלת על התלמיד שנפגע. בית הספר נדרש לפעול להגנה ולמענה מתאים.",
      "sourceDoc": "docs/excellence-lab-chapter-08.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX08-02",
      "chapter": 8,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "תלמיד מדווח למורה על מסר מאיים שקיבל. איזו תגובה של המבוגר חשובה?",
      "explanation": "התמיכה צריכה להיות ממשית ולא להסתפק בעידוד כללי. אין ניקוד על בחירת פעולה אחת מתוך כמה פעולות חיוניות.",
      "sourceDoc": "docs/excellence-lab-chapter-08.md",
      "choices": [
        "להקשיב ולתעד את הדיווח ברצינות",
        "לפעול להגנה ולבדיקה לפי נהלי המסגרת",
        "לערב גורמים מתאימים כשנדרש",
        "להמשיך ללוות את התלמיד ולא להטיל עליו לפתור זאת לבדו"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX08-03",
      "chapter": 8,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "מה מתאר גוגינס כבעיה בשנים שבהן העתיק עבודות כדי להסתיר קושי?",
      "explanation": "לפי עדותו, ההעתקה הסתירה פערי ידע שהקשו עליו בהמשך במבחן הקבלה.",
      "sourceDoc": "docs/excellence-lab-chapter-08.md",
      "choices": [
        "הוא למד יותר לעומק מכל האחרים",
        "לא היה צורך במבחנים בכלל",
        "קיבל תרגול מכוון מצוין",
        "הפער הלימודי הוסתר ולא נפתר"
      ],
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX08-04",
      "chapter": 8,
      "sequence": 4,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו בין צורך של תלמיד לבין תמיכה אפשרית.",
      "explanation": "תמיכה אינה מחליפה אחריות אישית; היא מאפשרת לתלמיד לפעול וללמוד בסביבה בטוחה.",
      "sourceDoc": "docs/excellence-lab-chapter-08.md",
      "pairs": [
        {
          "id": "a",
          "left": "ביטחון",
          "right": "טיפול באיומים ובהתנהגות פוגענית"
        },
        {
          "id": "b",
          "left": "שייכות",
          "right": "אפשרות להשתתף בלי לעג"
        },
        {
          "id": "c",
          "left": "פער לימודי",
          "right": "הסבר נוסף ותרגול מותאם"
        },
        {
          "id": "d",
          "left": "חשש לבקש עזרה",
          "right": "שיחה פרטית עם מבוגר תומך"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX08-05",
      "chapter": 8,
      "sequence": 5,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 3,
      "prompt": "איזו אמירה על החוויות של גוגינס אינה מתאימה למה שלמדנו?",
      "explanation": "שייכות והגנה הן תנאים מרכזיים להתפתחות, ולא פרס על נחישות.",
      "sourceDoc": "docs/excellence-lab-chapter-08.md",
      "parts": [
        "גוגינס סיפר על קשיים בלמידה.",
        "מי שסובל מהדרה חייב לפתור הכול לבדו כדי להתחשל.",
        "הוא תיאר פגיעה גזענית בבית הספר.",
        "עזרה למידה יכולה לאפשר להתמודד עם פערים."
      ],
      "correction": "פגיעה והדרה מחייבות תגובה של מבוגרים ושל המערכת; אין להטיל את האחריות על הנפגע.",
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX09-01",
      "chapter": 9,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "timeline",
      "timeSeconds": 45,
      "scored": true,
      "difficulty": 2,
      "prompt": "סדרו את ארבעת השלבים שכבר שמענו בסיפור נקודת המפנה.",
      "explanation": "גוגינס סיפר על שירות בחיל האוויר ועל קושי באימוני מים, ובהמשך על עבודה בהדברה ועל הסרט שעורר בו רצון לשינוי. הפנייה למגייסים תוסבר אחרי המשחק.",
      "sourceDoc": "docs/excellence-lab-chapter-09.md",
      "items": [
        {
          "id": "c",
          "text": "עבודה בהדברת מזיקים"
        },
        {
          "id": "a",
          "text": "שירות בחיל האוויר"
        },
        {
          "id": "d",
          "text": "צפייה בתוכנית Discovery על הכשרת SEAL"
        },
        {
          "id": "b",
          "text": "התמודדות עם קושי באימוני מים"
        }
      ],
      "answer": [
        "a",
        "b",
        "c",
        "d"
      ],
      "externalSource": "https://www.dvidshub.net/news/301115/toughest-man-alive-interview-with-retired-navy-seal-david-goggins",
      "shuffleOnPlay": true
    },
    {
      "id": "EX09-02",
      "chapter": 9,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "מה הבחין בין ההשראה שגוגינס קיבל מהסרט לבין צעד מעשי להמשך?",
      "explanation": "בדיקת דרישות היא פעולה ממשית שמתרגמת השראה לבירור תנאים.",
      "sourceDoc": "docs/excellence-lab-chapter-09.md",
      "choices": [
        "הוא הסתפק בלספר לחברים על הסרט",
        "הוא החליט שאינו צריך הכנה כלל",
        "הוא הפסיק לשאול שאלות על המסלול",
        "הוא פנה למגייסים ובדק דרישות"
      ],
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX09-03",
      "chapter": 9,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "השראה מאימון מקצועני אינה תחליף לתוכנית שמותאמת לגיל וליכולת.",
      "explanation": "סרטון עשוי להלהיב, אך הוא אינו נותן אישור לחקות עומס או סיכון. תוכנית אחראית דורשת התאמה והדרכה.",
      "sourceDoc": "docs/excellence-lab-chapter-09.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX09-04",
      "chapter": 9,
      "sequence": 4,
      "placement": "review",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "רגע השראה יכול לעורר רצון, אבל כדי להתקדם באופן אחראי צריך לברר דרישות ולבנות ___.",
      "explanation": "לימוד הדרישות ותכנון מדורג מייצרים מסלול שאפשר לבדוק ולשפר.",
      "sourceDoc": "docs/excellence-lab-chapter-09.md",
      "choices": [
        "עונש למי שלא הצליח",
        "תוכנית מותאמת",
        "תחרות על מי סובל יותר",
        "הבטחה להצלחה מיידית"
      ],
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX09-05",
      "chapter": 9,
      "sequence": 5,
      "placement": "review",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 3,
      "prompt": "אילו שני צעדים מתאימים למי שהתרגש מסרטון של שחקנית מקצוענית?",
      "explanation": "תהליך טוב מתחיל בבירור הרמה, קביעת מטרה והכנה בטוחה.",
      "sourceDoc": "docs/excellence-lab-chapter-09.md",
      "choices": [
        "להתעלם מכאב כדי להוכיח רצינות",
        "להחליט שאימון ללא מאמץ קיצוני אינו חשוב",
        "לבקש מהמאמן יעד התקדמות שמתאים ליכולת",
        "להעתיק מחר אימון מסוכן של מקצוענים",
        "להעריך את הרמה הנוכחית ולבחור תרגול מדורג"
      ],
      "answer": [
        2,
        4
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX10-01",
      "chapter": 10,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "במראת האחריות מתמקדים במה ש___ לעשות ולשנות, ולא בהשפלת האדם.",
      "explanation": "המטאפורה בכיתה מתייחסת לבחירות, תזכורות ופעולות מדידות.",
      "sourceDoc": "docs/excellence-lab-chapter-10.md",
      "choices": [
        "בלתי אפשרי לחלוטין",
        "אחרים צריכים לנחש",
        "אפשר",
        "כתוב על מראה הגוף"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX10-02",
      "chapter": 10,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 2,
      "prompt": "איזו שורה אינה מתאימה למראת אחריות מיטיבה?",
      "explanation": "ביקורת על הפעולה אינה מחייבת השפלת האדם. השפה של גוגינס כלפי עצמו הייתה נוקשה, אך אינה חובה חינוכית.",
      "sourceDoc": "docs/excellence-lab-chapter-10.md",
      "parts": [
        "החטאתי שלוש הגשות ארוכות.",
        "אבקש מהמאמן לבדוק את נקודת המגע.",
        "אני כישלון ולכן מגיע לי להיענש.",
        "בניסיון הבא אספור כמה הגשות הגיעו למטרה."
      ],
      "correction": "החליפו תווית פוגענית בתיאור פעולה מסוימת ובצעד לשיפור.",
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX10-03",
      "chapter": 10,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "מה עשה גוגינס עם פתקים על המראה, לפי עדותו?",
      "explanation": "הפתקים שימשו תזכורות ותכנון עצמי, לא כלי קסום.",
      "sourceDoc": "docs/excellence-lab-chapter-10.md",
      "choices": [
        "צייר עליהם מפות של משחקי NBA",
        "השתמש בהם כתזכורת למטרות ולפעולות",
        "הוכיח שמראה משנה יכולת גופנית",
        "הפך אותם למבחן מדעי של ביטחון עצמי"
      ],
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX10-04",
      "chapter": 10,
      "sequence": 4,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו כל רכיב בתוכנית אישית לתפקידו.",
      "explanation": "הפרדה בין תצפית, יעד, פעולה ובדיקה הופכת אחריות לתהליך מעשי.",
      "sourceDoc": "docs/excellence-lab-chapter-10.md",
      "pairs": [
        {
          "id": "a",
          "left": "תצפית",
          "right": "שלוש הגשות יצאו ארוכות"
        },
        {
          "id": "b",
          "left": "יעד",
          "right": "להגיע לאזור המסומן במגרש"
        },
        {
          "id": "c",
          "left": "פעולה",
          "right": "לנסות שינוי בטכניקה עם המאמן"
        },
        {
          "id": "d",
          "left": "בדיקה",
          "right": "לספור הצלחות מול היעד"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX10-05",
      "chapter": 10,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "תלמיד לא עמד ביעד הלמידה שקבע השבוע. איך נכון לבחון את ההמשך?",
      "explanation": "אפשר לשנות תוכנית בלי להגדיר את עצמנו ככישלון. כמה אסטרטגיות עשויות לעזור בהתאם לסיבה.",
      "sourceDoc": "docs/excellence-lab-chapter-10.md",
      "choices": [
        "לבדוק אם המועד שנבחר היה מעשי",
        "לברר איזה חלק במשימה היה קשה מדי",
        "לבקש תמיכה או משוב בנושא מסוים",
        "להקטין את גודל הפעולה לזמן קצר ולהתחיל מחדש"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX11-01",
      "chapter": 11,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "מוטיבציה מתארת רצון רגעי, ואילו ___ יכולה לעזור לנו לחזור לתוכנית גם ביום ללא התלהבות.",
      "explanation": "ההבדל בין מוטיבציה למשמעת הוסבר לפני משחק ההבנה; תוכניות אם–אז נלמדות רק בחלק הבא של הפרק.",
      "sourceDoc": "docs/excellence-lab-chapter-11.md",
      "choices": [
        "מזל",
        "תחרות על מי סובל יותר",
        "הבטחה שלא נחלה לעולם",
        "משמעת"
      ],
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX11-02",
      "chapter": 11,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "תלמיד תכנן לתרגל היום אך השתנו הנסיבות. מה כדאי לעשות?",
      "explanation": "הבחירה תלויה בסיבה לכך שהתוכנית נעצרה. משמעת חכמה כוללת עקביות וגם התאמה.",
      "sourceDoc": "docs/excellence-lab-chapter-11.md",
      "choices": [
        "אם פשוט אין חשק והוא בריא — לנסות את הפעולה הקצרה שתוכננה",
        "אם הוא חולה — לנוח ולהתאים את התוכנית",
        "אם המשימה קשה מדי — לחלק אותה לצעדים קטנים",
        "אם הוא לא מבין — לבקש הסבר ולא להמשיך ללא כיוון"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX11-03",
      "chapter": 11,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "משמעת מחייבת לבצע את האימון בדיוק כמתוכנן גם בזמן מחלה.",
      "explanation": "מנוחה ושינוי תוכנית בזמן מחלה הם חלק מאחריות, לא הוכחה לחוסר משמעת.",
      "sourceDoc": "docs/excellence-lab-chapter-11.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX11-04",
      "chapter": 11,
      "sequence": 4,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "איזה משפט מגדיר תוכנית פעולה מדויקת יותר?",
      "explanation": "המשפט כולל מועד ותוכן פעולה שאפשר לבדוק.",
      "sourceDoc": "docs/excellence-lab-chapter-11.md",
      "choices": [
        "אהיה הכי טוב בלימודים",
        "אלמד מתישהו יותר",
        "שלוש פעמים בשבוע אחרי ארוחת ערב אתרגל עשר דקות",
        "לעולם לא אטעה שוב"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX11-05",
      "chapter": 11,
      "sequence": 5,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו מצב לתגובה שמתאימה לתוכנית אם–אז.",
      "explanation": "תוכנית טובה מתייחסת גם למצבים שבהם צריך לשנות אותה.",
      "sourceDoc": "docs/excellence-lab-chapter-11.md",
      "pairs": [
        {
          "id": "a",
          "left": "אין חשק ביום רגיל",
          "right": "להתחיל בצעד הקטן שתוכנן"
        },
        {
          "id": "b",
          "left": "קושי בהבנת השאלה",
          "right": "לסמן ולבקש עזרה"
        },
        {
          "id": "c",
          "left": "מחלה ביום אימון",
          "right": "לנוח ולתאם שינוי"
        },
        {
          "id": "d",
          "left": "סיום תרגול",
          "right": "לבדוק מה נלמד ומה לתקן"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX12-01",
      "chapter": 12,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "timeline",
      "timeSeconds": 45,
      "scored": true,
      "difficulty": 2,
      "prompt": "סדרו את תחנות דרכו של גוגינס מן הילדות ועד מרוץ Badwater.",
      "explanation": "זהו סדר ההתפתחות המתואר באוטוביוגרפיה ובתיעוד ההישגים של גוגינס.",
      "sourceDoc": "docs/excellence-lab-chapter-12.md",
      "items": [
        {
          "id": "c",
          "text": "הכשרת Navy SEAL"
        },
        {
          "id": "a",
          "text": "עבודה בילדות ב־Skateland"
        },
        {
          "id": "d",
          "text": "השתתפות במרוץ Badwater 135"
        },
        {
          "id": "b",
          "text": "שירות בחיל האוויר"
        }
      ],
      "answer": [
        "a",
        "b",
        "c",
        "d"
      ],
      "externalSource": "https://davidgoggins.com/athletic-achievements/",
      "shuffleOnPlay": true
    },
    {
      "id": "EX12-02",
      "chapter": 12,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 2,
      "prompt": "התאימו היבט של הישג גדול לשאלה שהוא מעורר.",
      "explanation": "תוצאה אחת אינה מתארת את ההכנה, העזרה והמחיר.",
      "sourceDoc": "docs/excellence-lab-chapter-12.md",
      "pairs": [
        {
          "id": "a",
          "left": "תוצאה",
          "right": "מה הושג בתחרות?"
        },
        {
          "id": "b",
          "left": "תכנון",
          "right": "כיצד נערכו לקראת האתגר?"
        },
        {
          "id": "c",
          "left": "תמיכה",
          "right": "מי תרם לתהליך?"
        },
        {
          "id": "d",
          "left": "מחיר",
          "right": "אילו עומסים או פגיעות היו בדרך?"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX12-03",
      "chapter": 12,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "באיזה מקום סיים גוגינס את Badwater 135 בשנת 2007?",
      "explanation": "לפי התוצאות הרשמיות של Badwater, גוגינס סיים שלישי בשנת 2007.",
      "sourceDoc": "docs/excellence-lab-chapter-12.md",
      "choices": [
        "שלישי",
        "ראשון",
        "שני",
        "עשירי"
      ],
      "answer": 0,
      "externalSource": "https://dbase.adventurecorps.com/results-compact.php?bw_eid=1&bwr=Go",
      "shuffleOnPlay": true
    },
    {
      "id": "EX12-04",
      "chapter": 12,
      "sequence": 4,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 3,
      "prompt": "אם ספורטאי סיים מרוץ סיבולת בהישג מרשים, הדבר מוכיח שכל שלבי ההכנה שלו היו בריאים.",
      "explanation": "הישג אינו הוכחה לכך שכל החלטות האימון היו בטוחות. גוגינס עצמו תיאר פציעות ומחירים גופניים.",
      "sourceDoc": "docs/excellence-lab-chapter-12.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX12-05",
      "chapter": 12,
      "sequence": 5,
      "placement": "review",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 3,
      "prompt": "אילו שני גורמים שאינם מופיעים בהכרח בצילום של רץ כדאי לברר?",
      "explanation": "תמיכה וניהול עומס הם חלק מן הסיפור שאי אפשר להסיק מתצלום סיום בלבד.",
      "sourceDoc": "docs/excellence-lab-chapter-12.md",
      "choices": [
        "סוגי התמיכה והסיוע לאורך הדרך",
        "כמה לייקים קיבל הצילום",
        "האם הרץ שייך למשפחה חשובה",
        "כיצד נבנה עומס האימון וההתאוששות",
        "צבע הנעליים של יריביו"
      ],
      "answer": [
        0,
        3
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX13-01",
      "chapter": 13,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 2,
      "prompt": "'חוק 40 האחוזים' של גוגינס הוא מדידה פיזיולוגית מוכחת של כמה כוח נותר לכל אדם.",
      "explanation": "זהו רעיון מוטיבציוני של גוגינס, לא מספר שהוכח כמדד אישי תקף של היכולת.",
      "sourceDoc": "docs/excellence-lab-chapter-13.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX13-02",
      "chapter": 13,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "שני שחקנים אומרים 'אני לא יכול'. איך תבדילו בין המצבים?",
      "explanation": "יש להבחין בין תסכול וקושי לימודי לבין סימנים שמחייבים עצירה. דילמת הבחירה אינה מעניקה ניקוד על נכונות לסבול.",
      "sourceDoc": "docs/excellence-lab-chapter-13.md",
      "choices": [
        "לשאול את הראשון, שמתוסכל בלי כאב, במה נדרש שינוי בתרגיל",
        "לעצור כששחקן מדווח על כאב חד ולפנות לגורם מתאים",
        "לבקש מהמאמן להתאים קושי במקרה של תסכול חוזר",
        "לברר מה בדיוק משמעות המשפט לפני שמחליטים להמשיך"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX13-03",
      "chapter": 13,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "איך נכון לפרש את המספר 40 בביטוי של גוגינס?",
      "explanation": "המספר נועד לעודד מחשבה על קושי, אבל אין לו משמעות כמדידה פיזיולוגית מוכחת.",
      "sourceDoc": "docs/excellence-lab-chapter-13.md",
      "choices": [
        "מטאפורה שנועדה לעורר חשיבה על תחושת הגבול",
        "אחוז מדויק של מאגר האנרגיה בגוף",
        "כלל מדעי שנבדק בכל הגילים",
        "אחוז הזמן שחייבים להתאמן ביום"
      ],
      "answer": 0,
      "shuffleOnPlay": true
    },
    {
      "id": "EX13-04",
      "chapter": 13,
      "sequence": 4,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 3,
      "prompt": "באיזו אמירה על מאמץ יש טעות בטיחותית?",
      "explanation": "התעלמות מכאב חד אינה מדד לנחישות ואינה תרגול חינוכי בטוח.",
      "sourceDoc": "docs/excellence-lab-chapter-13.md",
      "parts": [
        "אפשר להעלות קושי בהדרגה כאשר האימון מותאם.",
        "תסכול אינו תמיד אות לכך שאי אפשר ללמוד.",
        "משוב יכול לעזור להחליט אם לשנות תרגיל.",
        "כאב חד הוא סימן שצריך להתעלם ממנו כדי להתחשל."
      ],
      "correction": "כאב חד מצריך עצירה ודיווח למאמן או למבוגר אחראי; אין לדרוש המשך מאמץ.",
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX13-05",
      "chapter": 13,
      "sequence": 5,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו מצב לתגובה ראשונית אחראית.",
      "explanation": "תגובה טובה נקבעת לפי הנסיבות, לא לפי סיסמה אחת על מאמץ.",
      "sourceDoc": "docs/excellence-lab-chapter-13.md",
      "pairs": [
        {
          "id": "a",
          "left": "תסכול עקב החטאות",
          "right": "לבקש משוב ולשנות משימה"
        },
        {
          "id": "b",
          "left": "כאב חד בקרסול",
          "right": "לעצור ולדווח"
        },
        {
          "id": "c",
          "left": "התרגיל נעשה קל מדי",
          "right": "לבדוק קושי מתאים חדש"
        },
        {
          "id": "d",
          "left": "שיפור איטי לאורך זמן",
          "right": "לבדוק מדדים ותוכנית תרגול"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX14-01",
      "chapter": 14,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 2,
      "prompt": "התאימו מושג מן הפרק לדוגמה.",
      "explanation": "צנצנת העוגיות מתבססת על דברים שקרו, ולא על הבטחה לתוצאה עתידית.",
      "sourceDoc": "docs/excellence-lab-chapter-14.md",
      "pairs": [
        {
          "id": "a",
          "left": "זיכרון הצלחה",
          "right": "בעבר הצלחתי להגיש לאזור שסימנתי"
        },
        {
          "id": "b",
          "left": "זיכרון התמודדות",
          "right": "ניסיתי שוב אחרי משוב"
        },
        {
          "id": "c",
          "left": "הבטחה לא מבוססת",
          "right": "בוודאות אנצח בכל משחק"
        },
        {
          "id": "d",
          "left": "פעולת המשך",
          "right": "אבחר יעד קטן לאימון הבא"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX14-02",
      "chapter": 14,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "'צנצנת העוגיות' של גוגינס היא מטאפורה לאוסף ___ שניתן להיזכר בהם בזמן אתגר.",
      "explanation": "הצנצנת היא אסטרטגיית זכירה אישית, לא חפץ או מדד מדעי.",
      "sourceDoc": "docs/excellence-lab-chapter-14.md",
      "choices": [
        "עוגיות אנרגיה לפני מרוץ",
        "זיכרונות של התמודדות והתקדמות",
        "הבטחות שאף פעם לא ניכשל",
        "מדדים רפואיים על כוח השריר"
      ],
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX14-03",
      "chapter": 14,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "רק מי שזכה במדליה רשאי להוסיף 'עוגייה' לצנצנת האישית.",
      "explanation": "גם בקשת עזרה, תרגול עקבי, שיפור קטן או עזרה לחבר הם רגעים בעלי משמעות.",
      "sourceDoc": "docs/excellence-lab-chapter-14.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX14-04",
      "chapter": 14,
      "sequence": 4,
      "placement": "review",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 3,
      "prompt": "אילו שתי אמירות מדגימות שימוש שקול בזיכרונות הצלחה?",
      "explanation": "זיכרון של פעולה אמיתית יכול להציע דרך פעולה נוספת. הוא אינו מבטיח תוצאה.",
      "sourceDoc": "docs/excellence-lab-chapter-14.md",
      "choices": [
        "פעם ביקשתי עזרה והתקדמתי, אז כדאי לבקש משוב שוב",
        "כל מי שלא זכה בגביע אינו מסוגל להתקדם",
        "אם לא הצליח לי הפעם, כל הזיכרונות הטובים אינם שווים",
        "הצלחתי לתרגל בשבוע שעבר, ולכן אנסה תוכנית דומה",
        "כבר ניצחתי פעם, ולכן בטוח אנצח מחר"
      ],
      "answer": [
        0,
        3
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX14-05",
      "chapter": 14,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "שחקנית מתקשה למצוא הישג גדול שהיא גאה בו. איך אפשר להציג לה את הצנצנת?",
      "explanation": "הכלי אינו מיועד לדירוג תלמידים. מותר לבחור דוגמה קטנה או לא לשתף.",
      "sourceDoc": "docs/excellence-lab-chapter-14.md",
      "choices": [
        "להציע לזכור משימה קטנה שהשלימה",
        "להזכיר שהתמודדות עם פחד עשויה להיות הישג",
        "לאפשר לה לעבוד על דוגמה בדויה בלי לחשוף חוויות פרטיות",
        "להדגיש שגם נתינת עזרה לחבר היא פעולה משמעותית"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX15-01",
      "chapter": 15,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 2,
      "prompt": "איזה משפט מערבב בין הישג ספורטיבי לבין השפלת היריב?",
      "explanation": "Taking Souls הוא ביטוי של גוגינס בהקשר תחרותי. בכיתה בוחנים את הרעיון ולא מאמצים פגיעה באחר.",
      "sourceDoc": "docs/excellence-lab-chapter-15.md",
      "parts": [
        "כדי להראות שאני חזק, אשפיל את השחקן שמולי.",
        "אני רוצה לנצח לפי הכללים.",
        "אשמור על מיקוד גם אחרי נקודה קשה.",
        "אחגוג עם חברי הקבוצה אחרי חסימה טובה."
      ],
      "correction": "אפשר להתחרות בעוצמה ולשאוף לניצחון בלי להעליב או להשפיל יריב.",
      "answer": 0,
      "shuffleOnPlay": true
    },
    {
      "id": "EX15-02",
      "chapter": 15,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "שחקן ביצע חסימה שהכריעה משחק. איך אפשר לבטא שמחה ולשמור על כבוד?",
      "explanation": "כל התגובות עשויות לשלב שמחת הישג וכבוד ליריב ולחברים; לא נעניק ניקוד על סגנון חגיגה אישי.",
      "sourceDoc": "docs/excellence-lab-chapter-15.md",
      "choices": [
        "לחגוג עם חברי הקבוצה",
        "ללחוץ יד ליריב בסיום המשחק",
        "לחזור להתנהלות לפי כללי הטורניר",
        "להודות לחבר שקרא את ההתקפה והכין את החסימה"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX15-03",
      "chapter": 15,
      "sequence": 3,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 1,
      "prompt": "אפשר להיות תחרותיים מאוד ולשמור על כבוד כלפי היריב.",
      "explanation": "תחרותיות יכולה להתבטא במאמץ, בביצוע ובמיקוד בלי לפגוע באופן מכוון ביריב.",
      "sourceDoc": "docs/excellence-lab-chapter-15.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 0,
      "shuffleOnPlay": false
    },
    {
      "id": "EX15-04",
      "chapter": 15,
      "sequence": 4,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "איך נציג בכיתה את הביטוי Taking Souls?",
      "explanation": "הביטוי מגיע מגישתו של גוגינס; השיעור בוחן תחרותיות עם כבוד ושליטה עצמית.",
      "sourceDoc": "docs/excellence-lab-chapter-15.md",
      "choices": [
        "כדרישה להשפיל יריבים חלשים",
        "ככלל רשמי של כדורעף",
        "כמדד מדעי המנבא ניצחון",
        "כמושג שמתאר יתרון פסיכולוגי אצל גוגינס ונבחן באופן ביקורתי"
      ],
      "answer": 3,
      "shuffleOnPlay": true
    },
    {
      "id": "EX15-05",
      "chapter": 15,
      "sequence": 5,
      "placement": "review",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 3,
      "prompt": "התאימו בין מרכיב בתחרות לבין פעולה.",
      "explanation": "השגת יתרון תחרותי אינה מחייבת פגיעה בערך האחר.",
      "sourceDoc": "docs/excellence-lab-chapter-15.md",
      "pairs": [
        {
          "id": "a",
          "left": "ביצוע",
          "right": "הגשה מדויקת לאזור יעד"
        },
        {
          "id": "b",
          "left": "שליטה עצמית",
          "right": "תגובה רגועה גם לאחר טעות"
        },
        {
          "id": "c",
          "left": "כבוד ליריב",
          "right": "הימנעות מהשפלה מכוונת"
        },
        {
          "id": "d",
          "left": "אחריות קבוצתית",
          "right": "תמיכה בחבר אחרי נקודה שהפסיד"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX16-01",
      "chapter": 16,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 2,
      "prompt": "אילו שתי פעולות שומרות על מצוינות ובריאות לאורך זמן?",
      "explanation": "התאמת עומס והתאוששות הן חלק מתהליך שיפור אחראי, ולא מכשול בדרך להישג.",
      "sourceDoc": "docs/excellence-lab-chapter-16.md",
      "choices": [
        "להעתיק תוכנית אימון קיצונית של מבוגר",
        "לבנות עומס תרגול מדורג ומותאם",
        "להתעלם מעייפות חריגה בגלל טורניר",
        "להקפיד על התאוששות ומנוחה מתאימה",
        "להסתיר פציעה מהמאמן"
      ],
      "answer": [
        1,
        3
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX16-02",
      "chapter": 16,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 2,
      "prompt": "שחקנית מדווחת על כאב חד בקרסול לפני משחק חשוב. מה נכון לעשות?",
      "explanation": "החלטה בטיחותית אינה מוכרעת על ידי רוב הכיתה או לחץ קבוצתי. עוצרים ופועלים לפי נהלי הבריאות.",
      "sourceDoc": "docs/excellence-lab-chapter-16.md",
      "choices": [
        "לעלות לשחק כי הקבוצה צריכה אותה",
        "לעצור, לדווח ולקבל הערכה מתאימה",
        "להתעלם מהכאב עד סוף המשחק",
        "לשאול את הקהל אם כדאי שתשחק"
      ],
      "answer": 1,
      "shuffleOnPlay": true
    },
    {
      "id": "EX16-03",
      "chapter": 16,
      "sequence": 3,
      "placement": "review",
      "type": "spot_error",
      "timeSeconds": 40,
      "scored": true,
      "difficulty": 1,
      "prompt": "מהי הטעות בתוכנית של ספורטאי שמנסה להיות מצוין?",
      "explanation": "היעדר מנוחה עלול לפגוע בביצוע ובבריאות. אין לקדש חוסר שינה.",
      "sourceDoc": "docs/excellence-lab-chapter-16.md",
      "parts": [
        "הוא מגדיר מטרה מדידה.",
        "הוא מבקש משוב על הביצוע.",
        "הוא מחליט ששינה היא בזבוז זמן ולא מקצה מקום להתאוששות.",
        "הוא בודק אם העומס מתאים ליכולת."
      ],
      "correction": "התאוששות ושינה הן רכיבים חיוניים בניהול אימון, ולא זמן מבוזבז.",
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX16-04",
      "chapter": 16,
      "sequence": 4,
      "placement": "review",
      "type": "true_false",
      "timeSeconds": 15,
      "scored": true,
      "difficulty": 3,
      "prompt": "הישג של גוגינס במרוץ סיבולת מוכיח שכל בחירות האימון שלו היו בריאות.",
      "explanation": "הישג מרשים ופציעות אפשריים באותו סיפור; התוצאה אינה בודקת בדיעבד את בטיחות כל הבחירות.",
      "sourceDoc": "docs/excellence-lab-chapter-16.md",
      "choices": [
        "נכון",
        "לא נכון"
      ],
      "answer": 1,
      "shuffleOnPlay": false
    },
    {
      "id": "EX16-05",
      "chapter": 16,
      "sequence": 5,
      "placement": "review",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 3,
      "prompt": "שחקנית לא יכולה להשתתף במשחק בגלל פציעה. איך הקבוצה יכולה לתמוך בה?",
      "explanation": "יש דרכים שונות לתמוך בחברה פצועה. אין להפוך פציעה למבחן נאמנות.",
      "sourceDoc": "docs/excellence-lab-chapter-16.md",
      "choices": [
        "להימנע מהאשמה ולדאוג שתוכל להיות חלק מהקבוצה",
        "לעדכן אותה בתוכנית בהתאם לרצונה",
        "לעזור לה למצוא דרכים בטוחות להשתתף חברתית",
        "לברר עם מבוגרים מה מתאים לצורכי ההחלמה שלה"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX17-01",
      "chapter": 17,
      "sequence": 1,
      "placement": "lesson_first",
      "type": "matching",
      "timeSeconds": 50,
      "scored": true,
      "difficulty": 2,
      "prompt": "התאימו עיקרון מסכם לפעולה שמבטאת אותו.",
      "explanation": "בסיכום הקורס מגלים שהעקרונות מתחברים זה לזה ולא פועלים כתחליף אחד לשני.",
      "sourceDoc": "docs/excellence-lab-chapter-17.md",
      "pairs": [
        {
          "id": "a",
          "left": "מראת האחריות",
          "right": "לזהות מה ניתן לשנות בפועל"
        },
        {
          "id": "b",
          "left": "אימון מכוון",
          "right": "לתרגל מטרה ולקבל משוב"
        },
        {
          "id": "c",
          "left": "צנצנת העוגיות",
          "right": "להיזכר בהתקדמות אמיתית"
        },
        {
          "id": "d",
          "left": "התאוששות",
          "right": "להתאים עומס ולנוח בעת הצורך"
        }
      ],
      "answer": {
        "a": "a",
        "b": "b",
        "c": "c",
        "d": "d"
      },
      "shuffleOnPlay": true,
      "shuffleSidesIndependently": true
    },
    {
      "id": "EX17-02",
      "chapter": 17,
      "sequence": 2,
      "placement": "lesson_second",
      "type": "decision",
      "timeSeconds": 45,
      "scored": false,
      "difficulty": 2,
      "prompt": "שחקן זכה בטורניר ורוצה לבחור יעד חדש. מה כדאי לשקול?",
      "explanation": "Never Finished אינו דרישה להיות לא מרוצה. אפשר להעריך הצלחה ולהמשיך ללמוד.",
      "sourceDoc": "docs/excellence-lab-chapter-17.md",
      "choices": [
        "לחגוג את ההישג ולתת מקום למנוחה",
        "לבחור מיומנות אחת להמשך שיפור",
        "להתייעץ עם המאמן על אתגר שמתאים לשלב הבא",
        "להודות לחברי הקבוצה שעזרו בדרך"
      ],
      "answer": null,
      "shuffleOnPlay": false
    },
    {
      "id": "EX17-03",
      "chapter": 17,
      "sequence": 3,
      "placement": "review",
      "type": "single_choice",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 1,
      "prompt": "מה פירוש הרעיון Never Finished בהקשר החינוכי שלנו?",
      "explanation": "התפתחות יכולה להימשך לאחר הצלחה, לצד מנוחה, שמחה ותמיכה.",
      "sourceDoc": "docs/excellence-lab-chapter-17.md",
      "choices": [
        "אסור לשמוח מהצלחות",
        "אי אפשר לעולם להפסיק להתאמן",
        "אפשר להמשיך ללמוד ולהתפתח גם אחרי הישג",
        "צריך להיות טוב מכל האחרים בכל תחום"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    },
    {
      "id": "EX17-04",
      "chapter": 17,
      "sequence": 4,
      "placement": "review",
      "type": "best_two",
      "timeSeconds": 35,
      "scored": true,
      "difficulty": 3,
      "prompt": "אילו שתי שאלות הופכות סיכום משחק למועיל ללמידה?",
      "explanation": "הערכה של התקדמות ובחירת תיקון מאפשרות להמשיך ללמוד בלי לפגוע בערך העצמי או באחרים.",
      "sourceDoc": "docs/excellence-lab-chapter-17.md",
      "choices": [
        "מי שווה פחות בגלל ההפסד?",
        "מה ננסה לשנות באימון הבא?",
        "כמה אנשים יחשבו שאנחנו מושלמים?",
        "איך נוכיח שהיריבים חסרי כישרון?",
        "איזה שינוי ראינו בביצוע ביחס לפעם הקודמת?"
      ],
      "answer": [
        1,
        4
      ],
      "shuffleOnPlay": true
    },
    {
      "id": "EX17-05",
      "chapter": 17,
      "sequence": 5,
      "placement": "review",
      "type": "fill_blank",
      "timeSeconds": 25,
      "scored": true,
      "difficulty": 3,
      "prompt": "המשפט שמסכם את הקורס: מצוינות היא תהליך שמשלב מטרה, תרגול, ___, תמיכה והתאוששות.",
      "explanation": "משוב עוזר להבין את הביצוע ולבחור תיקון במסגרת של תהליך מתמשך.",
      "sourceDoc": "docs/excellence-lab-chapter-17.md",
      "choices": [
        "השפלה",
        "התעלמות מכאב",
        "משוב",
        "הבטחת ניצחון"
      ],
      "answer": 2,
      "shuffleOnPlay": true
    }
  ]
};
