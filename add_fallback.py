import re
s = open('worker.js').read()
new = """const body=JSON.stringify({systemInstruction:{parts:[{text:RULES+'\\\\nCurriculum:\\\\n'+curriculum.join('\\\\n')+'\\\\nPassed lessons: '+passed.join(', ')}]},contents});
let d={};
for(const model of [env.GEMINI_MODEL||'gemini-flash-latest','gemini-flash-lite-latest']){
try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body});
d=await r.json();if(r.ok||![429,500,503,504].includes(r.status))break}
catch(e){d={error:{message:'The tutor is busy'}}}}"""
s, n = re.subn(r"const r=await fetch\(`https://generativelanguage.*?const d=await r\.json\(\);", lambda m: new, s, flags=re.S)
assert n == 1, 'worker.js did not match, nothing changed'
open('worker.js', 'w').write(s)
print('fallback added')
