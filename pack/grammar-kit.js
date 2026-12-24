/* grammar-kit.js — the English app's texts for the short notation of the grammar lessons. The notation is explained in js/gle-kit.js
   (deutsch-trainer). Texts of the lessons: 'Arabic|English'. The meaning of an English sentence: 'Arabic'. */
(()=>{
'use strict';
/* the same answer with and without contractions: I have ↔ I've, has not ↔ hasn't … */
const FULL=[["'ve",'have'],["'re",'are'],["'m",'am'],["'ll",'will'],["'s",'has'],["'s",'is']],SUBJ={have:'I|you|we|they',are:'you|we|they',am:'I',will:'I|you|he|she|it|we|they',has:'he|she|it|that|who',is:'he|she|it|that|who|what|where'};
const RULES=[
  ...FULL.map(([c,f])=>[new RegExp(`\\b(${SUBJ[f]}) ${f}(?= \\w)`,'i'),(_,s)=>s+c]),
  [/\b(have|has|had|do|does|did|is|are|was|were|could|should|would) not\b/i,(_,v)=>v+"n't"],
  [/\b(have|has|had|do|does|did|is|are|was|were|could|should|would)n't\b/i,(_,v)=>v+' not']];
function spell(s){const all=new Set([s]);for(const x of all)for(const[re,to]of RULES){const y=x.replace(re,to);if(y!==x&&all.size<12)all.add(y)}return[...all]}
/* in a gap the word before it counts too: «I ___» with «have worked» may be filled with «'ve worked» */
function variants(answer,a){
  const before=a.activity_type==='fill_blank'?(String(a.prompt).split('___')[0].match(/([A-Za-z]+) $/)||[])[1]:null;if(!before)return spell(answer);
  const full=spell(`${before} ${answer} x`).map(s=>s.slice(0,-2));return full.filter(s=>s.startsWith(before)).map(s=>s.slice(before.length).trim())}

GLE.kit(LANG.GRAM,{langs:['ar','en'],variants,
 Q:{g:'أكملي الجملة.|Complete the sentence.',m:'اختاري الجواب المناسب.|Choose the right answer.',s:'أي جملة تناسب الموقف؟|Which sentence fits the situation?',o:'رتّبي الكلمات في جملة.|Put the words in order.',f:'في الجملة خطأ واحد. اكتبيها صحيحة.|There is one mistake. Write the sentence correctly.',k:'كوّني جملة من هذه الكلمات.|Make a sentence with these words.'},
 own:'يفحص التطبيق صيغة القاعدة فقط.|Only the form of the rule is checked.',
 cause:n=>({ar:`ربما تحتاج مهارة «${n.ar}» إلى تثبيت.`,en:`Maybe «${n.en}» needs more practice.`})
});
})();
