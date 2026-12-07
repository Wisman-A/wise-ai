const BASE='https://egdzrzuchlayvdhecipw.supabase.co';
const KEY='sb_publishable_IWpMW4KlCw9WzpuWyiGT8Q_zISoAFzr';
const COOKIE='__Host-wise_session';
const cookie=(value,age)=>COOKIE+'='+encodeURIComponent(value)+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age;
function response(data,status=200,refresh){const headers=new Headers({'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});if(refresh!==undefined)headers.append('Set-Cookie',cookie(refresh,refresh?60*60*24*30:0));return new Response(JSON.stringify(data),{status,headers})}
function refreshCookie(req){const part=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='));try{return part?decodeURIComponent(part.slice(COOKIE.length+1)):''}catch{return ''}}
async function auth(grant,body){return fetch(BASE+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})}
async function owner(data){const r=await fetch(BASE+'/rest/v1/wise_owner?select=user_id&user_id=eq.'+encodeURIComponent(data.user.id),{headers:{apikey:KEY,Authorization:'Bearer '+data.access_token},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Owner check unavailable');const rows=await r.json();return Array.isArray(rows)&&rows.length===1}
async function revoke(token){if(!token)return;try{await fetch(BASE+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+token},signal:AbortSignal.timeout(10000)})}catch{}}
const MODEL='@cf/google/gemma-4-26b-a4b-it';
async function aiRoute(req,env,url){
 if(req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('X-Wise-Session')!=='1')return response({error:'Forbidden'},403);
 const token=req.headers.get('Authorization')?.match(/^Bearer ([^ ]+)$/)?.[1];if(!token)return response({error:'Sign in required'},401);
 const headers={apikey:KEY,Authorization:'Bearer '+token};
 try{
 const u=await fetch(BASE+'/auth/v1/user',{headers,signal:AbortSignal.timeout(10000)});if(!u.ok)return response({error:'Sign in required'},401);const user=await u.json();if(!user.id||!await owner({user,access_token:token}))return response({error:'Owner access required'},403);
 const enabled=env.WISE_FREE_PLAN_CONFIRMED==='true'&&!!env.AI;
 if(url.pathname==='/api/ai/status')return response({enabled,model:enabled?'Gemma 4':null});
 if(!['/api/ai/chat','/api/ai/image'].includes(url.pathname))return response({error:'Not found'},404);
 if(!enabled)return response({error:'AI is paused until the Free plan is confirmed.'},503);
 if(url.pathname==='/api/ai/image'){const raw=await req.text();if(raw.length>10000)return response({error:'Image prompt too long'},400);const {prompt}=JSON.parse(raw);if(typeof prompt!=='string'||!prompt.trim()||prompt.length>2048)return response({error:'Enter an image description (max 2048 characters).'},400);const result=await env.AI.run('@cf/black-forest-labs/flux-1-schnell',{prompt:prompt.trim(),steps:4});if(typeof result?.image!=='string'||result.image.length>12000000||!/^[A-Za-z0-9+/=]+$/.test(result.image))return response({error:'Image unavailable'},502);return response({image:result.image,model:'FLUX.1 schnell'})}
 const raw=await req.text();if(raw.length>1000)return response({error:'Invalid request'},400);const {chatId,retryId}=JSON.parse(raw);
 if(typeof chatId!=='string'||!/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(chatId))return response({error:'Invalid chat'},400);
 const r=await fetch(BASE+'/rest/v1/wise_messages?select=id,role,content,created_at&chat_id=eq.'+chatId+'&user_id=eq.'+encodeURIComponent(user.id)+'&order=created_at.desc&limit=14',{headers,signal:AbortSignal.timeout(15000)});if(!r.ok)return response({error:'Could not load chat'},503);
 const rows=await r.json();if(!Array.isArray(rows)||!rows.length)return response({error:'Chat is empty'},409);let retry=null;if(retryId!==undefined){if(typeof retryId!=='string'||rows[0].id!==retryId||rows[0].role!=='assistant')return response({error:'Only the latest reply can be retried. Branch to retry an older reply.'},409);retry=rows.shift()}if(!rows.length||rows[0].role!=='user')return response({error:'No unanswered user message'},409);
 if(typeof rows[0].content!=='string'||rows[0].content.length>12000)return response({error:'Message exceeds 12,000 characters for AI.'},400);
 let budget=20000;const history=[];for(const row of rows){if(!['user','assistant'].includes(row.role)||typeof row.content!=='string')continue;if(row.content.length>budget)break;history.unshift({role:row.role,content:row.content});budget-=row.content.length}
 let result;try{result=await env.AI.run(MODEL,{messages:[{role:'system',content:"You are WISE AI from WISE STUDIO, powered by Gemma 4. Automatically detect the language of the latest user message. Respond ONLY in that language unless the user explicitly requests a translation or different language. Never append an unsolicited translation or bilingual duplicate. Greetings need one short friendly sentence, e.g. Mambo -> Poa! Habari yako? Do not introduce yourself unless asked. Ordinary answers should be direct and concise, generally 1-4 sentences. Expand when requested or necessary. No filler. Begin with one language tag on its own line, e.g. [lang:sw] or [lang:en], using the language of the actual reply, followed by the reply. Do not fabricate web results, images or actions. No live web access."},...history],max_tokens:1200,temperature:0.3,chat_template_kwargs:{enable_thinking:false}})}catch(e){const msg=String(e?.message||'');const code=msg.match(/\b(?:5028|5035|3040|429|410|403)\b/)?.[0];console.warn('WISE inference failed',code||'unknown');return response({error:/quota|limit|429|neuron/i.test(msg)?'AI daily limit reached or rate limited.':code==='5035'||code==='403'?'Model access restricted by Cloudflare.':code==='3040'?'AI capacity busy. Try Generate reply.':code==='5028'||code==='410'?'AI model no longer available.':'AI inference failed'+(code?' ('+code+')':'')+'. Try Generate reply.'},503)}
 const value=result?.choices?.[0]?.message?.content??result?.response;let answer=typeof value==='string'?value.replace(/<think>[\s\S]*?<\/think>/g,'').trim():'';
 const lang=answer.match(/^\[lang:([a-z]{2,3}(?:-[A-Za-z]{2,8})?)\]\s*/i)?.[1]||null;answer=answer.replace(/^\[lang:[a-z]{2,3}(?:-[A-Za-z]{2,8})?\]\s*/i,'').trim();
 if(!answer||answer.startsWith('<think>'))return response({error:'Model returned no usable answer. Try a shorter question.'},502);
 const save=await fetch(BASE+'/rest/v1/wise_messages'+(retry?'?id=eq.'+encodeURIComponent(retry.id)+'&chat_id=eq.'+chatId+'&user_id=eq.'+encodeURIComponent(user.id)+'&role=eq.assistant':''),{method:retry?'PATCH':'POST',headers:{...headers,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(retry?{content:answer.slice(0,16000)}:{user_id:user.id,chat_id:chatId,role:'assistant',content:answer.slice(0,16000)}),signal:AbortSignal.timeout(15000)});if(!save.ok)return response({error:'Answer could not be saved.'},503);
 const saved=await save.json();if(!Array.isArray(saved)||!saved[0])return response({error:'Reply could not be saved'},409);return response({message:saved[0],model:'Gemma 4',lang});
 }catch(e){return response({error:/quota|limit|429|neuron/i.test(String(e?.message||''))?'AI usage limit reached. Try later.':'AI service temporarily unavailable.'},503)}
}

export default {async fetch(req,env){
const url=new URL(req.url);if(url.pathname.startsWith('/api/ai/'))return aiRoute(req,env,url);if(!url.pathname.startsWith('/api/session/'))return env.ASSETS.fetch(req);
if(req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('X-Wise-Session')!=='1')return response({error:'Forbidden'},403);
const action=url.pathname.split('/').pop();if(!['login','refresh','logout'].includes(action))return response({error:'Not found'},404);
try{
if(action==='logout'){const token=req.headers.get('Authorization')?.replace(/^Bearer /,'');if(token)await revoke(token);else{const rt=refreshCookie(req);if(rt){const r=await auth('refresh_token',{refresh_token:rt});if(r.ok)await revoke((await r.json()).access_token)}}return response({ok:true},200,'')}
let r;
if(action==='login'){if(!(req.headers.get('Content-Type')||'').startsWith('application/json'))return response({error:'Invalid request'},400);if(Number(req.headers.get('Content-Length')||0)>16384)return response({error:'Invalid request'},413);const raw=await req.text();if(raw.length>16384)return response({error:'Invalid request'},413);const {email,password}=JSON.parse(raw);if(typeof email!=='string'||typeof password!=='string'||!email||!password)return response({error:'Invalid credentials'},400);r=await auth('password',{email,password})}
else{const rt=refreshCookie(req);if(!rt)return response({error:'Sign in required'},401);r=await auth('refresh_token',{refresh_token:rt})}
if(!r.ok){let err={};try{err=await r.json()}catch{}const invalid=['refresh_token_not_found','refresh_token_already_used','session_not_found','session_expired','invalid_grant','user_not_found','user_banned'].includes(err.error_code||err.code||err.error);if(action==='refresh'&&(invalid||r.status===401))return response({error:'Session expired or revoked'},401,'');if(action==='login'&&[400,401,403,422].includes(r.status))return response({error:'Sign-in failed'},401);return response({error:'Authentication temporarily unavailable'},r.status===429?429:503)}
const data=await r.json();if(!data.access_token||!data.refresh_token||!data.user?.id)return response({error:'Authentication temporarily unavailable'},503);
if(!await owner(data)){await revoke(data.access_token);return response({error:'Owner access required'},403,'')}
return response({access_token:data.access_token,expires_in:data.expires_in,user:{id:data.user.id}},200,data.refresh_token);
}catch{return response({error:'Connection unavailable. Try again.'},503)}
}};
