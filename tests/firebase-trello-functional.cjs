'use strict';
// Offline functional tests for the 0.8.81 Firebase (Firestore) and Trello plugins.
// Real RSA keypair + WebCrypto signature verification; HTTP fully mocked. No network, no secrets.
const fs=require('fs'),crypto=require('crypto');
const w=fs.readFileSync('worker.js','utf8');
let pass=0,fail=0;
const ok=(n,c)=>{if(c){pass++;console.log('PASS '+n)}else{fail++;console.log('FAIL '+n)}};

function cut(from,end){const a=w.indexOf(from),b=w.indexOf(end,a);if(a<0||b<0)throw new Error('cut failed: '+from);return w.slice(a,b)}

const code=[
 'let FB_TOKEN={at:0,token:""};',
 cut('function pemToDer(','async function firebaseToken('),
 cut('async function firebaseToken(','function fsDecode('),
 cut('function fsDecode(','function fsEncode('),
 cut('function fsEncode(','async function firebasePlugin('),
 'return {pemToDer,firebaseToken,fsDecode,fsEncode};'
].join('\n');
let currentFetch=(...a)=>global.fetch(...a);
const F=new Function('fetch','crypto','TextEncoder','atob','btoa',code+';')
  ((...a)=>currentFetch(...a),crypto.webcrypto,TextEncoder,atob,btoa);

// --- value codec round trip ---
const doc={name:'Asha',age:31,score:4.5,active:true,nothing:null,tags:['ai','wise'],addr:{city:'Dar',zip:12345},when:'2026-12-14T10:00:00Z'};
const enc=F.fsEncode(doc);
ok('fsEncode scalar + object shapes', F.fsEncode('Asha').stringValue==='Asha' && F.fsEncode(31).integerValue==='31' && F.fsEncode(4.5).doubleValue===4.5 && F.fsEncode(true).booleanValue===true && enc.mapValue && enc.mapValue.fields.name.stringValue==='Asha' && enc.mapValue.fields.age.integerValue==='31' && enc.mapValue.fields.score.doubleValue===4.5 && enc.mapValue.fields.active.booleanValue===true && enc.mapValue.fields.nothing.nullValue===null && enc.mapValue.fields.tags.arrayValue.values.length===2 && enc.mapValue.fields.addr.mapValue.fields.city.stringValue==='Dar');
const dec=F.fsDecode(enc);
ok('fsDecode round trip', JSON.stringify(dec)===JSON.stringify(doc));
ok('fsDecode referenceValue shortens', F.fsDecode({referenceValue:'projects/p/databases/(default)/documents/users/u1'})==='users/u1');

