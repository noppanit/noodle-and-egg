{ /* Player: folds the story into states, applies each state to an ink world and a color world. */
const $=s=>document.querySelector(s),stage=$('#stage'),worlds={ink:$('.ink'),color:$('.col')};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=v=>v/12.8+'cqw';
const url={};for(const n in SPRITES)url[n]={ink:SPRITES[n].ink.map(b),color:SPRITES[n].color.map(b)};
function b(s){return URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}))}
worlds.ink.innerHTML='<svg class="bg" viewBox="0 0 1280 720"><path d="M0 602Q200 597 420 603T860 600T1280 603" fill="none" stroke="#2B2A8C" stroke-width="4" stroke-linecap="round"/></svg>';
worlds.color.innerHTML='<svg class="bg" viewBox="0 0 1280 720"><path d="M560 0Q520 380 760 640H1280V0Z" fill="#4A2FAB"/><path d="M0 600Q520 580 1280 603V720H0Z" fill="#1D6B4F"/></svg>';
const layer=(w,n,cls='')=>{const[x,y,W,H]=SPRITES[n].box,d=document.createElement('div');d.className='lay '+cls;d.style.cssText=`left:${q(x)};top:${q(y)};width:${q(W)};height:${q(H)}`;setPic(d,w,n);return d};
function setPic(d,w,n){if(d.dataset.n===n)return;d.dataset.n=n;d.innerHTML=url[n][w].map((u,i)=>`<img alt="" src="${u}" class="${w=='ink'?'boil'+(i+1):''}">`).join('')}
const piv=(d,n,x,y)=>{const B=SPRITES[n].box;d.style.transformOrigin=`${q(x-B[0])} ${q(y-B[1])}`};
const A={};
function actor(id,make){A[id]={n:{}};for(const w in worlds){const a=document.createElement('div'),f=document.createElement('div');a.className='a';f.className='a fx';a.append(f);a.style.opacity=0;const parts=make(w,f)||{};worlds[w].append(a);A[id].n[w]={a,f,parts}}}
const spr=(id,n=id)=>actor(id,(w,f)=>{f.append(layer(w,n))});
const text=(id,size,cls='')=>actor(id,(w,f)=>{const t=document.createElement('div');t.className='t '+cls;t.style.fontSize=q(size);f.append(t);return{t}});
const svg=(id,box,html)=>actor(id,(w,f)=>{const d=document.createElement('div');d.className='lay';d.style.cssText=`left:${q(box[0])};top:${q(box[1])};width:${q(box[2])};height:${q(box[3])}`;d.innerHTML=`<svg viewBox="${box.join(' ')}" width="100%" height="100%" style="overflow:visible">${html(w)}</svg>`;f.append(d);return{svg:d.firstChild}});
/* back to front */
svg('halo',[-420,-420,840,840],w=>w=='ink'?'':'<defs><radialGradient id="hg"><stop offset="0" stop-color="#FFE08A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs><circle r="420" fill="url(#hg)"/>');
spr('window');spr('curtains');for(const i of[1,2,3])spr('flame'+i,'flame');
spr('board');text('score',72,'dark');spr('sign');text('rule',50,'dark');
for(const[i,d]of[[1,'M480 440Q640 220 780 400'],[2,'M520 480Q640 450 760 480'],[3,'M480 560Q640 690 790 570']])svg('path'+i,[0,0,1280,720],()=>`<path d="${d}" fill="none" stroke="#FFF1CF" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 22"/>`);
svg('goal',[-110,-60,220,220],()=>'<path d="M-90-40H90V20H30V130H-30V20H-90Z" fill="none" stroke="#FFF1CF" stroke-width="6" stroke-dasharray="14 12"/>');
spr('page');text('words',66,'hand dark');spr('rooms');spr('books');
const V={spread:0,ang:0,sup:0,sec:0},P=[];{let s=5;const r=()=>{let t=s+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};while(P.length<80){const a=Math.sqrt(-2*Math.log(r()+1e-9)),t=6.2832*r();if(a<2.7)P.push([a*Math.cos(t),a*Math.sin(t)])}}
svg('viz',[-340,-340,680,680],w=>{const k=w=='ink',c=k?'#2B2A8C':'#FFF1CF';return`<g class="rot"><path class="beam" fill="${k?'#D9C8FB':'#FFD87A'}" opacity="${k?.5:.28}"/><path d="M190-160V160" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path class="hill" fill="${k?'#A5C8FA':'#6BA3FF'}" stroke="${k?c:'#170C45'}" stroke-width="5" stroke-linejoin="round"/><g class="pg"><path d="M-256-52H-216V52H-256Z" fill="#FFFDF5" stroke="${k?c:'#170C45'}" stroke-width="5"/><path d="M-236-52H-216V-28Z" fill="${k?'#8FD6A8':'#3CCB8A'}"/></g></g><g class="dots">${P.map((_,i)=>`<circle r="8" fill="${(k?['#FF9A9A','#A5C8FA','#8FD6A8','#C9B2F5']:['#EF3E56','#3F86FF','#3CCB8A','#A678F2'])[i%4]}" stroke="${k?c:'#170C45'}" stroke-width="3"/>`).join('')}</g>`});
svg('meter',[-190,-170,380,230],w=>{const c=w=='ink'?'#2B2A8C':'#170C45';return`<path d="M-165 20A165 165 0 0 1 165 20Z" fill="#FFFDF5" stroke="${c}" stroke-width="6"/><path d="M70-105A126 126 0 0 1 126 8" fill="none" stroke="#EF3E56" stroke-width="22"/><path d="M-126 8A126 126 0 0 1 70-105" fill="none" stroke="#6BA3FF" stroke-width="22"/><path class="ndl" d="M-7 10L0-122L7 10Z" fill="${c}"/><circle cy="8" r="14" fill="${c}"/><text x="0" y="58" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="700" font-size="42" fill="currentColor">surprise</text>`});
for(let i=0;i<7;i++)svg('dial'+i,[-60,-60,120,120],()=>`<circle r="48" fill="${i?'#6BA3FF':'#EF3E56'}" stroke="#170C45" stroke-width="5"/><path d="M0-8V-36" stroke="#170C45" stroke-width="9" stroke-linecap="round"/>`);
spr('stool');
const NP='n_',EP='e_';
actor('noodle',(w,f)=>{const p={};p.body=layer(w,'n_body');const h=document.createElement('div');h.className='a bob';h.style.transition='none';h.style.transformOrigin=`${q(8)} ${q(-330)}`;p.head=layer(w,'n_head');p.face=layer(w,'n_f_happy');h.append(p.head,p.face);p.arm=layer(w,'n_arm');piv(p.arm,'n_arm',24,-238);f.append(p.body,h,p.arm);return p});
spr('table');spr('bowl');spr('puddle');spr('cup');spr('cup2');spr('shards');for(let i=1;i<10;i++)spr('sheet'+i,'sheet');
spr('book');text('pL',74,'hand dark');text('pR',74,'hand dark');spr('flap');spr('tee');
actor('egg',(w,f)=>{const p={},k=document.createElement('div');k.className='a bob';k.style.transition='none';p.sack=layer(w,'e_sack');p.scope=layer(w,'e_scope');piv(p.scope,'e_scope',0,-280);k.append(p.scope);p.body=layer(w,'e_body');p.face=layer(w,'e_f_happy');p.arm=layer(w,'e_arm');piv(p.arm,'e_arm',10,-108);f.append(p.sack,k,p.body,p.face,p.arm);return p});
spr('note');text('say1',46,'card');text('say2',46,'card');for(const i of[1,2,3])text('l'+i,46,'card');
for(const i of['n1','n2'])text(i,i=='n1'?150:110);for(const i of['c1','c2'])text(i,44);text('ta',84);text('tb',84);text('sfx',92,'hand');

