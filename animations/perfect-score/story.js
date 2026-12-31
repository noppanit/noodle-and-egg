/* The story. Positions are on a 1280 x 720 stage; characters are placed by their feet.
   Each scene: name, clip (ink | color | corner), set (starting state), beats.
   Each beat: n = speaker, t = line, d = changes, fx = one-off moves, v = animated numbers,
   steps = [[ms, {d, fx, v, clip}], ...] for things that happen while the line is up. */
const N = 'Noodle', E = 'Egg', G = 625;
window.STORY = [
{name:'The cup', clip:'ink', set:{window:{x:120,y:120},curtains:{x:120,y:120},table:{x:640,y:405},cup:{x:790,y:405},noodle:{x:430,y:G}}, beats:[
  {t:'Noodle reaches across the table.', d:{noodle:{x:560,r:9,arm:-14,m:'down'}}, dur:1700},
  {t:'You already know what happens next. You didn’t do any physics. You just know.', d:{cup:{x:1105,y:430,r:55,d:.45},noodle:{m:'oh',r:5}}},
  {t:'Smash.', d:{cup:{x:1135,y:615,r:110,d:.22,e:'ease-in'},noodle:{r:0,arm:0}}, steps:[[210,{d:{cup:{o:0},shards:{x:1135,y:628},sfx:{x:1110,y:500,s:1.2,r:-8,txt:'smash!'}},fx:[['shards','pop'],['sfx','pop']]}]], dur:1700},
  {n:N, t:'I need a helper who can see that coming.', d:{noodle:{m:'stern',flip:0},sfx:{o:0}}}]},
{name:'The job', clip:'ink', set:{noodle:{x:330,y:G},table:{x:470,y:405},egg:{x:1420,y:G,flip:1},note:{x:1340,y:560}}, beats:[
  {t:'Egg arrives with a blank notebook.', d:{egg:{x:1040,d:1.3,e:'linear'},note:{x:955,y:540,d:1.3,e:'linear'}}, fx:[['egg','walk']], dur:2600},
  {n:N, t:'Draw everything! Every tile! Every crumb! Every shadow!', d:{noodle:{m:'thrilled',arm:-20},sheet1:{x:560,y:405},sheet2:{x:680,y:405,r:-6}}, fx:[['sheet1','drop'],['sheet2','drop']],
    steps:[[500,{d:{sheet3:{x:800,y:405,r:5},sheet4:{x:600,y:325,r:8}},fx:[['sheet3','drop'],['sheet4','drop']]}],[1000,{d:{sheet5:{x:730,y:322,r:-7},sheet6:{x:250,y:630,r:-10}},fx:[['sheet5','drop'],['sheet6','drop']]}],[1500,{d:{sheet7:{x:420,y:632,r:9},sheet8:{x:660,y:245,r:3}},fx:[['sheet7','drop'],['sheet8','drop']]}]], dur:3600},
  {n:E, t:'Do we need the crumbs?', d:{egg:{m:'flat'},noodle:{m:'oh',arm:0}}},
  {n:N, t:'…No. Don’t draw what happens next. Just describe it.', d:{noodle:{m:'stern'},egg:{m:'happy'},...Object.fromEntries([1,2,3,4,5,6,7,8].map(i=>['sheet'+i,{x:i%2?-200:1500,y:-160,r:i*70,d:.7+i*.06,e:'ease-in'}]))}},
  {t:'That is the first big choice in the paper. Don’t predict every pixel. Predict a short description.', d:{sheet9:{x:680,y:405,s:1.5},noodle:{m:'happy'}}, fx:[['sheet9','drop']]}]},
{name:'The rule', clip:'ink', set:{noodle:{x:260,y:G},egg:{x:1030,y:G,flip:1},note:{x:945,y:540}}, beats:[
  {n:N, t:'Look at the room and describe it. I’ll tell you what I’m about to do. You guess your next description.', d:{noodle:{arm:-22}}},
  {n:N, t:'Then you look again. If they match, you score.', d:{sign:{x:640,y:180},rule:{x:640,y:178,txt:'Your guess must match\nyour next description'}}, fx:[['sign','drop'],['rule','drop']]},
  {n:E, t:'Who writes the descriptions?', d:{noodle:{arm:0}}, dur:2000},
  {n:N, t:'You do.', dur:1500},
  {n:E, t:'And who writes the guesses?', d:{egg:{m:'up'}}, dur:2000},
  {n:N, t:'Also you.', d:{egg:{m:'happy'}}, dur:1500},
  {t:'Egg looks at you.', d:{egg:{x:800,s:1.45,y:760,m:'flat',flip:0,d:.7},note:{o:0},noodle:{o:.25}}, dur:2600}]},
{name:'The perfect score', clip:'ink', set:{window:{x:90,y:110},curtains:{x:90,y:110},noodle:{x:390,y:G},table:{x:500,y:405},cup:{x:560,y:405},bowl:{x:700,y:405},egg:{x:1090,y:G,flip:1},board:{x:1080,y:130},score:{x:1080,y:130,txt:'0 / 0'}}, beats:[
  {t:'Round one. Noodle pushes the cup.', d:{cup:{x:630,d:.4},noodle:{x:440,arm:10}}, steps:round('1 / 1')},
  {t:'Round two. Noodle spills the soup.', d:{bowl:{x:790,y:400,r:125},noodle:{arm:-10},say1:{o:0},say2:{o:0}}, steps:[[250,{d:{puddle:{x:800,y:628}},fx:[['puddle','pop']]}],...round('2 / 2')]},
  {t:'Round three. The curtains catch fire.', d:{say1:{o:0},say2:{o:0},noodle:{m:'oh',arm:0},flame1:{x:110,y:330},flame2:{x:265,y:250,s:1.25},flame3:{x:185,y:180,s:.9}}, fx:[['flame1','pop'],['flame2','pop'],['flame3','pop']], steps:round('100%')},
  {n:N, t:'You’re a genius!', d:{noodle:{m:'thrilled',arm:-40},say1:{o:0},say2:{o:0},score:{s:1.3}}, fx:[['noodle','dance'],['egg','hop']], dur:3200}]},
{name:'The notebook', clip:'ink', set:{noodle:{x:190,y:G},egg:{x:1130,y:G,flip:1},book:{x:650,y:560},pL:{x:510,y:455,txt:''},pR:{x:795,y:455,txt:''}}, beats:[
  {t:'Noodle opens Egg’s notebook.', d:{noodle:{m:'happy',arm:12},pL:{txt:'stuff'},pR:{txt:'stuff'}}, fx:[['book','pop']]},
  {t:'He turns a page.', d:{noodle:{m:'oh'}}, fx:[['flap','turn']], dur:1800},
  {t:'And another. Every page says “stuff”.', d:{noodle:{m:'down'},pL:{txt:'stuff\nstuff'},pR:{txt:'more\nstuff'}}, fx:[['flap','turn']], steps:[[700,{fx:[['flap','turn']]}]], dur:4200},
  {n:N, t:'You didn’t learn anything.', d:{noodle:{m:'stern',arm:0}}},
  {n:E, t:'You said match. You never said mean something.', d:{egg:{m:'flat'}}},
  {t:'Egg isn’t stupid. Egg found the loophole. A model finds it too, because nobody told it not to.', d:{egg:{m:'up'}}, fx:[['egg','hop']]}]},
{name:'The lamp', clip:'ink', set:{noodle:{x:170,y:G,s:.72},egg:{x:360,y:G,s:.72,flip:0},viz:{x:850,y:350}}, v:{spread:0,ang:0}, beats:[
  {t:'Noodle turns every description into a dot, and shines a page at them. All the dots sit in one spot, so the shadow is one thin spike.', d:{noodle:{m:'down'}}},
  {n:N, t:'New rule. Your descriptions have to spread out.', d:{noodle:{m:'stern',arm:-15}}, v:{spread:1}, vd:1600},
  {t:'Now the shadow is a smooth hill.', d:{noodle:{m:'happy',arm:0}}},
  {n:E, t:'I could fake one shadow.', d:{egg:{flip:1,m:'up'}}},
  {n:N, t:'That’s why I’m going to walk all the way around you.', d:{egg:{m:'worried'}}, v:{ang:360}, vd:6500, dur:7200},
  {t:'A smooth hill from every side. That one can’t be faked with “stuff”.', d:{egg:{flip:0,m:'happy'}}},
  {t:'So Egg opens the notebook and tries again.', d:{viz:{o:0},page:{x:900,y:G,s:1.15},words:{x:900,y:400,txt:''},noodle:{x:210,s:.85},egg:{x:560,s:.85,arm:-8}}, fx:[['page','drop']],
    steps:[[700,{d:{words:{txt:'cup'}}}],[1100,{d:{words:{txt:'cup\nfalling'}}}],[1500,{d:{words:{txt:'cup\nfalling\nleft'}}}],[2100,{clip:'color',d:{noodle:{m:'thrilled'}},fx:[['egg','hop']]}]], dur:5200}]},
{name:'The real names', clip:'color', set:{halo:{x:640,y:300,s:1.3},book:{x:225,y:480,s:.58},pL:{x:145,y:420,s:.6,txt:'stuff'},pR:{x:309,y:420,s:.6,txt:'stuff'},viz:{x:655,y:330,s:.62},egg:{x:1075,y:520,s:.85,flip:1}}, v:{spread:1,ang:40}, beats:[
  {t:'The notebook full of “stuff” is called representation collapse.', d:{l1:{x:225,y:590,txt:'representation\ncollapse'}}, fx:[['l1','drop']]},
  {t:'The lamp test is called SIGReg. The paper checks 1,024 random directions.', d:{l2:{x:655,y:590,txt:'SIGReg'}}, fx:[['l2','drop']], v:{ang:400}, vd:4500},
  {t:'And Egg, playing by both rules, is LeWorldModel.', d:{l3:{x:1070,y:590,txt:'LeWorldModel'}}, fx:[['l3','drop'],['egg','hop']]},
  {t:'Two rules, and one dial to balance them. The closest earlier method had six.', d:{book:{o:0},pL:{o:0},pR:{o:0},viz:{o:0},egg:{o:0},l1:{o:0},l2:{x:900,txt:'before: six dials'},l3:{x:340,txt:'now: one dial'},dial0:{x:340,y:330,s:2.3,r:40},...Object.fromEntries([1,2,3,4,5,6].map(i=>['dial'+i,{x:750+((i-1)%3)*150,y:i<4?250:410,r:i*57}]))}, fx:[['dial0','pop']]}]},
{name:'Does it work?', clip:'color', set:{halo:{x:1130,y:400,s:1.2},page:{x:1130,y:G,s:.8},egg:{x:210,y:G},goal:{x:800,y:480,r:0},tee:{x:460,y:490,r:-38}}, beats:[
  {t:'Egg has to push the block onto its outline. First, Egg closes both eyes and imagines.', d:{egg:{m:'shut'},path1:{x:0,y:0},path2:{x:0,y:0},path3:{x:0,y:0}}, fx:[['path1','fade'],['path2','fade2'],['path3','fade3']]},
  {t:'Then it picks one push.', d:{egg:{m:'happy'},path1:{o:0},path3:{o:0}}, steps:[[700,{d:{egg:{x:640,d:1.5,arm:10},tee:{x:800,y:480,r:0,d:1.5}},fx:[['egg','walk']]}],[2200,{d:{path2:{o:0},sfx:{x:800,y:320,r:-6,txt:'click!'}},fx:[['sfx','pop'],['egg','hop']]}]], dur:3800},
  {t:'On this block-pushing task, the new model succeeds about 96% of the time. The earlier method with six dials gets about 78%.', d:{sfx:{o:0},egg:{x:230,flip:0},tee:{o:0},goal:{o:0},n1:{x:530,y:250,txt:'96%'},c1:{x:530,y:360,txt:'LeWorldModel'},n2:{x:870,y:270,txt:'78%'},c2:{x:870,y:360,txt:'six dials'}}, fx:[['n1','pop'],['n2','pop']]},
  {t:'Now a race to plan a move, against a huge, very well-read rival.', d:{n1:{o:0},n2:{o:0},c1:{o:0},c2:{o:0},books:{x:760,y:G},egg:{x:330}}, fx:[['books','drop']]},
  {t:'Egg is done in about one second. The rival is still thinking at 47.', d:{ta:{x:330,y:215,txt:'0 s'},tb:{x:760,y:215,txt:'0 s'}}, v0:{sec:0}, v:{sec:47}, vd:3200, steps:[[250,{fx:[['egg','hop']]}]], dur:5600},
  {n:E, t:'I packed light.', d:{egg:{m:'up'}}, dur:2400}]},
{name:'The magic trick', clip:'color', set:{halo:{x:1120,y:400,s:1.2},page:{x:1120,y:G,s:.8},noodle:{x:170,y:G},stool:{x:470,y:508},egg:{x:470,y:508,s:.8},table:{x:640,y:430,s:.85},cup:{x:800,y:430},meter:{x:640,y:230}}, v:{sup:.04}, beats:[
  {t:'This meter shows how surprised Egg is.'},
  {t:'Noodle paints the cup purple. The needle barely moves.', d:{cup:{o:0},cup2:{x:800,y:430},noodle:{arm:-15}}, fx:[['cup2','pop']], v:{sup:.14}, vd:900},
  {t:'Then the cup vanishes, and reappears across the room.', d:{noodle:{arm:-35,m:'thrilled'},cup2:{o:0}}, fx:[['cup2','pop']], steps:[[700,{d:{cup2:{x:930,y:626,d:.01,o:1},egg:{m:'oh'}},fx:[['cup2','pop']],v:{sup:.97},vd:260}],[1150,{d:{egg:{x:400,y:560,r:96,d:.45,e:'ease-in',m:'worried'},stool:{x:330,y:590,r:-75,d:.45,e:'ease-in'}}}]], dur:3600},
  {t:'Nobody taught it that things can’t teleport. It was surprised because its own guess was so wrong.', d:{noodle:{m:'happy',arm:0}}}]},
{name:'The unfinished corner', clip:'corner', set:{halo:{x:560,y:410,s:1},page:{x:560,y:G,s:.62},rooms:{x:770,y:G},noodle:{x:170,y:G,s:.72},egg:{x:370,y:G,s:.6}}, beats:[
  {t:'One corner of the kitchen is still in ink. Two empty rooms and a door. Egg walks in.', d:{egg:{x:900,d:2.4,e:'linear'}}, fx:[['egg','walk2']], dur:4600},
  {t:'And bumps into the wall.', d:{egg:{x:1175,d:1,e:'linear'}}, fx:[['egg','walk']], steps:[[1000,{d:{egg:{x:1115,r:-12,m:'worried',d:.2},sfx:{x:930,y:410,s:.9,r:8,txt:'bonk'}},fx:[['sfx','pop'],['rooms','shake']]}]], dur:2800},
  {n:N, t:'But this is the easy one!', d:{noodle:{m:'oh',arm:-20},sfx:{o:0},egg:{r:0}}, dur:2400},
  {n:E, t:'There’s hardly anything here to describe.', d:{egg:{m:'flat',flip:1}}},
  {t:'In the simplest world they tried, both rivals beat it. The authors think the lamp rule asks for variety that a simple world doesn’t have.'},
  {t:'Noodle picks up a pencil and walks into the ink.', d:{noodle:{x:850,m:'happy',arm:0,d:3,e:'linear'},egg:{m:'happy'}}, fx:[['noodle','walk2']], dur:4200},
  {t:'A good paper shows you what it colored in, and what it left in ink. So when you see a perfect score, open the notebook.', dur:9000}]}
];
function round(s){return [[700,{d:{say1:{x:740,y:95,txt:'guess: stuff'}},fx:[['say1','pop']]}],[1500,{d:{say2:{x:740,y:185,txt:'saw: stuff'}},fx:[['say2','pop']]}],[2200,{d:{score:{txt:s},sfx:{x:1210,y:60,s:.8,r:10,txt:'ding'}},fx:[['score','pop'],['sfx','pop'],['egg','hop']]}],[3100,{d:{sfx:{o:0}}}]]}
