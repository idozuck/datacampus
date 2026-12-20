/* The five Atuda tracks: name, what sets the track apart, and where to read more */
const U=[
{id:'technion',name:'הטכניון',short:'הטכניון',faculty:'הפקולטה למדעי הנתונים וההחלטות',degree:'הנדסת נתונים ומידע',
type:'תואר ראשון הנדסי',deg:'B.Sc.',years:'ארבע שנתי',
links:[['עמוד התואר בפקולטה','https://dds.technion.ac.il/he/tracks/bachelors-degree/data-science-and-engineering/'],['קטלוג הלימודים לשנת תשפ״ז','https://ugportal.technion.ac.il/wp-content/uploads/2026/10/%D7%A7%D7%98%D7%9C%D7%95%D7%92-%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%D7%9D-%D7%AA%D7%A9%D7%A4%D7%96-2026.2027.pdf#page=164'],['פירוט הקורסים · PDF','technion.pdf']]},
{id:'haifa',name:'אוניברסיטת חיפה',short:'חיפה',faculty:'הפקולטה למדעי המחשב והמידע - החוג למדעי המחשב והחוג למערכות מידע',degree:'',
type:'תואר ראשון ושני',deg:'B.Sc. + M.Sc.',years:'ארבע שנתי',opts:[['תואר ראשון מדעי תלת שנתי במדעי הנתונים','','B.Sc.'],['שנה רביעית: תואר שני ללא תזה במדעי המחשב','','M.Sc.']],
courses:{"groups":[["תואר ראשון · שנה ב׳ סמסטר א׳",[["מערכות המלצה"]]],["תואר ראשון · שנה ג׳ סמסטר ב׳",[["מודלים סטוכסטיים"],["מודלים חישוביים"],["קורס פרויקט"]]],["תואר שני",[["כלל הקורסים קבועים, פרט ל־4 נק״ז בחירה"]]]]},links:[['התוכנית המלאה לתשפ״ז · PDF','haifa.pdf'],['תואר ראשון ותנאי קבלה','https://admissions.haifa.ac.il/computer-information-science/program/2495/']]},
{id:'ariel',name:'אוניברסיטת אריאל',short:'אריאל',faculty:'בית הספר למדעי המחשב ובינה מלאכותית - המחלקה למדעי הנתונים ובינה מלאכותית',degree:'מדעי הנתונים ובינה מלאכותית',
type:'תואר ראשון ושני',deg:'B.Sc. + M.Sc.',years:'ארבע שנתי',opts:[['תואר ראשון תלת שנתי','','B.Sc.'],['שנה רביעית: תואר שני ללא תזה במדעי המחשב','','M.Sc.']],
courses:{"groups":[["שנה ג׳ וד׳",[["למידה באמצעות חיזוקים"],["למידה יישומית בראייה ממוחשבת"],["רשתות נוירוניות גרפיות"],["מערכות המלצה"]]]]},links:[['גיליון קורסי התואר הראשון · Excel','ariel.xlsx'],['חוברת התואר הראשון · עמוד 25','https://www.ariel.ac.il/wp/wp-content/uploads/2026/06/BA_2026_A5_MAY_newD-6.pdf#page=25'],['חוברת האוניברסיטה','https://www.ariel.ac.il/wp/registration-and-acceptance/wp-content/uploads/sites/67/2025/12/atuda_OCT2025_11X24.pdf']]},
{id:'biu',name:'אוניברסיטת בר־אילן',short:'בר־אילן',faculty:'הפקולטה להנדסה ע״ש אלכסנדר קופקין',degree:'הנדסת נתונים ובינה מלאכותית',
type:'תואר ראשון הנדסי',deg:'B.Sc.',years:'ארבע שנתי',
links:[['עמוד התואר ותנאי הקבלה','https://engineering.biu.ac.il/tracks/datascience'],['תוכניות לימוד לפי שנת כניסה','https://engineering.biu.ac.il/node/11526']]},
{id:'huji',name:'האוניברסיטה העברית',short:'העברית',faculty:'הפקולטה למדעי החברה - המחלקה לסטטיסטיקה ומדע הנתונים',degree:'סטטיסטיקה ומדע הנתונים, דו⁠־⁠חוגי בשילוב מדעי המחשב',
type:'תואר ראשון דו־חוגי',deg:'B.Sc.',years:'',opts:[['תואר ראשון דו־חוגי','','B.Sc.']],
links:[['עמוד התואר ותנאי הקבלה','https://info.huji.ac.il/bachelor/Statistics-And-Data-Science'],['אתר המחלקה לסטטיסטיקה ומדע הנתונים','http://stat.huji.ac.il/'],['כל המסלולים באוניברסיטה','https://new.huji.ac.il/לימודי-עתודה']]},
{id:'bgu',name:'אוניברסיטת בן־גוריון',short:'בן־גוריון',faculty:'הפקולטה למדעי המחשב והמידע ע״ש שטיין',degree:'הנדסת נתונים',
type:'תואר ראשון הנדסי',deg:'B.Sc.',years:'ארבע שנתי',
links:[['עמוד התואר ותנאי הקבלה','https://www.bgu.ac.il/welcome/ba/catalog/categories/data-engineering/'],['מחשבון סכם וקבלה','https://www.bgu.ac.il/welcome/contents/pre-registration/summative-scores-calculation/']]}
]