// --- service account JWT with REAL RSA signature ---
async function tokenTest(){
  const {publicKey,privateKey}=await crypto.webcrypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
  const pkcs8=Buffer.from(await crypto.webcrypto.subtle.exportKey('pkcs8',privateKey)).toString('base64');
  const pem='-----BEGIN PRIVATE KEY-----\n'+pkcs8.replace(/(.{64})/g,'$1\n').trim()+'\n-----END PRIVATE KEY-----';
  const sa={client_email:'firebase-adminsdk-x@proj.iam.gserviceaccount.com',private_key:pem.replace(/\n/g,'\\n')};
  let captured=null;
  const payload={access_token:'tok-abc',expires_in:3599};
  const mocked=async(url,opts)=>{captured={url,opts};return {ok:true,status:200,json:async()=>payload,text:async()=>JSON.stringify(payload)}};
  currentFetch=mocked;
  const t=await F.firebaseToken(sa);
  ok('firebaseToken returns access token', t==='tok-abc');
  ok('token posted to oauth2 endpoint', captured && captured.url==='https://oauth2.googleapis.com/token');
  const assertion=new URLSearchParams(captured.opts.body).get('assertion');
  const parts=assertion.split('.');
  ok('JWT has three parts', parts.length===3);
  const header=JSON.parse(Buffer.from(parts[0],'base64url').toString());
  ok('JWT header RS256', header.alg==='RS256'&&header.typ==='JWT');
  const claims=JSON.parse(Buffer.from(parts[1],'base64url').toString());
  ok('JWT claims iss + scope + exp window', claims.iss===sa.client_email && claims.scope==='https://www.googleapis.com/auth/datastore' && claims.exp-claims.iat===3600);
  const sig=Buffer.from(parts[2],'base64url');
  const verified=await crypto.webcrypto.subtle.verify({name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},publicKey,sig,Buffer.from(parts[0]+'.'+parts[1]));
  ok('JWT signature verifies against public key', verified===true);
  const forged=await crypto.webcrypto.subtle.verify({name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},publicKey,sig,Buffer.from(parts[0]+'.'+parts[1]+'x'));
  ok('tampered payload fails verification', forged===false);
  // cache: second call must not re-post
  let calls=0;
  const counting=async(url,opts)=>{calls++;return {ok:true,status:200,json:async()=>({access_token:'tok-abc'}),text:async()=>JSON.stringify({access_token:'tok-abc'})}};
  F.FB_TOKEN&&0; // cache lives inside closure; fresh instance instead
  const code2=[ 'let FB_TOKEN={at:0,token:""};', cut('function pemToDer(','async function firebaseToken('), cut('async function firebaseToken(','function fsDecode('), 'return {firebaseToken};'].join('\n');
  const F2=new Function('fetch','crypto','TextEncoder','atob','btoa',code2+';')(counting,crypto.webcrypto,TextEncoder,atob,btoa);
  await F2.firebaseToken(sa); await F2.firebaseToken(sa);
  ok('token cached within isolate', calls===1);
}
const mockedFirebase=async()=>{
  const sa={client_email:'a@b.iam.gserviceaccount.com',private_key:'-----BEGIN PRIVATE KEY-----\nAA\n-----END PRIVATE KEY-----'};
  const env={WISE_FIREBASE_PROJECT:'wise-app-123',WISE_FIREBASE_SERVICE_ACCOUNT:JSON.stringify(sa)};
  const calls=[];
  const handler=async(url,opts)=>{
    calls.push({url,method:opts.method||'GET',body:opts.body});
    if(url==='https://oauth2.googleapis.com/token')return {ok:true,status:200,json:async()=>({access_token:'t1'}),text:async()=>JSON.stringify({access_token:'t1'})};
    if(url.includes(':listCollectionIds'))return {ok:true,status:200,text:async()=>JSON.stringify({collectionIds:['users','orders']})};
    if(url.includes('pageSize=20'))return {ok:true,status:200,text:async()=>JSON.stringify({documents:[{name:'projects/p/databases/(default)/documents/users/u1',fields:{name:{stringValue:'Asha'},age:{integerValue:'31'}}}]})};
    if(opts.method==='POST'&&url.includes('/users'))return {ok:true,status:200,text:async()=>JSON.stringify({name:'projects/p/databases/(default)/documents/users/u9'})};
    if(url.includes('/users/u1'))return {ok:true,status:200,text:async()=>JSON.stringify({fields:{name:{stringValue:'Asha'},age:{integerValue:'31'}}})};
    return {ok:false,status:500,text:async()=>JSON.stringify({error:{message:'unexpected'}})};
  };
  const code3=[ 'let FB_TOKEN={at:Date.now(),token:"t1"};', cut('function pemToDer(','async function trelloPlugin('), 'return {firebasePlugin};'].join('\n');
  const F3=new Function('fetch','crypto','TextEncoder','atob','btoa',code3+';')(handler,crypto.webcrypto,TextEncoder,atob,btoa);
  const list=await F3.firebasePlugin(env,'');
  ok('firebase collections listed', list.statusText.includes('2 collection') && list.items.length===2 && list.items[0].title==='users');
  const docs=await F3.firebasePlugin(env,'users');
  ok('firebase collection documents listed', docs.items[0].title==='u1' && docs.items[0].description.includes('Asha') && docs.note.includes('31'));
  const one=await F3.firebasePlugin(env,'get users/u1');
  ok('firebase single doc decoded', one.note.includes('"name": "Asha"') && one.note.includes('"age": 31'));
  const made=await F3.firebasePlugin(env,'add users {"name":"Juma","tags":["x"]}');
  ok('firebase add creates document', made.note==='Created users/u9');
  const post=calls.find(c=>c.method==='POST'&&c.url.includes('/users')&&!c.url.includes(':list'));
  ok('firebase add posts typed fields', post && JSON.parse(post.body).fields.name.stringValue==='Juma' && JSON.parse(post.body).fields.tags.arrayValue.values[0].stringValue==='x');
  const bad=await F3.firebasePlugin(env,'add users notjson').catch(e=>e);
  ok('firebase add rejects invalid JSON', bad instanceof Error && bad.message.includes('JSON object'));
};
const mockedTrello=async()=>{
  const env={WISE_TRELLO_KEY:'k1',WISE_TRELLO_TOKEN:'t1'};
  const board={id:'b1',name:'WISE',url:'https://trello.com/b/b1',desc:'main'};
  const handler=async(url,opts)=>{
    if(url.includes('members/me/boards'))return {ok:true,status:200,text:async()=>JSON.stringify([board])};
    if(url.includes('/lists?'))return {ok:true,status:200,text:async()=>JSON.stringify([{id:'l1',name:'Backlog'}])};
    if(url.includes('/cards?')&&opts.method!=='POST')return {ok:true,status:200,text:async()=>JSON.stringify([{id:'c1',name:'Build login',idList:'l1',url:'https://trello.com/c/c1'}])};
    if(opts.method==='POST'&&url.includes('/1/cards')){const b=JSON.parse(opts.body);return {ok:true,status:200,text:async()=>JSON.stringify({id:'c2',name:b.name,url:'https://trello.com/c/c2'})}}
    return {ok:false,status:404,text:async()=>JSON.stringify({})};
  };
  const code4=cut('async function trelloPlugin(','async function readPublicPlugin(')+'return {trelloPlugin};';
  const F4=new Function('fetch','crypto','TextEncoder','atob','btoa',code4+';')(handler,crypto.webcrypto,TextEncoder,atob,btoa);
  const boards=await F4.trelloPlugin(env,'boards');
  ok('trello boards listed', boards.items[0].title==='WISE' && boards.items[0].url==='https://trello.com/b/b1');
  const cards=await F4.trelloPlugin(env,'cards WISE');
  ok('trello cards grouped by list', cards.note.includes('Backlog: Build login') && cards.items[0].title==='Build login');
  const made=await F4.trelloPlugin(env,'add Fix auth bug -- WISE/Backlog');
  ok('trello card created', made.note.includes('Fix auth bug') && made.items[0].url==='https://trello.com/c/c2');
  const wrong=await F4.trelloPlugin(env,'cards Missing').catch(e=>e);
  ok('trello unknown board errors clearly', wrong instanceof Error && wrong.message.includes('not found'));
  const usage=await F4.trelloPlugin(env,'whatever').catch(e=>e);
  ok('trello usage hint lists commands', usage instanceof Error && usage.message.includes('boards'));
};
const envGuard=async()=>{
  const code5=[ 'let FB_TOKEN={at:Date.now(),token:"t1"};', cut('function pemToDer(','async function trelloPlugin('), 'return {firebasePlugin};'].join('\n');
  const F5=new Function('fetch','crypto','TextEncoder','atob','btoa',code5+';')((...a)=>currentFetch(...a),crypto.webcrypto,TextEncoder,atob,btoa);
  const bad=await F5.firebasePlugin({WISE_FIREBASE_PROJECT:'wise-app-123',WISE_FIREBASE_SERVICE_ACCOUNT:'not-json'},'').catch(e=>e);
  ok('firebase rejects non-JSON service account', bad instanceof Error && bad.message.includes('full service-account JSON'));
  const bad2=await F5.firebasePlugin({WISE_FIREBASE_PROJECT:'Bad Project!',WISE_FIREBASE_SERVICE_ACCOUNT:'{}'},'').catch(e=>e);
  ok('firebase rejects invalid project id', bad2 instanceof Error && bad2.message.includes('project id'));
  const bad3=await F5.firebasePlugin({WISE_FIREBASE_PROJECT:'wise-app-123',WISE_FIREBASE_SERVICE_ACCOUNT:'{"client_email":"x@y.iam.gserviceaccount.com"}'},'').catch(e=>e);
  ok('firebase rejects missing private_key', bad3 instanceof Error && bad3.message.includes('private_key'));
};
(async()=>{
  await tokenTest();
  await mockedFirebase();
  await mockedTrello();
  await envGuard();
  console.log(pass+' passed, '+fail+' failed.');
  process.exit(fail?1:0);
})();
