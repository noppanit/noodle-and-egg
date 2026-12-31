/* Softmax in eight scenes. One worked example throughout: scores 1, 0, -3.
   e^1 = 2.72, e^0 = 1.00, e^-3 = 0.05, total 3.77, chances 72%, 27%, 1%. */
const N='Noodle',E='Egg',G=625,X=[690,880,1070];
const icons=(y,s=.9)=>({cup:{x:X[0],y,s},bowl:{x:X[1],y,s},bk:{x:X[2],y,s}});
const cast={bigpage:{x:880,y:G},noodle:{x:150,y:G,s:.8},egg:{x:375,y:G,s:.72}};
const lit={halo:{x:880,y:330},...cast};
const tops=(a,y=215)=>({s0:{x:X[0],y,txt:a[0]},s1:{x:X[1],y,txt:a[1]},s2:{x:X[2],y,txt:a[2]}});
const stackIcons={cup:{x:640,y:500,s:.8},bowl:{x:640,y:312,s:.7},bk:{x:640,y:225,s:.7}};
window.STORY=[
{name:'The guess',clip:'ink',set:{noodle:{x:330,y:G},egg:{x:960,y:G,flip:1}},beats:[
 {n:N,t:'Something is hidden in this sack. What is it?',d:{bagp:{x:620,y:G,s:1.3},noodle:{arm:-15}},fx:[['bagp','drop']]},
 {t:'Egg looks hard, and gives every guess a score. A higher score means “more likely”.',d:{egg:{m:'flat'}},fx:[['egg','hop']]},
 {t:'Cup gets 1. Bowl gets 0. Book gets minus 3.',d:{...cast,noodle:{x:150,s:.8,arm:0},egg:{x:375,s:.72,flip:0,m:'happy'},bagp:{o:0},...icons(160),bars:{x:880,y:330,lab:['1','0','−3']}},fx:[['cup','pop'],['bowl','pop'],['bk','pop']],v:{b0:70,b1:0,b2:-210},vd:1100,dur:4200},
 {n:N,t:'But how sure are you? Give me chances. None below zero, and all adding up to 100%.',d:{noodle:{m:'stern',arm:-15},egg:{m:'worried'}}}]},
{name:'The obvious try',clip:'ink',set:{...cast,...icons(160),bars:{x:880,y:350,lab:['1','0','−3']}},v:{b0:70,b1:0,b2:-140},beats:[
 {n:E,t:'Easy. Add up the scores, then divide each one by the total.',d:{egg:{m:'happy',arm:-10}}},
 {t:'The total is 1 + 0 − 3, which is minus 2.',d:{sum:{x:880,y:582,txt:'1 + 0 − 3 = −2'}},fx:[['sum','pop']]},
 {t:'Now divide. Cup: minus 50%. Bowl: 0%. Book: 150%.',d:{bars:{lab:['−50%','0%','150%'],y:425}},v:{b0:-50,b1:0,b2:150},vd:1200,dur:4600},
 {n:N,t:'Minus 50%? And your worst guess came first!',d:{noodle:{m:'oh',arm:-35},egg:{m:'worried'}},fx:[['noodle','hop']]},
 {t:'Negative scores broke it. So first, every score has to become positive.',d:{noodle:{m:'down',arm:0}}}]},
{name:'Step 1: e to the score',clip:'ink',set:{...cast,curve:{x:1010,y:545},head:{x:690,y:110,txt:'e to the x'}},v:{cx:0},beats:[
 {t:'Here is a machine that does it: e to the x. The e is only a number, about 2.72. You multiply it by itself x times.',d:{noodle:{m:'happy',arm:-15}},fx:[['curve','pop']],v:{cx:-1.5},vd:1500},
 {t:'Cup scored 1. That is one 2.72, so we get 2.72.',d:{cup:{x:640,y:250,s:.9}},v:{cx:1},vd:1500,dur:4800},
 {t:'Bowl scored 0. Anything to the power 0 is 1, so we get 1.',d:{cup:{o:0},bowl:{x:640,y:250,s:.9}},v:{cx:0},vd:1200,dur:4800},
 {t:'Book scored minus 3. Minus means divide: 1 ÷ 2.72 ÷ 2.72 ÷ 2.72. That is 0.05. Tiny, but not negative.',d:{bowl:{o:0},bk:{x:640,y:250,s:.9}},v:{cx:-3},vd:1800},
 {n:E,t:'Why not just square them?',d:{egg:{m:'up'}},dur:2600},
 {n:N,t:'Minus 3 squared is 9. Your worst guess would win again.',d:{noodle:{m:'stern'},egg:{m:'flat'}}},
 {t:'The e machine keeps the order. One step up in score always means 2.72 times more.',d:{noodle:{m:'happy',arm:0},egg:{m:'happy'},bk:{o:0}},v:{cx:1},vd:3600,dur:5600}]},
{name:'Step 2: add them up',clip:'ink',set:{...cast,...icons(160,.8),bars:{x:880,y:590,lab:['','','']}},beats:[
 {t:'Our three positive numbers: 2.72, 1.00 and 0.05.',d:{bars:{lab:['2.72','1.00','0.05']}},v:{b0:272,b1:100,b2:5},vd:1200},
 {t:'Stack them into one tower.',d:{...stackIcons,bars:{x:785,d:1.2},noodle:{m:'thrilled',arm:-20}},v:{stack:1},vd:1300,dur:3600},
 {t:'The whole tower is 3.77 tall.',d:{tot:{x:1125,y:402,txt:'3.77'},noodle:{m:'happy',arm:0}},v:{brace:1},fx:[['tot','pop']]}]},
{name:'Step 3: divide',clip:'ink',set:{...cast,...stackIcons,bars:{x:785,y:590,lab:['2.72','1.00','0.05']},tot:{x:1125,y:402,txt:'3.77'}},v:{b0:272,b1:100,b2:5,stack:1,brace:1},beats:[
 {n:N,t:'Now ask one question: what share of the tower does each guess own?',d:{noodle:{arm:-15}}},
 {t:'So divide each piece by the whole tower.',d:{tot:{o:0},bars:{lab:['2.72 ÷ 3.77','1.00 ÷ 3.77','0.05 ÷ 3.77']}},v:{brace:0},vd:300,dur:4600},
 {t:'Cup, 72%. Bowl, 27%. Book, 1%. The tower didn’t change. We only changed the ruler.',d:{halo:{x:880,y:330},bars:{lab:['72%','27%','1%']},tot:{x:1125,y:402,txt:'100%',s:.85},noodle:{m:'thrilled'}},v:{brace:1},vd:300,steps:[[900,{clip:'color',fx:[['egg','hop']]}]],dur:7000},
 {n:E,t:'So I’m 72% sure it’s the cup.',d:{noodle:{m:'happy',arm:0},egg:{m:'happy'}}}]},
{name:'The equation',clip:'color',set:{...lit,head:{x:850,y:110,txt:'the chance of “cup”'},eqw:{x:880,y:270}},beats:[
 {t:'You already know this equation. Here is what each part does.'},
 {t:'The top is step 1: turn this guess’s score into a positive number.',d:{eqw:{hi:'t'},note:{x:880,y:430,txt:'e¹ = 2.72'}},fx:[['note','pop']]},
 {t:'The bottom is step 2: do the same for every guess, and add them up.',d:{eqw:{hi:'b'},note:{txt:'2.72 + 1.00 + 0.05 = 3.77'}},fx:[['note','pop']]},
 {t:'The line is step 3: divide.',d:{eqw:{hi:'tlb'},note:{txt:'2.72 ÷ 3.77 = 72%'}},fx:[['note','pop']]},
 {t:'Textbooks write it like this. The i means “this guess”. The Σ with a j means “add up all the guesses”.',d:{head:{txt:'in a textbook'},eqw:{o:0},eqs:{x:880,y:280},note:{y:460,txt:'same three steps'}},fx:[['eqs','pop']],dur:8000}]},
{name:'Only the gaps matter',clip:'color',set:{...lit,...icons(150,.8),...tops(['1','0','−3'],205),bars:{x:880,y:580,lab:['72%','27%','1%']}},v:{b0:216,b1:81,b2:3},beats:[
 {n:E,t:'What if I add 1 to every score?',d:{egg:{m:'up'}},steps:[[1200,{d:tops(['2','1','−2'],205),fx:[['s0','pop'],['s1','pop'],['s2','pop']]}]],dur:3600},
 {t:'Nothing moves. Cup is still one step above bowl, so it is still 2.72 times as likely.',d:{egg:{m:'flat'}}},
 {t:'That helps computers. With scores near 1,000, e to the x is too big to store.',d:tops(['1000','999','996'],205),fx:[['s0','pop'],['s1','pop'],['s2','pop']]},
 {t:'So real code subtracts the biggest score first. Same gaps, same answer, small numbers.',d:{...tops(['0','−1','−4'],205),egg:{m:'happy'}},fx:[['s0','pop'],['s1','pop'],['s2','pop'],['egg','hop']]}]},
{name:'The confidence dial',clip:'color',set:{...lit,...icons(400,.7),cup:{x:X[0],y:180,s:.7},bowl:{x:X[1],y:180,s:.7},bk:{x:X[2],y:180,s:.7},bars:{x:880,y:590,lab:['72%','27%','1%']}},v:{b0:216,b1:81,b2:3},beats:[
 {t:'One last part you will meet: temperature, or T. Divide every score by T before step 1.',d:{cup:{o:0},bowl:{o:0},bk:{o:0},eqt:{x:770,y:140},dial:{x:1080,y:140,s:1.2,r:0},tot:{x:1080,y:245,txt:'T = 1',s:.8}},fx:[['dial','pop']],dur:6500},
 {t:'Turn it down to 0.5 and the gaps double. Egg gets bolder: 88%, 12%, and almost nothing.',d:{dial:{r:-70},tot:{txt:'T = 0.5'},bars:{lab:['88%','12%','<1%']},egg:{m:'up'}},v:{b0:264,b1:36,b2:1},vd:900},
 {t:'Turn it up to 2 and the gaps halve. Egg hedges: 57%, 35%, 8%.',d:{dial:{r:70},tot:{txt:'T = 2'},bars:{lab:['57%','35%','8%']},egg:{m:'worried'}},v:{b0:172,b1:104,b2:23},vd:900},
 {t:'Chatbots use this same dial. Every possible next word gets a score, and softmax turns the scores into chances.',d:{dial:{r:0},tot:{txt:'T = 1'},bars:{lab:['72%','27%','1%']},egg:{m:'happy'}},v:{b0:216,b1:81,b2:3},vd:900}]},
{name:'Your turn',clip:'color',set:{...lit,...icons(205,1),bars:{x:880,y:585,lab:['72%','27%','1%']}},v:{b0:216,b1:81,b2:3},beats:[
 {t:'And in the sack…',d:{cup:{o:1}},fx:[['cup','hop'],['egg','hop']],dur:2600,n:N},
 {n:N,t:'The cup! But 72% sure still means wrong about one time in four.',d:{noodle:{m:'thrilled',arm:-20}}},
 {t:'Now move the scores yourself. Try making all three equal.',lab:1,d:{noodle:{m:'happy',arm:0}},dur:3000}]}
];
