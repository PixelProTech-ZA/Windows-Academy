// Paste your Cloudflare Worker URL here after deploying worker.js
const WORKER_URL='https://windows-academy.acouvex-ai.workers.dev';
// [title, lesson text, command, question, options, index of correct option]
const L=[
['Know your Windows version','Instructions differ between versions and editions, so check first. Press Windows+R, type winver and press Enter.','winver\nsysteminfo','Which tool quickly shows your version and build?',['winver','ping','chkdsk'],0],
['Task Manager and resources','Press Ctrl+Shift+Esc. Watch CPU, memory and disk. A resource that stays near 100% points you to where to look next.','tasklist','What opens Task Manager directly?',['Ctrl+Alt+P','Ctrl+Shift+Esc','Windows+L'],1],
['Command Prompt basics','dir lists files, cd changes folder and mkdir creates one.','dir\ncd Documents\nmkdir Practice','Which command lists files?',['cd','ren','dir'],2],
['Network diagnostics','Work outwards: check your IP address, then reach an address, then a name. If the address replies but the name fails, suspect DNS.','ipconfig /all\nping 8.8.8.8\nnslookup microsoft.com','An IP replies but a name fails. What do you suspect?',['DNS','Keyboard','Disk'],0],
['System file integrity','In an administrator terminal on Windows 10 or 11, DISM repairs the component store and SFC then checks system files.','DISM /Online /Cleanup-Image /RestoreHealth\nsfc /scannow','What rights do these need?',['Guest','Administrator','None'],1],
['Disks and drive health','An online scan checks the file system. Back up important files first if a drive is showing errors.','chkdsk C: /scan','What comes first on a failing drive?',['Format it','Defragment it','Back up the data'],2],
['PowerShell basics','PowerShell cmdlets return objects you can pipe into other cmdlets.','Get-Process | Sort-Object CPU -Descending | Select-Object -First 5\nGet-Service','What do cmdlets pass through a pipeline?',['Objects','Only pictures','Drivers'],0],
['Startup and recovery','Windows Recovery Environment offers Startup Repair, System Restore and Safe Mode. On Windows 10 and 11, Shift+Restart opens it.','shutdown /r /o','Where is Startup Repair?',['Task Manager','Recovery Environment','Paint'],1]];
const TEL='+27640630575',PHONE='064 063 0575';
const HELP=`<div class="card"><b>Stuck? Every problem here, we fix.</b><p>Call PixelProTech Solutions on ${PHONE}.</p><a class="btn" href="tel:${TEL}">Call us</a><a class="btn" href="https://wa.me/${TEL.slice(1)}">WhatsApp</a><a class="btn" href="https://pixelprotechsolutions.co.za">pixelprotechsolutions.co.za</a></div>`;
const $=s=>document.querySelector(s),V=$('#view');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let done=[];try{done=JSON.parse(localStorage.ppta||'[]')}catch(e){}
let chat=[];
const pages={
home(){const n=done.length;V.innerHTML=`<h1>Break nothing.<br>Fix everything.</h1><p class="peek">Drag the shape. Then pick your move.</p><div class="tiles">
<button class="tile wide" onclick="go('tutor')">${ICON.tutor}<b>Ask the tutor</b>Tell it what Windows is doing</button>
<button class="tile" onclick="go('learn')">${ICON.learn}<b>Lessons</b>${n} of ${L.length} passed</button>
<button class="tile" onclick="go('about')">${ICON.about}<b>PixelProTech</b>Meet the company</button></div>${HELP}`},
learn(){V.innerHTML='<h1>Lessons</h1>'+L.map((l,i)=>`<button class="row" onclick="lesson(${i})"><span>Lesson ${i+1}: ${l[0]}</span><span class="done">${done.includes(i)?'✓':''}</span></button>`).join('')+HELP},
tutor(){V.innerHTML='<h1>Windows tutor</h1><p>Say what is happening and which Windows you use. Never type passwords or keys.</p><div id="log"></div><form><input id="q" placeholder="My PC is slow…" required aria-label="Your question"><button>Send</button></form>'+HELP;draw();$('form').onsubmit=send},
about(){V.innerHTML=`<img class="dir" src="director.jpg" alt="Director of PixelProTech Solutions"><h1>PixelProTech Solutions (Pty) Ltd</h1><p>Director</p><p>Field IT engineering and digital systems. Supporting, repairing and building technology across Gauteng.</p>
<a class="btn" href="tel:+27640630575">Call</a><a class="btn" href="https://wa.me/27640630575">WhatsApp</a><a class="btn" href="mailto:pixelprotechsolutions@proton.me">Email</a><a class="btn" href="https://pixelprotechsolutions.co.za">Website</a>
<h2>What we do</h2><div class="card">Field IT support<br>Network and connectivity<br>Business technology<br>Data, software and security<br>Progressive Web Apps and custom systems</div>
<h2>The Pixel Method</h2><div class="card">Request, assess, diagnose, approve, repair or build, test, document, handover.</div>
<h2>Where we work</h2><p>Johannesburg, Pretoria, Centurion and other Gauteng areas according to availability and scope.</p>
<h2>Company details</h2><div class="card">Reg. 2026/622131/07<br>Registered 04 August 2026<br>B-BBEE Level 1, 135% procurement recognition<br>064 063 0575<br>pixelprotechsolutions@proton.me</div>`}};
function go(t){pages[t]();document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));scrollTo(0,0)}
function lesson(i){const l=L[i];V.innerHTML=`<button onclick="go('learn')">Back</button><h1>Lesson ${i+1}: ${l[0]}</h1><p>${l[1]}</p><pre>${esc(l[2])}</pre><div class="card"><b>${l[3]}</b>${l[4].map((o,n)=>`<button class="opt" onclick="answer(${i},${n})">${o}</button>`).join('')}<p id="r" role="status"></p></div>${HELP}`;scrollTo(0,0)}
function answer(i,n){const ok=n===L[i][5];$('#r').textContent=ok?'Correct. Lesson passed.':'Not yet. Read the lesson again and retry.';if(ok&&!done.includes(i)){done.push(i);try{localStorage.ppta=JSON.stringify(done)}catch(e){}}}
function draw(){const g=$('#log');if(g)g.innerHTML=chat.map(m=>`<div class="msg ${m.role==='user'?'me':''}">${esc(m.text)}</div>`).join('')}
async function send(e){e.preventDefault();const text=$('#q').value.trim();if(!text)return;const b=$('form button');
if(!WORKER_URL){chat.push({role:'user',text},{role:'model',text:'The tutor is not connected yet. Deploy worker.js and put its URL in app.js. Lessons work without it.'});$('#q').value='';draw();return write()}
let code='';try{code=localStorage.pptaCode||''}catch(x){}
if(!code){code=(prompt('Enter your class code')||'').trim();if(!code)return}
chat.push({role:'user',text});$('#q').value='';b.disabled=true;draw();$('#log').insertAdjacentHTML('beforeend','<div class="msg">Tutor is thinking…</div>');
try{const r=await fetch(WORKER_URL,{method:'POST',signal:AbortSignal.timeout(45000),headers:{'Content-Type':'application/json'},body:JSON.stringify({code,messages:chat.slice(-12),curriculum:L.map((l,i)=>`Lesson ${i+1}: ${l[0]}`),passed:done.map(i=>i+1)})});
const d=await r.json();if(!r.ok){if(r.status===401){code='';try{delete localStorage.pptaCode}catch(x){}}throw Error(d.error)}
try{localStorage.pptaCode=code}catch(x){}chat.push({role:'model',text:d.reply})}
catch(x){chat.pop();if($('#q'))$('#q').value=text;draw();$('#log')?.insertAdjacentHTML('beforeend',`<div class="msg">${esc(x.name==='TimeoutError'?'No answer after 45 seconds':x.message||'No connection')}. Try sending again, or call ${PHONE}.</div>`);b.disabled=false;return}
b.disabled=false;draw();write()}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.t));
let ev;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('#install').hidden=false});
$('#install').onclick=()=>{if(!ev)return;ev.prompt();$('#install').hidden=true};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
document.querySelectorAll('nav button').forEach(b=>b.querySelector('i').innerHTML=ICON[b.dataset.t]);
go('home');
