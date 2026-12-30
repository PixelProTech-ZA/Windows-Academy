// Living icons: they stay put while their insides move
const svg=d=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
const ICON={
home:svg('<rect class="a" x="4" y="4" width="11" height="11" rx="3"/><rect class="a d1" x="17" y="4" width="11" height="11" rx="3"/><rect class="a d3" x="4" y="17" width="11" height="11" rx="3"/><rect class="a d2" x="17" y="17" width="11" height="11" rx="3"/>'),
learn:svg('<path class="f" d="M16 4l12 6-12 6-12-6z"/><path class="f d1" d="M4 16l12 6 12-6"/><path class="f d2" d="M4 22l12 6 12-6"/>'),
tutor:svg('<circle class="a" cx="16" cy="16" r="4"/><ellipse class="s" cx="16" cy="16" rx="13" ry="5"/><ellipse class="s r" cx="16" cy="16" rx="5" ry="13"/>'),
about:svg('<path class="s" d="M16 3l11 6.500v13L16 29 5 22.500v-13z"/><path class="f" d="M12 22V10h5a4 4 0 010 8h-5"/>')};
// The thing at the back: a tesseract (4D cube). Drag anywhere to disturb it.
(()=>{const c=document.getElementById('bg'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[...Array(16)].map((_,i)=>[1,2,4,8].map(b=>i&b?1:-1));
let w,h,a=.6,b=.4,v=.004,px=0;
const size=()=>{const d=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);if(calm)draw()};
const turn=(p,i,j,t)=>{const x=p[i],y=p[j];p[i]=x*Math.cos(t)-y*Math.sin(t);p[j]=x*Math.sin(t)+y*Math.cos(t)};
function draw(){g.clearRect(0,0,w,h);const S=Math.min(w,640)*.42;
const Q=P.map(o=>{const p=[...o];turn(p,0,3,a);turn(p,1,2,a*.7);turn(p,0,2,b);turn(p,1,3,b*.5);const k=2.6/(3.4-p[3]),m=3/(4.2-p[2]);return[w/2+p[0]*k*m*S*.7,h*.4+p[1]*k*m*S*.7,k]});
g.globalCompositeOperation='lighter';
for(let i=0;i<16;i++)for(const bit of[1,2,4,8]){const j=i^bit;if(j<i)continue;const col=bit===8?'20,220,180':'139,68,255';
for(const[lw,al]of[[9,.08],[1.5,.7]]){g.strokeStyle=`rgba(${col},${al})`;g.lineWidth=lw;g.beginPath();g.moveTo(Q[i][0],Q[i][1]);g.lineTo(Q[j][0],Q[j][1]);g.stroke()}}
g.fillStyle='#fff';for(const q of Q){g.beginPath();g.arc(q[0],q[1],q[2]*1.6,0,7);g.fill()}}
addEventListener('resize',size);size();
addEventListener('pointerdown',e=>px=e.clientX);
addEventListener('pointermove',e=>{if(calm||(!e.buttons&&e.pointerType==='mouse'))return;v=Math.max(-.05,Math.min(.05,v+(e.clientX-px)*.0004));px=e.clientX});
if(!calm)(function loop(){a+=v;b+=.0025;v+=(.004-v)*.02;draw();requestAnimationFrame(loop)})();else draw();
})();
// A hand that writes the tutor's answer. Tap the answer to finish at once.
const HAND=`<svg viewBox="0 0 90 90" width="78" height="78"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M48 54L80 86" stroke="#6b32c9" stroke-width="26"/>
<path d="M32 36Q52 30 58 48T52 62Q40 62 32 48" fill="#8b44ff" stroke="#d3b8ff" stroke-width="2"/>
<path d="M9 9L50 42" stroke="#14dcb4" stroke-width="7"/><path d="M3 3l9 4-5 5z" fill="#fff" stroke="#fff"/>
<path d="M46 40Q30 20 21 22" stroke="#a873ff" stroke-width="10"/><path d="M38 52Q20 42 19 31" stroke="#9a5cff" stroke-width="10"/></g></svg>`;
function write(){const all=document.querySelectorAll('#log .msg'),el=all[all.length-1];
if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelector('.hand')?.remove();
const text=el.textContent,done=document.createTextNode(''),tip=document.createElement('span'),rest=document.createElement('span'),hand=document.createElement('div');
rest.style.visibility='hidden';rest.textContent=text;el.textContent='';el.append(done,tip,rest);
hand.className='hand';hand.innerHTML=HAND;document.body.append(hand);
const step=Math.max(.6,text.length/600);let n=0;el.onclick=()=>n=text.length;
(function tick(){if(!el.isConnected)return hand.remove();
n=Math.min(text.length,n+step);const i=Math.floor(n);done.data=text.slice(0,i);rest.textContent=text.slice(i);
let r=tip.getBoundingClientRect();if(r.bottom>innerHeight-190){scrollBy(0,r.bottom-innerHeight+190);r=tip.getBoundingClientRect()}
hand.style.transform=`translate(${r.left-3}px,${r.bottom-7+Math.sin(n*1.7)*3}px) rotate(${Math.sin(n)*4}deg)`;
if(n<text.length)requestAnimationFrame(tick);else setTimeout(()=>hand.remove(),400)})()}
