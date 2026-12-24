/* pack/lang.js — everything about English that is not a lesson: its name, voice codes, app identity, grammar syllabus,
   topics, goals, sounds, spelling patterns. Loaded before the engine, which reads it as LANG.….
   The engine lives in ammarbadr1/deutsch-trainer (docs/engine.md there). «de» in a field name means «the language taught». */
window.LANG={};(()=>{
'use strict';
/* the interface is written for the German app; this puts English in at display time. Longest forms first */
const AR=[
  ['Ä وÖ وÜ وß',''],['، أو تدريب على امتحان DTZ',''],['، أو امتحان DTZ',''],[' (مثل DTZ)',''],[' (مع der/die/das للأسماء)',''],
  ['، ولونها يدلّ على جنسها: der أو die أو das',''],['بالألمانية أو بالعربية أو بالإنجليزية','بالإنجليزية أو بالعربية'],['بالعربية أو الألمانية أو الإنجليزية','بالعربية أو الإنجليزية'],
  ['كلمة عربية أو إنجليزية: تُترجَم','كلمة عربية: تُترجَم'],['في ألمانيا','في بلد يتكلّم الإنجليزية'],['ألمانيا','البلد الذي يتكلّم الإنجليزية'],
  ['الألمانيّة','الإنجليزيّة'],['الألمانية','الإنجليزية'],['ألمانية','إنجليزية'],['ألمانياً','إنجليزياً'],['الألماني','الإنجليزي'],['الألمان','الناطقون بالإنجليزية'],['ألماني','إنجليزي'],
  ['Feierabend','small talk'],['Deutsch','English'],['Transkript','Show transcript']
].sort((a,b)=>b[0].length-a[0].length);
const EN=[[' (like DTZ)',''],[', or DTZ exam practice',''],[', or the DTZ exam',''],[' (with der/die/das for nouns)',''],['; its colour shows its gender: der, die or das',''],
  ['in German, Arabic or English','in English or Arabic'],['in Arabic or German','in Arabic or English'],['in your language, German or English','in your language or English'],
  ['in Germany','in an English-speaking country'],['Germans','English speakers'],['A German','An English'],['a German','an English'],['German','English'],['Feierabend','small talk'],['Transkript','Show transcript']
].sort((a,b)=>b[0].length-a[0].length);
const LANG=Object.assign(window.LANG,{
  code:'en',bcp:'en-US',voiceRe:/^en/i,name:'English',greeting:'Hello! How are you today?',
  /* store and col must never change once the app is published. version: raise it with every release of this pack */
  app:{id:'english-trainer',title:'مدرّبتك للإنجليزية',tagline:'Learn English',store:'en',col:'en_',shareFile:'english-lesson.jpg',repo:'ammarbadr1/english-trainer',site:'https://ammarbadr1.github.io/english-trainer/',version:3,
    index:{description:'مدرّب إنجليزية بواجهة عربية: دروس ومحادثة مكتوبة وصوتية، تصحيح الأخطاء، بطاقات مراجعة، وتدريب على النطق.',tag:'Speak English',writePlaceholder:'Write here in English …',graphPlaceholder:'bank, light, nice …',wordPlaceholder:'appointment',themeColor:'#ffcc00'}},
  /* exam: IELTS comes later; bridge and dictionary have no English data yet */
  has:{exam:false,bridge:false,alphabet:true,pronlab:true,stories:true,dictionary:false},
  tf:['true','false'],
  uiLangs:['ar','en'],
  dictCdn:'',
  uiText:(s,ui)=>{for(const[a,b]of ui==='ar'?AR:EN)if(s.includes(a))s=s.split(a).join(b);return s},
  nativeNames:{ar:'Arabic',en:'English',de:'German',other:'another language'},
  fromNative:{Arabic:'from Arabic',English:'from English',other:'from the first language'},
  genders:{},legend:null,
  needOf:{chat:'Speaking',listen:'Listening',read:'Reading',write:'Writing'},
  infinitiveGuesses:w=>[w.replace(/ies$/,'y'),w.replace(/(ing|ed|es|s)$/,''),w.replace(/(ing|ed)$/,'e'),w.replace(/([bdgmnprt])\1(ing|ed)$/,'$1')]
});

/* phone keyboards write a curly apostrophe: I’ve is the same answer as I've */
LANG.norm=s=>s.replace(/[’‘`´]/g,"'");

/* ---------- word forms in texts ---------- */
LANG.heur=function(lemma){
  const l=lemma.toLowerCase(),f=new Set([l]);if(l.length<3)return f;
  const e=l.endsWith('e'),st=e?l.slice(0,-1):l;
  if(/[^aeiou]y$/.test(l)){const y=l.slice(0,-1);for(const s of['ies','ied','ier','iest'])f.add(y+s);f.add(l+'ing')}
  else{f.add(/(s|x|z|ch|sh)$/.test(l)?l+'es':l+'s');for(const s of['ed','ing','er','est'])f.add(st+s);
    if(/^[^aeiou]*[aeiou][bdgmnpt]$/.test(l)){const d=l+l.slice(-1);for(const s of['ed','ing','er','est'])f.add(d+s)}}
  f.add(l+"'s");return f;
};
LANG.ART=/^(the|an?|to)\s+/i;
LANG.PRON=/^(I|you|he|she|it|we|they)\s+([\p{L}']+)(.*)$/iu;
LANG.WQ=/^(who|what|where|when|why|how|which|whose)\b/i;
LANG.SEP_PARTS=new Set();
LANG.IRREGULAR={be:'am is are was were been being',have:'has had having',do:'does did done doing',go:'goes went gone going',say:'says said',get:'gets got gotten getting',make:'makes made making',know:'knows knew known',think:'thinks thought',take:'takes took taken taking',see:'sees saw seen',come:'comes came coming',give:'gives gave given giving',find:'finds found',tell:'tells told',feel:'feels felt',become:'becomes became becoming',leave:'leaves left leaving',put:'puts putting',mean:'means meant',keep:'keeps kept',begin:'begins began begun beginning',show:'shows showed shown',hear:'hears heard',run:'runs ran running',hold:'holds held',bring:'brings brought',write:'writes wrote written writing',sit:'sits sat sitting',stand:'stands stood',lose:'loses lost losing',pay:'pays paid',meet:'meets met',send:'sends sent',spend:'spends spent',build:'builds built',buy:'buys bought',sell:'sells sold',read:'reads reading',eat:'eats ate eaten',drink:'drinks drank drunk',sleep:'sleeps slept',speak:'speaks spoke spoken',drive:'drives drove driven driving',wear:'wears wore worn',break:'breaks broke broken',choose:'chooses chose chosen choosing',forget:'forgets forgot forgotten',understand:'understands understood',teach:'teaches taught',catch:'catches caught',fly:'flies flew flown',swim:'swims swam swum swimming',sing:'sings sang sung',wake:'wakes woke woken waking',cut:'cuts cutting',cost:'costs',child:'children',man:'men',woman:'women',person:'people',foot:'feet',tooth:'teeth',can:'could',good:'better best',bad:'worse worst'};

/* ---------- the alphabet ---------- */
LANG.ABC_INTRO='اضغطي على أي حرف لتسمعي اسمه. الأبجدية الإنجليزية 26 حرفاً.';
LANG.ABC_CAPS='بحرف كبير نكتب أسماء الأشخاص والبلدان والأيام، وكلمة I دائماً: ';
LANG.IPA={A:'eɪ',B:'biː',C:'siː',D:'diː',E:'iː',F:'ɛf',G:'dʒiː',H:'eɪtʃ',I:'aɪ',J:'dʒeɪ',K:'keɪ',L:'ɛl',M:'ɛm',N:'ɛn',O:'oʊ',P:'piː',Q:'kjuː',R:'ɑr',S:'ɛs',T:'tiː',U:'juː',V:'viː',W:'ˈdʌbəl juː',X:'ɛks',Y:'waɪ',Z:'ziː'};
LANG.CODE={};
LANG.SAY={A:'A',B:'B',C:'C',D:'D',E:'E',F:'F',G:'G',H:'H',I:'I',J:'J',K:'K',L:'L',M:'M',N:'N',O:'O',P:'P',Q:'Q',R:'R',S:'S',T:'T',U:'U',V:'V',W:'W',X:'X',Y:'Y',Z:'Z'};
LANG.CONFUSE=[['B','P','V'],['E','I','A'],['G','J'],['C','S','Z'],['M','N'],['D','T'],['K','Q'],['O','U','W'],['F','X','L'],['R','H','Y']];
LANG.ABBR=[['USA','الولايات المتحدة','USA'],['UK','المملكة المتحدة','UK'],['ID','بطاقة هوية','identity card'],['ATM','صرّاف آلي','cash machine'],['TV','تلفاز','television'],['PIN','رقم سري','secret number'],['VIP','شخص مهم جداً','very important person'],['FAQ','أسئلة شائعة','frequently asked questions'],['GPS','تحديد المواقع','satellite navigation'],['CEO','مدير تنفيذي','company director'],['HR','الموارد البشرية','human resources'],['ZIP','رمز بريدي','postal code']];
LANG.SURNAMES=['Smith','Johnson','Brown','Miller','Davis','Wilson','Taylor','Moore','Jackson','Harris','Clark','Lewis','Young','Walker','King','Wright','Green','Baker','Hughes','Quinn'];
LANG.ABC_ROWS=[
['A','ay','A','إيْ','apple','تفاحة','apple',''],
['B','bee','B','بي','bread','خبز','bread',''],
['C','see','C','سي','coffee','قهوة','coffee','غالباً «ك»: coffee. وقبل e وi وy «س»: city.'],
['D','dee','D','دي','day','يوم','day',''],
['E','ee','E','إي','egg','بيضة','egg','اسمها «إي» مثل أول كلمة eat.'],
['F','ef','F','إف','friend','صديق','friend',''],
['G','jee','G','جي','garden','حديقة','garden','غالباً مثل الجيم المصرية: go. وأحياناً «ج»: giant.'],
['H','aitch','H','إيتش','house','بيت','house','أحياناً لا تُلفظ: hour.'],
['I','eye','I','آي','ice','ثلج','ice',''],
['J','jay','J','جيْ','job','عمل','job','دائماً «ج» مع دال خفيفة قبلها.'],
['K','kay','K','كيْ','key','مفتاح','key','لا تُلفظ قبل n: know.'],
['L','el','L','إل','light','ضوء','light',''],
['M','em','M','إم','milk','حليب','milk',''],
['N','en','N','إن','name','اسم','name',''],
['O','oh','O','أوْ','orange','برتقالة','orange',''],
['P','pee','P','پي','paper','ورق','paper','ليست «ب»: أطلقي نفخة هواء.'],
['Q','cue','Q','كيو','question','سؤال','question','تأتي دائماً تقريباً qu وتُلفظ «كو».'],
['R','ar','R','آر','rain','مطر','rain','لا يلمس اللسان سقف الفم ولا يهتزّ.'],
['S','ess','S','إس','sun','شمس','sun','أحياناً «ز»: is.'],
['T','tee','T','تي','table','طاولة','table',''],
['U','you','U','يو','umbrella','مظلّة','umbrella',''],
['V','vee','V','ڤي','village','قرية','village','الأسنان العليا على الشفة السفلى مع صوت.'],
['W','double you','W','دَبِل يو','water','ماء','water','مثل الواو العربية.'],
['X','ex','X','إكس','box','صندوق','box',''],
['Y','why','Y','واي','year','سنة','year','في أول الكلمة مثل الياء العربية.'],
['Z','zee','Z','زي','zoo','حديقة حيوانات','zoo','في بريطانيا اسمها zed.'],
];
/* letters, Arabic sound, clip code, what the voice says, IPA, wrong choices, words (English|Arabic|English) */
LANG.COMBO_ROWS=[
['sh','ش','sh','shhh','ʃ','ch th ck','shop|متجر|shop,fish|سمك|fish,she|هي|she,shoes|حذاء|shoes,wash|يغسل|to wash,short|قصير|short,English|الإنجليزية|English,shower|دُش|shower'],
['ch','تش','ch','chuh','tʃ','sh th ck','chair|كرسي|chair,cheese|جبن|cheese,child|طفل|child,lunch|غداء|lunch,teacher|معلّم|teacher,church|كنيسة|church,cheap|رخيص|cheap,much|كثير|much'],
['th','ث أو ذ','th','thuh','θ / ð','sh ch ph','three|ثلاثة|three,think|يفكّر|to think,bath|حمّام|bath,thank|يشكر|to thank,this|هذا|this,mother|أم|mother,month|شهر|month,brother|أخ|brother'],
['ph','ف','ph','fff','f','th sh gh','phone|هاتف|phone,photo|صورة|photo,pharmacy|صيدلية|pharmacy,graph|رسم بياني|graph,elephant|فيل|elephant,alphabet|أبجدية|alphabet,nephew|ابن الأخ أو الأخت|nephew,paragraph|فقرة|paragraph'],
['ck','ك','ck','ick','k','sh ch ng','back|ظهر|back,black|أسود|black,clock|ساعة حائط|clock,chicken|دجاج|chicken,ticket|تذكرة|ticket,pocket|جيب|pocket,sick|مريض|sick,quick|سريع|quick'],
['ng','نون أنفية','ng','ing','ŋ','ck nt nd','sing|يغنّي|to sing,long|طويل|long,morning|صباح|morning,ring|خاتم|ring,young|شاب|young,evening|مساء|evening,song|أغنية|song,strong|قوي|strong'],
['ee','إي طويلة','ee','ee','iː','oo ay ow','see|يرى|to see,green|أخضر|green,week|أسبوع|week,tree|شجرة|tree,three|ثلاثة|three,sleep|ينام|to sleep,street|شارع|street,meet|يلتقي|to meet'],
['oo','أوو طويلة','oo','ooh','uː','ee ou aw','food|طعام|food,moon|قمر|moon,school|مدرسة|school,room|غرفة|room,spoon|ملعقة|spoon,cool|بارد قليلاً|cool,tooth|سنّ|tooth,soon|قريباً|soon'],
['ay','إيْ','ay','ay','eɪ','ee oy ow','day|يوم|day,say|يقول|to say,play|يلعب|to play,pay|يدفع|to pay,today|اليوم|today,way|طريق|way,stay|يبقى|to stay,birthday|عيد ميلاد|birthday'],
['oy','أوْي','oy','oy','ɔɪ','ay ow ee','boy|ولد|boy,toy|لعبة|toy,enjoy|يستمتع|to enjoy,joy|فرح|joy,soybean|فول الصويا|soybean,annoy|يزعج|to annoy,royal|ملكي|royal,cowboy|راعي بقر|cowboy'],
['ou','آوْ','ou','ow','aʊ','oo ee ay','house|بيت|house,out|خارج|out,mouse|فأرة|mouse,loud|عالٍ|loud,cloud|غيمة|cloud,mouth|فم|mouth,about|عن|about,round|مستدير|round'],
['igh','آي','igh','eye','aɪ','ay ee oy','night|ليل|night,light|ضوء|light,right|صحيح|right,high|عالٍ|high,fight|يتشاجر|to fight,bright|ساطع|bright,flight|رحلة جوية|flight,might|ربما|might'],
['ea','إي طويلة','ea','ee','iː','oo ay ou','tea|شاي|tea,eat|يأكل|to eat,read|يقرأ|to read,clean|نظيف|clean,please|من فضلك|please,teach|يعلّم|to teach,meat|لحم|meat,beach|شاطئ|beach'],
['ai','إيْ','ai','ay','eɪ','ee oa oo','rain|مطر|rain,train|قطار|train,wait|ينتظر|to wait,paint|يرسم بالألوان|to paint,mail|بريد|mail,email|بريد إلكتروني|email,nail|مسمار|nail,rainbow|قوس قزح|rainbow'],
['oa','أوْ','oa','oh','oʊ','ou ai ee','boat|قارب|boat,coat|معطف|coat,road|طريق|road,soap|صابون|soap,goal|هدف|goal,toast|خبز محمّص|toast,coast|ساحل|coast,soak|ينقع|to soak'],
['ar','آر','ar','ar','ɑːr','or ay oo','car|سيارة|car,park|حديقة عامة|park,star|نجمة|star,arm|ذراع|arm,farm|مزرعة|farm,dark|مظلم|dark,market|سوق|market,start|يبدأ|to start'],
['or','أور','or','or','ɔːr','ar ou ee','for|من أجل|for,north|شمال|north,sport|رياضة|sport,horse|حصان|horse,corner|زاوية|corner,storm|عاصفة|storm,morning|صباح|morning,fork|شوكة|fork'],
['wh','و','wh','wuh','w','th ph ch','what|ماذا|what,when|متى|when,where|أين|where,why|لماذا|why,white|أبيض|white,wheel|عجلة|wheel,which|أيّ|which,wheat|قمح|wheat'],
['kn','ن، وk لا تُلفظ','kn','nnn','n','ck ng wh','know|يعرف|to know,knife|سكين|knife,knee|ركبة|knee,knock|يطرق|to knock,knight|فارس|knight,kneel|يركع|to kneel,knit|يحيك|to knit,knot|عقدة|knot'],
];
LANG.ABC_STYLE={
  letters:'Clear, calm General American English teacher. Slow and distinct: names of single letters, as when spelling a word. Same pitch, volume and falling tone for each one.',
  sounds:'Clear, calm General American English teacher. Slow and distinct: single English speech sounds and tiny syllables, never spelled out letter by letter. Same volume for each one.',
  words:'Clear, calm General American English teacher reading a word list to beginners: slow and distinct, same volume and falling tone for each word.',
  phrases:'Clear, friendly General American English teacher reading single example sentences to beginners: a little slow, natural intonation, no long pause inside a sentence.'};

/* ---------- onboarding, topics, goals ---------- */
LANG.NEEDS=[['Speaking','التحدّث بثقة'],['Listening','فهم ما أسمعه'],['Reading','قراءة الرسائل والنصوص'],['Writing','كتابة الرسائل'],['Grammar','القواعد'],['Vocabulary','المفردات'],['Pronunciation','النطق']];
LANG.BRIDGE_CHIPS=[];
LANG.MONO=[
  ['A1','What can you see right now? Name three things around you.','ماذا ترين الآن؟ اذكري ثلاثة أشياء حولكِ.'],
  ['A1','Describe your room.','صفي غرفتكِ.'],
  ['A2','What did you do last weekend?','ماذا فعلتِ في عطلة نهاية الأسبوع الماضية؟'],
  ['A2','What are you going to do today?','ماذا ستفعلين اليوم؟'],
  ['B1','What was difficult today, and how did you solve it?','ما الصعب اليوم، وكيف حللتِه؟'],
  ['B2','Describe a misunderstanding you had because of language.','صفي سوء فهم حدث لكِ بسبب اللغة.'],
  ['C1','Which habit would you like to change, and what is stopping you?','ما العادة التي تريدين تغييرها، وما الذي يمنعكِ؟']
];
LANG.LEVELS={A1:['A1 — مبتدئة','very simple, short sentences, present tense, common everyday words'],A2:['A2 — أساسي','simple sentences, present, past simple and going to, everyday vocabulary'],B1:['B1 — متوسط','normal everyday language, also clauses with because/that/when/if'],B2:['B2 — فوق المتوسط','natural language with complex sentences and common idioms'],C1:['C1 — متقدّم','complex, precise language, idiomatic expressions, demanding topics'],C2:['C2 — متمكّن','near-native, nuanced language with fine differences of style and register']};
LANG.TOPICS={
 alltag:['الحياة اليومية والعائلة','Everyday life and family'],
 einkaufen:['التسوّق','Shopping in a supermarket or clothes store (you play the store clerk)'],
 nachbarn:['مع الجيران','Small talk with a neighbor (you play the neighbor)'],
 freizeit:['الهوايات ووقت الفراغ','A chat about hobbies, weekends and free time'],
 essen:['في المطعم والمقهى','Ordering in a restaurant or café (you play the server)'],
 verkehr:['المواصلات والطريق','Getting around by bus and train, asking for directions (you play a helpful local)'],
 reise:['المطار والفندق','Travel: check-in at the airport or hotel (you play the member of staff)'],
 arzt:['عند الطبيب','At the doctor: describing symptoms (you play the doctor)'],
 termin:['حجز موعد بالهاتف','Making, moving or canceling an appointment on the phone (you play the receptionist)'],
 wohnung:['السكن والمؤجّر','Looking for an apartment or solving a problem with the landlord (you play the landlord)'],
 schule:['المدرسة والأطفال','A talk with a child’s teacher (you play the teacher)'],
 bewerbung:['مقابلة عمل','A job interview (you play the interviewer)'],
 arbeit:['في العمل مع الزملاء','Conversations at work with colleagues and the manager'],
 beruf:['حديث مهني في تخصّصي','A professional conversation in the learner’s field ({prof}): typical situations and vocabulary'],
 online:['اجتماع عبر الإنترنت','A short online meeting with an international team (you play a teammate)'],
 praesentation:['عرض موضوع','The learner presents an everyday topic; you listen and then ask questions'],
 meinung:['التعبير عن الرأي والنقاش','A discussion: exchanging opinions on an everyday topic, giving reasons, agreeing and disagreeing'],
 uni:['الدراسة والجامعة','A talk with a student adviser about a course (you play the adviser)'],
 frei:['حديث حرّ','A free conversation about the learner’s interests']
};
LANG.GOALS=[
 {id:'travel',t:'السفر',d:'المطار والفندق والمطعم والطريق',topics:['reise','essen','verkehr'],rel:['daily','social'],de:'travel with confidence'},
 {id:'work',t:'إيجاد عمل',d:'مقابلات العمل والتواصل مع الزملاء',topics:['bewerbung','arbeit','termin'],rel:['prof','cert'],de:'find a job and communicate at work'},
 {id:'prof',t:'العمل في تخصّصي',d:'لغة مهنتكِ والعمل مع فريق دولي',topics:['beruf','online','bewerbung'],rel:['work','cert'],de:'work in the learner’s own profession in English'},
 {id:'study',t:'الدراسة',d:'الجامعة والدورات والمراجع الإنجليزية',topics:['uni','praesentation','meinung'],rel:['cert','work'],de:'study in English'},
 {id:'cert',t:'شهادة لغة',d:'مثل IELTS أو TOEFL',topics:['praesentation','meinung','alltag'],rel:['study','work'],de:'pass an English certificate such as IELTS or TOEFL'},
 {id:'daily',t:'الحياة اليومية',d:'التسوّق والجيران والمواعيد',topics:['einkaufen','nachbarn','termin'],rel:['health','social'],de:'manage everyday life in English'},
 {id:'health',t:'الطبيب والصيدلية',d:'وصف الأعراض وحجز المواعيد',topics:['arzt','termin'],rel:['daily'],de:'get by at the doctor and the pharmacy'},
 {id:'kids',t:'مساعدة أطفالي',d:'المدرسة والواجبات والمعلّمون',topics:['schule','alltag'],rel:['daily'],de:'help the children with English and talk to their school'},
 {id:'social',t:'صداقات وثقة في الكلام',d:'الحديث مع الناس بلا خوف',topics:['freizeit','nachbarn','meinung'],rel:['daily','speak'],de:'make friends and speak with confidence'},
 {id:'speak',t:'النطق والطلاقة',d:'نطق أوضح وكلام أكثر انسياباً',topics:['frei','freizeit'],rel:['social','daily'],de:'improve pronunciation and fluency'}
];
LANG.CATS={artikel:'الأدوات a / an / the',verb:'الأفعال والأزمنة',wortstellung:'ترتيب الكلمات',praeposition:'حروف الجر',wortschatz:'المفردات',rechtschreibung:'الإملاء',woertlich:'ترجمة حرفية من العربية',andere:'أخطاء أخرى'};
LANG.CATDE={artikel:'articles (a, an, the, no article)',verb:'verb forms and tenses (including the missing am/is/are)',wortstellung:'word order (subject before verb, adjective before noun)',praeposition:'prepositions',wortschatz:'suitable words and expressions',rechtschreibung:'spelling and capital letters',woertlich:'thinking in English instead of translating word for word from Arabic',andere:'common mistakes'};
LANG.EXAM=[
 {id:'place',n:0,ar:'تحديد المستوى بالمحادثة',d:'حوار قصير بأسئلة متدرّجة الصعوبة يكمّل اختبار تحديد المستوى.',mins:4,
  make:()=>({task_ar:'أجيبي عن أسئلة المدرّب بقدر ما تستطيعين. الأسئلة تصبح أصعب تدريجياً.',points:[],
   de:'Placement talk: ask 6 questions one after another with rising difficulty (A1 → B2), one question per turn. Do not make them easier.'})}
];
LANG.NO_DE_VOICE='جهازكِ لا يملك صوتاً إنجليزياً، لذلك يقرأ الإنجليزية بصوت لغة أخرى. ثبّتي الإنجليزية من إعدادات الجهاز: الإعدادات ← النظام ← اللغة ← تحويل النص إلى كلام ← محرّك Google ← تثبيت بيانات الصوت ← English، ثم أعيدي فتح التطبيق.';
LANG.MALE_V=/\bmale|\bman\b|david|mark\b|guy|alex|fred|daniel|tom\b|aaron|arthur|christopher|eric|roger|brian|andrew|george|ryan|james/i;
LANG.FEMALE_V=/female|samantha|zira|aria|jenny|ava\b|allison|susan|victoria|karen|moira|tessa|michelle|hazel|libby|sonia|emma|google us english$/i;
LANG.FAIL_RE=/(cannot\s+access|can't\s+access|could\s+not\s+(access|retrieve|load)|unable\s+to\s+(access|retrieve)|access\s+denied|not\s+(available|accessible))/i;

/* ---------- grammar syllabus: the units of the learning path ---------- */
LANG.GRAMMAR={
 A1:[['The verb be: am, is, are','فعل الكون am / is / are'],['Articles a, an, the and plurals','الأدوات a / an / the والجمع'],['Present simple','المضارع البسيط'],['Questions and negatives with do and does','السؤال والنفي مع do / does'],['Possessives: my, your, his, her and \'s','الملكية my / your / his / her و\'s'],['There is, there are and prepositions of place','there is / there are وظروف المكان'],['Can and can\'t','القدرة والطلب مع can / can\'t'],['Present continuous','المضارع المستمر']],
 A2:[['Past simple: was, were and regular verbs','الماضي البسيط: was / were والأفعال المنتظمة'],['Past simple: irregular verbs and did','الماضي البسيط: الأفعال الشاذة وdid'],['Future with going to and will','المستقبل مع going to وwill'],['Comparatives and superlatives','المقارنة والتفضيل'],['Countable and uncountable nouns: some, any, much, many','المعدود وغير المعدود'],['Should, must and have to','النصيحة والواجب should / must / have to'],['Adverbs of frequency and manner','ظروف التكرار والكيفية'],['Present perfect: ever, never, just','المضارع التام مع ever / never / just']],
 B1:[['Present perfect and past simple','المضارع التام والماضي البسيط'],['Relative clauses with who, which, that','جمل الصلة who / which / that'],['First conditional','الشرط الأول'],['Second conditional','الشرط الثاني'],['Passive: present and past','المبني للمجهول'],['Gerund and infinitive','المصدر وصيغة ing'],['Past continuous and used to','الماضي المستمر وused to'],['Modals of possibility: may, might, could','الاحتمال may / might / could']],
 B2:[['Third conditional and mixed conditionals','الشرط الثالث والمختلط'],['Reported speech','الكلام المنقول'],['Passive with modals and perfect tenses','المجهول مع الأفعال المساعدة والأزمنة التامة'],['Past perfect','الماضي التام'],['Modals of deduction: must have, can\'t have','الاستنتاج must have / can\'t have'],['Future continuous and future perfect','المستقبل المستمر والتام'],['Linking words of contrast and result','أدوات الربط للتناقض والنتيجة'],['Phrasal verbs','الأفعال المركّبة']],
 C1:[['Inversion for emphasis','التقديم والتأخير للتوكيد'],['Cleft sentences','الجمل المشقوقة It was … that'],['Participle clauses','الجمل المختصرة باسم الفاعل والمفعول'],['Subjunctive and formal structures','الصيغ الرسمية وsubjunctive'],['Hedging and distancing','التعبير الحذر'],['Advanced linking and cohesion','ترابط النص'],['Nominalization','التعبير بالأسماء بدل الأفعال'],['Register: formal and informal','المستوى الرسمي وغير الرسمي']],
 C2:[['Fine points of style and register','دقائق الأسلوب'],['Idioms and collocations','التعابير الاصطلاحية والمتلازمات'],['Word formation','بناء الكلمات'],['Rhetorical devices in argument','الأدوات البلاغية في الحِجاج'],['Language of specialist fields','لغة المجالات المتخصّصة'],['Irony and implied meaning','السخرية والمعنى الضمني'],['Complex sentence structures','الجمل المركّبة المعقّدة'],['Features of text types','خصائص أنواع النصوص']]
};

/* ---------- pronunciation: what Arabic speakers find hard ---------- */
LANG.SOUNDS=[
 {id:'p_b',t:'P و B',ipa:'p / b',tip:'العربية لا تفرّق بينهما. مع P: أغلقي الشفتين ثم أطلقي نفخة هواء قوية دون صوت من الحنجرة (ضعي ورقة أمام فمكِ: يجب أن تتحرّك). مع B: الحنجرة تهتزّ ولا نفخة.',ex:['park','paper','happy','bus','bread'],pairs:[['pack','back'],['pay','bay'],['cap','cab'],['pear','bear']],s:'Paul puts the big box in the back of the bus.'},
 {id:'v_f',t:'V و F',ipa:'v / f',tip:'الأسنان العليا على الشفة السفلى في الاثنين. مع V: الحنجرة تهتزّ. مع F: هواء فقط.',ex:['very','five','seven','fine','coffee'],pairs:[['van','fan'],['vine','fine'],['leave','leaf'],['save','safe']],s:'Five friends drive to a very fine village.'},
 {id:'th',t:'th مهموسة ومجهورة',ipa:'θ / ð',tip:'مثل «ث» في think و«ذ» في this. ضعي طرف اللسان بين الأسنان، ولا تستبدليها بـ «س» أو «ز».',ex:['think','three','thanks','this','mother'],pairs:[['think','sink'],['thick','sick'],['mouth','mouse'],['then','zen']],s:'This Thursday my mother is thirty-three.'},
 {id:'i_ee',t:'i القصيرة وee الطويلة',ipa:'ɪ / iː',tip:'الأولى قصيرة والفم مرتخٍ (ship)، والثانية طويلة والشفاه ممدودة كابتسامة (sheep).',ex:['sit','six','live','see','green'],pairs:[['ship','sheep'],['sit','seat'],['live','leave'],['fill','feel']],s:'These six green sheep eat in the street.'},
 {id:'e_i',t:'e وi القصيرتان',ipa:'ɛ / ɪ',tip:'مع e الفم مفتوح قليلاً (pen)، ومع i أكثر انغلاقاً (pin).',ex:['bed','ten','help','big','milk'],pairs:[['pen','pin'],['ten','tin'],['desk','disk'],['left','lift']],s:'Ben gets ten big red pens.'},
 {id:'a_u',t:'a وu القصيرتان',ipa:'æ / ʌ',tip:'مع a افتحي الفم واسعاً (cat). مع u الفم مرتخٍ والصوت قصير يشبه «أَ» (cut).',ex:['cat','bag','black','cup','bus'],pairs:[['cat','cut'],['cap','cup'],['hat','hut'],['bad','bud']],s:'My uncle has a black hat and a fun bus.'},
 {id:'aw_oh',t:'o الطويلة وaw',ipa:'oʊ / ɔː',tip:'o في go تبدأ «أو» وتنتهي بشفاه مضمومة. أما aw في law فتبقى مفتوحة.',ex:['go','home','phone','talk','law'],pairs:[['low','law'],['boat','bought'],['so','saw'],['coat','caught']],s:'Don’t go home alone, call Paul on the phone.'},
 {id:'r',t:'R الأمريكية',ipa:'ɹ',tip:'لا تكرّري الراء ولا تلمسي سقف الفم. ارفعي اللسان إلى الخلف قليلاً ودوّري الشفتين. في الأمريكية تُلفظ أيضاً في آخر الكلمة: car.',ex:['red','right','car','four','river'],pairs:[['right','light'],['road','load'],['rice','lice']],s:'Rita’s red car is near the river.'},
 {id:'ng',t:'ng في آخر الكلمة',ipa:'ŋ',tip:'صوت واحد من الأنف، دون «غ» أو «ك» في النهاية: sing.',ex:['sing','long','morning','song','young'],pairs:[['thin','thing'],['win','wing'],['ban','bang']],s:'The young man is singing a long song this morning.'},
 {id:'ch_sh',t:'ch وsh',ipa:'tʃ / ʃ',tip:'sh هي «ش». أما ch فتبدأ بتاء خفيفة: «تش».',ex:['chair','lunch','cheese','shop','fish'],pairs:[['chair','share'],['cheap','sheep'],['watch','wash'],['chips','ships']],s:'She chooses cheap cheese and fish for lunch.'},
 {id:'j_g',t:'J وG',ipa:'dʒ / g',tip:'J تبدأ بدال خفيفة: job. وG في go مثل الجيم المصرية.',ex:['job','June','orange','go','big'],pairs:[['jet','get']],s:'George gets a good job in June.'},
 {id:'cluster',t:'تجمّع الحروف الساكنة',ipa:'str, spr, spl',tip:'لا تضيفي حركة قبل الكلمة أو بين الحروف: street وليس «إستريت»، وspring وليس «سِبرينغ».',ex:['street','spring','school','three','asked'],pairs:[],s:'Students from Spain start school in spring.'},
 {id:'ed',t:'نهاية ed',ipa:'t / d / ɪd',tip:'بعد صوت مهموس «ت» (worked)، وبعد صوت مجهور «د» (played)، وبعد t أو d فقط «إد» (wanted).',ex:['worked','played','wanted','stopped','needed'],pairs:[],s:'I worked, cooked, played and then needed a rest.'},
 {id:'s_end',t:'نهاية s',ipa:'s / z / ɪz',tip:'بعد صوت مهموس «س» (books)، وبعد صوت مجهور «ز» (dogs)، وبعد s وsh وch «إز» (buses).',ex:['books','dogs','buses','works','lives'],pairs:[['ice','eyes'],['price','prize']],s:'She works, lives and watches movies in Dallas.'},
 {id:'silent',t:'حروف لا تُلفظ',ipa:'—',tip:'لا تلفظي k في know، ولا w في write، ولا b في climb، ولا l في walk.',ex:['know','write','listen','walk','hour'],pairs:[],s:'I know you can write and listen for an hour.'},
 {id:'schwa',t:'الحركة الخفيفة',ipa:'ə',tip:'المقاطع غير المنبورة خفيفة وقصيرة: about تبدأ بـ «أَ» خفيفة جداً، وteacher تنتهي بها.',ex:['about','teacher','banana','problem','today'],pairs:[],s:'The teacher is from Canada and has a problem today.'}
];

/* ---------- skills and stories ---------- */
LANG.LISTEN_SHAPE={dialog:'a natural dialogue between two people with names (e.g. Mrs. Carter, Mr. Lee, Maya), preferably a woman and a man, 8–12 short turns; gender m or f for each person',announce:'a voicemail or a public announcement, 4–7 sentences, with concrete information (time, place, number)',story:'a short story in 6–9 sentences'};
LANG.READ_SHAPE={email:'an email or letter (e.g. from a landlord, school, employer or friend), 80–150 words',ads:'3–4 short ads or notices (e.g. classes, apartments, jobs, offers) with concrete details',info:'a short information text or part of a leaflet, 100–160 words',story:'a short story, 100–150 words'};
LANG.WRITE_SHAPE={email:'a semi-formal or formal email (e.g. to a landlord, teacher, doctor’s office or colleague) with 4 points to cover',sms:'a short private message to a friend or neighbor with 3 points to cover',describe:'a short text about a day or an experience with 3–4 guiding questions',opinion:'an opinion text on one question with 3 points (opinion, reasons, example)'};
LANG.WORLDS=[
 {id:'newyork',t:'أسبوعي الأول في نيويورك',de:'New in New York',d:'وصلتِ للتو إلى نيويورك: شقة جديدة، وجيران غرباء، ومفتاح ضائع.',c:['#ffcc00','#151515'],p:'The main character has just moved to New York. First week: lost keys, new neighbors, the subway, first friendships. Everyday adventures with humor and warmth.'},
 {id:'mystery',t:'لغز في المقهى',de:'Mystery at the Café',d:'يختفي خاتم ثمين من مقهى صغير في بوسطن، ووحدكِ رأيتِ ما حدث.',c:['#2b2d42','#f2c14e'],p:'A valuable ring disappears from a small café in Boston. The main character was there and helps Detective Morgan solve the case. Witnesses contradict each other – whoever listens carefully finds the truth. Exciting, but not violent.'},
 {id:'job',t:'الوظيفة المنتظرة',de:'The Dream Job',d:'إعلان وظيفة، ثم مقابلة، ثم أول يوم عمل. قراراتكِ تصنع مسيرتكِ.',c:['#1f7a4d','#ffffff'],p:'The main character finds a job ad that fits their profession and goals, applies, has an interview and lives through the first days at work with colleagues, a strict manager and one helpful coworker.'},
 {id:'roadtrip',t:'رحلة إلى الساحل',de:'Road Trip to the Coast',d:'سيارة تتعطّل، وفندق محجوز بالخطأ، ورفيق سفر غريب الأطوار.',c:['#1d5fa8','#e8f1fb'],p:'A road trip along the California coast: a car problem, a mix-up with the hotel booking, a walk on the beach at low tide, and an odd but lovable travel companion named Mr. Peterson.'},
 {id:'fairytale',t:'حكاية من الغابة',de:'The Forest Tale',d:'غابة سحرية، وحيوانات تتكلّم، وساعة مسحورة.',c:['#3d5a3a','#f4e9d8'],p:'A fairy tale in an old forest: talking animals (a clever fox, a nervous owl), an old clockmaker and an enchanted clock that has stopped time in the village. Fairy-tale tone, but clear language.'},
 {id:'roommates',t:'شقّة مشتركة',de:'The Roommates',d:'أربعة أشخاص ومطبخ واحد وجدول تنظيف لا يحترمه أحد.',c:['#c8102e','#fff4f0'],p:'The main character moves into a shared apartment in Seattle with very different roommates (a chaotic musician, a tidy medical student, a quiet programmer). Fights over the cleaning schedule, a party, misunderstandings and friendship. Comedy.'},
 {id:'moon',t:'ليلة الهبوط على القمر',de:'July 1969',d:'تستيقظين في أمريكا عام 1969، ليلة هبوط أول إنسان على القمر.',c:['#5b5b5b','#f0f0f0'],p:'Time travel: the main character wakes up in Houston on July 20, 1969, the day of the first moon landing, meets families watching on TV and people who work for the space program, and looks for a way back to their own time. Historically correct, respectful.'},
 {id:'goal',t:'قصة من حياتي',de:'My Story',d:'قصة مبنية على أهدافكِ ومهنتكِ ومواقف حياتكِ اليومية.',c:['#5b6bd6','#ffffff'],p:''}
];
LANG.STYLE=['A1: present tense only, very short main clauses (at most 8 words), basic vocabulary, very clear dialogue.','A2: present, past simple and going to, short sentences, simple clauses with because/when, everyday vocabulary.','B1: narration in past tenses, subordinate clauses, natural everyday dialogue with a few idioms.','B2: more complex sentences, conditionals, passive, idiomatic expressions, colloquial dialogue.','C1: nuanced, literary style, reported speech, hints the reader has to work out.','C2: demanding literary style, irony, regional color, subtle hints.'];

/* ---------- patterns ---------- */
LANG.re={
  article:/^(a|an|the)$/,
  articleSp:/^(a|an|the) /,
  clause:/[.!?;:,„“”"()\n]|\s(?:and|or|but|because|so)\s/gi,
  articleI:/^(an?|the)\s+/i,
  articleReflI:/^(an?|the|to)\s+/i,
  articleReflZu:/^(an?|the|to) /,
  articleOneI:/^(an?|the)\s/i,
  articleSpI:/^(an?|the) /i,
  determiners:/\b(the|an?)\b/g,
  vowelGroups:/[aeiouy]+/g
};
})();

/* ---------- this pack's own Arabic texts for the English interface: {Arabic:[English]} ---------- */
(()=>{const LANG=window.LANG;LANG.i18n={
'مدرّبتك للإنجليزية':['English coach'],
'اضغطي على أي حرف لتسمعي اسمه. الأبجدية الإنجليزية 26 حرفاً.':['Tap any letter to hear its name. The English alphabet has 26 letters.'],
'بحرف كبير نكتب أسماء الأشخاص والبلدان والأيام، وكلمة I دائماً:':['Names of people, countries and days start with a capital letter, and I is always a capital:'],
'الولايات المتحدة':['the United States'],'المملكة المتحدة':['the United Kingdom'],'بطاقة هوية':['ID card'],'صرّاف آلي':['cash machine'],'تلفاز':['television'],'رقم سري':['secret number'],
'شخص مهم جداً':['very important person'],'أسئلة شائعة':['frequently asked questions'],'تحديد المواقع':['positioning system'],'مدير تنفيذي':['chief executive'],'الموارد البشرية':['human resources'],'رمز بريدي':['postal code'],
'ماذا فعلتِ في عطلة نهاية الأسبوع الماضية؟':['What did you do last weekend?'],'ماذا ستفعلين اليوم؟':['What are you going to do today?'],
'في المطعم والمقهى':['At the restaurant and café'],'المواصلات والطريق':['Getting around'],'المطار والفندق':['Airport and hotel'],'المدرسة والأطفال':['School and children'],'اجتماع عبر الإنترنت':['Online meeting'],'عرض موضوع':['Giving a presentation'],'الدراسة والجامعة':['Studies and university'],
'السفر':['Travel'],'المطار والفندق والمطعم والطريق':['Airport, hotel, restaurant and finding your way'],'لغة مهنتكِ والعمل مع فريق دولي':['The language of your job and working in an international team'],
'الدراسة':['Studies'],'الجامعة والدورات والمراجع الإنجليزية':['University, courses and reading in English'],'شهادة لغة':['Language certificate'],'مثل IELTS أو TOEFL':['Such as IELTS or TOEFL'],
'التسوّق والجيران والمواعيد':['Shopping, neighbours and appointments'],'مساعدة أطفالي':['Helping my children'],'المدرسة والواجبات والمعلّمون':['School, homework and teachers'],
'الأدوات a / an / the':['Articles a / an / the'],
'جهازكِ لا يملك صوتاً إنجليزياً، لذلك يقرأ الإنجليزية بصوت لغة أخرى. ثبّتي الإنجليزية من إعدادات الجهاز: الإعدادات ← النظام ← اللغة ← تحويل النص إلى كلام ← محرّك Google ← تثبيت بيانات الصوت ← English، ثم أعيدي فتح التطبيق.':['Your device has no English voice, so it reads English with the voice of another language. Install English in the device settings: Settings → System → Language → Text-to-speech → Google engine → Install voice data → English, then open the app again.'],
'V و F':['V and F'],'الأسنان العليا على الشفة السفلى في الاثنين. مع V: الحنجرة تهتزّ. مع F: هواء فقط.':['Upper teeth on the lower lip for both. With V your throat vibrates. With F there is only air.'],
'th مهموسة ومجهورة':['th, voiceless and voiced'],'مثل «ث» في think و«ذ» في this. ضعي طرف اللسان بين الأسنان، ولا تستبدليها بـ «س» أو «ز».':['Voiceless in think, voiced in this. Put the tip of your tongue between your teeth, and do not say s or z instead.'],
'i القصيرة وee الطويلة':['Short i and long ee'],'الأولى قصيرة والفم مرتخٍ (ship)، والثانية طويلة والشفاه ممدودة كابتسامة (sheep).':['The first is short with a relaxed mouth (ship); the second is long with the lips spread as in a smile (sheep).'],
'e وi القصيرتان':['Short e and i'],'مع e الفم مفتوح قليلاً (pen)، ومع i أكثر انغلاقاً (pin).':['With e the mouth is slightly open (pen), with i it is more closed (pin).'],
'a وu القصيرتان':['Short a and u'],'مع a افتحي الفم واسعاً (cat). مع u الفم مرتخٍ والصوت قصير يشبه «أَ» (cut).':['With a open your mouth wide (cat). With u the mouth is relaxed and the sound is short (cut).'],
'o الطويلة وaw':['Long o and aw'],'o في go تبدأ «أو» وتنتهي بشفاه مضمومة. أما aw في law فتبقى مفتوحة.':['The o in go ends with rounded lips. The aw in law stays open.'],
'R الأمريكية':['American R'],'لا تكرّري الراء ولا تلمسي سقف الفم. ارفعي اللسان إلى الخلف قليلاً ودوّري الشفتين. في الأمريكية تُلفظ أيضاً في آخر الكلمة: car.':['Do not roll the r and do not touch the roof of your mouth. Pull the tongue back a little and round your lips. In American English it is also pronounced at the end of a word: car.'],
'ng في آخر الكلمة':['ng at the end of a word'],'صوت واحد من الأنف، دون «غ» أو «ك» في النهاية: sing.':['One sound through the nose, without a g or k at the end: sing.'],
'ch وsh':['ch and sh'],'sh هي «ش». أما ch فتبدأ بتاء خفيفة: «تش».':['sh is one long sound (she). ch starts with a light t (cheese).'],
'J وG':['J and G'],'J تبدأ بدال خفيفة: job. وG في go مثل الجيم المصرية.':['J starts with a light d: job. G in go is a hard sound at the back of the mouth.'],
'لا تضيفي حركة قبل الكلمة أو بين الحروف: street وليس «إستريت»، وspring وليس «سِبرينغ».':['Do not add a vowel before the word or between the consonants: street, not “estreet”; spring, not “sipring”.'],
'نهاية ed':['The ending -ed'],'بعد صوت مهموس «ت» (worked)، وبعد صوت مجهور «د» (played)، وبعد t أو d فقط «إد» (wanted).':['After a voiceless sound t (worked), after a voiced sound d (played), and only after t or d an extra syllable (wanted).'],
'نهاية s':['The ending -s'],'بعد صوت مهموس «س» (books)، وبعد صوت مجهور «ز» (dogs)، وبعد s وsh وch «إز» (buses).':['After a voiceless sound s (books), after a voiced sound z (dogs), and after s, sh and ch an extra syllable (buses).'],
'حروف لا تُلفظ':['Silent letters'],'لا تلفظي k في know، ولا w في write، ولا b في climb، ولا l في walk.':['Do not pronounce the k in know, the w in write, the b in climb or the l in walk.'],
'الحركة الخفيفة':['The weak vowel'],'المقاطع غير المنبورة خفيفة وقصيرة: about تبدأ بـ «أَ» خفيفة جداً، وteacher تنتهي بها.':['Unstressed syllables are weak and short: about starts with a very weak vowel, and teacher ends with it.'],
'أسبوعي الأول في نيويورك':['My first week in New York'],'وصلتِ للتو إلى نيويورك: شقة جديدة، وجيران غرباء، ومفتاح ضائع.':['You have just arrived in New York: a new apartment, strange neighbours and a lost key.'],
'يختفي خاتم ثمين من مقهى صغير في بوسطن، ووحدكِ رأيتِ ما حدث.':['A precious ring disappears from a small café in Boston, and you are the only witness.'],
'رحلة إلى الساحل':['A trip to the coast'],'سيارة تتعطّل، وفندق محجوز بالخطأ، ورفيق سفر غريب الأطوار.':['A car breaks down, a hotel is booked by mistake, and your travel companion is a strange character.'],
'حكاية من الغابة':['A tale from the forest'],'غابة سحرية، وحيوانات تتكلّم، وساعة مسحورة.':['A magic forest, talking animals and an enchanted clock.'],
'أربعة أشخاص ومطبخ واحد وجدول تنظيف لا يحترمه أحد.':['Four people, one kitchen and a cleaning schedule nobody respects.'],
'ليلة الهبوط على القمر':['The night of the moon landing'],'تستيقظين في أمريكا عام 1969، ليلة هبوط أول إنسان على القمر.':['You wake up in America in 1969, on the night of the first moon landing.'],
'قصة مبنية على أهدافكِ ومهنتكِ ومواقف حياتكِ اليومية.':['A story built on your goals, your job and your everyday life.']
};
for(const xs of Object.values(LANG.GRAMMAR))for(const[en,ar]of xs)LANG.i18n[ar]=[en];
})();