function drawViz(){const r=a=>a*Math.PI/180,t=r(V.ang),sp=V.spread,k=4+sp*52,pts=P.map(p=>[p[0]*k,p[1]*k]);
 const proj=pts.map(p=>-p[0]*Math.sin(t)+p[1]*Math.cos(t)),bw=7+sp*17;let d='M190-150';for(let y=-150;y<=150;y+=5){let s=0;for(const m of proj)s+=Math.exp(-((y-m)**2)/(2*bw*bw));const h=s/P.length/bw*(sp*3600+(1-sp)*1150);d+=`L${(190+Math.min(h,130)).toFixed(1)} ${y}`}d+='L190 150Z';
 const ext=30+sp*115;for(const w in worlds){const s=A.viz.n[w].parts.svg;s.querySelector('.rot').setAttribute('transform',`rotate(${V.ang})`);s.querySelector('.hill').setAttribute('d',d);s.querySelector('.beam').setAttribute('d',`M-216-50L190-${ext}V${ext}L-216 50Z`);s.querySelectorAll('.dots circle').forEach((c,i)=>{c.setAttribute('cx',pts[i][0].toFixed(1));c.setAttribute('cy',pts[i][1].toFixed(1))});
 A.meter.n[w].parts.svg.querySelector('.ndl').setAttribute('transform',`translate(0 8) rotate(${-80+160*V.sup})`);}
 const c=cur.ta;if(c&&c.o!==0){A.ta.n.color.parts.t.textContent=Math.min(1,Math.round(V.sec))+' s';A.tb.n.color.parts.t.textContent=Math.round(V.sec)+' s'}}
