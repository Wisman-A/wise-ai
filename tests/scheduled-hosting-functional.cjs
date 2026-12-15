'use strict';
// Offline functional tests for Core 0.8.83: scheduled-job durable retries (T15)
// and hosting version history + rollback (T13). KV fully in-memory, no network.
const fs=require('fs');
const w=fs.readFileSync('worker.js','utf8');
let pass=0,fail=0;
const ok=(n,c)=>{if(c){pass++;console.log('PASS '+n)}else{fail++;console.log('FAIL '+n)}};
function cut(from,end){const a=w.indexOf(from),b=w.indexOf(end,a);if(a<0||b<0)throw new Error('cut failed: '+from);return w.slice(a,b)}

// --- in-memory KV ---
function memKV(){
 const store=new Map();
 return {
  async get(k,type){if(!store.has(k))return null;const v=store.get(k);const t=typeof type==='object'&&type?type.type:type;return t==='json'?JSON.parse(v):v},
  async put(k,v){store.set(k,String(v))},
  async delete(k){store.delete(k)},
  async list({prefix}){return {keys:[...store.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name,metadata:null})),list_complete:true}}
 };
}

(async()=>{
 // ============ T15: runScheduledJobs retries ============
 {
  const jobCode=cut('async function runScheduledJobs(','async function hookInbox(');
  let runs=0,failMode=true;
  const runRoutedAI=async()=>{runs++;if(failMode)throw Error('model down');return {result:{response:'[lang:sw] Done'}}};
  const usableText=r=>String(r?.response||'');
  const run=new Function('runRoutedAI','usableText','Date',jobCode+';return runScheduledJobs')(runRoutedAI,usableText,Date);
  const kv=memKV();
  const env={WISE_CONNECTOR_KV:kv};
  const baseJob={id:'j1',prompt:'habari',cadence:'hourly',created:'2026-01-01',userId:'u1'};
  await kv.put('job:j1',JSON.stringify({...baseJob,lastRun:{at:0,text:''}}));

  // failure 1 -> attempts=1, retry ~5min
  await run(env);
  let job=JSON.parse(await kv.get('job:j1'));
  ok('job failure records attempts=1 + retryAt', job.attempts===1 && job.retryAt>Date.now()+240000 && job.retryAt<=Date.now()+310000 && job.lastError?.text==='model down');

  // retry not yet due -> skipped (no extra run)
  job.retryAt=Date.now()+60000;await kv.put('job:j1',JSON.stringify(job));
  await run(env);
  job=JSON.parse(await kv.get('job:j1'));
  ok('future retryAt skips the run', runs===1 && job.attempts===1);

  // due retry, fails again -> attempts=2
  job.retryAt=Date.now()-1000;await kv.put('job:j1',JSON.stringify(job));
  await run(env);
  job=JSON.parse(await kv.get('job:j1'));
  ok('second failure -> attempts=2 with new retryAt', job.attempts===2 && job.retryAt>Date.now());

  // third failure -> attempts=3, waits full cadence window (retryAt ~ +1h)
  job.retryAt=Date.now()-1000;await kv.put('job:j1',JSON.stringify(job));
  await run(env);
  job=JSON.parse(await kv.get('job:j1'));
  ok('third failure -> attempts=3 waits cadence window', job.attempts===3 && job.retryAt>Date.now()+3500000);

  // window retry due, succeeds -> counters cleared
  failMode=false;job.retryAt=Date.now()-1000;await kv.put('job:j1',JSON.stringify(job));
  await run(env);
  job=JSON.parse(await kv.get('job:j1'));
  ok('success clears attempts/retryAt and stores answer', job.attempts===0 && job.retryAt===0 && job.lastError===null && job.lastRun.text==='[lang:sw] Done');

  // natural cadence: not due yet -> skipped
  const before=runs;
  await run(env);
  ok('natural cadence window respected after success', runs===before);
 }

 // ============ T13: hosting versions + rollback ============
 {
  const hostCode=cut('async function hostingAction(','function isWiseContinuation(');
  const response=(data,status=200)=>({status,data});
  const hostingOrigin=()=>'https://wise-sites.example.com';
  const hostingId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const hostingDigest=async()=>'x'.repeat(64);
  const parseLiveArtifact=()=>null;
  const rateLimit=()=>0;
  const BASE='';
  const hosting=new Function('response','hostingOrigin','hostingId','hostingDigest','parseLiveArtifact','rateLimit','BASE','fetch',hostCode+';return hostingAction')(response,hostingOrigin,hostingId,hostingDigest,parseLiveArtifact,rateLimit,BASE,global.fetch);
  const kv=memKV();
  const env={WISE_HOSTING_KV:kv};
  const user={id:'owner-1'};
  const url={pathname:'/api/ai/hosting-rollback',origin:'https://app.example.com'};
  const id='11111111-2222-3333-4444-555555555555';
  const req=()=>({headers:{get:()=>null},text:async()=>JSON.stringify({id,confirm:true})});

  // no site yet
  let res=await hosting(req(),env,url,user,{});
  ok('rollback without site returns restored:false', res.data.ok===true && res.data.restored===false);

  // seed site + one stored previous version
  await kv.put('site:'+id,JSON.stringify({owner:'owner-1',title:'Site',html:'<h1>V2</h1>',updated:'2026-12-14T10:00:00Z'}));
  await kv.put('ver:'+id,JSON.stringify([{title:'Site',html:'<h1>V1</h1>',updated:'2026-12-14T09:00:00Z'}]));
  res=await hosting(req(),env,url,user,{});
  const site=JSON.parse(await kv.get('site:'+id));
  ok('rollback restores previous html', res.data.restored===true && site.html==='<h1>V1</h1>' && site.owner==='owner-1');
  const vers=JSON.parse(await kv.get('ver:'+id));
  ok('rollback swaps current version into history', vers.length===1 && vers[0].html==='<h1>V2</h1>');

  // rollback again -> swaps back (reversible)
  res=await hosting(req(),env,url,user,{});
  const site2=JSON.parse(await kv.get('site:'+id));
  ok('rollback is reversible (swap)', res.data.restored===true && site2.html==='<h1>V2</h1>');

  // versions list
  url.pathname='/api/ai/hosting-versions';
  res=await hosting(req(),env,url,user,{});
  ok('versions list returns stored history', Array.isArray(res.data.versions) && res.data.versions.length===1 && res.data.versions[0].updated);

  // owner isolation: foreign owner cannot rollback
  url.pathname='/api/ai/hosting-rollback';
  const foreign=await hosting(req(),env,url,{id:'someone-else'},{});
  ok('foreign owner blocked from rollback', foreign.status===403);

  // empty history -> restored:false
  await kv.delete('ver:'+id);
  res=await hosting(req(),env,url,user,{});
  ok('missing history returns restored:false', res.data.restored===false);
 }

 console.log(pass+' passed, '+fail+' failed.');
 process.exit(fail?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
