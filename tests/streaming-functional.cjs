'use strict';
// Offline functional tests for Core 0.8.82 streaming (T1) and engine health (T5).
// pumpAIStream decodes NDJSON and SSE formats, filters thinking blocks; runRoutedAI
// streams with onDelta, resets before fallback, and never retries quota errors.
const fs=require('fs');
const w=fs.readFileSync('worker.js','utf8');
let pass=0,fail=0;
const ok=(n,c)=>{if(c){pass++;console.log('PASS '+n)}else{fail++;console.log('FAIL '+n)}};
function cut(from,end){const a=w.indexOf(from),b=w.indexOf(wend= end,a);if(a<0||b<0)throw new Error('cut failed: '+from);return w.slice(a,b)}
let wend;
const code=[
 cut('function usableText(','async function runOpenRouter('),
 'return {usableText,pumpAIStream,runRoutedAI};'
].join('\n');
const ENGINES={
 gemma:{id:'@cf/x/gemma',label:'Gemma'},
 qwen:{id:'@cf/x/qwen',label:'Qwen 3.8'},
 fast:{id:'@cf/x/fast',label:'Fast'},
 gpt:{id:'@cf/x/gpt',label:'GPT-OSS 120B'},
 coder:{id:'@cf/x/coder',label:'Qwen Coder'},
 llama:{id:'@cf/x/llama',label:'Llama 70B'}
};
const F=new Function('ENGINES',code+';')(ENGINES);
const enc=new TextEncoder();
const streamOf=chunks=>new ReadableStream({start(c){for(const x of chunks)c.enqueue(typeof x==='string'?enc.encode(x):x);c.close()}});
const collect=()=>{const out=[];const fn=t=>out.push(t);fn.reset=()=>out.push('__RESET__');return {fn,out}};

(async()=>{
 // --- pumpAIStream: NDJSON chunks ---
 {
  const {fn,out}=collect();
  const full=await F.pumpAIStream(streamOf(['{"response":"Hab"}\n','{"response":"ari!"}\n']),fn);
  ok('pump NDJSON decodes deltas', full==='Habari!' && out.join('')==='Habari!');
 }
 // --- pumpAIStream: SSE data: lines ---
 {
  const {fn,out}=collect();
  const full=await F.pumpAIStream(streamOf(['data: {"response":"Sa"}\n\n','data: {"response":"wa"}\n\ndata: [DONE]\n\n']),fn);
  ok('pump SSE decodes deltas', full==='Sawa' && out.join('')==='Sawa');
 }
 // --- think filtering: live text skips thinking, full keeps it ---
 {
  const {fn,out}=collect();
  const full=await F.pumpAIStream(streamOf(['{"response":"\u003cthink>reasoning..."}\n','{"response":"\u003c/think>[lang:sw] Poa"}\n']),fn);
  ok('think block filtered from live deltas', out.join('')==='[lang:sw] Poa' && full.includes('reasoning'));
 }
 // --- split chunks across boundaries ---
 {
  const {fn,out}=collect();
  const full=await F.pumpAIStream(streamOf(['{"resp','onse":"Jum','a"}\n']),fn);
  ok('pump tolerates split chunks', full==='Juma' && out.join('')==='Juma');
 }
 // --- runRoutedAI streams first engine (stream:true param + deltas) ---
 {
  let calls=[];
  const ai={run:async(id,opts)=>{calls.push({id,opts});
   if(opts.stream===true)return streamOf(['{"response":"[lang:sw]"}\n','{"response":" Karibu"}\n']);
   throw new Error('unexpected non-stream call')}};
  const {fn,out}=collect();
  const r=await F.runRoutedAI(ai,'qwen',[{role:'user',content:'mambo'}],1800,fn);
  ok('runRoutedAI streams primary engine', r.model==='Qwen 3.8' && r.fallback===false && out.join('')==='[lang:sw] Karibu');
  ok('stream request carries stream:true', calls.length===1 && calls[0].opts.stream===true && calls[0].opts.max_tokens===1800);
  ok('usable result returned for save', F.usableText(r.result).includes('Karibu'));
 }
 // --- stream failure triggers reset then fallback engine ---
 {
  let calls=[];
  const ai={run:async(id,opts)=>{calls.push(id);
   if(id==='@cf/x/qwen'){const {fn}=collect(); /* fail */ throw Error('stream broke')}
   return {response:'[lang:en] Fallback answer'};}};
  const {fn,out}=collect();
  const r=await F.runRoutedAI(ai,'qwen',[{role:'user',content:'x'}],1800,fn);
  ok('fallback engine used after stream failure', r.model==='Llama 70B' && r.fallback===true);
  ok('reset emitted before fallback', out.includes('__RESET__'));
  ok('fallback text delivered as delta', out.join('').includes('Fallback answer'));
 }
 // --- quota error: no fallback, throws ---
 {
  let calls=0;
  const ai={run:async()=>{calls++;throw Error('429 quota exceeded')}};
  const {fn}=collect();
  let threw=null;try{await F.runRoutedAI(ai,'qwen',[{role:'user',content:'x'}],1800,fn)}catch(e){threw=e}
  ok('quota error stops chain immediately', threw && /quota/.test(threw.message) && calls===1);
 }
 // --- no onDelta: classic non-stream path (no stream:true sent) ---
 {
  let opts=null;
  const ai={run:async(id,o)=>{opts=o;return {response:'[lang:en] Plain answer'}}};
  const r=await F.runRoutedAI(ai,'qwen',[{role:'user',content:'x'}],1800);
  ok('non-stream path unchanged', r.result.response.includes('Plain answer') && opts.stream===undefined && r.fallback===false);
 }
 // --- engine ignores stream:true and returns full object: single delta ---
 {
  const ai={run:async(id,opts)=>opts.stream===true?{response:'[lang:en] Whole text'}:{response:'nope'}};
  const {fn,out}=collect();
  const r=await F.runRoutedAI(ai,'qwen',[{role:'user',content:'x'}],1800,fn);
  ok('non-streamable engine emits one delta', out.join('')==='[lang:en] Whole text' && r.model==='Qwen 3.8' && r.fallback===false);
 }
 // --- unusable empty stream falls through to next candidate ---
 {
  const ai={run:async(id,opts)=>{
   if(opts.stream===true&&id==='@cf/x/qwen')return streamOf(['{"response":""}\n']);
   return {response:'[lang:en] Recovered'};}};
  const {fn,out}=collect();
  const r=await F.runRoutedAI(ai,'qwen',[{role:'user',content:'x'}],1800,fn);
  ok('empty stream triggers reset + next engine', r.fallback===true && out.includes('__RESET__') && out.join('').includes('Recovered'));
 }
 console.log(pass+' passed, '+fail+' failed.');
 process.exit(fail?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