let raf=0,goal={};
function tween(v,ms){Object.assign(goal,v);cancelAnimationFrame(raf);if(calm||!ms){Object.assign(V,goal);drawViz();return}
 const from={...V},t0=performance.now();const f=now=>{const p=Math.min(1,Math.max(0,(now-t0)/ms)),e=p<.5?2*p*p:1-2*(1-p)**2;for(const k in goal)V[k]=from[k]+(goal[k]-from[k])*(ms>3000?p:e);drawViz();if(p<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}

const base={x:0,y:0,s:1,r:0,o:1,flip:0,arm:0};
let cur={},clip='ink';
const merge=(st,d)=>{for(const k in d){if(!A[k])throw Error('no actor '+k);const was=st[k];st[k]={...base,...(k=='noodle'||k=='egg'?{s:.85,m:'happy'}:{}),...was,d:.6,e:'',...d[k]};if(was&&d[k].o===undefined&&was.o===0&&d[k].txt!==undefined)st[k].o=1}};
function paint(st){for(const id in A){const s=st[id];for(const w in worlds){const{a,parts:p}=A[id].n[w];if(!s){a.style.opacity=0;a.on=0;continue}
 const vis=s.o>0,fresh=vis&&!a.on;a.on=vis; /* newly shown things start in place, not in the corner */
 if(fresh)a.style.transition='none';
 a.style.setProperty('--d',s.d+'s');s.e?a.style.setProperty('--e',s.e):a.style.removeProperty('--e');
 a.style.transform=`translate(${q(s.x)},${q(s.y)}) rotate(${s.r}deg) scale(${s.flip?-s.s:s.s},${s.s})`;if(fresh){void a.offsetWidth;a.style.transition=''}a.style.opacity=id=='flap'?0:s.o;
 if(p.t&&s.txt!==undefined&&id!='ta'&&id!='tb')p.t.textContent=s.txt;
 if(s.m&&p.face)setPic(p.face,w,(id=='egg'?EP:NP)+'f_'+s.m);if(p.arm)p.arm.style.transform=`rotate(${s.arm}deg)`}}}
const CL={ink:'circle(0% at 70% 58%)',color:'circle(125% at 70% 58%)',corner:'polygon(0 0,100% 0,100% 34%,88% 36.5%,79% 34%,69% 37%,58.6% 35%,57% 52%,58.8% 70%,57.2% 86%,58.6% 100%,0 100%)'};
function setClip(c){clip=c;worlds.color.style.clipPath=CL[c];document.body.classList.toggle('color',c!='ink')}
const K=(o,t)=>[o.map(x=>({transform:x})),t];
const FX={hop:K(['none','translateY(-5cqw) scale(.96,1.05)','none','scale(1.05,.94)','none'],{duration:520,easing:'ease-out'}),
 pop:K(['scale(.2)','scale(1.15)','scale(1)'],{duration:360,easing:'ease-out'}),
 drop:K(['translateY(-40cqw) rotate(-6deg)','translateY(0)','translateY(-1.6cqw)','none'],{duration:480,easing:'ease-in'}),
 walk:K(['none','translateY(-1.8cqw) rotate(4deg)','none','translateY(-1.8cqw) rotate(-4deg)','none'],{duration:430,iterations:3}),
 walk2:K(['none','translateY(-1.5cqw) rotate(4deg)','none','translateY(-1.5cqw) rotate(-4deg)','none'],{duration:600,iterations:4}),
 dance:K(['none','translateY(-4cqw) rotate(-9deg)','none','translateY(-4cqw) rotate(9deg)','none'],{duration:640,iterations:4}),
 shake:K(['none','translateX(.8cqw)','translateX(-.8cqw)','none'],{duration:260})};
function fx([id,name]){if(calm)return;const said=id=='sfx'&&cur.sfx?cur.sfx.txt:'';ping({'smash!':'smash',ding:'ding','click!':'click',bonk:'shake'}[said]||name);for(const w in worlds){const n=A[id].n[w];
 if(name=='turn'){n.a.style.transform=`translate(${q(650)},${q(560)})`;n.a.style.transition='none';n.a.animate([{opacity:1},{opacity:1}],{duration:560});n.f.animate([{transform:'scaleX(1)'},{transform:'scaleX(.05) skewY(-12deg)',offset:.5},{transform:'scaleX(-1)'}],{duration:560,easing:'ease-in-out'});continue}
 if(name.startsWith('fade')){n.f.animate([{opacity:0},{opacity:1}],{duration:400,delay:300+500*(+name[4]||1),fill:'backwards'});continue}
 n.f.animate(...FX[name])}}
/* sound: recorded voices through one <audio>, small synthesized effects through Web Audio */
let sound=true;try{sound=localStorage.getItem('noodle-egg-sound')!=='off'}catch{}
const voice=new Audio,clips={};let ac=null,vTok=0,voiceDone=true,visualDone=true,waiting=false;
const QUIET='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let pack=null;
const load=n=>{if(n>=VOICE.length)return null;pack??=fetch('voices.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).catch(()=>{pack=null;return null});
 return clips[n]||=pack.then(b=>{if(b)return URL.createObjectURL(b.slice(VOICE_AT[n],VOICE_AT[n+1],'audio/mpeg'));delete clips[n];return null})};
/* browsers only allow sound that starts from a tap or key press */
function unlock(){if(!sound)return;const C=window.AudioContext||window.webkitAudioContext;if(!ac&&C)ac=new C;if(ac&&ac.state!='running')ac.resume().catch(()=>{});if(!unlock.done){unlock.done=1;voice.src=QUIET;voice.play().catch(e=>{if(e.name=='NotAllowedError')unlock.done=0})}}
function hush(){vTok++;voice.pause();voiceDone=true}
const stopTalk=()=>{for(const id of['noodle','egg'])for(const w in worlds)A[id].n[w].f.classList.remove('talk')};
async function speak(n){hush();if(!sound||!unlock.done)return;const my=vTok;voiceDone=false;const u=await load(n);load(n+1);if(my!=vTok)return;
 const end=()=>{if(my!=vTok)return;voiceDone=true;stopTalk();advance()};if(!u)return end();
 voice.onended=end;voice.onerror=end;voice.src=u;voice.play().catch(e=>{if(my!=vTok||e.name=='AbortError')return;if(e.name=='NotAllowedError')unlock.done=0;end()})}
function advance(){if(!playing||!voiceDone||!visualDone||waiting)return;waiting=true;auto=setTimeout(()=>{waiting=false;at==flat.length-1?setPlay(false):show(at+1,true)},sound&&unlock.done?420:0)}
const last={};
function ping(name){if(!sound||!ac||ac.state!='running')return;const t=ac.currentTime;if(t-(last[name]??-1)<.09)return;last[name]=t;
 const tone=(f0,f1,at,len,vol,type='sine')=>{const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t+at);o.frequency.exponentialRampToValueAtTime(f1,t+at+len);v.gain.setValueAtTime(.0001,t+at);v.gain.exponentialRampToValueAtTime(vol,t+at+.012);v.gain.exponentialRampToValueAtTime(.0001,t+at+len);o.connect(v).connect(ac.destination);o.start(t+at);o.stop(t+at+len+.02)};
 const noise=(at,len,vol,freq,q=.8)=>{const n=Math.ceil(ac.sampleRate*len),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;v.gain.value=vol;s.connect(f).connect(v).connect(ac.destination);s.start(t+at)};
 ({hop(){tone(240,520,0,.16,.1);tone(420,210,.2,.14,.07)},pop(){tone(380,820,0,.09,.12)},drop(){noise(.4,.16,.3,260);tone(150,70,.4,.16,.18)},
  walk(){for(let i=0;i<6;i++)noise(i*.21,.06,.22,i%2?420:330,2)},walk2(){for(let i=0;i<8;i++)noise(i*.3,.06,.22,i%2?420:330,2)},turn(){noise(0,.3,.28,2600,.6)},
  dance(){[523,659,784,659,523,659,784,1047].forEach((f,i)=>tone(f,f,i*.16,.15,.06,'triangle'))},shake(){tone(170,70,0,.2,.28);noise(0,.06,.3,500)},
  smash(){noise(0,.4,.5,3800,.5);[2100,2900,3500,2500].forEach((f,i)=>tone(f,f*.92,.03+i*.05,.24,.05))},ding(){tone(1319,1319,0,.6,.1);tone(2637,2637,0,.35,.035)},click(){noise(0,.03,.4,1800,3)},
  color(){[392,494,587,784,988,1175].forEach((f,i)=>tone(f,f,i*.09,.7,.055,'triangle'))}})[name]?.()}
/* navigation */
const flat=[];STORY.forEach((s,i)=>s.beats.forEach((_,j)=>flat.push([i,j])));
let at=-1,timers=[],auto=0,playing=false;
function endState(i,j){const s=STORY[i],st={},v={spread:0,ang:0,sup:0,sec:0,...s.v};let c=s.clip;merge(st,s.set);for(let k=0;k<=j;k++){const bt=s.beats[k];merge(st,bt.d||{});Object.assign(v,bt.v);for(const[,x]of bt.steps||[]){merge(st,x.d||{});Object.assign(v,x.v);c=x.clip||c}}return{st,v,c}}
function show(n,anim){timers.forEach(clearTimeout);timers=[];clearTimeout(auto);waiting=false;visualDone=false;hush();const same=n==at+1&&at>=0&&flat[at][0]==flat[n][0];at=n;const[i,j]=flat[n],s=STORY[i],bt=s.beats[j];
 $('#go').classList.add('off');$('#who').textContent=bt.n||'Narrator';$('#line').textContent=bt.t;$('#sc').innerHTML=`${i+1} of ${STORY.length}<span>: ${s.name}</span>`;
 $('#prev').disabled=!n;$('#next').disabled=n==flat.length-1;
 const run=()=>{if(!anim||calm){const e=endState(i,j);cur=e.st;stage.classList.add('still');paint(cur);setClip(e.c);tween(e.v,0);void stage.offsetWidth;stage.classList.remove('still')}
  else{if(bt.v0)Object.assign(V,bt.v0);act(bt);for(const[ms,x]of bt.steps||[])timers.push(setTimeout(()=>act(x),ms))}
  for(const[id,nm]of[['noodle','Noodle'],['egg','Egg']])for(const w in worlds){const f=A[id].n[w].f;f.classList.remove('talk');if(bt.n==nm){void f.offsetWidth;f.style.setProperty('--n',sound&&unlock.done?Math.ceil(VOICE[n]/.34):5);f.classList.add('talk')}}speak(n)};
 if(anim&&!same&&!calm){const e=j?endState(i,j-1):{st:(()=>{const t={};merge(t,s.set);return t})(),v:{spread:0,ang:0,sup:0,sec:0,...s.v},c:s.clip};stage.classList.add('still');cur=e.st;paint(cur);setClip(e.c);tween(e.v,0);void stage.offsetWidth;stage.classList.remove('still');stage.animate([{opacity:0},{opacity:1}],{duration:350});timers.push(setTimeout(run,450))}else run();
 /* with sound on, a line lasts until its picture and its voice have both finished */
 const heard=sound&&unlock.done,steps=((bt.steps||[]).at(-1)||[0])[0],look=bt.dur||(heard?Math.max(1200,steps+1200,(bt.vd||0)+300):Math.max(2200,1300+bt.t.length*58,steps+1500));
 voiceDone=!heard;timers.push(setTimeout(()=>{visualDone=true;advance()},look+(same?0:450)))}
function act(x){merge(cur,x.d||{});paint(cur);if(x.clip){if(x.clip=='color'&&clip=='ink')ping('color');setClip(x.clip)}if(x.v)tween(x.v,x.vd||700);(x.fx||[]).forEach(fx)}
function setPlay(p){playing=p;$('#play').textContent=p?'Pause':'Play';clearTimeout(auto);waiting=false;if(!p){voice.pause();return}
 if(sound&&voice.paused&&!voiceDone&&voice.currentTime>0&&!voice.ended){voice.play().catch(()=>{});return} /* resume mid-line */
 show(at<0||at==flat.length-1?0:at+1,true)}
function setSound(s){sound=s;try{localStorage.setItem('noodle-egg-sound',s?'on':'off')}catch{}const b=$('#snd');b.setAttribute('aria-pressed',s);b.classList.toggle('no',!s);
 if(s){unlock();if(at>=0){clearTimeout(auto);waiting=false;speak(at)}}else{hush();stopTalk();if(ac)ac.suspend().catch(()=>{});advance()}}
const go=d=>{if(playing){playing=false;$('#play').textContent='Play'}const n=at+d;if(n>=0&&n<flat.length)show(n,d>0)};
$('#go').onclick=e=>{e.stopPropagation();unlock();setPlay(true)};$('#play').onclick=()=>{unlock();setPlay(!playing)};$('#snd').onclick=()=>setSound(!sound);for(const e of['pointerup','keydown'])addEventListener(e,unlock,true);document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)setPlay(false)});$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);stage.onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='PageDown')go(1);else if(e.key=='ArrowLeft'||e.key=='PageUp')go(-1);else if(e.key==' '&&e.target.tagName!='BUTTON'){e.preventDefault();setPlay(!playing)}});
if(document.fullscreenEnabled){$('#full').hidden=innerWidth<620;$('#full').onclick=()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}
/* blink */
if(!calm)setInterval(()=>{for(const id of['noodle','egg']){const s=cur[id];if(!s||!s.o||s.m=='shut'||s.m=='thrilled'||Math.random()<.4)continue;for(const w in worlds)setPic(A[id].n[w].parts.face,w,(id=='egg'?EP:NP)+'f_shut');setTimeout(()=>{const z=cur[id];if(z)for(const w in worlds)setPic(A[id].n[w].parts.face,w,(id=='egg'?EP:NP)+'f_'+z.m)},130)}},2600);
/* poster */
for(const[n,x,s]of[['n_body',1000,1.05],['n_head',1000,1.05],['n_f_happy',1000,1.05],['n_arm',1000,1.05],['e_sack',800,.95],['e_scope',800,.95],['e_body',800,.95],['e_f_up',800,.95],['e_arm',800,.95]]){const B=SPRITES[n].box,m=new Image;m.alt='';m.src=url[n].ink[0];m.style.cssText=`left:${q(x+(n[0]=='e'?0:90)+B[0]*s)};top:${q(650+B[1]*s)};width:${q(B[2]*s)};bottom:auto`;$('#go').append(m)}
setClip('ink');drawViz();load(0);{const b=$('#snd');b.setAttribute('aria-pressed',sound);b.classList.toggle('no',!sound)}$('#prev').disabled=true;window.__show=show;window.__flat=flat;
}
