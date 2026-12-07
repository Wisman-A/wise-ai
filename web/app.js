'use strict';
const $=id=>document.getElementById(id);
const URL_BASE='https://egdzrzuchlayvdhecipw.supabase.co';
const KEY='sb_publishable_IWpMW4KlCw9WzpuWyiGT8Q_zISoAFzr';
let session=null, projects=[],chats=[],messages=[],active=null,project=null,busy=false,generation=0,expiryTimer=null;
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b}
async function request(path,{method='GET',body,token=session?.access_token,prefer}={}){
 const headers={apikey:KEY};if(token)headers.Authorization='Bearer '+token;if(body!==undefined)headers['Content-Type']='application/json';if(prefer)headers.Prefer=prefer;
 const r=await fetch(URL_BASE+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(20000)});
 const raw=await r.text();let data=null;if(raw){try{data=JSON.parse(raw)}catch{throw Error('Invalid server response')}}
 if(!r.ok){const e=Error(r.status===401?'Sign-in expired or credentials invalid.':'Request failed ('+r.status+').');e.status=r.status;throw e}return data
}
function table(name,query='',opts={}){return request('/rest/v1/'+name+(query?'?'+query:''),opts)}
function userId(){if(!session)throw Error('Sign in first');return session.user.id}
function status(t){$('status').textContent=t}
function clearSession(message=''){generation++;session=null;clearTimeout(expiryTimer);projects=[];chats=[];messages=[];active=null;project=null;busy=false;$('sidebar').hidden=true;document.querySelector('main').hidden=true;$('ownerGate').hidden=false;$('prompt').value='';$('search').value='';$('loginPassword').value='';$('messages').replaceChildren();$('history').replaceChildren();$('projects').replaceChildren();$('loginError').textContent=message;sidebar(false)}
const mobile=matchMedia('(max-width:700px)');
function sidebar(open){open=Boolean(session&&open&&mobile.matches);document.body.classList.toggle('open',open);$('shade').hidden=!open;$('menu').setAttribute('aria-expanded',String(open));$('sidebar').inert=mobile.matches&&!open;document.querySelector('main').inert=open}
mobile.addEventListener('change',()=>sidebar(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open')){sidebar(false);$('menu').focus()}});
let swipe=null;
document.addEventListener('touchstart',e=>{if(!session||!mobile.matches||e.touches.length!==1){swipe=null;return}const t=e.touches[0],open=document.body.classList.contains('open');swipe=(open||t.clientX<28)&&!e.target.closest('input,textarea,select')?{x:t.clientX,y:t.clientY,open}:null},{passive:true});
document.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
document.addEventListener('touchend',e=>{if(!swipe||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-swipe.x,dy=t.clientY-swipe.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6){if(!swipe.open&&dx>0)sidebar(true);if(swipe.open&&dx<0)sidebar(false)}swipe=null},{passive:true});
function playIntro(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;try{if(sessionStorage.getItem('wise-intro-seen'))return;sessionStorage.setItem('wise-intro-seen','1')}catch{}const splash=$('wiseSplash');splash.hidden=false;const finish=()=>{splash.hidden=true};splash.addEventListener('animationend',e=>{if(e.target===splash)finish()});setTimeout(finish,3100)}


async function run(fn){if(!session||busy)return;busy=true;const g=generation;$('compose').querySelector('[type=submit]').disabled=true;try{await fn(g)}catch(e){if(g===generation){if(e.status===401)clearSession('Session expired. Sign in again.');else status(e.message||'Connection error.')}}finally{if(g===generation){busy=false;$('compose').querySelector('[type=submit]').disabled=false}}}
async function refreshLists(g){const [p,c]=await Promise.all([table('wise_projects','select=id,name&order=created_at.desc&limit=1000'),table('wise_chats','select=id,project_id,title,updated_at&order=updated_at.desc&limit=1000')]);if(g!==generation)return;projects=p;chats=c;render()}
function newChat(){if(busy)return;active=null;messages=[];render();sidebar(false);$('prompt').focus()}
function render(){const c=chats.find(x=>x.id===active);$('intro').hidden=!!active;$('messages').replaceChildren();for(const m of messages){const el=document.createElement('div');el.className='message '+(m.role==='assistant'?'assistant':'');const time=document.createElement('small');time.textContent=m.role+' · '+new Date(m.created_at).toLocaleString();el.append(time,document.createTextNode(m.content));$('messages').append(el)}
 const q=$('search').value.toLowerCase();$('history').replaceChildren(...chats.filter(x=>(!project||x.project_id===project)&&x.title.toLowerCase().includes(q)).map(x=>button(x.title,()=>run(async g=>{const m=await table('wise_messages','select=role,content,created_at&chat_id=eq.'+encodeURIComponent(x.id)+'&order=created_at.desc&limit=500');if(g!==generation)return;active=x.id;messages=m.reverse();render();sidebar(false);status('Cloud workspace · Latest 500 messages')}))));
 $('projects').replaceChildren(button(project?'All projects':'✓ All projects',()=>{if(busy)return;project=null;newChat()}),...projects.map(p=>button((project===p.id?'✓ ':'')+p.name,()=>{if(busy)return;project=p.id;newChat()})));$('workspace').scrollTop=$('workspace').scrollHeight
}
$('loginForm').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;const g=generation;$('loginButton').disabled=true;$('loginError').textContent='Signing in…';try{
 const data=await request('/auth/v1/token?grant_type=password',{method:'POST',token:null,body:{email:$('loginEmail').value.trim(),password:$('loginPassword').value}});$('loginPassword').value='';
 if(g!==generation)return;
 const owner=await table('wise_owner','select=user_id&user_id=eq.'+encodeURIComponent(data.user.id),{token:data.access_token});
 if(g!==generation)return;if(!Array.isArray(owner)||owner.length!==1)throw Error('This account is not authorized as the owner.');
 session={access_token:data.access_token,user:data.user};await refreshLists(g);if(g!==generation)return;
 $('ownerGate').hidden=true;$('sidebar').hidden=false;document.querySelector('main').hidden=false;sidebar(false);$('compose').querySelector('[type=submit]').disabled=false;status('Connected · AI providers disabled');expiryTimer=setTimeout(()=>clearSession('Session expired. Sign in again.'),Math.max(1000,((data.expires_in||3600)-15)*1000));
 }catch(e){clearSession(e.message||'Connection failed.')}finally{busy=false;$('loginButton').disabled=false}};
$('logout').onclick=async()=>{const token=session?.access_token;clearSession('Signed out.');if(token)try{await request('/auth/v1/logout?scope=local',{method:'POST',token})}catch{}};
$('compose').onsubmit=e=>{e.preventDefault();const text=$('prompt').value.trim();if(!text)return;run(async g=>{let id=active;const uid=userId();if(!id){const result=await table('wise_chats','',{method:'POST',prefer:'return=representation',body:{user_id:uid,project_id:project,title:text.slice(0,100)}});if(g!==generation)return;id=result[0].id;active=id;chats.unshift(result[0]);}
 const result=await table('wise_messages','',{method:'POST',prefer:'return=representation',body:{user_id:uid,chat_id:id,role:'user',content:text}});if(g!==generation)return;messages.push(result[0]);$('prompt').value='';render();status('Saved to cloud · AI engine not connected');await table('wise_chats','id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{updated_at:new Date().toISOString()}});await refreshLists(g)})};
$('newChat').onclick=$('topNew').onclick=newChat;$('menu').onclick=()=>sidebar(true);$('close').onclick=$('shade').onclick=()=>sidebar(false);$('theme').onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light'};$('search').oninput=render;
$('newProject').onclick=()=>{const name=prompt('Project name')?.trim();if(!name)return;run(async g=>{const p=await table('wise_projects','',{method:'POST',prefer:'return=representation',body:{user_id:userId(),name:name.slice(0,150)}});if(g!==generation)return;project=p[0].id;active=null;messages=[];await refreshLists(g);sidebar(false)})};
$('memory').onclick=()=>{const content=prompt('Save a private memory (optional)')?.trim();if(!content)return;run(async g=>{await table('wise_memory','',{method:'POST',body:{user_id:userId(),content}});if(g===generation)status('Memory saved. Automatic recall is not connected.')})};
$('export').onclick=()=>run(async g=>{const result={version:1,exported_at:new Date().toISOString()};for(const name of ['wise_projects','wise_chats','wise_messages','wise_memory','wise_preferences']){result[name]=[];for(let offset=0;;offset+=500){const page=await table(name,'select=*&order='+ (name==='wise_preferences'?'user_id':'id') +'&limit=500&offset='+offset);if(g!==generation)return;result[name].push(...page);if(page.length<500)break;}}if(g!==generation)return;const url=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='wise-cloud-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Backup exported · Keep the plaintext file private')});
$('attach').onclick=()=>$('attachment').click();$('attachment').onchange=async e=>{const f=e.target.files[0];const g=generation;try{if(!f||!session)return;if(f.size>100000)throw Error('Text file exceeds 100 KB');const text=await f.text();if(g===generation&&session)$('prompt').value+='\n['+f.name+']\n'+text}catch(err){status(err.message)}finally{e.target.value=''}};
const modules=['Images','Videos','Developer Workspace','Deep Research','Game Studio','Cyber Lab','WISE Connect','Social Manager','WISE Academy','Connected Apps'];for(const n of modules)$('modules').append(button(n,()=>status(n+' · Not connected yet')));
clearSession();playIntro();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(console.warn);
