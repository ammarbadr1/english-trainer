/* grammar-b1.js — lessons of the Grammar Learning Engine for the units of level B1. Notation: js/gle-kit.js in deutsch-trainer.
   Written with Claude for English, not translated. American English. Situations of the test never appear in the lesson. */
(()=>{
'use strict';
const U=LANG.GRAM.unit;
/* have/has (also shortened) + a participle, in a text of her own */
const PERFECT="(\\b(have|has|haven.t|hasn.t|have not|has not)|\\w['’](ve|s))( (never|always|already|just|also|only|really|even))? (\\w{2,}ed|been|done|had|known|seen|met|gone|made|lost|found|eaten|written|read|taken|given|bought|taught|learnt|left|kept|got|gotten|spoken|spent|won|begun|become|come|felt|grown|forgotten|broken|built|chosen|driven|flown|heard|told|thought|worn|sung|slept|run|sold|sent|paid|put|led)\\b";

/* ---------- b1-1: present perfect and past simple ---------- */
U('B1',0,{focus:'contrast',contrast:'c',core:['n','t'],about:'زمنان للماضي: past simple لما انتهى، وpresent perfect لما ما زالت له صلة بالآن.|Two ways to talk about the past: the past simple for what is over, the present perfect for what still touches now.',
 skills:{
  c:['انتهى أم ما زال له صلة بالآن؟|Over, or still connected to now?','uc','ما انتهى يأخذ past simple. وما بقي مستمراً، أو كان تجربة بلا وقت محدّد، يأخذ have أو has + التصريف الثالث.|Time that is over: I lived there. Still true, or an experience without a time: I have lived there.'],
  n:['بدأ في الماضي وما زال مستمراً|Started in the past, still true','cs','ما بدأ في الماضي وما زال صحيحاً يأخذ have أو has + التصريف الثالث.|What started in the past and is still true takes have or has + past participle: I have worked here since 2020.',{needs:['perfect.have_has','participle.forms']}],
  t:['وقت انتهى: past simple|Finished time: past simple','c','نستعمل past simple مع كلمات مثل ago أو yesterday أو when.|With ago, yesterday, last year, in 2017 and when, use the past simple: I moved here three years ago.',{needs:['past.irregular','past.did']}],
  f:['for أم since|for or since','rc','بعد for تأتي المدّة، وبعد since تأتي نقطة البداية.|for + how long: for three years. since + the starting point: since 2020, since Monday.'],
  y:['already أم yet|already or yet','rc','already في الجملة المثبتة وقبل التصريف الثالث. وyet في آخر الجملة المنفية أو السؤال.|already in a positive sentence, before the participle. yet at the end of a negative sentence or a question.']},
 lends:{h:'perfect.have_has',pp:'participle.forms',pa:'past.irregular',di:'past.did'},
 cards:{
  need:['لماذا نحتاج هذه القاعدة؟|Why do you need this?','في مقابلة عمل قد تسمعين هذين السؤالين:|In a job interview you may hear these two questions:',{ex:[['How long [[have]] you [[worked]] there?','منذ متى تعمل هناك؟'],['When [[did]] you [[start]]?','متى بدأتَ؟']]},'السؤالان متقاربان، لكن كل واحد يحتاج زمناً آخر. والزمن الخطأ قد يغيّر المعنى.|They look alike, but each needs its own tense. The wrong one can change the meaning.'],
  context:['شخصان في شيكاغو|Two people in Chicago',{pair:[['Maya','I [[have lived]] in Chicago for three years.','أعيش في شيكاغو منذ ثلاث سنوات.'],['Ben','I [[lived]] in Chicago for three years.','عشتُ في شيكاغو ثلاث سنوات.']]},'الجملتان متشابهتان إلا في الفعل. فكّري: من منهما في شيكاغو اليوم؟|Only the verb is different. Think: who is in Chicago today?'],
  c:['انتهى أم له صلة بالآن؟|Over, or connected to now?',{pair:[['انتهى|It is over','I [[worked]] there for two years.','عملتُ هناك سنتين.','لم أعد أعمل هناك.|I do not work there anymore.'],['ما زال مستمراً|It is still true','I [[have worked]] here for two years.','أعمل هنا منذ سنتين.','وما زلتُ أعمل هنا.|And I still do.']]},
   {pair:[['متى؟|When?','I [[went]] to New York in 2022.','ذهبتُ إلى نيويورك عام 2022.','الوقت مذكور.|The time is named.'],['هل حدث يوماً؟|Did it ever happen?','I [[have been]] to New York twice.','زرتُ نيويورك مرّتين.','المهم التجربة، لا وقتها.|The experience counts, not the time.']]}],
  n:['بدأ وما زال مستمراً|Started and still true','الفعل بدأ في الماضي، وما زال صحيحاً اليوم. نستعمل have أو has + التصريف الثالث.|It started in the past and is still true today. Use have or has + past participle.',{ex:[['I [[have known]] her since 2020.','أعرفها منذ عام 2020.'],['He [[has been]] a cook for ten years.','يعمل طبّاخاً منذ عشر سنوات.'],['How long [[have]] you [[lived]] here?','منذ متى تعيش هنا؟']]},'مع work وlive تسمعين أيضاً هذه الصيغة، والمعنى نفسه:|With work and live you also hear this form, with the same meaning:',{ex:[['I [[have been working]] here for two years.','أعمل هنا منذ سنتين.']]}],
  t:['وقت انتهى|Finished time','إذا ذكرنا وقتاً انتهى أو سألنا عنه، نستعمل past simple.|When you name or ask about a finished time, use the past simple.',{table:[['كلمة الوقت|Time word','مثال|Example'],['ago','I [[moved]] here three years ago.'],['yesterday','I [[saw]] him yesterday.'],['last year','She [[started]] last year.'],['in 2017','He [[left]] in 2017.'],['when','When [[did]] you [[start]]?']]}],
  f:['for أم since؟|for or since?',{table:[['for = كم المدّة؟|for = how long?','since = منذ أي وقت؟|since = from when?'],['[[for]] three years','[[since]] 2020'],['[[for]] two weeks','[[since]] Monday'],['[[for]] a long time','[[since]] I was a child']]},'العربية تستعمل «منذ» للاثنين. اسألي نفسكِ: هل هذه مدّة أم بداية؟|Ask yourself: is it a length of time or a starting point?'],
  y:['already وyet|already and yet',{ex:[['I have [[already]] sent the email.','أرسلتُ البريد من قبل.'],['I haven\'t sent the email [[yet]].','لم أرسل البريد بعد.'],['Have you sent the email [[yet]]?','هل أرسلتَ البريد؟']]},'في الكلام اليومي في أمريكا تسمعينهما أيضاً مع past simple، وهذا صحيح:|In everyday American English you also hear them with the past simple, and that is fine:',{ex:[['Did you eat [[yet]]?','هل أكلتَ؟']]}],
  bridge:['مقارنة بالعربية|','في العربية نستعمل المضارع مع «منذ». أما الإنجليزية فتستعمل present perfect:|',{ex:[['I [[have worked]] here for two years.','أعمل هنا منذ سنتين.']]},'لذلك يخطئ كثير من المتحدّثين بالعربية هنا ويقولون work بدل have worked.|','وما انتهى يبقى في الماضي كما في العربية:|',{ex:[['I [[worked]] there for two years.','عملتُ هناك سنتين.']]}]},
 errors:{
  pres:['n','استعملتِ المضارع البسيط.|You used the present simple.','العربية تقول «أعمل هنا منذ…» بالمضارع، لكن الإنجليزية تربط الماضي بالآن بـ have أو has.|The action started in the past and goes on until now, so English needs have or has.','I have worked here since 2020.','أعمل هنا منذ عام 2020.'],
  past:['n','استعملتِ past simple، فصار المعنى أن الأمر انتهى.|You used the past simple, so it sounds as if it is over.','الأمر ما زال صحيحاً اليوم.|It is still true today.','She has been my teacher since May.','هي معلّمتي منذ شهر مايو.'],
  fin:['t','استعملتِ have أو has مع وقت انتهى.|You used have or has with a finished time.','كلمات مثل ago وyesterday وin 2017 وwhen تأخذ past simple.|Words like ago, yesterday, in 2017 and when take the past simple.','I saw her yesterday.','رأيتُها أمس.'],
  part:['pp','استعملتِ شكل الماضي بدل التصريف الثالث.|You used the past form instead of the past participle.','بعد have أو has يأتي التصريف الثالث: seen لا saw.|After have or has comes the participle: seen, not saw.','I have seen this movie.','شاهدتُ هذا الفيلم.'],
  pasp:['pa','هذا التصريف الثالث، وهو لا يقف وحده.|This is the past participle; it cannot stand alone.','الماضي وحده: ate وwent. والتصريف الثالث يحتاج have أو has.|The past stands alone: ate, went. The participle needs have or has.','We ate at home.','أكلنا في البيت.'],
  reg:['pp','هذا الفعل شاذ، فلا يأخذ ed.|This verb is irregular and does not take -ed.','الأفعال الشاذة لها أشكال خاصة نحفظها.|Irregular verbs have forms of their own.','I have lost my keys.','أضعتُ مفاتيحي.'],
  pers:['h','الشكل لا يناسب الفاعل.|The form does not fit the subject.','has مع he وshe وit، وhave مع الباقي.|has goes with he, she and it; have with all the others.','My brother has called.','اتّصل أخي.'],
  be:['h','استعملتِ be بدل have.|You used be instead of have.','المضارع التام يُبنى دائماً مع have أو has.|The present perfect always takes have or has.','They have moved.','انتقلوا إلى بيت آخر.'],
  did2:['di','الماضي ظهر مرّتين.|The past is marked twice.','did تحمل الماضي، فيبقى الفعل في أصله.|did already carries the past, so the verb stays in its base form.','Did you see him?','هل رأيتَه؟'],
  aux:['di','السؤال ينقصه did.|The question needs did.','في سؤال الماضي نضع did قبل الفاعل.|In a past question did comes before the subject.','When did you arrive?','متى وصلتَ؟'],
  fs:['f','اختلطت for وsince.|for and since are mixed up.','بعد for مدّة، وبعد since نقطة بداية.|After for comes a length of time, after since a starting point.','for two years, since 2020','مدّة سنتين، منذ عام 2020'],
  ay:['y','اختلطت already وyet.|already and yet are mixed up.','yet مع النفي والسؤال وفي آخر الجملة. already في الجملة المثبتة.|yet goes with negatives and questions, at the end. already goes with positive sentences.','I haven\'t eaten yet.','لم آكل بعد.']},
 q:[
 /* what the rule is built on */
 ['g','h','d',1,'work','Maya ___ already eaten lunch.','has','','تناولت Maya غداءها.',{cue:'have, present perfect',bad:{have:'pers',is:'be'}}],
 ['g','h','d',1,'home','We ___ never seen this movie.','have','','لم نشاهد هذا الفيلم من قبل.',{cue:'have, present perfect',bad:{has:'pers',are:'be'}}],
 ['g','h','b',1,'family','___ your brother ever lived in another country?','Has','','هل عاش أخوك في بلد آخر؟',{cue:'have, present perfect',bad:{have:'pers',is:'be'}}],
 ['f','h','b',1,'friends','Rana have lost her keys.','Rana has lost her keys.','','أضاعت Rana مفاتيحها.',{bad:[['have','pers'],['is lost','be']]}],
 ['g','pp','d',1,'friends','Have you ever ___ sushi?','eaten','','هل أكلتَ السوشي من قبل؟',{cue:'eat',bad:{ate:'part',eated:'reg'}}],
 ['g','pp','d',1,'work','I have ___ three emails today.','written','','كتبتُ ثلاث رسائل اليوم.',{cue:'write',bad:{wrote:'part',writed:'reg'}}],
 ['g','pp','b',1,'home','He has ___ his phone again.','lost','','أضاع هاتفه مرة أخرى.',{cue:'lose',bad:{losed:'reg'}}],
 ['g','pp','b',1,'friends','Have you ___ Diego today?','seen','','هل رأيتَ Diego اليوم؟',{cue:'see',bad:{saw:'part',seed:'reg',seened:'reg'}}],
 ['g','pa','d',1,'friends','Yesterday I ___ an old friend.','met','','أمس التقيتُ صديقاً قديماً.',{cue:'meet',bad:{meeted:'reg'}}],
 ['g','pa','d',1,'home','Last night we ___ pizza.','ate','','أكلنا البيتزا ليلة أمس.',{cue:'eat',bad:{eaten:'pasp',eated:'reg'}}],
 ['g','pa','b',1,'family','My sister ___ to Canada in 2015.','went','','ذهبت أختي إلى كندا عام 2015.',{cue:'go',bad:{gone:'pasp',goed:'reg'}}],
 ['g','pa','b',1,'city','I ___ my bag on the bus last week.','left','','نسيتُ حقيبتي في الحافلة الأسبوع الماضي.',{cue:'leave',bad:{leaved:'reg'}}],
 ['g','di','d',1,'city','Where ___ you live in 2019?','did','','أين كنتَ تعيش عام 2019؟',{cue:'do'}],
 ['g','di','d',1,'home','When ___ the movie start last night?','did','','متى بدأ الفيلم ليلة أمس؟',{cue:'do'}],
 ['f','di','b',1,'friends','Did you saw Rana yesterday?','Did you see Rana yesterday?','','هل رأيتَ Rana أمس؟',{bad:[['did you saw','did2']]}],
 ['o','di','b',1,'city','Where did you buy this jacket?','','من أين اشتريتَ هذه السترة؟'],
 /* discovery */
 ['m','c','c',1,'city','في أي مدينة تعيش Maya الآن؟|Which city does Maya live in now?',['في شيكاغو|in Chicago','في بوسطن|in Boston','في مدينة ثالثة|in another city'],'have lived بدأ في الماضي وما زال مستمراً. lived وحدها تعني أن الأمر انتهى.|have lived started in the past and is still true. lived alone means that it is over.',{dim:'u',p:'Maya: “I lived in Boston for two years. I\'ve lived in Chicago for two years.”',tr:'عشتُ في بوسطن سنتين. وأعيش في شيكاغو منذ سنتين.'}],
 ['m','c','c',1,'work','لماذا تغيّر زمن الفعل في الجملة الثانية؟|Why does the tense change in the second sentence?',['لأن الوقت صار محدّداً|because the time is named now','لأن كندا بعيدة|because Canada is far away','لأنها ما زالت هناك|because she is still there'],'التجربة وحدها: has been. ومع وقت محدّد انتهى: went.|The experience alone: has been. With a finished time: went.',{dim:'u',p:'She has been to Canada. She went there in 2015.',tr:'زارت كندا من قبل. ذهبت إليها عام 2015.'}],
 /* over or connected to now */
 ['m','c','p',2,'friends','',['I have known her for five years.','I knew her for five years.','I know her for five years.'],'',{s:'تتكلّمين عن صديقة ما زلتِ على صلة بها.|You are talking about a woman who is still your friend.',tr:'أعرفها منذ خمس سنوات.',bad:{1:'past',2:'pres'}}],
 ['m','c','p',2,'city','',['have been','was','am'],'',{p:'I ___ to New York twice, and I want to go again.',tr:'زرتُ نيويورك مرّتين، وأريد أن أزورها مرة أخرى.',bad:{1:'past',2:'pres'}}],
 ['g','c','pr',2,'family','My grandmother ___ in this house from 1970 to 1995.','lived','المدّة انتهت عام 1995.|That time ended in 1995.','عاشت جدّتي في هذا البيت من 1970 إلى 1995.',{cue:'live',bad:[['^(has|have|s|ve) lived','fin'],['^lives?$','pres']]}],
 /* still true */
 ['g','n','p',1,'friends','I ___ Diego since 2020. We are still good friends.','have known','','أعرف Diego منذ عام 2020، وما زلنا صديقين.',{cue:'know',bad:[['^knew$','past'],['^(know|am knowing)$','pres'],['(have|ve) knew$','part'],['(have|ve) knowed$','reg'],['^has ','pers']]}],
 ['g','n','p',1,'work','How long ___ you been a nurse?','have','','منذ متى تعمل في التمريض؟',{bad:{are:'be',has:'pers',did:'past'}}],
 ['f','n','pr',2,'work','She works here since 2021.','She has worked here since 2021.','','تعمل هنا منذ عام 2021.',{alt:'She has been working here since 2021.',bad:[['she works','pres'],['she worked','past'],['she have','pers']]}],
 ['c','n f','p',2,'city','قوليها في جملة واحدة مع for.|Say it in one sentence, with for.','I came to Chicago three years ago. I am still here.','I have been in Chicago for three years.','','أنا في شيكاغو منذ ثلاث سنوات.',{alt:['I have been here for three years.','I have lived in Chicago for three years.','I have lived here for three years.','I have been living in Chicago for three years.','I have been living here for three years.'],bad:[['since','fs'],['i am ','pres'],['^i (was|lived|came)','past']]}],
 /* finished time */
 ['g','t','p',1,'work','I ___ my first job ten years ago.','got','','حصلتُ على أول وظيفة لي قبل عشر سنوات.',{cue:'get',bad:[['^(have|ve) ','fin'],['^getted$','reg'],['^gotten$','pasp']]}],
 ['m','t','p',1,'city','',['did you arrive','have you arrived','you arrived'],'',{p:'When ___ in Chicago?',tr:'متى وصلتَ إلى شيكاغو؟',bad:{1:'fin',2:'aux'}}],
 ['f','t','pr',2,'friends','I have seen Rana yesterday.','I saw Rana yesterday.','','رأيتُ Rana أمس.',{bad:[['(have|ve) (seen|saw)','fin'],['^i seen','pasp']]}],
 ['g','t','p',2,'work','We ___ three new people last month.','hired','','وظّفنا ثلاثة أشخاص جدد الشهر الماضي.',{cue:'hire',bad:[['^(have|ve) ','fin']]}],
 /* for, since */
 ['m','f','p',1,'health','',['since','for','ago'],'',{p:'She has been sick ___ Monday.',tr:'هي مريضة منذ يوم الاثنين.',bad:{1:'fs',2:'fs'}}],
 ['g','f','p',1,'family','My parents have been married ___ thirty years.','for','','والداي متزوّجان منذ ثلاثين سنة.',{cue:'for / since',bad:{since:'fs'}}],
 ['g','f','pr',2,'health','I haven\'t eaten anything ___ breakfast.','since','','لم آكل شيئاً منذ الفطور.',{cue:'for / since',bad:{for:'fs'}}],
 ['f','f','p',2,'work','He has worked at this hospital since two years.','He has worked at this hospital for two years.','','يعمل في هذا المستشفى منذ سنتين.',{bad:[['since','fs']]}],
 /* already, yet */
 ['m','y','p',1,'work','',['yet','already','ever'],'',{p:'I haven\'t finished the report ___.',tr:'لم أُنهِ التقرير بعد.',bad:{1:'ay'}}],
 ['g','y','p',1,'home','We have ___ eaten, so we aren\'t hungry.','already','','أكلنا من قبل، ولذلك لسنا جائعين.',{cue:'already / yet',bad:{yet:'ay'}}],
 ['o','y','p',1,'city','The bus hasn\'t come yet.','','لم تأتِ الحافلة بعد.',{alt:'The bus hasn\'t yet come.'}],
 ['c','y','pr',2,'home','انفيها، مع yet.|Make it negative, with yet.','Ben has already paid the bill.','Ben hasn\'t paid the bill yet.','','لم يدفع Ben الفاتورة بعد.',{alt:'Ben hasn\'t yet paid the bill.',bad:[['already','ay'],['haven t|have not','pers']]}],
 /* everything together */
 ['f','t','i',2,'work','Maya has started this job in 2022.','Maya started this job in 2022.','','بدأت Maya هذا العمل عام 2022.',{bad:[['has started','fin']]}],
 ['g','c','i',2,'friends','– Have you ever been to Canada?\n– Yes, I ___ there last summer.','went','last summer وقت انتهى.|last summer is a finished time.','– هل زرتَ كندا من قبل؟ – نعم، ذهبتُ إليها الصيف الماضي.',{cue:'go',bad:[['^(have|ve) ','fin'],['^gone$','pasp']]}],
 ['k','n f','i',2,'family','هي ما زالت معلّمة. استعملي for أو since.|She is still a teacher. Use for or since.','my aunt / be / a teacher / 2018','My aunt has been a teacher since 2018.','','خالتي معلّمة منذ عام 2018.',{bad:[['aunt is','pres'],['aunt was','past'],['aunt have','pers'],['for 2018','fs']]}],
 ['c','n','i',2,'home','اسألي عن المدّة، وابدئي بـ How long.|Ask about the time. Start with How long.','I have lived in this house for ten years.','How long have you lived in this house?','','منذ متى تعيش في هذا البيت؟',{alt:['How long have you been living in this house?','How long have you lived here?','How long have you been living here?'],bad:[['how long do you','pres'],['how long did you','past'],['how long you have','aux']]}],
 ['w','n','w',2,'about me','اكتبي عن عملكِ أو دراستكِ أو بيتكِ: ما الذي بدأ في الماضي وما زال مستمراً؟ ومتى بدأ؟|Write about your job, your studies or your home: what started in the past and is still true? When did it start?','I have lived in Berlin for six years. I came here in 2019. I have worked in a school since May. I haven\'t found a bigger apartment yet.',{re:PERFECT,words:['I have lived …','I have worked …','since','for','ago','yet']}],
 /* test: other situations */
 ['g','n','Tb',1,'travel','We ___ in this hotel since Friday.','have been','','نحن في هذا الفندق منذ يوم الجمعة.',{cue:'be',bad:[['^(are|re)$','pres'],['^(were|was)$','past'],['^has ','pers'],['^(have|ve) (was|were)$','part']]}],
 ['g','t','Tb',1,'music','The band ___ its first album in 1998.','made','','أصدرت الفرقة ألبومها الأول عام 1998.',{cue:'make',bad:[['^(has|have) ','fin'],['^maked$','reg']]}],
 ['m','f','Tb',1,'sports','',['for','since','ago'],'',{p:'He has played soccer ___ ten years.',tr:'يلعب كرة القدم منذ عشر سنوات.',bad:{1:'fs',2:'fs'}}],
 ['m','y','Tb',1,'travel','',['yet','already','ever'],'',{p:'We can\'t leave. The taxi hasn\'t come ___.',tr:'لا نستطيع الانطلاق، فسيارة الأجرة لم تأتِ بعد.',bad:{1:'ay'}}],
 ['f','t','Ta',2,'music','The concert has started an hour ago.','The concert started an hour ago.','','بدأت الحفلة قبل ساعة.',{bad:[['has started','fin']]}],
 ['f','n','Ta',2,'sports','We know our coach since 2019.','We have known our coach since 2019.','','نعرف مدرّبنا منذ عام 2019.',{bad:[['we know ','pres'],['we knew','past'],['(have|ve) knew','part']]}],
 ['c','y','Ta',2,'sports','انفيها، مع yet.|Make it negative, with yet.','They have already won a game.','They haven\'t won a game yet.','','لم يفوزوا بأي مباراة بعد.',{alt:'They haven\'t yet won a game.',bad:[['already','ay'],['hasn t|has not','pers']]}],
 ['m','c','Ta',2,'travel','',['I lived in Rome for a year.','I have lived in Rome for a year.','I live in Rome for a year.'],'',{s:'كنتِ في روما، ثم عدتِ إلى بيتكِ قبل سنوات.|You were in Rome, and you came back home years ago.',tr:'عشتُ في روما سنة.',bad:{1:'fin',2:'pres'}}],
 ['k','n f','Tt',3,'neighbors','ما زالوا يعيشون هنا. استعملي for أو since.|They still live here. Use for or since.','our neighbors / live / here / 2015','Our neighbors have lived here since 2015.','','يعيش جيراننا هنا منذ عام 2015.',{alt:'Our neighbors have been living here since 2015.',bad:[['neighbors live ','pres'],['neighbors lived','past'],['neighbors has','pers'],['for 2015','fs']]}],
 ['g','c','Tt',3,'neighbors','I have known Mr. Lee for a long time. We ___ on a train twenty years ago.','met','','أعرف السيد Lee منذ زمن طويل. التقينا في قطار قبل عشرين سنة.',{cue:'meet',bad:[['^(have|ve) ','fin'],['^meeted$','reg']]}],
 ['c','t','Tt',3,'neighbors','اسألي متى، وابدئي بـ When.|Ask when it happened. Start with When.','Our neighbor has bought a dog.','When did our neighbor buy a dog?','','متى اشترى جارنا كلباً؟',{alt:['When did your neighbor buy a dog?','When did our neighbor buy the dog?','When did your neighbor buy the dog?','When did he buy a dog?','When did he buy the dog?','When did she buy a dog?','When did she buy the dog?','When did they buy a dog?','When did they buy the dog?'],bad:[['when (has|have)','fin'],['did .* bought','did2'],['when (our|your) neighbor bought','aux']]}],
 ['w','n','Tp',2,'travel','اكتبي عن السفر: أي بلاد زرتِ من قبل؟ وما الذي لم تفعليه بعد؟|Write about travel: which places have you been to? What haven\'t you done yet?','I have been to Turkey three times. The last time was in 2021. I have never seen the Pacific Ocean. I haven\'t learned to swim yet.',{re:PERFECT,words:['I have been to …','I have never …','yet','ago']}]
 ]});
})();
