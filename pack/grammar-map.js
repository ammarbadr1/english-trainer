/* grammar-map.js — the knowledge graph of English grammar for the Grammar Learning Engine (docs/grammar-engine.md in deutsch-trainer).
   Every unit of the course is a concept here; a unit gets a lesson of the engine when pack/grammar-<level>.js has one for it. The others are an
   outline and keep their old cards. Names of units come from LANG.GRAMMAR. Check: node ../deutsch-trainer/tools/check-grammar.mjs . */
(()=>{
'use strict';
const T=(ar,en)=>({ar,en}),concepts=[],relations=[];
/* grammar_id, unit, what it needs (! = cannot do without it, «:skill,skill» = only these), related, leads to */
const U=(id,level,i,needs='',related='',leads='',x={})=>{const[en,ar]=LANG.GRAMMAR[level][i];concepts.push({grammar_id:id,name:T(ar,en),level,units:[[level,i]],...x});
  for(const n of needs.split(' ').filter(Boolean)){const[to,sk]=n.replace('!','').split(':');relations.push({from:id,to,type:n[0]==='!'?'hard_prerequisite':'soft_prerequisite',...(sk?{skills:sk.split(',')}:{})})}
  for(const to of related.split(' ').filter(Boolean))relations.push({from:id,to,type:'related_concept'});for(const to of leads.split(' ').filter(Boolean))relations.push({from:id,to,type:'advanced_extension'})};

/* ---------- A1 ---------- */
U('be','A1',0,'','','past-regular');
U('articles','A1',1,'','','countable');
U('present-simple','A1',2,'','','past-regular');
U('do-does','A1',3,'!present-simple','','past-irregular');
U('possessives','A1',4,'be','articles');
U('there-is','A1',5,'!be articles');
U('can','A1',6,'be','do-does','modals-advice');
U('present-continuous','A1',7,'!be','present-simple','past-continuous');
/* ---------- A2 ---------- */
U('past-regular','A2',0,'!be !present-simple','','past-irregular');
U('past-irregular','A2',1,'!past-regular !do-does','','perfect-or-past',{skills:['past.irregular','past.did']});
U('future','A2',2,'!be present-continuous','','conditional-1');
U('comparison','A2',3,'be','','linking-contrast');
U('countable','A2',4,'!articles there-is');
U('modals-advice','A2',5,'!can','','passive-advanced');
U('adverbs','A2',6,'!present-simple comparison');
U('present-perfect','A2',7,'!past-irregular','','perfect-or-past',{skills:['perfect.have_has','participle.forms']});
/* ---------- B1 ---------- */
U('perfect-or-past','B1',0,'!present-perfect:perfect.have_has,participle.forms !past-irregular:past.irregular,past.did','past-continuous','past-perfect',{review_with:['present-perfect','past-irregular']});
U('relative-clauses','B1',1,'!present-simple','','participle-clauses');
U('conditional-1','B1',2,'!future !present-simple','','conditional-2');
U('conditional-2','B1',3,'!past-irregular conditional-1','','conditional-3');
U('passive','B1',4,'!be !present-perfect:participle.forms','','passive-advanced');
U('gerund-infinitive','B1',5,'!present-simple','','nominalization');
U('past-continuous','B1',6,'!present-continuous !past-regular','perfect-or-past','past-perfect');
U('modals-possibility','B1',7,'!can','','modals-deduction');
/* ---------- B2 ---------- */
U('conditional-3','B2',0,'!conditional-2 !present-perfect:participle.forms','','inversion');
U('reported-speech','B2',1,'!past-irregular !present-perfect','','formal-structures');
U('passive-advanced','B2',2,'!passive !present-perfect','','hedging');
U('past-perfect','B2',3,'!present-perfect:participle.forms !past-irregular:past.irregular','conditional-3 perfect-or-past','inversion');
U('modals-deduction','B2',4,'!modals-possibility !present-perfect:participle.forms','','hedging');
U('future-advanced','B2',5,'!future !present-perfect');
U('linking-contrast','B2',6,'relative-clauses','','cohesion');
U('phrasal-verbs','B2',7,'past-irregular','','register');
/* ---------- C1 ---------- */
U('inversion','C1',0,'!do-does past-perfect','cleft','rhetoric');
U('cleft','C1',1,'!relative-clauses','','rhetoric');
U('participle-clauses','C1',2,'!relative-clauses !passive','','complex-sentences');
U('formal-structures','C1',3,'reported-speech','register');
U('hedging','C1',4,'!modals-possibility passive-advanced','','specialist-language');
U('cohesion','C1',5,'!linking-contrast','','text-types');
U('nominalization','C1',6,'gerund-infinitive','','specialist-language');
U('register','C1',7,'phrasal-verbs','','style');
/* ---------- C2 ---------- */
U('style','C2',0,'!register');
U('idioms','C2',1,'phrasal-verbs','style');
U('word-formation','C2',2,'nominalization');
U('rhetoric','C2',3,'inversion cleft','irony');
U('specialist-language','C2',4,'!nominalization');
U('irony','C2',5,'register');
U('complex-sentences','C2',6,'!participle-clauses cohesion');
U('text-types','C2',7,'!cohesion register');

/* ---------- skills that several rules share ---------- */
const skills=[
 {skill_id:'past.irregular',name:T('أشكال الماضي الشاذة','Irregular past forms'),dims:['con'],card:'c-past',rule:T('كثير من الأفعال الشائعة لها شكل خاص في الماضي نحفظه: go → went، meet → met.','Many common verbs have a past form of their own: go → went, meet → met.')},
 {skill_id:'past.did',name:T('السؤال في الماضي مع did','Questions in the past with did'),dims:['con'],needs:['past.irregular'],card:'c-did',rule:T('did ثم الفاعل ثم الفعل في أصله: Where did you go?','did + subject + base verb: Where did you go?')},
 {skill_id:'participle.forms',name:T('التصريف الثالث','The past participle'),dims:['con'],card:'c-participle',rule:T('الأفعال المنتظمة تأخذ ed: worked. والشاذة نحفظ تصريفها الثالث: see → seen، write → written.','Regular verbs take -ed: worked. Irregular ones have a form of their own: see → seen, write → written.')},
 {skill_id:'perfect.have_has',name:T('have أم has','have or has'),dims:['con'],card:'c-have',rule:T('المضارع التام = have أو has + التصريف الثالث. has مع he وshe وit.','Present perfect = have or has + past participle. Use has with he, she and it.')}
];
const de=(de,ar)=>({de,tr:{ar,en:''}});
const cards={
 'c-past':{title:T('تذكير: أفعال شاذة في الماضي','Reminder: irregular past forms'),blocks:[{table:{head:[T('المصدر','Base form'),T('الماضي','Past')],rows:[['go','[[went]]'],['see','[[saw]]'],['eat','[[ate]]'],['meet','[[met]]'],['make','[[made]]']]}},{p:T('الشكل نفسه مع كل الضمائر: I went، she went.','The form is the same for every person: I went, she went.')}]},
 'c-did':{title:T('تذكير: السؤال مع did','Reminder: questions with did'),blocks:[{p:T('did تحمل الماضي، فيعود الفعل إلى أصله.','did carries the past, so the verb goes back to its base form.')},{ex:[de('When [[did]] you [[see]] him?','متى رأيتَه؟'),de('Where [[did]] they [[go]]?','إلى أين ذهبوا؟')]}]},
 'c-participle':{title:T('تذكير: التصريف الثالث','Reminder: the past participle'),blocks:[{table:{head:[T('المصدر','Base form'),T('الماضي','Past'),T('التصريف الثالث','Past participle')],rows:[['work','worked','[[worked]]'],['lose','lost','[[lost]]'],['eat','ate','[[eaten]]'],['see','saw','[[seen]]'],['write','wrote','[[written]]'],['be','was / were','[[been]]']]}},{p:T('بعد have أو has نستعمل العمود الأخير، لا عمود الماضي.','After have or has use the last column, not the past.')}]},
 'c-have':{title:T('تذكير: have أم has','Reminder: have or has'),blocks:[{table:{head:['',''],rows:[['I / you / we / they','[[have]] worked'],['he / she / it','[[has]] worked']]}},{p:T('في الكلام نختصر: I\'ve worked، she\'s worked.','In conversation we use short forms: I\'ve worked, she\'s worked.')}]}
};

/* grammar terms in English → Arabic; js/gle-ui.js puts the Arabic name beside the term, once in a text */
const terms={'present perfect':{ar:'المضارع التام'},'past simple':{ar:'الماضي البسيط'},'past participle':{ar:'التصريف الثالث'}};

/* lists of skills, cards and questions are filled by the lesson files (pack/grammar-<level>.js) */
LANG.GRAM={concepts,relations,skills,terms,cards,lessons:[],activities:[],errors:{},error_sets:{},aliases:{},detect:{},course:{},course_skills:{}};
LANG.GRAM.add=x=>{const G=LANG.GRAM;for(const k of['concepts','relations','skills','lessons','activities'])G[k].push(...(x[k]||[]));for(const k of['cards','errors','error_sets','aliases','detect','course','course_skills'])Object.assign(G[k],x[k]||{})};
})();
