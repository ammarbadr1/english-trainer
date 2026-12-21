/* placement-bank.js — reviewed placement and level-up questions. The correct option is first (answer:0); the app shuffles.
   Levels missing here are written by Gemini when needed (js/path.js, stageItems). */
(()=>{'use strict';const D=window.DT;D.PLACEMENT=D.PLACEMENT||{};
const g=(id,q,options)=>({id,type:'grammar',q_ar:'أكملي الجملة.',text_de:'',q,options,answer:0});
const v=(id,q,options)=>({id,type:'vocab',q_ar:'اختاري الكلمة المناسبة.',text_de:'',q,options,answer:0});
const r=(id,text_de,q,options)=>({id,type:'reading',q_ar:'اقرئي النص وأجيبي.',text_de,q,options,answer:0});
D.PLACEMENT.A1=[
g('a1-g01','My parents ___ from Egypt.',['are','is','am','be']),
g('a1-g02','She ___ in a hospital.',['works','work','working','is work']),
g('a1-g03','Rana ___ like coffee. She drinks tea.',['doesn\'t','don\'t','isn\'t','not']),
g('a1-g04','I have ___ umbrella in my bag.',['an','a','any','two']),
g('a1-g05','There ___ three chairs in the room, and they are all new.',['are','is','has','be']),
g('a1-g06','Omar is in the kitchen with ___ wife, Leila.',['his','her','he','him']),
g('a1-g07','He can ___ three languages.',['speak','speaks','to speak','speaking']),
g('a1-g08','Be quiet, please! The baby ___.',['is sleeping','sleeping','sleep','are sleeping']),
g('a1-g09','Where ___ you live?',['do','does','are','is']),
g('a1-g10','Two ___ are waiting at the bus stop.',['women','woman','womans','a woman']),
v('a1-v01','I\'m tired. I want to go to ___.',['bed','kitchen','breakfast','sofa']),
v('a1-v02','My mother\'s brother is my ___.',['uncle','aunt','son','sister']),
v('a1-v03','The day after Tuesday is ___.',['Wednesday','Monday','Thursday','Friday']),
v('a1-v04','It\'s raining. Take your ___!',['umbrella','plate','spoon','lamp']),
v('a1-v05','You buy bread in a ___.',['bakery','library','pharmacy','bank']),
v('a1-v06','He is a ___. He makes food in a restaurant.',['cook','nurse','driver','teacher']),
v('a1-v07','The opposite of "big" is ___.',['small','long','old','new']),
v('a1-v08','I have a headache. I need to see a ___.',['doctor','neighbor','baker','student']),
v('a1-v09','How much does the shirt ___?',['cost','buy','pay','sell']),
v('a1-v10','I ___ up at six every morning.',['get','make','go','take']),
r('a1-r01','Hi Tom, I\'m at the supermarket. We have milk, but we don\'t have any bread. Do you want anything else? Kate','What does Kate need to buy?',['bread','milk','coffee','nothing']),
r('a1-r02','The library is closed on Sundays. On Saturdays it is open from ten to two. From Monday to Friday it is open from nine to seven.','When does the library close on Saturdays?',['at two','at ten','at seven','at nine']),
r('a1-r03','For sale: a small white table. It is two years old. 20 dollars. Please call after 5 p.m.','What is true about the table?',['It is white.','It is new.','It is free.','It is big.']),
r('a1-r04','Dear Ms. Reed, my son Adam is sick. He can\'t come to school today. He has a fever. Thank you, Sara Haddad','Why does Sara write?',['Her son is sick.','She is a teacher.','The school is closed.','Adam is late for the bus.']),
r('a1-r05','Go straight and turn right at the bank. The post office is between the café and the school. It\'s a yellow building.','Where is the post office?',['between the café and the school','behind the bank','across from the school','next to a yellow building'])
];
})();
