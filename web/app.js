'use strict';
const $=id=>document.getElementById(id);
const URL_BASE='https://egdzrzuchlayvdhecipw.supabase.co';
const KEY='sb_publishable_IWpMW4KlCw9WzpuWyiGT8Q_zISoAFzr';
let session=null, projects=[],chats=[],messages=[],active=null,project=null,busy=false,generation=0,expiryTimer=null;
const ICONS={"clock":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6v6l-4 3\"/></svg>","menu":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 8h16M4 15h11\"/></svg>","close":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg>","edit":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M14 6l4 4M11 13l-1 4 4-1L21 9l-4-4z\"/></svg>","plus":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>","up":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 19V5m-6 6 6-6 6 6\"/></svg>","sun":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5\"/></svg>","moon":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z\"/></svg>","search":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 4 4\"/></svg>","folder":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7V5h7l2 2h9v13H3z\"/></svg>","image":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m3 17 5-5 5 5 4-4 4 4\"/></svg>","video":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3z\"/></svg>","code":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18\"/></svg>","globe":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18\"/></svg>","game":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10c3 0 5 7 4 9s-4 1-6-1H9c-2 2-5 3-6 1S4 7 7 7ZM7 10v4m-2-2h4m7-1h.01m2 2h.01\"/></svg>","shield":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z\"/><path d=\"m8 12 3 3 5-6\"/></svg>","link":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 7 7 4a4 4 0 0 0-6 6l5 5a4 4 0 0 0 6 0m2 2 3 3a4 4 0 0 0 6-6l-5-5a4 4 0 0 0-6 0m-3 6 6-6\" transform=\"translate(1 1) scale(.9)\"/></svg>","share":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8 10 7-4m-7 8 7 4\"/></svg>","book":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5c-4-3-7-2-9-1v15c4-1 7-1 9 2 2-3 5-3 9-2V4c-2-1-5-2-9 1Zm0 0v16\"/></svg>","apps":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","download":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/></svg>","memory":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"3\"/><path d=\"M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3\"/></svg>","logout":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 4H4v16h6m4-13 5 5-5 5m-6-5h11\"/></svg>","user":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-2a8 8 0 0 1 16 0v2\"/></svg>","chevron":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg>","check":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg>","chat":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 14-4Z\"/></svg>"};
function iconMarkup(name){const template=document.createElement('template');template.innerHTML=ICONS[name]||ICONS.chat;return template.content.cloneNode(true)}
function button(label,fn,icon){const b=document.createElement('button');if(icon)b.append(iconMarkup(icon));const s=document.createElement('span');s.textContent=label;b.append(s);b.onclick=fn;return b}
let aiEnabled=false,refreshJob=null,restoring=false,updatePending=false,updateChecking=false;
let blueprintEpoch=0;
const APP_VERSION='0.8.83';
let pendingMedia=null,mediaEpoch=0,mediaPreviewURL=null;
let showArchivedChats=false,showArchivedProjects=false;
let searchEnabled=false,searchNext=false,imageNext=false,agentMode=false;
let openrouterEnabled=false,routerOnce=false,geminiTextEnabled=false,powerOpenAIEnabled=false,powerClaudeEnabled=false,powerOpenAIModel='',powerClaudeModel='';let githubWriteReady=false,githubWriteRepo='';
function routerAllowed(){try{return !!session&&localStorage.getItem('wise-external-ai-'+userId())==='yes'}catch{return false}}
function setRouterAllowed(on){if(!session)return;try{if(on)localStorage.setItem('wise-external-ai-'+userId(),'yes');else localStorage.removeItem('wise-external-ai-'+userId())}catch{status('Could not save AI routing preference.')}renderRouterSetting()}
function geminiTextAllowed(){try{return !!session&&localStorage.getItem('wise-gemini-text-'+userId())==='yes'}catch{return false}}
function setGeminiTextAllowed(on){if(!session)return;try{if(on)localStorage.setItem('wise-gemini-text-'+userId(),'yes');else localStorage.removeItem('wise-gemini-text-'+userId())}catch{status('Could not save Gemini preference.')}renderRouterSetting()}
function powerAllowed(which){try{return !!session&&localStorage.getItem('wise-power-'+which+'-'+userId())==='yes'}catch{return false}}
function setPowerAllowed(which,on){if(!session)return;try{if(on)localStorage.setItem('wise-power-'+which+'-'+userId(),'yes');else localStorage.removeItem('wise-power-'+which+'-'+userId())}catch{status('Could not save power engine preference.')}renderRouterSetting()}
function renderRouterSetting(){const on=routerAllowed(),google=geminiTextAllowed(),gpt=powerAllowed('openai'),claude=powerAllowed('claude');$('routerSettings').setAttribute('aria-pressed',String(on||google||gpt||claude));$('routerSettingsLabel').textContent='Intelligent routing · '+(on||google||gpt||claude?'On':'Local');$('routerEnable').textContent=on?'Disable OpenRouter':'Enable OpenRouter';$('routerAvailability').textContent=openrouterEnabled?'OpenRouter · Configured':'OpenRouter · Not available';$('geminiTextAvailability').textContent=geminiTextEnabled?'Gemini · Configured':'Gemini · Not available';$('geminiTextToggle').textContent=google?'Disable Gemini text & review':'Enable Gemini text & review';$('geminiTextToggle').disabled=!geminiTextEnabled&&!google;$('powerOpenAIStatus').textContent=powerOpenAIEnabled?'GPT · '+(powerOpenAIModel||'Configured')+' · Paid key active':'GPT · Free stand-in active (GPT-OSS 120B)';$('powerOpenAIToggle').textContent=gpt?'Disable GPT power engine':'Enable GPT power engine';$('powerOpenAIToggle').disabled=!powerOpenAIEnabled&&!gpt;$('powerClaudeStatus').textContent=powerClaudeEnabled?'Claude · '+(powerClaudeModel||'Configured')+' · Paid key active':'Claude · Free stand-in active (Qwen 3.8)';$('powerClaudeToggle').textContent=claude?'Disable Claude power engine':'Enable Claude power engine';$('powerClaudeToggle').disabled=!powerClaudeEnabled&&!claude;}
function openRouterDialog(manual=false){renderRouterSetting();$('routerSendOnce').hidden=!manual;$('routerDialog').showModal()}
$('routerSettings').onclick=()=>{if(session&&!busy)openRouterDialog()};
$('routerClose').onclick=()=>$('routerDialog').close();
$('routerEnable').onclick=()=>{setRouterAllowed(!routerAllowed());$('routerDialog').close()};
$('geminiTextToggle').onclick=()=>setGeminiTextAllowed(!geminiTextAllowed());
$('powerOpenAIToggle').onclick=()=>setPowerAllowed('openai',!powerAllowed('openai'));
$('powerClaudeToggle').onclick=()=>setPowerAllowed('claude',!powerAllowed('claude'));
$('routerSendOnce').onclick=()=>{if(!session||busy)return;routerOnce=true;$('routerDialog').close();$('compose').requestSubmit();routerOnce=false};


function imageCreationIntent(text){
 const q=String(text).trim();
 if(!q||q.length>2055)return null;
 const forced=q.match(/^\/image\s+([\s\S]+)$/i);
 if(forced)return forced[1].trim()||null;
 if(/^\/(?:search|visual|openrouter|gpt|claude)\b/i.test(q)||/\b(bila kutengeneza|usi(chore|tengeneze)|do not generate|don't generate|jinsi ya kutengeneza|how to (?:create|generate|draw))\b/i.test(q))return null;
 const visual=/\b(picha|image|images|photo|photos|illustration|logo|poster|flyer|drawing|painting|design)\b/i;
 const creation=/\b(nitengeneze(?:e|a)?|tengeneze?(?:a|e)?|tengeneza|kutengeneza|nichoree?|chora|nibunie|buni|generate|create|draw|design|make|render)\b/i;
 const retrieval=/\b(tafuta|nitafutie|search|find|look up|mtandaoni|internet|google|web|halisi kutoka|real photos? of)\b/i;
 if(retrieval.test(q)&&!creation.test(q))return null;
 if(/^(?:je[ ,]+)?(?:unajua|unaweza|una uwezo wa|can you|could you|do you)\s+(?:ku)?(?:tengeneza|chora|buni|generate|create|draw|make)\s+(?:(?:an?|the)\s+)?(?:picha|images?|photos?|logo)(?:\s+kwa\s+ai)?[?.!]*$/i.test(q))return null;
 if(creation.test(q)&&visual.test(q)&&!/^(?:eleza|fafanua|explain|what|why|kwanini)\b/i.test(q))return q;
 if(/^(?:(?:naomba|nataka|nahitaji|nipe|nionyeshe|show me|give me|i want)\s+)?(?:picha|image|photo|illustration)\s+(?:ya|za|wa|of)\s+(?:gari|magari|duka|maduka|studio|nyumba|jengo|ofisi|mtu|mwanamume|mwanaume|mwanamke|msichana|mvulana|simba|car|shop|store|house|building|office|person|man|woman|lion)\b/i.test(q)&&!retrieval.test(q))return q;
 if(creation.test(q)&&/\b(gari|magari|duka|studio|nyumba|jengo|ofisi|mandhari|simba|car|vehicle|shop|store|building|office|portrait|scene)\b/i.test(q)&&!/\b(code|programu|software|app|application|website|tovuti|mfumo|game|model ya biashara|business plan|jinsi|how to)\b/i.test(q)&&!retrieval.test(q))return q;

 return null;
}

function isImageContinue(text){return /^(?:tafadhali\s+)?(?:tengeneza sasa|tengeneza hiyo|itengeneze sasa|endelea kutengeneza|create it now|generate it now|make it now)[.!?]*$/i.test(String(text).trim())}
function visualCuriosity(text){
 const q=String(text).trim().replace(/^\/(?:search|visual)\s+/i,'');
 if(!q||q.length>220||/[@<>]|https?:|(?:\d[\s.-]*){7,}|\b(?:bila picha|no images|without images|offline|usitafute|do not search|password|token|secret|private|my|yangu|wangu|kwangu|mtoto|child|medical|dawa|ugonjwa|jeraha|death|kifo|accident|ajali|violence|vita|trading|forex|bei|price|code|coding|programming|sheria|law|hesabu|calculate|tafsiri|translate|nitengeneze\w*|tengeneza|chora|generate|create|edit|rekebisha|badilisha|kumbuka|remember)\b/i.test(q))return false;
 const ask=/^(?:(?:je|naomba|tafadhali|please|nataka kujua|i want to know)\s+)*(?:eleza|nielezee|fafanua|niambie|nionyeshe|onyesha|tell me|explain|describe|show me|what|which|where|how|why|who|kwanini|kwa nini|jinsi|vipi|ipi|nini|tofauti|compare|linganisha)\b/i.test(q)||/\?|(?:\b(?:ni nini|ikoje|lipoje|inaonekanaje|unaonekanaje|ikoje|iko wapi|ipo wapi|ni wapi|inafanyaje kazi|inafanya kazi vipi|looks? like)\b)/i.test(q);
 const subject=/\b(?:sayari|planet[s]?|mars|mwezi|moon|jupiter|saturn|zohali|mercury|venus|neptune|uranus|jua|sun|nyota|star[s]?|galaxy|galaxies|telescope|darubini|nasa|spacecraft|rocket|roketi|astronaut|mwanaanga|wanyama|mnyama|animal[s]?|simba|lion[s]?|tembo|elephant[s]?|twiga|giraffe[s]?|papa|shark[s]?|ndege|bird[s]?|dinosaur[s]?|mlima|mountain[s]?|kilimanjaro|mji|city|jiji|landmark|pyramid[s]?|piramidi|volcano|volkano|jengo|building[s]?|robot[s]?|roboti|engine|injini|gari|magari|car[s]?|aircraft|aeroplane|airplane|satellite|satelaiti|microscope|mchoro|diagram|muonekano|appearance|looks? like)\b/i.test(q);
 return ask&&subject;
}
function webIntent(text){
 const q=text.trim().replace(/^\/search\s+/i,'');
 if(/^\/(?:search|research)\s/i.test(text))return true;
 // A bare product type is conversational context, not a website name.
 if(/^(?:(?:naomba|tafadhali|please|nipe|show me)\s+)*(?:web\s+app(?:lication)?|website|web\s*site|tovuti|app|application|link|kiungo)(?:\s+(?:yangu|hii|hiyo|ya|za|my|this|that|of|for|official|rasmi))*[?.!]*$/i.test(q))return false;
 if(/\b(bila (internet|kutafuta)|offline|without (web|search)|do not search|usitafute)\b/i.test(q))return false;
 if(/\b(tengeneza|nitengenezee|chora|buni|design|generate|create|edit|rekebisha|badilisha|hariri)\b/i.test(q)&&/\b(picha|image|photo|logo|flyer|poster)\b/i.test(q))return false;
 if(/^(?:(?:naomba|tafadhali|please)\s+)?(?:tafuta|nitafutie|search(?: for)?|look up|browse|research|fanya utafiti|chunguza mtandaoni)\s+\S/i.test(q))return true;
 if(/\b(website|web\s*site|tovuti|link|kiungo|url)\b/i.test(q)&&/\b(nipe|naomba|nitumie|nionyeshe|tafuta|nitafutie|fungua|rasmi|elekezi|official|find|show|send|give|open)\b/i.test(q))return true;
 if(/^(?:website|tovuti|link|kiungo|url|web)\s+(?:ya\s+|za\s+|of\s+|for\s+)?\S/i.test(q)||/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|gov|edu|co\.tz|go\.tz|ac\.tz|ai|io|dev)(?:\/[^\s]*)?$/i.test(q))return true;
 if(/\b(vyanzo|sources|references|citations|ushahidi|tafiti|study|studies|documentation|nyaraka rasmi)\b/i.test(q)&&/\b(nipe|naomba|eleza|chambua|tafuta|linganisha|with|cite|find|show|explain|verify|hakiki)\b/i.test(q))return true;
 if(/\b(leo|sasa hivi|kwa sasa|latest|current|today|recent|mwaka huu)\b/i.test(q)&&/\b(bei|price|habari|news|rais|president|sheria|law|version|toleo|update|matokeo|results|ratiba|schedule|gharama|cost|release|exchange rate)\b/i.test(q))return true;
 return /^(?:naomba\s+|tafadhali\s+)?(?:nipe|nionyeshe|onyesha|onyesha picha|show me|find me|get me|tafuta|nitafutie|search|look up|browse)\b/i.test(q)&&/\b(picha|photos?|images?|pictures?|habari|news|web|internet|google|bei|price)\b/i.test(q)
 || /^(?:picha|photos?|images?|pictures?)\s+(?:ya|za|of)\b/i.test(q)
 || /\b(tafuta mtandaoni|tafuta kwenye internet|search the web|look up online|habari za leo|habari gani mpya|latest news|breaking news|bei ya sasa|current price|latest update)\b/i.test(q);
}
function deepResearchIntent(text){return /^\/research\s+\S/i.test(text.trim())||/^(?:(?:naomba|tafadhali|please)\s+)?(?:fanya utafiti wa kina|utafiti wa kina|deep research|research in depth)\s+\S/i.test(text.trim())}
function contextualWebQuery(text,history){
 const q=text.trim().replace(/^\/(?:search|research)\s+/i,'');
 const generic=/^(?:(?:nipe|nionyeshe|onyesha|naomba|show me|find me)\s+)?(?:picha|photos?|images?|pictures?)(?:\s+(?:ya|za|of)\s+(?:(?:huo|huu|hiyo|hicho|the|that|this)\s+)?(?:mji|jiji|eneo|mahali|sehemu|mtu|city|town|place|person)(?:\s+(?:huo|huu|hilo|hicho))?)?[?.!]*$/i;
 if(!generic.test(q))return q;
 const ignored=/^(?:mahali|mji|jiji|eneo|sehemu|mtu|picha|ndio|ndiyo|sawa|hapana|yes|no|ok|place|city|town|person|location|where|hapo|hiyo|huo|hilo|endelea|tuendelee)[?.!]*$/i;
 for(const m of history.filter(x=>x.role==='user').slice(-6).reverse()){
   const prev=String(m.content||'').replace(/^\/search\s+/i,'').trim();
   if(!prev||prev.length>85||ignored.test(prev)||generic.test(prev)||/[@\d]{5,}|https?:|password|passcode|secret|api.?key|token|nywila|nenosiri|namba yangu|my address|anwani yangu/i.test(prev)||!/^[-\p{L}\p{N}\s'’.?,!]+$/u.test(prev))continue;
   return (q.replace(/[?.!]+$/,'')+' — '+prev).slice(0,400);
 }
 return null;
}
let webConsentOnce=false;
function webAllowed(){try{return !!session&&localStorage.getItem('wise-web-consent-'+userId())==='yes'}catch{return false}}
function webSensitive(q){return /@|https?:\/\/[^\s]+[?&](?:token|key|password)=|(?:\d[\s.-]*){7,}|\b(password|passcode|api.?key|token|nywila|nenosiri|secret|private|anwani yangu|namba yangu|my address|my account|akaunti yangu)\b/i.test(q)}
function renderWebConsent(){const on=webAllowed();$('webConsentSettingsLabel').textContent='Web search permission · '+(on?'On':'Off');$('webConsentSettings').setAttribute('aria-pressed',String(on));$('webConsentSave').textContent=on?'Turn off':'Allow future public searches'}
function openWebConsent(query){renderWebConsent();$('webConsentQuery').textContent=query||'';$('webConsentOnce').hidden=!query;$('webConsentDialog').showModal()}
$('webConsentSettings').onclick=()=>{if(session&&!busy)openWebConsent('')};
$('webConsentClose').onclick=()=>$('webConsentDialog').close();
$('webConsentSave').onclick=()=>{if(!session)return;try{const key='wise-web-consent-'+userId();if(webAllowed())localStorage.removeItem(key);else localStorage.setItem(key,'yes')}catch{status('Could not save web search preference.')}renderWebConsent();$('webConsentDialog').close()};
$('webConsentOnce').onclick=()=>{if(!session||busy)return;webConsentOnce=true;$('webConsentDialog').close();try{$('compose').requestSubmit()}finally{webConsentOnce=false}};
function agentTaskText(text,enabled,web){
 const q=text.trim();return enabled&&q&&!q.startsWith('/')?(web?'/agent-web ':'/agent ')+q:q;
}
function updateAgentComposer(){
 const p=$('prompt'),chip=$('agentModeChip');
 chip.hidden=!agentMode;
 $('agentModeLabel').textContent=searchNext?'WISE Agent · Web':'WISE Agent';
 const label=agentMode?'Ask WISE Agent':imageNext?'Describe your image…':document.body.dataset.page==='dot'?'Message Dot':'Ask WISE AI';
 p.placeholder=label;p.setAttribute('aria-label',label);
}
function setAgentMode(on){agentMode=Boolean(on);updateAgentComposer()}
$('agentModeClose').onclick=()=>{if(!busy){setAgentMode(false);setSearchNext(false);status('WISE AI · Ready');$('prompt').focus()}};
function setImageNext(on){imageNext=Boolean(on);$('chatImageToggle').setAttribute('aria-pressed',String(imageNext));$('chatImageToggle').title=imageNext?'Image generation on':'Create image';if(imageNext){setAgentMode(false);setSearchNext(false)}updateAgentComposer()}
$('chatImageToggle').onclick=()=>{if(!session||busy)return;setImageNext(!imageNext);$('prompt').focus()};
function setSearchNext(on){searchNext=Boolean(on);if(searchNext&&imageNext)setImageNext(false);$('webSearchToggle').setAttribute('aria-pressed',String(searchNext));$('webSearchToggle').title=searchNext?'Web search on for next message':'Web search';updateAgentComposer()}
$('webSearchToggle').onclick=()=>{if(!session||busy)return;if(!searchEnabled){status('Web search needs the Tavily Free plan key.');return}setSearchNext(!searchNext);$('prompt').focus()};
let bootMode=true,bootRetryTimer=null,introReady=Promise.resolve();
const authEnded=e=>e.status===401||(e.status===403&&e.message==='Owner access required');
const withSessionLock=fn=>navigator.locks?.request?navigator.locks.request('wise-session',fn):fn();
async function sessionAPI(action,body,token){const headers={'X-Wise-Session':'1','Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;const r=await fetch('/api/session/'+action,{method:'POST',headers,credentials:'same-origin',cache:'no-store',body:JSON.stringify(body||{}),signal:AbortSignal.timeout(25000)});let data={};try{data=await r.json()}catch{}if(!r.ok){const err=Error(data.error||'Connection unavailable.');err.status=r.status;throw err}if(action!=='logout'&&(!data.access_token||!data.user?.id))throw Error('Session service unavailable');return data}
function scheduleRefresh(delay){clearTimeout(expiryTimer);expiryTimer=setTimeout(()=>{if(!session)return;renewSession(true).catch(e=>{if(session){status('Connection interrupted · retrying automatically');scheduleRefresh(30000)}})},Math.max(1000,delay))}
function acceptSession(data){session={access_token:data.access_token,user:data.user,expiresAt:Date.now()+Math.max(1,Number(data.expires_in)||3600)*1000};scheduleRefresh(session.expiresAt-Date.now()-90000)}
async function renewSession(force=false){if(!force&&session&&session.expiresAt-Date.now()>90000)return session;if(refreshJob)return refreshJob;const g=generation;refreshJob=withSessionLock(async()=>{if(g!==generation)throw Error('Session changed');try{const data=await sessionAPI('refresh');if(g!==generation)throw Error('Session changed');acceptSession(data);return session}catch(e){if(g===generation&&!restoring&&authEnded(e)){clearSession('Session ended. Sign in again.')}throw e}}).finally(()=>{refreshJob=null});return refreshJob}
async function request(path,{method='GET',body,token,prefer}={}){
 if(token===undefined&&session){await renewSession();token=session?.access_token;} 
 const headers={apikey:KEY};if(token)headers.Authorization='Bearer '+token;if(body!==undefined)headers['Content-Type']='application/json';if(prefer)headers.Prefer=prefer;
 const r=await fetch(URL_BASE+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(20000)});
 const raw=await r.text();let data=null;if(raw){try{data=JSON.parse(raw)}catch{throw Error('Invalid server response')}}
 if(!r.ok){const e=Error(r.status===401?'Authentication request failed.':'Request failed ('+r.status+').');e.status=r.status;if(typeof data?.code==='string'&&/^[A-Z0-9_]{3,20}$/.test(data.code))e.code=data.code;throw e}return data
}
function table(name,query='',opts={}){
 if(name==='wise_messages'&&Array.isArray(opts.body)&&(opts.method||'GET')==='POST'){
   // PostgREST bulk inserts require identical JSON keys. model is nullable.
   opts={...opts,body:opts.body.map(row=>({...row,model:row.model??null}))};
 }
 return request('/rest/v1/'+name+(query?'?'+query:''),opts)
}
function userId(){if(!session)throw Error('Sign in first');return session.user.id}
function status(t){$('status').textContent=t}
let wiseDialogResolve=null;
function finishWiseDialog(value){const done=wiseDialogResolve;wiseDialogResolve=null;if($('wiseActionDialog').open)$('wiseActionDialog').close();$('wiseActionInput').value='';done?.(value)}
function wiseAction(message,value=null){
 if(wiseDialogResolve)finishWiseDialog(null);
 const d=$('wiseActionDialog'),input=$('wiseActionInput'),editing=value!==null;
 $('wiseActionMessage').textContent=message;$('wiseActionTitle').textContent=editing?'Enter details':'Confirm action';
 input.hidden=!editing;input.value=editing?value:'';$('wiseActionAccept').textContent=editing?'Save':'Continue';
 return new Promise(resolve=>{wiseDialogResolve=resolve;d.showModal();if(editing)input.focus()})
}
async function wiseConfirm(message){return (await wiseAction(message))===true}
function wisePrompt(message,value=''){return wiseAction(message,value)}
$('wiseActionCancel').onclick=()=>finishWiseDialog(null);
$('wiseActionAccept').onclick=()=>finishWiseDialog($('wiseActionInput').hidden?true:$('wiseActionInput').value);
$('wiseActionDialog').addEventListener('cancel',e=>{e.preventDefault();finishWiseDialog(null)});
$('wiseActionInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('wiseActionAccept').click()}});

function clearSession(message='',initial=false){stopInlineWebsitePreview();closeToolShowcase();closeWebsitePreview();closeConnectedApps(true);closeHosting(true);closeProjectBuilder(true);closeDeveloper(true);setAgentMode(false);pendingEdit=null;closeImageViewer();setImageNext(false);chatImageCache.clear();if(wiseDialogResolve)finishWiseDialog(null);webConsentOnce=false;if($('webConsentDialog').open)$('webConsentDialog').close();openrouterEnabled=false;routerOnce=false;geminiTextEnabled=false;powerOpenAIEnabled=false;powerClaudeEnabled=false;powerOpenAIModel='';powerClaudeModel='';if($('routerDialog').open)$('routerDialog').close();clearMedia();closeManage();showArchivedChats=false;showArchivedProjects=false;closeBlueprint();searchEnabled=false;setSearchNext(false);memoryRows=[];memoryOn=false;memoryBusy=false;$('memoryInput').value='';if($('memoryDialog').open)$('memoryDialog').close();clearTimeout(bootRetryTimer);bootMode=initial;if(!initial)$('wiseSplash').hidden=true;endVoiceCall();homeView=null;dotView=null;lastChatPage='home';toolSearchReset();$('toolNotice').hidden=true;closeResponseOptions();voiceConversation=false;$('voiceMode').setAttribute('aria-pressed','false');feedback.clear();stopSpeaking();closeImages();replyLanguages.clear();aiEnabled=false;stopDictation();setPage('home');generation++;session=null;clearTimeout(expiryTimer);projects=[];chats=[];messages=[];active=null;project=null;busy=false;$('sidebar').hidden=true;document.querySelector('main').hidden=true;$('ownerGate').hidden=initial;$('prompt').value='';$('search').value='';$('loginPassword').value='';$('messages').replaceChildren();$('history').replaceChildren();$('projects').replaceChildren();$('loginError').textContent=message;sidebar(false)}
const mobile=matchMedia('(max-width:700px)');
function sidebar(open){open=Boolean(session&&open&&mobile.matches);document.body.classList.toggle('open',open);if(open)showSide('home');$('shade').hidden=!open;$('menu').setAttribute('aria-expanded',String(open));$('sidebar').inert=mobile.matches&&!open;document.querySelector('main').inert=open}
mobile.addEventListener('change',()=>sidebar(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open')){sidebar(false);$('menu').focus()}});
let swipe=null;
document.addEventListener('touchstart',e=>{if(!session||!mobile.matches||e.touches.length!==1){swipe=null;return}const t=e.touches[0],open=document.body.classList.contains('open');swipe=(open||t.clientX<28)&&!e.target.closest('input,textarea,select')?{x:t.clientX,y:t.clientY,open}:null},{passive:true});
document.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
document.addEventListener('touchend',e=>{if(!swipe||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-swipe.x,dy=t.clientY-swipe.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6){if(!swipe.open&&dx>0)sidebar(true);if(swipe.open&&dx<0)sidebar(false)}swipe=null},{passive:true});
function playIntro(){const splash=$('wiseSplash');splash.hidden=false;let animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;try{if(sessionStorage.getItem('wise-intro-seen'))animate=false;sessionStorage.setItem('wise-intro-seen','1')}catch{}splash.classList.toggle('boot-static',!animate);introReady=animate?new Promise(resolve=>setTimeout(resolve,3200)):Promise.resolve()}
function bootStatus(message,retry=false){$('bootStatus').textContent=message;$('bootRetry').hidden=!retry}
function finishBoot(){clearTimeout(bootRetryTimer);bootMode=false;$('wiseSplash').hidden=true}
$('bootRetry').onclick=()=>restoreSession();

async function run(fn){if(!session||busy)return;busy=true;const g=generation;$('compose').querySelector('[type=submit]').disabled=true;try{await fn(g)}catch(e){if(g===generation){if(e.status===401){try{await renewSession(true);status('Session renewed · retry the action')}catch(err){if(session)status('Connection interrupted · retrying automatically')}}else status(e.message||'Connection error.')}}finally{if(g===generation){busy=false;$('compose').querySelector('[type=submit]').disabled=false;render();flushWebsiteWorkspace();if(voiceConversation&&!callPaused&&!speaking&&!recognition&&$('voiceCall').dataset.state==='thinking')pauseCall('Reply unavailable. Tap Continue to try again.')}}}
async function refreshLists(g){const [p,c]=await Promise.all([table('wise_projects','select=id,name,pinned,archived&order=pinned.desc,created_at.desc&limit=1000'),table('wise_chats','select=id,project_id,title,updated_at,pinned,archived&order=pinned.desc,updated_at.desc&limit=1000')]);if(g!==generation)return;projects=p;chats=c;render()}
function newChat(){if(busy)return;switchWorkspace('home',true);}
function render(){stopInlineWebsitePreview();updateGreetings();const c=chats.find(x=>x.id===active);const page=document.body.dataset.page||'home';$('retryAnswer').hidden=!(aiEnabled&&active&&messages.at(-1)?.role==='user'&&!busy);$('intro').hidden=page!=='home'||!!active;$('dotPage').hidden=page!=='dot'||!!active;$('messages').hidden=page==='more';$('messages').replaceChildren();for(const m of messages){const el=document.createElement('div');el.className='message '+(m.role==='assistant'?'assistant':'');const time=document.createElement('small');time.textContent=m.role+' · '+new Date(m.created_at).toLocaleString();el.title=time.textContent;if(m.role==='assistant'){const artifact=readLiveArtifact(m.content),projectArtifact=readProjectArtifact(m.content);if(projectArtifact){renderProjectArtifact(el,m,projectArtifact)}else if(artifact){renderLiveArtifact(el,m,artifact)}else if(isImageMessage(m)){renderChatImage(el,m)}else renderAnswer(el,m.content,m);if(!isImageMessage(m)&&typeof m.model==='string'&&m.model){const model=document.createElement('small');model.className='answer-model';model.textContent=m.model;el.append(model)}const actions=answerActions(m);el.append(actions)}else el.append(document.createTextNode(m.content.replace(/^\/(?:search|visual|image|research|agent(?:-web)?|website(?:-edit)?)\s+/i,'')));$('messages').append(el)}
 renderPendingEdit();renderOrganization();$('workspace').scrollTop=$('workspace').scrollHeight
}

function closeManage(){if($('manageDialog').open)$('manageDialog').close();$('manageActions').replaceChildren()}
$('manageClose').onclick=closeManage;
$('manageDialog').addEventListener('cancel',e=>{e.preventDefault();closeManage()});
$('chatArchiveToggle').onclick=()=>{showArchivedChats=!showArchivedChats;renderOrganization()};
$('projectArchiveToggle').onclick=()=>{showArchivedProjects=!showArchivedProjects;renderOrganization()};
function chooseProject(id){if(!session||busy)return;rememberCurrent();stopSpeaking();endVoiceCall();stopDictation();setSearchNext(false);loadView({active:null,messages:[],project:id});homeView=null;setPage('home');lastChatPage='home';render();sidebar(false)}
function openManagedChat(x){run(async g=>{const m=await table('wise_messages','select=id,role,content,model,created_at&chat_id=eq.'+encodeURIComponent(x.id)+'&order=created_at.desc&limit=500');if(g!==generation)return;rememberCurrent();endVoiceCall();stopSpeaking();loadView({active:x.id,messages:m.reverse(),project:x.project_id||null});setPage('home');lastChatPage='home';render();sidebar(false);status('Cloud workspace · Latest 500 messages')})}
function organizationRow(x,kind){const row=document.createElement('div');row.className='organization-row';const label=kind==='chat'?x.title:x.name;const main=button((x.pinned?'📌 ':'')+label,()=>kind==='chat'?openManagedChat(x):chooseProject(x.id),kind==='project'?(project===x.id?'check':'folder'):undefined);main.classList.toggle('selected-item',kind==='chat'?active===x.id:project===x.id);const more=document.createElement('button');more.type='button';more.className='organization-more';more.textContent='⋯';more.setAttribute('aria-label','Options for '+label);more.onclick=()=>openManage(x,kind);let timer=null,fired=false;main.addEventListener('pointerdown',()=>{fired=false;timer=setTimeout(()=>{fired=true;openManage(x,kind)},550)});for(const event of ['pointerup','pointercancel','pointerleave','pointermove'])main.addEventListener(event,()=>clearTimeout(timer));main.addEventListener('click',e=>{if(fired){fired=false;e.stopImmediatePropagation();e.preventDefault()}},true);main.addEventListener('contextmenu',e=>{e.preventDefault();clearTimeout(timer);openManage(x,kind)});row.append(main,more);return row}
let searchContentIds=new Set(),searchContentTimer=null;function renderOrganization(){const q=$('search').value.toLowerCase();const sorted=xs=>[...xs].sort((a,b)=>Number(b.pinned)-Number(a.pinned));$('chatArchiveToggle').textContent=showArchivedChats?'Active':'Archive';$('chatArchiveToggle').setAttribute('aria-pressed',String(showArchivedChats));$('projectArchiveToggle').textContent=showArchivedProjects?'Active projects':'Archived projects';$('projectArchiveToggle').setAttribute('aria-pressed',String(showArchivedProjects));$('history').replaceChildren(...sorted(chats.filter(x=>!isDotChat(x)&&Boolean(x.archived)===showArchivedChats&&(!project||x.project_id===project)&&(x.title.toLowerCase().includes(q)||searchContentIds.has(x.id)))).map(x=>organizationRow(x,'chat')));$('projects').replaceChildren(button('All projects',()=>chooseProject(null),project?'folder':'check'),...sorted(projects.filter(x=>Boolean(x.archived)===showArchivedProjects)).map(x=>organizationRow(x,'project')))}
function idFilter(id){return 'id=eq.'+encodeURIComponent(id)+'&user_id=eq.'+encodeURIComponent(userId())}
async function patchOrganization(kind,x,body,g){const rows=await table(kind==='chat'?'wise_chats':'wise_projects',idFilter(x.id),{method:'PATCH',prefer:'return=representation',body});if(!rows?.length)throw Error('Item not updated');if(g!==generation)return;if(kind==='chat'&&active===x.id&&'project_id'in body)project=body.project_id;await refreshLists(g);status('Saved')}
function downloadJSON(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function allChatMessages(id,g){const rows=[];for(let offset=0;;offset+=500){const page=await table('wise_messages','select=role,content,model,created_at&chat_id=eq.'+encodeURIComponent(id)+'&order=created_at.asc,id.asc&limit=500&offset='+offset);if(g!==generation)throw Error('Session changed');rows.push(...page);if(page.length<500)return rows;if(rows.length>=20000)throw Error('Chat too large for this operation')}}
function openManage(x,kind){if(!session||busy)return;closeManage();const name=kind==='chat'?x.title:x.name;$('manageTitle').textContent=name;const menu=$('manageActions');const add=(label,fn,danger=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(danger)b.className='danger-action';b.onclick=()=>{closeManage();fn()};menu.append(b)};
 add(x.pinned?'Unpin':'Pin',()=>run(g=>patchOrganization(kind,x,{pinned:!x.pinned},g)));
 add('Rename',async()=>{const name2=(await wisePrompt('New name',name))?.trim();if(name2)run(g=>patchOrganization(kind,x,kind==='chat'?{title:name2.slice(0,100)}:{name:name2.slice(0,150)},g))});
 if(kind==='chat')add('Move to project',async()=>{const choices=projects.filter(p=>!p.archived);const list=['0. No project',...choices.map((p,i)=>(i+1)+'. '+p.name)].join('\n');const value=await wisePrompt('Choose project number:\n'+list);if(value===null||!/^\d+$/.test(value.trim()))return;const n=Number(value);if(n<0||n>choices.length)return;run(g=>patchOrganization(kind,x,{project_id:n===0?null:choices[n-1].id},g))});
 add(x.archived?'Restore from archive':'Archive',()=>run(g=>patchOrganization(kind,x,{archived:!x.archived},g)));
 if(kind==='chat')add('Duplicate',()=>run(async g=>{const rows=await allChatMessages(x.id,g);const created=await table('wise_chats','',{method:'POST',prefer:'return=representation',body:{user_id:userId(),project_id:x.project_id,title:('Copy of '+name).slice(0,100)}});const id=created?.[0]?.id;if(!id)throw Error('Copy could not be created');try{for(let i=0;i<rows.length;i+=50){if(g!==generation)throw Error('Session changed');await table('wise_messages','',{method:'POST',body:rows.slice(i,i+50).map(m=>({user_id:userId(),chat_id:id,role:m.role,content:m.content,model:m.model,created_at:m.created_at}))})}}catch(e){if(g===generation)await table('wise_chats',idFilter(id),{method:'DELETE'}).catch(()=>{});throw e}if(g!==generation)return;await refreshLists(g);status('Chat duplicated')}));
 add('Export',()=>run(async g=>{const selected=kind==='chat'?[x]:chats.filter(c=>c.project_id===x.id);const data=[];for(const c of selected)data.push({title:c.title,messages:await allChatMessages(c.id,g)});if(g===generation){downloadJSON('wise-'+kind+'.json',{name,chats:data});status('Export ready')}}));
 const collect=async g=>{const selected=kind==='chat'?[x]:chats.filter(c=>c.project_id===x.id);const data=[];for(const c of selected)data.push({title:c.title,messages:await allChatMessages(c.id,g)});return data};
 const clean=m=>String(m.content||'').replace(/\n\[WISE_WEB_SOURCES\][\s\S]*$/,'').slice(0,6000);
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 add('Export Markdown',()=>run(async g=>{const data=await collect(g);if(g!==generation)return;const md=data.map(c=>'# '+c.title+'\n\n'+c.messages.map(m=>'**'+(m.role==='user'?'You':'WISE')+':**\n'+clean(m)).join('\n\n')).join('\n\n---\n\n');const url=URL.createObjectURL(new Blob([md],{type:'text/markdown'}));const a=document.createElement('a');a.href=url;a.download='wise-'+kind+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Markdown export ready')}));
 add('Export PDF',()=>run(async g=>{const data=await collect(g);if(g!==generation)return;const w=window.open('','_blank');if(!w){status('Allow pop-ups to export PDF, then try again.');return}const html='<html><head><title>WISE export · '+esc(name)+'</title><style>body{font-family:system-ui,Segoe UI,Roboto,sans-serif;max-width:760px;margin:28px auto;padding:0 18px;color:#111;line-height:1.45}h1{font-size:20px;border-bottom:2px solid #111;padding-bottom:6px}.who{font-size:12px;opacity:.65;margin:14px 0 2px}.msg{white-space:pre-wrap;font-size:13.5px;margin:0 0 8px}hr{border:none;border-top:1px solid #ccc;margin:22px 0}@media print{body{margin:10mm auto}}</style></head><body>'+data.map(c=>'<h1>'+esc(c.title)+'</h1>'+c.messages.map(m=>'<p class="who">'+(m.role==='user'?'You':'WISE')+'</p><p class="msg">'+esc(clean(m))+'</p>').join('')).join('<hr>')+'</body></html>';w.document.write(html);w.document.close();status('PDF window opened · choose Save as PDF')}));
 add('Delete',async()=>{if(!await wiseConfirm(kind==='project'?'Delete this project? Its chats will remain in All projects.':'Permanently delete this chat and its messages?'))return;run(async g=>{const rows=await table(kind==='chat'?'wise_chats':'wise_projects',idFilter(x.id),{method:'DELETE',prefer:'return=representation'});if(!rows?.length)throw Error('Item not deleted');if(g!==generation)return;if(kind==='chat'){if(homeView?.active===x.id)homeView=null;if(dotView?.active===x.id)dotView=null;if(active===x.id){active=null;messages=[]}}else{if(project===x.id)project=null;if(homeView?.project===x.id)homeView.project=null;if(dotView?.project===x.id)dotView.project=null}await refreshLists(g);status('Deleted')})},true);
 $('manageDialog').showModal()}

async function enterWorkspace(g){
 await refreshLists(g);if(g!==generation)return;
 try{const view=JSON.parse(sessionStorage.getItem('wise-view')||'null');sessionStorage.removeItem('wise-view');if(view&&view.owner===userId()){if(projects.some(p=>p.id===view.project))project=view.project;if(chats.some(c=>c.id===view.active&&!isDotChat(c))){const rows=await table('wise_messages','select=id,role,content,model,created_at&chat_id=eq.'+encodeURIComponent(view.active)+'&order=created_at.desc&limit=500');if(g!==generation)return;active=view.active;messages=rows.reverse();render()}}}catch{}
 $('ownerGate').hidden=true;$('sidebar').hidden=false;document.querySelector('main').hidden=false;sidebar(false);$('compose').querySelector('[type=submit]').disabled=false;status('Connected · checking AI engine');void refreshAIStatus(g);void finishGoogleConnector(g);void finishGoogleConnector(g,'dropbox');void finishGithubConnector(g)
}
$('loginForm').onsubmit=async e=>{e.preventDefault();if(busy||restoring)return;busy=true;const g=generation;$('loginButton').disabled=true;$('loginError').textContent='Signing in…';try{const data=await withSessionLock(()=>sessionAPI('login',{email:$('loginEmail').value.trim(),password:$('loginPassword').value}));$('loginPassword').value='';if(g!==generation)return;acceptSession(data);try{await enterWorkspace(g)}catch(e){if(g!==generation)return;if(authEnded(e))clearSession('Session ended. Sign in again.');else{bootMode=true;$('ownerGate').hidden=true;$('wiseSplash').hidden=false;$('wiseSplash').classList.add('boot-static');introReady=Promise.resolve();bootStatus('Connection interrupted. Reconnecting…',true);bootRetryTimer=setTimeout(()=>restoreSession(),8000)}}}catch(e){clearSession(e.message||'Connection failed.')}finally{busy=false;$('loginButton').disabled=false}};
$('logout').onclick=async()=>{if(restoring)return;const token=session?.access_token;clearSession('Signing out…');$('loginButton').disabled=true;try{await withSessionLock(()=>sessionAPI('logout',{},token));$('loginError').textContent='Signed out.';try{sessionStorage.removeItem('wise-view')}catch{}}catch{$('loginError').textContent='Sign-out could not be confirmed. Reconnect and try again.'}finally{$('loginButton').disabled=false}};
async function restoreSession(){if(restoring||!bootMode)return;restoring=true;clearTimeout(bootRetryTimer);const g=generation;$('ownerGate').hidden=true;$('loginButton').disabled=true;bootStatus('');try{await renewSession(!session);if(g!==generation)return;await enterWorkspace(g);await introReady;if(g===generation)finishBoot()}catch(e){if(g===generation){await introReady;if(g!==generation)return;if(authEnded(e)){clearSession('');}else{bootStatus('Connection interrupted. Reconnecting…',true);bootRetryTimer=setTimeout(()=>restoreSession(),8000)}}}finally{restoring=false;$('loginButton').disabled=false}}
$('compose').onsubmit=e=>{e.preventDefault();closeAttachmentMenu();if(streamCancel){const c=streamCancel;streamCancel=null;try{c.abort()}catch{}status('Generation stopped');return}if(!session||busy)return;if(pendingEdit?.result&&pendingEdit.saveFailed){status('Retry save or dismiss the previous image preview first.');return}if(pendingMedia?.loading){status('Reading image · try Send once image is ready.');return}pendingEdit=null;stopDictation();let text=$('prompt').value.trim();if(agentMode&&pendingMedia){status('Close WISE Agent to analyze or edit an attachment.');return}if(pendingMedia&&pendingMedia.kind==='image'&&(editIntent(text)||followImageEdit(text)||photoAdjustmentIntent(text)||(imageNext&&text))){if(text.length>2048){status('Edit request too long');return}const selected=pendingMedia;if(!selected.src){status('Image data unavailable. Attach the photo again.');return}submitImageEdit(selected.src,text,selected.name);return}if(pendingMedia){if(text.length>4000){status('Attachment question exceeds 4,000 characters.');return}submitMedia(text||'Chambua file hii kulingana na kilichomo.');return}if(!text)return;const connectIntent=/^(?:(?:tafadhali|naomba|please)\s+)?(?:nihusishe|niunganishe|unganisha|unganisheni|link(?:eni)?|connect(?:eni)?)\b/i.test(text)&&/(?:\bapps?\b|programu|akaunti|account|oauth|gmail|drive|calendar|dropbox|github|muunganiko|connection)/i.test(text);if(connectIntent){$('prompt').value='';status('');openConnectedApps();return}const market=(!agentMode&&!imageNext&&!searchNext&&!voiceConversation)?marketPrompt(text):null;if(market){text=market;setSearchNext(false);setImageNext(false)}const directMemory=/^(?:(?:tafadhali|naomba|please)\s+)?(?:\/remember\s+|(?:kumbuka|hifadhi|weka)\s+(?:kwenye\s+kumbukumbu\s+)?(?:kwamba|kuwa)\s+|remember\s+that\s+|save to memory\s*:|huna kumbukumbu[?.!\s]*$|una kumbukumbu[?.!\s]*$|memory status[?.!\s]*$)/i.test(text);if(directMemory||market){setImageNext(false);setSearchNext(false)}else text=agentTaskText(text,agentMode,searchNext);const agentTask=/^\/agent(?:-web)?\b/i.test(text),agentWeb=/^\/agent-web\b/i.test(text);if(agentTask){const task=text.replace(/^\/agent(?:-web)?\s*/i,'').trim();if(!task||task.length>(agentWeb?400:2000)){status('Enter an agent task (max '+(agentWeb?400:2000)+' characters).');return}setImageNext(false);if(!agentWeb)setSearchNext(false)}const latest=messages.at(-1),website=!directMemory&&!agentTask&&!imageNext&&!searchNext?websiteRequest(text,Boolean(readLiveArtifact(latest?.content))):null;if(website){if(website.replace(/^\/website(?:-edit)?\s+/i,'').length>3000){status('Website request exceeds 3,000 characters.');return}text=website;setImageNext(false);setSearchNext(false)}const explicit=explicitImageEdit(text),lastImage=isImageMessage(latest)?latest:explicit?[...messages].reverse().find(isImageMessage):null;if(!directMemory&&lastImage&&(editIntent(text)||followImageEdit(text)||photoAdjustmentIntent(text))&&!searchNext&&(!imageNext||explicit)&&(!/^\//.test(text)||/^\/edit\s/i.test(text))&&(!imageCreationIntent(text)||explicit)){const g=generation,chat=active;readChatImage(imageStorageKey(lastImage.id)).then(b=>{if(g!==generation||chat!==active||busy)return;if(!b){status('Original image unavailable on this device');return}submitImageEdit(imageSrc(b),text)}).catch(()=>status('Original image unavailable on this device'));return}if(/^\/edit\b/i.test(text)){status('Attach a photo or open an earlier image to edit.');return}const openrouterManual=/^\/openrouter(?:\s|$)/i.test(text);if(openrouterManual){if(!text.replace(/^\/openrouter\b/i,'').trim()){status('Enter a question after /openrouter.');return}if(!routerAllowed()&&!routerOnce){openRouterDialog(true);return;}setSearchNext(false)}const powerCmd=text.match(/^\/(gpt|claude)(?:\s+([\s\S]+))?$/i);const powerManual=!!powerCmd;if(powerManual){const powerWhich=powerCmd[1].toLowerCase();if(!powerCmd[2]?.trim()){status('Enter a question after /'+powerWhich+'.');return}const powerPaid=powerWhich==='gpt'?powerOpenAIEnabled:powerClaudeEnabled;if(powerPaid&&!powerAllowed(powerWhich)&&!routerOnce){openRouterDialog(true);return}setSearchNext(false);setImageNext(false)}const imagePrompt=!market&&!directMemory&&!website&&!agentTask&&!openrouterManual&&!powerManual&&!/^\/project\b/i.test(text)&&!/\bfull[-\s]*stack\b/i.test(text)&&!deepResearchIntent(text)&&!/^\/(?:search|research)\b/i.test(text)?(imageNext?text.replace(/^\/image\s+/i,''):imageCreationIntent(text)):null;if(imagePrompt){if(imagePrompt.length>2048){status('Image description exceeds 2048 characters.');return}text='/image '+imagePrompt;setSearchNext(false);setImageNext(false)}const deep=deepResearchIntent(text),autoSearch=!market&&!directMemory&&!website&&!imagePrompt&&!openrouterManual&&!powerManual&&(agentWeb||(!agentTask&&(deep||webIntent(text))));if(!market&&!website&&!imagePrompt&&!openrouterManual&&!powerManual&&(searchNext||autoSearch)){if(!searchEnabled){status('Web search is not ready. Check the connection or Tavily settings.');return}const query=agentWeb?text.replace(/^\/agent-web\s+/i,'').trim():contextualWebQuery(text,messages);if(!query){status('Taja jina la eneo au kitu unachotaka picha yake. / Specify the subject of the image.');return}if(query.length>400){status('Web search: enter a short public query (max 400 characters).');return}if(!webConsentOnce&&(!webAllowed()||webSensitive(query))){openWebConsent(query);return;}text=(agentWeb?'/agent-web ':deep?'/research ':'/search ')+query;}else if(!directMemory&&!website&&!imagePrompt&&!openrouterManual&&!agentTask&&!voiceConversation&&searchEnabled&&webAllowed()&&!webSensitive(text)&&!text.startsWith('/')&&visualCuriosity(text)){text='/visual '+text;}run(async g=>{let id=active;const uid=userId();if(!id){const result=await table('wise_chats','',{method:'POST',prefer:'return=representation',body:{user_id:uid,project_id:document.body.dataset.page==='dot'?null:project,title:document.body.dataset.page==='dot'?DOT_TITLE:text.slice(0,100)}});if(g!==generation)return;id=result[0].id;active=id;chats.unshift(result[0]);}
 const result=await table('wise_messages','',{method:'POST',prefer:'return=representation',body:{user_id:uid,chat_id:id,role:'user',content:text}});if(g!==generation)return;messages.push(result[0]);setSearchNext(false);$('prompt').value='';resizeComposer();render();status('Saved to cloud');const updatedAt=new Date().toISOString();const entry=chats.find(c=>c.id===id);if(entry)entry.updated_at=updatedAt;await Promise.all([table('wise_chats','id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{updated_at:updatedAt}}).catch(()=>{}),generateReply(g,id)]);if(g===generation)renderOrganization()})};
$('newChat').onclick=$('topNew').onclick=newChat;$('menu').onclick=()=>sidebar(true);$('close').onclick=$('shade').onclick=()=>sidebar(false);$('sidebar').addEventListener('click',e=>{if(mobile.matches&&document.body.classList.contains('open')&&!e.target.closest('button,input,label,a,textarea,select,[role=button]')&&(e.target.closest('.side-scroll')||e.target===$('sidebar')))sidebar(false)});$('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;setThemeIcon(next);try{localStorage.setItem('wise-ui-theme',next)}catch{}};let modelPref=['auto','qwen','gpt','fast','gemma'][Math.max(0,['auto','qwen','gpt','fast','gemma'].indexOf(localStorage.getItem('wise-model-pref')||'auto'))]||'auto';
 const modelPrefLabel=()=>modelPref==='auto'?'Model · Auto':({qwen:'Model · Qwen',gpt:'Model · GPT-OSS',fast:'Model · Fast',gemma:'Model · Gemma'})[modelPref];
 const syncModelPref=()=>{$('modelPref').textContent=modelPrefLabel();$('modelPref').setAttribute('aria-pressed',String(modelPref!=='auto'))};
 syncModelPref();
 $('modelPref').onclick=()=>{const cycle=['auto','qwen','gpt','fast','gemma'];modelPref=cycle[(cycle.indexOf(modelPref)+1)%cycle.length];try{localStorage.setItem('wise-model-pref',modelPref)}catch{}syncModelPref();status(modelPrefLabel())};
 $('search').oninput=()=>{render();clearTimeout(searchContentTimer);const q=$('search').value.trim().replace(/[%_]/g,'');if(q.length<2){searchContentIds=new Set();render();return}searchContentTimer=setTimeout(()=>{if(!session)return;const g=generation;table('wise_messages','select=chat_id&user_id=eq.'+encodeURIComponent(userId())+'&content=ilike.*'+encodeURIComponent(q)+'*&limit=30').then(rows=>{if(generation!==g)return;searchContentIds=new Set((rows||[]).map(r=>r.chat_id));render()}).catch(()=>{})},450)};
$('newProject').onclick=async()=>{const name=(await wisePrompt('Project name'))?.trim();if(!name)return;run(async g=>{const p=await table('wise_projects','',{method:'POST',prefer:'return=representation',body:{user_id:userId(),name:name.slice(0,150)}});if(g!==generation)return;setAgentMode(false);project=p[0].id;active=null;messages=[];homeView=null;setPage('home');lastChatPage='home';await refreshLists(g);sidebar(false)})};

let memoryRows=[],memoryBusy=false,memoryOn=false;
const holidays={'01-01':'Heri ya Mwaka Mpya!','01-12':'Heri ya Mapinduzi ya Zanzibar!','04-07':'Heri ya Siku ya Karume!','04-26':'Heri ya Siku ya Muungano!','05-01':'Heri ya Siku ya Wafanyakazi!','07-07':'Heri ya Saba Saba!','08-08':'Heri ya Nane Nane!','10-14':'Heri ya Siku ya Mwalimu Nyerere!','12-09':'Heri ya Sikukuu ya Uhuru!','12-25':'Heri ya Krismasi!','12-26':'Heri ya Boxing Day!'};
function easterDate(year){const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);return new Date(Date.UTC(year,Math.floor((h+l-7*m+114)/31)-1,(h+l-7*m+114)%31+1))}
function greetingAt(date=new Date()){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Dar_es_Salaam',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));const fixed=holidays[p.month+'-'+p.day];if(fixed)return fixed;const days=Math.round((Date.UTC(+p.year,+p.month-1,+p.day)-easterDate(+p.year).getTime())/86400000);if(days===-2)return 'Ijumaa Kuu yenye amani!';if(days===0||days===1)return 'Heri ya Pasaka!';const hour=+p.hour;return hour>=5&&hour<12?'Habari za asubuhi!':hour>=12&&hour<17?'Habari za mchana!':hour>=17&&hour<21?'Habari za jioni!':'Habari za usiku!'}
function greetingStyle(t){if(t==='Habari za asubuhi!')return ['☀️','morning'];if(t==='Habari za mchana!')return ['🌤️','day'];if(t==='Habari za jioni!')return ['🌇','evening'];if(t==='Habari za usiku!')return ['🌙','night'];if(t.includes('Krismasi'))return ['🎄','holiday'];if(t.includes('Uhuru')||t.includes('Muungano')||t.includes('Mapinduzi'))return ['🇹🇿','holiday'];if(t.includes('Ijumaa Kuu'))return ['🕊️','holiday'];return ['✨','holiday']}
function updateGreetings(){const t=greetingAt(),[emoji,tone]=greetingStyle(t);for(const id of ['homeGreeting','dotGreeting']){const el=$(id);if(el.dataset.greeting===t)continue;el.dataset.greeting=t;el.dataset.tone=tone;const symbol=document.createElement('span');symbol.className='greeting-emoji';symbol.setAttribute('aria-hidden','true');symbol.textContent=emoji;const label=document.createElement('span');label.className='greeting-text';label.textContent=t;el.replaceChildren(symbol,label)}}
function memoryRender(){ $('memoryToggle').checked=memoryOn;$('memoryToggle').disabled=memoryBusy;$('memoryAdd').disabled=memoryBusy;$('memoryItems').replaceChildren();for(const m of memoryRows){const row=document.createElement('div');row.className='memory-item';const content=document.createElement('p');content.textContent=m.content;const controls=document.createElement('div');const edit=button('Edit',()=>editMemory(m),'edit');const del=button('Delete',()=>deleteMemory(m));edit.disabled=del.disabled=memoryBusy;controls.append(edit,del);row.append(content,controls);$('memoryItems').append(row)}if(!memoryRows.length){const p=document.createElement('p');p.textContent='No saved memories yet.';$('memoryItems').append(p)}}
async function memoryTask(fn){if(!session||memoryBusy)return;const g=generation;memoryBusy=true;memoryRender();$('memoryStatus').textContent='';try{await fn(g);if(g!==generation)return;const [prefs,rows]=await Promise.all([table('wise_preferences','select=memory_enabled&user_id=eq.'+encodeURIComponent(userId())+'&limit=1'),table('wise_memory','select=id,content,created_at&user_id=eq.'+encodeURIComponent(userId())+'&order=created_at.desc&limit=100')]);if(g!==generation)return;memoryOn=prefs[0]?.memory_enabled===true;memoryRows=rows;$('memoryStatus').textContent='Saved memories are private. Up to 100 recent entries are shown.'}catch(e){if(g===generation)$('memoryStatus').textContent=e.message||'Memory service unavailable'}finally{if(g===generation){memoryBusy=false;memoryRender()}}}
async function editMemory(m){const value=await wisePrompt('Edit memory',m.content);if(value===null||!value.trim()||value.trim().length>1000)return;memoryTask(()=>table('wise_memory','id=eq.'+encodeURIComponent(m.id)+'&user_id=eq.'+encodeURIComponent(userId()),{method:'PATCH',body:{content:value.trim()}}))}
async function deleteMemory(m){if(!await wiseConfirm('Delete this saved memory?'))return;memoryTask(()=>table('wise_memory','id=eq.'+encodeURIComponent(m.id)+'&user_id=eq.'+encodeURIComponent(userId()),{method:'DELETE'}))}
$('memoryToggle').onchange=async()=>{const enabled=$('memoryToggle').checked;if(enabled&&!await wiseConfirm('Enable Smart Memory? Relevant saved memories and, on explicit recall requests, related recent messages may be used by the existing AI model. Say “Kumbuka kwamba…” to save a non-secret fact. Never save secrets.')){memoryRender();return}memoryTask(()=>table('wise_preferences','on_conflict=user_id',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:{user_id:userId(),memory_enabled:enabled}}))};
$('memoryAdd').onclick=()=>{const content=$('memoryInput').value.trim();if(!content||content.length>1000)return;memoryTask(async()=>{await table('wise_memory','',{method:'POST',body:{user_id:userId(),content}});$('memoryInput').value=''})};
function closeBlueprint(){blueprintEpoch++;const dialog=$('blueprintDialog');if(dialog.open)dialog.close();$('blueprintContent').replaceChildren();$('blueprintStatus').textContent=''}
$('blueprintClose').onclick=closeBlueprint;
$('blueprintDialog').addEventListener('cancel',e=>{e.preventDefault();closeBlueprint()});
$('blueprintDialog').addEventListener('close',()=>{if(!$('blueprintDialog').open){blueprintEpoch++;$('blueprintContent').replaceChildren();$('blueprintStatus').textContent=''}});
$('ownerBlueprint').onclick=async()=>{if(!session||busy||$('blueprintDialog').open)return;sidebar(false);const g=generation,epoch=++blueprintEpoch;const dialog=$('blueprintDialog');$('blueprintContent').replaceChildren();$('blueprintStatus').textContent='Loading private blueprint…';dialog.showModal();try{const rows=await table('wise_blueprints','select=title,content,updated_at&slug=eq.founder-roadmap&limit=1');if(g!==generation||epoch!==blueprintEpoch||!dialog.open||!session)return;if(!rows?.length){$('blueprintStatus').textContent='No private blueprint available.';return}const data=rows[0];const title=document.createElement('h3');title.textContent=data.title;const content=document.createElement('div');content.className='blueprint-text';content.textContent=data.content;$('blueprintContent').append(title,content);$('blueprintStatus').textContent=''}catch(e){if(g===generation&&epoch===blueprintEpoch&&dialog.open)$('blueprintStatus').textContent='Unable to load private blueprint. Please reopen.'}};
$('memoryClose').onclick=()=>$('memoryDialog').close();
$('memory').onclick=()=>{if(!session||busy)return;sidebar(false);$('memoryDialog').showModal();memoryTask(async()=>{})};
$('export').onclick=()=>run(async g=>{const result={version:1,exported_at:new Date().toISOString()};for(const name of ['wise_projects','wise_chats','wise_messages','wise_memory','wise_preferences']){result[name]=[];for(let offset=0;;offset+=500){const page=await table(name,'select=*&order='+ (name==='wise_preferences'?'user_id':'id') +'&limit=500&offset='+offset);if(g!==generation)return;result[name].push(...page);if(page.length<500)break;}}if(g!==generation)return;const url=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='wise-cloud-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Backup exported · Keep the plaintext file private')});

function clearMedia(keepInputs=false){mediaEpoch++;pendingMedia=null;const preview=$('mediaPreview');preview.hidden=true;preview.removeAttribute('src');if(mediaPreviewURL){if(mediaPreviewURL.startsWith('blob:'))URL.revokeObjectURL(mediaPreviewURL);mediaPreviewURL=null}$('mediaChip').hidden=true;$('mediaName').textContent='';$('mediaHint').textContent='Ready to attach';if(!keepInputs)for(const id of ['cameraInput','photoInput','attachment'])$(id).value='';closeAttachmentMenu()}
$('mediaPreview').addEventListener('error',()=>{$('mediaPreview').hidden=true});
$('mediaPreview').onclick=()=>{if(session&&!busy&&pendingMedia?.kind==='image'&&pendingMedia.src)showImageViewer(pendingMedia.src,{model:'WISE Original',content:'Original image'})};
function mediaType(file){const ext=file.name.split('.').pop().toLowerCase();if(/^(jpg|jpeg|png|webp|bmp)$/.test(ext)||/^image\/(?:jpeg|png|webp|bmp|x-ms-bmp)$/i.test(file.type||''))return 'image';if(/^(mp4|webm|mov)$/.test(ext))return 'video';if(/^(pdf|docx|xlsx|odt|ods)$/.test(ext))return 'document';if(/^(txt|csv|js|ts|py|md|json|sql|html|css)$/.test(ext))return 'text';return null}
function waitMedia(el,event,action){return new Promise((resolve,reject)=>{let timer;const clean=()=>{clearTimeout(timer);el.removeEventListener(event,ok);el.removeEventListener('error',bad)};const ok=()=>{clean();resolve()};const bad=()=>{clean();reject(Error('File cannot be decoded'))};el.addEventListener(event,ok,{once:true});el.addEventListener('error',bad,{once:true});timer=setTimeout(bad,12000);try{action()}catch{bad()}})}
function jpegFrame(el,w,h,max){if(!w||!h)throw Error('Invalid image size');const scale=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));const ctx=c.getContext('2d');if(!ctx)throw Error('Image conversion unavailable');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(el,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',.85);if(data.length>900000)data=c.toDataURL('image/jpeg',.55);if(data.length>900000)throw Error('Image frame too large');return data}
function fileData(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(Error('Cannot read file'));reader.readAsDataURL(file)})}
async function prepareMedia(file,kind){
 const name=file.name.slice(0,180);
 if(kind==='text'){const text=await file.text();if(text.length>24000)throw Error('Text exceeds 24,000 characters');return {kind,name,text}}
 if(kind==='document')return {kind,name,base64:await fileData(file)};
 const url=URL.createObjectURL(file);
 if(kind==='image'){const img=new Image();try{await waitMedia(img,'load',()=>{img.src=url});if(img.naturalWidth*img.naturalHeight>30000000)throw Error('Image dimensions too large');return {kind,name,frames:[{data:jpegFrame(img,img.naturalWidth,img.naturalHeight,1280)}]}}finally{img.removeAttribute('src');URL.revokeObjectURL(url)}}
 const video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';
 try{await waitMedia(video,'loadedmetadata',()=>{video.src=url});if(!Number.isFinite(video.duration)||video.duration<=0||video.duration>300)throw Error('Video must be 5 minutes or shorter');
 const frames=[],count=6;for(let i=0;i<count;i++){const time=video.duration*(i+.5)/count;await waitMedia(video,'seeked',()=>{video.currentTime=time});if(video.readyState<2)await waitMedia(video,'loadeddata',()=>{});frames.push({time:video.currentTime,data:jpegFrame(video,video.videoWidth,video.videoHeight,768)})}return {kind,name,frames};
 }finally{video.pause();video.removeAttribute('src');video.load();URL.revokeObjectURL(url)}
}
function closeAttachmentMenu(){
 $('attachmentMenu').hidden=true;$('attach').setAttribute('aria-expanded','false');
}
function toggleAttachmentMenu(){
 if(!session||busy)return;
 if(!$('attachmentMenu').hidden){closeAttachmentMenu();return}
 $('attachmentMenu').hidden=false;$('attach').setAttribute('aria-expanded','true');
}
function openAttachmentInput(id){
 if(!session||busy)return;closeAttachmentMenu();
 const input=$(id);if(pendingMedia?.loading){status('Reading current photo · remove it first to select another.');return}input.value='';input.click();
}
$('attach').onclick=toggleAttachmentMenu;
$('attachCamera').onclick=()=>openAttachmentInput('cameraInput');
$('attachPhotos').onclick=()=>openAttachmentInput('photoInput');
$('attachFiles').onclick=()=>openAttachmentInput('attachment');
document.addEventListener('pointerdown',e=>{if(!$('attachmentMenu').hidden&&!$('attachmentMenu').contains(e.target)&&!$('attach').contains(e.target))closeAttachmentMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('attachmentMenu').hidden){e.preventDefault();closeAttachmentMenu();$('attach').focus()}});

$('removeMedia').onclick=()=>{if(!busy){pendingEdit=null;clearMedia();render()}};
function cachedImageMime(base64){
 if(base64.startsWith('/9j/'))return 'image/jpeg';
 if(base64.startsWith('iVBORw0KGgo'))return 'image/png';
 if(base64.startsWith('UklGR'))return 'image/webp';
 if(base64.startsWith('Qk'))return 'image/bmp';
 return null;
}
function imageReadError(code,message){const e=Error(message);e.code=code;return e}
function validateImageBytes(base64){
 const mime=cachedImageMime(base64);
 if(!mime||!base64||base64.length>16000000||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64))throw imageReadError('FORMAT','Unsupported or damaged image. Choose a JPG, PNG, WEBP or BMP.');
 return 'data:'+mime+';base64,'+base64;
}
function bufferImageURL(buffer){
 const bytes=new Uint8Array(buffer);if(!bytes.length||bytes.length>12000000)throw imageReadError('FORMAT','Image is empty or exceeds 12 MB.');
 let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));
 return validateImageBytes(btoa(binary));
}
async function imageReadDeadline(action,ms){
 let timer;try{return await Promise.race([action(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(imageReadError('READ_TIMEOUT','Image reading timed out.')),ms)})])}finally{clearTimeout(timer)}
}
function readSelectedImage(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();let done=false,timer;
  const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);reader.onload=reader.onerror=reader.onabort=null;if(error)reject(error);else resolve(value)};
  reader.onload=()=>{try{const data=typeof reader.result==='string'?reader.result:'',comma=data.indexOf(',');finish(null,validateImageBytes(comma>=0?data.slice(comma+1):''))}catch(e){finish(e)}};
  reader.onerror=()=>finish(imageReadError('READ_DENIED','FileReader could not access the photo.'));
  reader.onabort=()=>finish(imageReadError('READ_DENIED','Image reading cancelled.'));
  timer=setTimeout(()=>{finish(imageReadError('READ_TIMEOUT','Image reading timed out.'));try{reader.abort()}catch{}},8000);
  try{reader.readAsDataURL(file)}catch{finish(imageReadError('READ_DENIED','Image could not be opened.'))}
 });
}
async function cacheSelectedImage(file){
 let src=null,formatError=null;
 // Copy the selected bytes while the browser's file selection is still valid.
 if(typeof file.arrayBuffer==='function'){
  try{src=bufferImageURL(await imageReadDeadline(()=>file.arrayBuffer(),8000))}catch(e){if(e.code==='FORMAT')formatError=e}
 }
 if(!src&&!formatError){try{src=await readSelectedImage(file)}catch(e){if(e.code==='FORMAT')formatError=e}}
 if(!src){
  // Some mobile providers allow image decoding even if direct byte reads fail.
  let url,bitmap;
  try{
   url=URL.createObjectURL(file);
   const img=new Image();let decoded;
   try{await waitMedia(img,'load',()=>{img.src=url});decoded=img}catch(e){
    if(typeof createImageBitmap!=='function')throw e;
    // Close any bitmap that arrives after the timeout.
    let expired=false;
    try{bitmap=await imageReadDeadline(()=>createImageBitmap(file).then(b=>{if(expired){b.close();throw Error('Decode expired')}return b}),8000)}catch(err){expired=true;throw err}
    decoded=bitmap;
   }
   const w=decoded.naturalWidth||decoded.width,h=decoded.naturalHeight||decoded.height;
   if(!w||!h||w*h>30000000)throw imageReadError('SIZE','Invalid image dimensions or image too large.');
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
   ctx.drawImage(decoded,0,0,w,h);src=canvas.toDataURL('image/png');
   if(src.length>16000022||!src.startsWith('data:image/png;base64,'))throw imageReadError('SIZE','Decoded image exceeds the local size limit. Choose a smaller photo.');
  }catch(e){
   if(e.code==='SIZE')throw e;
   if(formatError)throw formatError;
   throw imageReadError('READ_DENIED','Cannot access photo from this picker. Try + → Files, then choose a photo saved on your device. If needed open WISE AI in Chrome.');
  }finally{if(bitmap)bitmap.close();if(url)URL.revokeObjectURL(url)}
 }
 const img=new Image();
 try{await waitMedia(img,'load',()=>{img.src=src})}catch{throw imageReadError('DECODE','Photo bytes were read but the image could not be decoded. Choose another JPG or PNG.')}
 if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>30000000)throw imageReadError('SIZE','Invalid image dimensions or image too large.');
 return src;
}
async function handleAttachmentSelection(e){
 closeAttachmentMenu();const input=e.target,file=input.files?.[0];if(!file||!session||busy)return;
 const kind=mediaType(file);if(!kind){status('Unsupported file. Export design as PNG, JPG or PDF.');input.value='';return}
 const limit=kind==='video'?40000000:kind==='image'?12000000:kind==='document'?2000000:100000;
 if(file.size>limit){status('File exceeds '+Math.round(limit/1000000*100)/100+' MB.');input.value='';return}
 // Android content providers may revoke access if their input is cleared before the bytes are copied.
 clearMedia(true);const selected={file,kind,name:file.name,src:null,loading:kind==='image'},epoch=mediaEpoch,g=generation;pendingMedia=selected;
 $('mediaName').textContent=file.name;$('mediaName').title=file.name;$('mediaChip').hidden=false;setSearchNext(false);
 if(kind!=='image'){$('mediaHint').textContent='File ready · ask a question';$('prompt').focus();return}
 $('mediaHint').textContent='Reading image…';status('Reading image…');
 try{
  const src=await cacheSelectedImage(file);
  if(g!==generation||epoch!==mediaEpoch||pendingMedia!==selected)return;
  selected.src=src;selected.loading=false;selected.file=null;mediaPreviewURL=src;
  // The independent data URL now owns the bytes; it no longer depends on the picker.
  for(const id of ['cameraInput','photoInput','attachment'])$(id).value='';
  $('mediaPreview').src=src;$('mediaPreview').hidden=false;$('mediaHint').textContent='Image ready · describe what to change';status('Image ready');
 }catch(e){
  if(g!==generation||epoch!==mediaEpoch||pendingMedia!==selected)return;
  clearMedia();status(e.message||'Cannot read selected image. Try + → Files.');
 }
}
for(const id of ['cameraInput','photoInput','attachment'])$(id).onchange=handleAttachmentSelection;
async function prepareCachedImage(selected){
 if(!selected.src||selected.loading)throw Error('Image not ready. Attach again if needed.');
 const img=new Image();await waitMedia(img,'load',()=>{img.src=selected.src});
 return {kind:'image',name:selected.name.slice(0,180),frames:[{data:jpegFrame(img,img.naturalWidth,img.naturalHeight,1280)}]};
}
async function submitMedia(question){
 if(!session||busy||!pendingMedia)return;const selected=pendingMedia,g0=generation,epoch=mediaEpoch;
 if(selected.file&&selected.file.size>6200000){status('File exceeds 6.2 MB. Compress or split it first.');return}
 if(!await wiseConfirm('Analyze this file with WISE AI? Selected images, video frames or document text will be processed by Cloudflare. Original files are not saved in chat.'))return;
 run(async g=>{if(g!==g0||epoch!==mediaEpoch||pendingMedia!==selected)return;status('Reading file…');const media=selected.kind==='image'?await prepareCachedImage(selected):await prepareMedia(selected.file,selected.kind);if(g!==generation||epoch!==mediaEpoch)return;status('Analyzing attachment…');$('thinking').hidden=false;try{
 const data=await aiAPI('analyze',{media,question});if(g!==generation||epoch!==mediaEpoch)return;if(typeof data.answer!=='string'||!data.answer.trim())throw Error('No attachment answer');
 let id=active,uid=userId();if(!id){const rows=await table('wise_chats','',{method:'POST',prefer:'return=representation',body:{user_id:uid,project_id:document.body.dataset.page==='dot'?null:project,title:document.body.dataset.page==='dot'?DOT_TITLE:question.slice(0,100)}});if(g!==generation)return;id=rows[0].id;active=id;chats.unshift(rows[0])}
 const marker='[Attachment analyzed: '+selected.name.slice(0,180)+'; original not saved'+(selected.kind==='video'?'; sampled frames only, no audio':'')+']';
 const saved=await table('wise_messages','',{method:'POST',prefer:'return=representation',body:[{user_id:uid,chat_id:id,role:'user',content:question+'\n'+marker},{user_id:uid,chat_id:id,role:'assistant',content:data.answer,model:data.model||'Gemma 4'}]});if(g!==generation)return;if(!Array.isArray(saved)||saved.length!==2)throw Error('Could not save analysis');const userRow=saved.find(x=>x.role==='user'),reply=saved.find(x=>x.role==='assistant');messages.push(userRow,reply);clearMedia();$('prompt').value='';resizeComposer();render();status('WISE AI · '+data.model);
 await table('wise_chats','id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{updated_at:new Date().toISOString()}}).catch(()=>{});
 }finally{$('thinking').hidden=true}});
}

const modules=[['WISE Agent','chat'],['Images','image'],['Videos','video'],['Developer Workspace','code'],['Project Builder','folder'],['WISE Hosting','globe'],['Deep Research','globe'],['Game Studio','game'],['Cyber Lab','shield'],['WISE Connect','link'],['Social Manager','share'],['WISE Academy','book'],['Connected Apps','apps']];for(const [n,i] of modules)$('modules').append(button(n,()=>{sidebar(false);if(n==='Images'){openImages();return}if(n==='Developer Workspace'){openDeveloper();return}if(n==='Project Builder'){openProjectBuilder();return}if(n==='WISE Hosting'){openHosting();return}if(n==='WISE Agent'){openWiseAgent();return}if(n==='Deep Research'){openDeepResearch();return}if(n==='Connected Apps'){openConnectedApps();return}if(n==='Videos'){openVideos();return}if(n==='Scheduled'){openScheduled();return}if(n==='Game Studio'){openGameStudio();return}if(n==='Cyber Lab'){openCyberLab();return}if(n==='WISE Connect'){openWISEConnect();return}if(n==='Social Manager'){openSocial();return}if(n==='WISE Academy'){openAcademy();return}openTool(n)},i));
try{const theme=localStorage.getItem('wise-ui-theme');if(theme==='light'||theme==='dark'){document.documentElement.dataset.theme=theme;setThemeIcon(theme)}}catch{}
function resizeComposer(){const t=$('prompt');t.style.height='35px';t.style.height=Math.min(128,Math.max(35,t.scrollHeight))+'px'}$('prompt').addEventListener('input',resizeComposer);$('compose').addEventListener('submit',()=>setTimeout(resizeComposer,0));
function setThemeIcon(theme){document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#ffffff':'#000000');const label=document.createElement('span');label.textContent='Appearance · '+(theme==='light'?'Light':'Dark');$('theme').replaceChildren(iconMarkup(theme==='light'?'moon':'sun'),label)}
function showSide(page){$('sideHome').hidden=page!=='home';$('sideMorePanel').hidden=page!=='more';$('sideSettingsPanel').hidden=page!=='settings';$('sidebar').querySelector('.side-scroll').scrollTop=0}
$('sideHomeButton').onclick=()=>switchWorkspace('home');
$('sideDot').onclick=()=>switchWorkspace('dot');
$('sideMore').onclick=()=>switchWorkspace('more');
$('moreBack').onclick=$('settingsBack').onclick=()=>showSide('home');
$('settingsToggle').onclick=()=>showSide('settings');
$('searchToggle').onclick=()=>{showSide('home');const s=$('sidebarSearch');s.hidden=!s.hidden;if(!s.hidden)$('search').focus();else{$('search').value='';render()}};
async function aiAPI(action,body={},timeout=120000){await renewSession();if(!session)throw Error('Sign in required');const r=await fetch('/api/ai/'+action,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{Authorization:'Bearer '+session.access_token,'X-Wise-Session':'1','Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(timeout)});let data={};try{data=await r.json()}catch{}if(!r.ok){const e=Error(data.error||'AI service unavailable');e.status=r.status;throw e}return data}
async function refreshAIStatus(g){try{const data=await aiAPI('status');if(g!==generation)return;aiEnabled=data.enabled===true;searchEnabled=data.searchEnabled===true;openrouterEnabled=data.openrouterEnabled===true;geminiTextEnabled=data.geminiTextEnabled===true;powerOpenAIEnabled=data.powerEngines?.openai?.ready===true;powerClaudeEnabled=data.powerEngines?.anthropic?.ready===true;powerOpenAIModel=typeof data.powerEngines?.openai?.model==='string'?data.powerEngines.openai.model:'';powerClaudeModel=typeof data.powerEngines?.anthropic?.model==='string'?data.powerEngines.anthropic.model:'';githubWriteReady=data.githubWrite?.ready===true;githubWriteRepo=typeof data.githubWrite?.repo==='string'?data.githubWrite.repo:'';$('devPush').hidden=!githubWriteReady;renderRouterSetting();renderWebConsent();status(aiEnabled?'WISE AI · Ready':'AI engine ready for activation · Free plan confirmation required');$('aiNote').textContent=aiEnabled?'Verify important information.':'Private workspace · AI activation pending.';render()}catch{if(g===generation)status('Connected · AI status unavailable')}}
let streamCancel=null;
async function generateReply(g,id,retryId){if(!aiEnabled){await refreshAIStatus(g);if(!aiEnabled){status('Message saved · AI activation pending');return}}if(g!==generation||!id)return;const latest=messages.filter(m=>m.role==='user').at(-1)?.content||'',isPower=/^\/(?:gpt|claude)\s/i.test(latest),isWebsite=/^\/website(?:-edit)?\s/i.test(latest),isAgent=/^\/agent(?:-web)?\s/i.test(latest),isDeep=/^\/research\s/i.test(latest),isSearch=/^\/(?:search|visual|research|agent-web)\s/i.test(latest),isImage=Boolean(imageCreationIntent(latest)||(isImageContinue(latest)&&imageCreationIntent(messages.filter(m=>m.role==='user').at(-2)?.content||'')));const activity=/^\/market\s/i.test(latest)?'WISE Market · reading public market data…':isWebsite?'WISE Live Artifacts · building website…':isAgent?'WISE Agent · planning and executing…':isDeep?'Deep research · gathering evidence…':isImage?'Creating & checking image…':isSearch?'Searching the web…':isPower?'Premium engine · thinking…':'WISE AI is thinking…';status(activity);$('thinking').textContent=activity;if(voiceConversation)setCallState('Thinking…','thinking');$('thinking').hidden=false;const finalize=data=>{if(generation!==g)return;if(active===id&&data.message){if(data.image&&isImageMessage(data.message))void rememberChatImage(data.message.id,data.image,g);if(generation!==g)return;if(retryId){const i=messages.findIndex(m=>m.id===retryId);if(i>=0)messages[i]=data.message;else messages.push(data.message)}else messages.push(data.message);if(data.lang)replyLanguages.set(data.message.created_at,data.lang);if(isWebsite&&readLiveArtifact(data.message.content)&&!voiceConversation)pendingWebsiteWorkspace={g,chat:id,id:data.message.id};render();status('WISE AI · '+(data.model||'Ready'));if(!data.image&&!readLiveArtifact(data.message.content)&&!readProjectArtifact(data.message.content)&&(autoSpeak||voiceConversation)){stopSpeaking();readAnswer(splitWebSources(data.message.content).body,data.lang)}}else{render();status('WISE AI · Ready')}};let streamCtrl=null,streamMsg=null,lastLive=0;const dropLive=()=>{if(streamMsg){const i=messages.indexOf(streamMsg);if(i>=0)messages.splice(i,1);streamMsg=null}};try{await renewSession();if(generation!==g)return;const base={chatId:id,mode:document.body.dataset.page,voice:voiceConversation,allowOpenRouter:routerAllowed(),allowGeminiText:geminiTextAllowed(),allowWebSearch:webAllowed()===true,stream:true,preferred:modelPref==='auto'?undefined:modelPref};streamCtrl=new AbortController();streamCancel=streamCtrl;$('compose').querySelector('[type=submit]').disabled=false;const r=await fetch('/api/ai/chat',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{Authorization:'Bearer '+session.access_token,'X-Wise-Session':'1','Content-Type':'application/json'},body:JSON.stringify(retryId?{...base,retryId}:base),signal:streamCtrl.signal});if(generation!==g)return;const ctype=r.headers.get('Content-Type')||'';if(!r.ok||!ctype.includes('text/event-stream')){let data={};try{data=await r.json()}catch{}if(!r.ok){const e=Error(data.error||'AI service unavailable');e.status=r.status;throw e}finalize(data)}else{const reader=r.body.getReader(),dec=new TextDecoder();let buf='';for(;;){const {done,value}=await reader.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;while((i=buf.indexOf('\n\n'))>=0){const frame=buf.slice(0,i);buf=buf.slice(i+2);const line=frame.split('\n').find(l=>l.startsWith('data:'));if(!line)continue;let ev;try{ev=JSON.parse(line.slice(5))}catch{continue}if(typeof ev.delta==='string'){if(ev.reset){if(streamMsg)streamMsg.content=''}else{if(!streamMsg){streamMsg={id:'__stream__',role:'assistant',content:'',created_at:new Date().toISOString(),model:'WISE AI'};messages.push(streamMsg)}streamMsg.content+=ev.delta}const now=Date.now();if(now-lastLive>120){lastLive=now;if(generation===g)render()}}else if(ev.message){dropLive();finalize(ev);return}else if(ev.error){dropLive();throw Error(ev.error)}}}dropLive();throw Error('Reply connection ended before completion. Use Generate reply.')}}catch(e){dropLive();if(streamCtrl&&e&&(e.name==='AbortError'||e.name==='TimeoutError')){if(generation===g)status('Generation stopped')}else if(generation===g){status((isImage?'Image generation: ':'')+(e.message||'AI request failed'));if(voiceConversation)pauseCall(e.message||'AI request failed')}}finally{if(streamCancel===streamCtrl)streamCancel=null;streamCtrl=null;$('thinking').hidden=true;if(generation===g)render()}}
$('retryAnswer').onclick=()=>run(g=>generateReply(g,active));


const SPEAKER='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>';
const replyLanguages=new Map();let speaking=false,utterance=null,autoSpeak=false,imageBusy=false,imageGeneration=0;
try{autoSpeak=localStorage.getItem('wise-auto-speak')==='true'}catch{}
function updateSpeechSetting(){$('autoSpeak').setAttribute('aria-pressed',String(autoSpeak));$('autoSpeak').innerHTML=SPEAKER+'<span>Auto read aloud · '+(autoSpeak?'On':'Off')+'</span>'}
$('autoSpeak').onclick=()=>{autoSpeak=!autoSpeak;if(!autoSpeak)stopSpeaking();try{localStorage.setItem('wise-auto-speak',String(autoSpeak))}catch{}updateSpeechSetting()};updateSpeechSetting();
function guessSpeechLang(text){if(/[\u0600-\u06ff]/.test(text))return 'ar';if(/[\u4e00-\u9fff]/.test(text))return 'zh';if(/\b(mambo|poa|habari|karibu|yako|wako|kwa|kwenye|naomba|unaweza|sawa|nipo|wewe|hivyo|hapa|maelezo|mfano|ni|hii|yetu)\b/i.test(text))return 'sw';return 'en'}

let speechAudio=null,speechURL=null,speechAbort=null,speechEpoch=0,pendingPlayback=null;
function stopSpeaking(){speechEpoch++;speechAbort?.abort();speechAbort=null;if(window.speechSynthesis)window.speechSynthesis.cancel();if(speechAudio){speechAudio.pause();speechAudio.removeAttribute('src');speechAudio=null}if(speechURL){URL.revokeObjectURL(speechURL);speechURL=null}speaking=false;utterance=null;pendingPlayback=null;$('callPlay').hidden=true}
function speechFailed(message){stopSpeaking();status(message);if(voiceConversation)pauseCall(message)}
function speechFinished(epoch){if(epoch!==speechEpoch)return;stopSpeaking();if(voiceConversation&&!callPaused){setCallState('Listening…','listening');scheduleListen()}}
async function playCloudAudio(audio,epoch){if(epoch!==speechEpoch)return;try{await audio.play();$('callPlay').hidden=true;pendingPlayback=null}catch{pendingPlayback=()=>playCloudAudio(audio,epoch);if(voiceConversation){setCallState('Tap Play reply','paused');$('callPlay').hidden=false}else{stopSpeaking();status('Playback blocked. Tap the speaker again.')}}}
async function readAnswer(text,lang){text=splitWebSources(text).body;if(!session)return;if(speaking){stopSpeaking();if(voiceConversation)pauseCall('Playback paused');return}lang=(lang||guessSpeechLang(text)).toLowerCase();const base=lang.split('-')[0]==='swa'?'sw':lang.split('-')[0];const clean=text.replace(/[*#]/g,'').trim();if(!clean)return;const epoch=++speechEpoch;const g=generation;speaking=true;if(voiceConversation){setCallState('Speaking…','speaking');$('callTranscript').textContent=clean}
 let cloudError='';if(base==='en'||base==='es'||base==='sw'){try{await renewSession();if(epoch!==speechEpoch||g!==generation)return;speechAbort=new AbortController();const r=await fetch('/api/ai/speech',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{Authorization:'Bearer '+session.access_token,'X-Wise-Session':'1','Content-Type':'application/json'},body:JSON.stringify({text:clean.slice(0,3000),lang:base}),signal:speechAbort.signal});if(!r.ok){let msg='Cloud speech unavailable';try{msg=(await r.json()).error||msg}catch{}throw Error(msg)}const blob=await r.blob();if(epoch!==speechEpoch||g!==generation)return;if(!blob.size||!blob.type.startsWith('audio/'))throw Error('Invalid audio');speechURL=URL.createObjectURL(blob);speechAudio=new Audio(speechURL);speechAudio.onended=()=>speechFinished(epoch);speechAudio.onerror=()=>{if(epoch===speechEpoch)speechFailed('Audio playback failed')};await playCloudAudio(speechAudio,epoch);return}catch(e){if(epoch!==speechEpoch||g!==generation)return;cloudError=e.message||'Cloud speech unavailable'}}
 if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){speechFailed(cloudError||'Speech is unavailable for this language.');return}
 const voices=window.speechSynthesis.getVoices();const voice=voices.find(x=>x.lang.toLowerCase()===lang)||voices.find(x=>x.lang.toLowerCase().split('-')[0]===base);if(!voice&&voices.length){speechFailed(cloudError||('No device voice for '+base+'. Install the language in Android text-to-speech settings or choose English.'));return}
 const u=new SpeechSynthesisUtterance(clean);u.lang=voice?.lang||(base==='sw'?'sw-TZ':lang);if(voice)u.voice=voice;u.rate=1;utterance=u;u.onend=()=>speechFinished(epoch);u.onerror=()=>{if(epoch===speechEpoch)speechFailed(cloudError||'Device speech unavailable. Try English cloud voice.')};try{window.speechSynthesis.speak(u)}catch{speechFailed('Speech playback failed')}
}


function safeWebUrl(value,image=false){if(typeof value!=='string'||value.length>1500)return null;try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return null;if(image&&(u.port||!/\.[a-z]{2,}$/i.test(u.hostname)||/\.(local|internal|localhost|test|example|invalid|onion|lan|home)$/i.test(u.hostname)))return null;return u.href}catch{return null}}
function splitWebSources(text){const raw=String(text),mark='\n[WISE_WEB_SOURCES]',i=raw.lastIndexOf(mark);if(i<0)return {body:raw,sources:[],images:[]};try{const parsed=JSON.parse(raw.slice(i+mark.length));const list=Array.isArray(parsed)?parsed:parsed?.sources;if(!Array.isArray(list))throw Error();const sources=list.slice(0,8).map((x,i)=>({number:i+1,title:String(x?.title||'').slice(0,160),url:safeWebUrl(x?.url),icon:safeWebUrl(x?.icon,true),date:typeof x?.date==='string'?x.date.slice(0,60):''})).filter(x=>x.title&&x.url);const images=(Array.isArray(parsed?.images)?parsed.images:[]).slice(0,3).map(x=>({url:safeWebUrl(x?.url,true),description:typeof x?.description==='string'?x.description.slice(0,180):''})).filter(x=>x.url);return {body:raw.slice(0,i),sources,images}}catch{return {body:raw,sources:[],images:[]}}}
function readableAnswer(text){const project=readProjectArtifact(text);if(project)return project.summary+'\n\n'+project.files.map(f=>f.path+'\n'+f.code).join('\n\n');const artifact=readLiveArtifact(text);if(artifact)return artifact.title+'\n\n'+artifact.html;const {body,sources}=splitWebSources(text);return body+(sources.length?'\n\nSources:\n'+sources.map(s=>'['+s.number+'] '+s.title+' — '+s.url).join('\n'):'')}
function sourceHost(s){try{return new URL(s.url).hostname.replace(/^www\./i,'')}catch{return 'Website'}}
function sourceShortTitle(s){const t=String(s.title||'').replace(/\s+/g,' ').trim()||sourceHost(s);return t.length>70?t.slice(0,67).trimEnd()+'…':t}
const sourceIconCache=new Map();
function sourceIconURL(s){
 try{const u=new URL(s.url),host=u.hostname.toLowerCase();if(u.protocol!=='https:'||u.username||u.password||u.port||!/\.[a-z]{2,}$/i.test(host)||/\.(?:local|internal|localhost|test|example|invalid|onion|lan|home)$/i.test(host))return null;return u.origin+'/favicon.ico'}catch{return null}
}
function sourceIconCandidates(s){
 const direct=sourceIconURL(s);if(!direct)return [];
 const host=new URL(s.url).hostname.toLowerCase();
 // Tavily's discovered icon, conventional favicon, then a public domain-only icon lookup.
 const discovered=safeWebUrl(s.icon,true);
 const fallback='https://www.google.com/s2/favicons?domain='+encodeURIComponent(host)+'&sz=64';
 const choices=[discovered,direct,fallback].filter(Boolean),cached=sourceIconCache.get(host);
 return [...new Set([cached?.expires>Date.now()&&choices.includes(cached.url)?cached.url:null,...choices].filter(Boolean))];
}
function rememberSourceIcon(host,url){
 sourceIconCache.delete(host);sourceIconCache.set(host,{url,expires:Date.now()+86400000});while(sourceIconCache.size>128)sourceIconCache.delete(sourceIconCache.keys().next().value);
}
function sourceIcon(s){
 const icon=document.createElement('span');icon.className='source-icon';icon.setAttribute('aria-hidden','true');
 icon.textContent=(sourceHost(s)[0]||'W').toUpperCase();
 const choices=sourceIconCandidates(s);if(!choices.length)return icon;
 const host=new URL(s.url).hostname.toLowerCase();let index=0;
 function attempt(){
  const url=choices[index++];if(!url)return;
  const img=document.createElement('img');img.alt='';img.width=20;img.height=20;img.loading='eager';img.decoding='async';img.referrerPolicy='no-referrer';img.className='source-icon-loading';
  let finished=false,timer;
  function fail(){if(finished)return;finished=true;clearTimeout(timer);img.remove();if(sourceIconCache.get(host)?.url===url)sourceIconCache.delete(host);attempt()}
  img.addEventListener('load',()=>{if(finished)return;if(!img.naturalWidth||!img.naturalHeight){fail();return}finished=true;clearTimeout(timer);img.classList.remove('source-icon-loading');icon.classList.add('has-icon');rememberSourceIcon(host,url)},{once:true});
  img.addEventListener('error',fail,{once:true});
  icon.append(img);timer=setTimeout(fail,4000);img.src=url;
 }
 attempt();return icon;
}
function uniqueSourceRows(sources){
 const seen=new Set();return sources.filter(s=>{let key=s.url;try{const u=new URL(s.url);u.hash='';for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid)$/i.test(k))u.searchParams.delete(k);key=u.href}catch{}if(seen.has(key))return false;seen.add(key);return true});
}
function sourceSummaryOrder(sources){
 const score=s=>{const host=sourceHost(s).toLowerCase();return /(?:^|\.)tavily\.com$/.test(host)?-2:/\.(?:gov|edu|ac)(?:\.[a-z]{2})?$/.test(host)?2:0};
 return sources.map((s,i)=>({s,i})).sort((a,b)=>score(b.s)-score(a.s)||a.i-b.i).map(x=>x.s);
}
function sourceLink(s,className){
 const link=document.createElement('a');link.className=className;link.href=s.url;link.target='_blank';link.rel='noopener noreferrer';link.title=s.title+' — '+sourceHost(s);link.setAttribute('aria-label','Source '+s.number+': '+s.title+' ('+sourceHost(s)+')');return link;
}
function inlineSource(s){
 const a=sourceLink(s,'web-cite'),label=document.createElement('span');label.className='source-chip-label';label.textContent=sourceHost(s);
 a.append(sourceIcon(s),label);return a;
}
function answerInline(el,line,sources){
 for(const part of line.split(/(\*\*[^*]+\*\*|\[\d+\])/g)){
  if(!part)continue;
  if(part.startsWith('**')&&part.endsWith('**')){const b=document.createElement('strong');answerInline(b,part.slice(2,-2),sources);el.append(b)}
  else if(/^\[\d+\]$/.test(part)){const s=sources.find(s=>s.number===Number(part.slice(1,-1)));el.append(s?inlineSource(s):document.createTextNode(part))}
  else el.append(document.createTextNode(part));
 }
 if(!line)el.append(document.createTextNode('\u00a0'));
}
function navigationSource(line,sources){
 const m=line.trim().match(/^\[(\d+)\]\s+([^\s]+)$/);if(!m)return null;
 const s=sources.find(s=>s.number===Number(m[1]));return s&&m[2].toLowerCase().replace(/^www\./,'')===sourceHost(s).toLowerCase()?s:null;
}
function sourceCard(s){
 const a=sourceLink(s,'source-row'),body=document.createElement('span'),title=document.createElement('span'),host=document.createElement('small'),arrow=document.createElement('span');
 body.className='source-row-body';title.className='source-row-title';title.textContent=sourceShortTitle(s);host.textContent=sourceHost(s);arrow.className='source-arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
 body.append(title,host);a.append(sourceIcon(s),body,arrow);return a;
}
function renderSourceSummary(el,sources){
 if(!sources.length)return;
 sources=uniqueSourceRows(sources);
 const box=document.createElement('details');box.className='web-sources-compact';
 const summary=document.createElement('summary'),icons=document.createElement('span'),label=document.createElement('span'),arrow=document.createElement('span');
 icons.className='source-stack';icons.setAttribute('aria-hidden','true');const seen=new Set();
 for(const s of sourceSummaryOrder(sources)){const host=sourceHost(s);if(seen.has(host))continue;seen.add(host);icons.append(sourceIcon(s));if(seen.size===3)break}
 label.className='source-summary-label';label.textContent='Sources · '+sources.length;arrow.className='source-chevron';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
 summary.append(icons,label,arrow);box.append(summary);
 const list=document.createElement('div');list.className='source-list';
 // Populate the full list only when expanded, to reduce external favicon requests.
 box.addEventListener('toggle',()=>{if(box.open&&!list.childElementCount){for(const s of sources)list.append(sourceCard(s))}});
 box.append(list);el.append(box);
}
const chatImageCache=new Map();
function imageDB(){
 return new Promise((resolve,reject)=>{try{const req=indexedDB.open('wise-chat-images',1);req.onupgradeneeded=()=>req.result.createObjectStore('images');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Image storage blocked'))}catch(e){reject(e)}});
}
function imageStorageKey(id){return userId()+':'+id}
async function rememberChatImage(id,base64,g){
 if(g!==generation||!session||typeof id!=='string'||typeof base64!=='string'||base64.length>12000000||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64))return;
 const key=imageStorageKey(id);chatImageCache.set(key,base64);while(chatImageCache.size>4)chatImageCache.delete(chatImageCache.keys().next().value);
 try{const db=await imageDB();try{await new Promise((resolve,reject)=>{const tx=db.transaction('images','readwrite');tx.objectStore('images').put(base64,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{db.close()}}catch{if(g===generation)status('Image available now; device storage unavailable. Download to keep it.')}
}
async function readChatImage(key){
 if(chatImageCache.has(key))return chatImageCache.get(key);
 const db=await imageDB();try{return await new Promise((resolve,reject)=>{const req=db.transaction('images','readonly').objectStore('images').get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}finally{db.close()}
}
function isImageMessage(m){return ['FLUX.1 schnell · Image','FLUX.2 Klein · Image','FLUX.2 Klein 9B · Image','FLUX.2 Klein 4B · Image','WISE Canvas · Image','WISE Region · Image'].includes(m?.model)}
function imageEngineInfo(m){
 if(m.model==='WISE Original')return 'Original uploaded image';
 if(m.model==='WISE Region · Image')return 'Selected area edited · Outside area preserved · '+(String(m.content||'').match(/model (FLUX\.2 Klein(?: 9B| 4B)? · Image)/)?.[1]||'Local composite')+' · Final composite not visually verified';
 if(m.model==='WISE Canvas · Image')return String(m.content||'').startsWith('Photo adjusted locally')?'Edited on device · '+(String(m.content).split(' · ')[1]||'Photo adjustment'):'Edited on device · Text overlay';
 const model=m.model.startsWith('FLUX.2 Klein')?'Edited by '+m.model.replace(' · Image',''):'Created by FLUX.1 schnell';
 const content=String(m.content||'');
 const review=content.match(/(?:kupitiwa na|reviewed by)\s+(Gemini 3\.1 Flash-Lite|Gemma 4|Qwen 3\.8)(?:[.·]|$)/i);
 const manager=content.match(/Prompt:\s*(GPT-OSS 120B|Gemma 4|Qwen 3\.8)(?:[.·]|$)/i);
 return model+' · '+(review?'Reviewed by '+review[1]:'Visual review incomplete or not recorded')+(manager?' · Prompt: '+manager[1]:'');
}
$('viewerCompare').onclick=()=>{if(!viewer?.before)return;const img=$('viewerBefore');img.hidden=!img.hidden;if(!img.hidden)img.src=viewer.before;else img.removeAttribute('src');$('viewerCompare').textContent=img.hidden?'Show before':'Hide before'};
function imageSrc(b){return 'data:'+(cachedImageMime(b)||'image/jpeg')+';base64,'+b}
function imageExtension(src){return src.startsWith('data:image/png')?'png':src.startsWith('data:image/webp')?'webp':src.startsWith('data:image/bmp')?'bmp':'jpg'}
let viewer=null,viewerEpoch=0;
function closeImageViewer(){viewerEpoch++;resetEditRegion();viewer=null;$('viewerBefore').hidden=true;$('viewerBefore').removeAttribute('src');$('viewerCompare').hidden=true;$('viewerEngine').textContent='';const d=$('chatImageViewer');if(d.open)d.close();$('viewerImage').removeAttribute('src');$('viewerEditText').value='';$('viewerNote').textContent='';$('viewerControls').hidden=false}
function showImageViewer(src,m){if(!session)return;viewer={src,original:src,m,chat:active,g:generation};const current=viewer;viewerEpoch++;resetEditRegion();$('viewerEngine').textContent=imageEngineInfo(m);$('viewerBefore').hidden=true;$('viewerBefore').removeAttribute('src');$('viewerCompare').hidden=true;$('viewerCompare').textContent='Show before';if(['FLUX.2 Klein · Image','FLUX.2 Klein 9B · Image','FLUX.2 Klein 4B · Image','WISE Canvas · Image','WISE Region · Image'].includes(m.model)&&m.id)readChatImage(imageStorageKey(m.id+':source')).then(b=>{if(viewer!==current||!b)return;current.before=imageSrc(b);$('viewerCompare').hidden=false}).catch(()=>{});$('viewerImage').src=src;$('viewerRegenerate').disabled=m.model==='WISE Original';$('viewerRatio').value='original';$('viewerEditText').value='';$('viewerEditPanel').hidden=true;$('viewerNote').textContent='';$('viewerControls').hidden=false;$('chatImageViewer').showModal()}
function downloadViewer(){if(!viewer)return;const link=document.createElement('a');link.href=viewer.src;link.download='wise-image.'+imageExtension(viewer.src);link.click()}
function imagePromptFor(m){const index=messages.indexOf(m);return messages.slice(0,index).reverse().find(x=>x.role==='user')?.content.replace(/^\/image\s+/i,'').split('\n[Image edit:')[0]||''}
function resizeCanvas(img,ratio){const iw=img.naturalWidth,ih=img.naturalHeight;if(!iw||!ih)throw Error('Image not ready');const [rw,rh]=ratio.split(':').map(Number);if(!rw||!rh)throw Error('Invalid ratio');const r=rw/rh;let cw=iw,ch=ih;if(iw/ih>r)ch=Math.round(iw/r);else cw=Math.round(ih*r);const scale=Math.min(1,2048/Math.max(cw,ch));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(cw*scale));canvas.height=Math.max(1,Math.round(ch*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,canvas.width,canvas.height);const dw=iw*scale,dh=ih*scale;ctx.drawImage(img,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);return canvas.toDataURL('image/png')}
async function resizeViewer(){if(!viewer)return;resetEditRegion();const current=viewer,epoch=++viewerEpoch;const ratio=$('viewerRatio').value;if(ratio==='original'){current.src=current.original;$('viewerImage').src=current.src;$('viewerNote').textContent='Original size';return}try{const img=new Image();await waitMedia(img,'load',()=>{img.src=current.original});if(viewer!==current||epoch!==viewerEpoch)return;current.src=resizeCanvas(img,ratio);$('viewerImage').src=current.src;$('viewerNote').textContent='Resized preview · original preserved. Download to save.'}catch{$('viewerNote').textContent='Resize unavailable'}}
function editIntent(q){
 const t=q.trim();
 if(/^\/edit\s+\S/i.test(t))return true;
 return !/\b(jinsi ya|how to|maelezo|explain)\b/i.test(t)&&/^(?:(?:naomba|tafadhali|please|nataka|nahitaji)\s+)*(?:ongeza|niongezee|iongezee|ondoa|iondoe|toa|nitolee|itoe|badili(?:sha)?|ibadili(?:she)?|nibadilishie|rekebisha|irekebishe|nirekebishie|hariri|ihariri|weka|iweke|ifanye|fanya|boresha|iboreshe|edit|update|add|remove|replace|change|make|improve)\b/i.test(t);
}
function explicitImageEdit(q){return /^\/edit\s+\S/i.test(q.trim())||/\b(picha\s+(?:hii|hiyo|ile|ya awali|iliyopita|niliyopakia)|hii picha|hiyo picha|this image|previous image|the original image)\b/i.test(q)}
function followImageEdit(q){return /^(?:(?:naomba|tafadhali|nataka|sasa)\s+)?(?:iwe|isiwe|liwe|lisi we|ziwe|make it|keep it)\s+\S/i.test(q.trim())}
let regionStart=null;
function resetEditRegion(){
 regionStart=null;if(viewer){viewer.region=null;viewer.selecting=false}
 $('viewerImage').classList.remove('selecting-region');$('viewerRegionBox').hidden=true;$('viewerSelectRegion').setAttribute('aria-pressed','false');$('viewerSelectRegion').textContent='Select area';$('viewerClearRegion').hidden=true;
}
function regionPoint(e,img){
 const b=img.getBoundingClientRect(),iw=img.naturalWidth,ih=img.naturalHeight;if(!iw||!ih||!b.width||!b.height)return null;
 const fit=Math.min(b.width/iw,b.height/ih),w=iw*fit,h=ih*fit,left=b.left+(b.width-w)/2,top=b.top+(b.height-h)/2;
 return {x:Math.max(0,Math.min(1,(e.clientX-left)/w)),y:Math.max(0,Math.min(1,(e.clientY-top)/h)),left:left-b.left,top:top-b.top,w,h};
}
function regionBetween(a,b){return {x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.abs(a.x-b.x),h:Math.abs(a.y-b.y)}}
function paintEditRegion(point,r){const box=$('viewerRegionBox');box.hidden=false;box.style.left=(point.left+r.x*point.w)+'px';box.style.top=(point.top+r.y*point.h)+'px';box.style.width=(r.w*point.w)+'px';box.style.height=(r.h*point.h)+'px'}
$('viewerSelectRegion').onclick=()=>{if(!viewer)return;if(viewer.selecting){resetEditRegion();return}resetEditRegion();viewer.selecting=true;$('viewerImage').classList.add('selecting-region');$('viewerSelectRegion').setAttribute('aria-pressed','true');$('viewerSelectRegion').textContent='Drag on image';$('viewerNote').textContent='Drag around the area to edit.'};
$('viewerClearRegion').onclick=()=>{resetEditRegion();$('viewerNote').textContent='Whole image edit mode'};
$('viewerImage').addEventListener('pointerdown',e=>{if(!viewer?.selecting||e.button!==0)return;e.preventDefault();regionStart=regionPoint(e,$('viewerImage'));if(regionStart)$('viewerImage').setPointerCapture(e.pointerId)});
$('viewerImage').addEventListener('pointermove',e=>{if(!viewer?.selecting||!regionStart)return;const p=regionPoint(e,$('viewerImage'));if(p)paintEditRegion(p,regionBetween(regionStart,p))});
$('viewerImage').addEventListener('pointerup',e=>{if(!viewer?.selecting||!regionStart)return;const p=regionPoint(e,$('viewerImage')),start=regionStart;regionStart=null;if(!p)return;const r=regionBetween(start,p);if(r.w<.025||r.h<.025){$('viewerRegionBox').hidden=true;return}viewer.region=r;viewer.selecting=false;$('viewerImage').classList.remove('selecting-region');$('viewerSelectRegion').setAttribute('aria-pressed','false');$('viewerSelectRegion').textContent='Select area again';$('viewerClearRegion').hidden=false;paintEditRegion(p,r);$('viewerNote').textContent='Only the selected rectangle will be replaced.'});
$('viewerImage').addEventListener('pointercancel',resetEditRegion);
window.addEventListener('resize',()=>{if(viewer?.selecting){resetEditRegion();return}if(viewer?.region){const p=regionPoint({clientX:0,clientY:0},$('viewerImage'));if(p)paintEditRegion(p,viewer.region)}});
async function compositeEditRegion(original,data,region){
 const edited=new Image();await waitMedia(edited,'load',()=>{edited.src=imageSrc(data.image)});
 const w=original.naturalWidth,h=original.naturalHeight,ratio=w/h,outputRatio=edited.naturalWidth/edited.naturalHeight;
 if(!outputRatio||Math.abs(outputRatio/ratio-1)>.08)throw Error('Edited image aspect ratio changed. Original preserved.');
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(original,0,0,w,h);
 const x=Math.max(0,Math.floor(region.x*w)),y=Math.max(0,Math.floor(region.y*h)),right=Math.min(w,Math.ceil((region.x+region.w)*w)),bottom=Math.min(h,Math.ceil((region.y+region.h)*h));
 if(right<=x||bottom<=y)throw Error('Invalid selected area');
 ctx.save();ctx.beginPath();ctx.rect(x,y,right-x,bottom-y);ctx.clip();ctx.clearRect(x,y,right-x,bottom-y);ctx.drawImage(edited,0,0,w,h);ctx.restore();
 const image=c.toDataURL('image/png').split(',')[1];if(!image||image.length>12000000)throw Error('Selected-area result too large. Original preserved.');
 return {...data,image,model:'WISE Region · Image',verification:'region',sourceModel:data.model};
}
let pendingEdit=null;
function textOverlayRequest(question){
 const q=question.trim();
 // Only unambiguous text-only requests. Complex edits stay on the image model.
 const m=q.match(/^(?:naomba\s+|please\s+)?(?:ongeza|weka|andikia|add|insert|write)\s+(?:maneno|maandishi|text|the words|the text)\s*(?:yameandikwa|yaliyoandikwa|yanayosema|ya|saying|reading)?\s*[:\-]?\s*(.+)$/i);
 if(!m)return null;
 const rest=m[1].trim().replace(/\s+kwenye picha(?=\s*[.!]?$|\s*[.!]?\s*usibadilishe\b)/i,'').replace(/\s*[.!]?\s*usibadilishe (?:mtu, sura, nguo wala background|sura wala kitu kingine|chochote kingine|sura wala background)[.!]?$/i,'').trim().replace(/\s*[.]$/,'');
 const quoted=rest.match(/^["“]([^"”\r\n]{1,100})["”]\s*[.!]?$/);
 if(quoted)return quoted[1];
 if(/^happy birthday[.!]?$/i.test(rest))return rest.replace(/[.!]$/,'');
 return null;
}
function makeTextOverlay(img,words){
 const iw=img.naturalWidth,ih=img.naturalHeight,c=document.createElement('canvas');
 if(!iw||!ih||iw*ih>30000000)throw Error('Invalid image dimensions');
 c.width=iw;c.height=ih;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,iw,ih);
 let size=Math.max(12,Math.round(Math.min(iw,ih)*.085));ctx.font='bold '+size+'px sans-serif';
 while(ctx.measureText(words).width>iw*.88&&size>8){size--;ctx.font='bold '+size+'px sans-serif'}
 ctx.textAlign='center';ctx.textBaseline='bottom';ctx.lineJoin='round';ctx.lineWidth=Math.max(1,size*.055);ctx.strokeStyle='rgba(0,0,0,0.85)';ctx.fillStyle='#fff';const x=iw/2,y=ih-Math.max(8,ih*.06);ctx.strokeText(words,x,y);ctx.fillText(words,x,y);
 const image=c.toDataURL('image/png').split(',')[1];
 if(!image||image.length>12000000)throw Error('Edited image exceeds local storage limit; use a smaller source image.');
 return {image,model:'WISE Canvas · Image',verification:'local'};
}
function photoAdjustmentIntent(question){
 const q=question.trim().toLowerCase().replace(/^\/edit\s+/,'').replace(/[.!?]+$/,'').trim();
 // Only complete, explicit requests for a photographic adjustment. Never discard additional edits.
 const t=q.replace(/^(?:(?:naomba|tafadhali|please|nataka)\s+)*/,'').replace(/^(?:edit|hariri|boresha|badili|badilisha|fanya|ifanye|make|adjust)\s+/,'').replace(/^(?:(?:picha\s+(?:hii|hiyo)|this (?:photo|image)|picha|the (?:photo|image)|it)\s+)?(?:iwe\s+|kuwa\s+|to be\s+|look\s+)?/,'').trim();
 if(/^(?:cinematic|cinematic look|cinematic style|cinematic lighting|cinematic color grading|cinematic colour grading|na iwe cinematic|rangi za cinematic|mwanga wa cinematic)(?:\s+pekee)?$/.test(t))return 'Cinematic';
 if(/^(?:black and white|black & white|grayscale|greyscale|nyeusi na nyeupe|rangi nyeusi na nyeupe)(?:\s+pekee)?$/.test(t))return 'Black & white';
 if(/^(?:brighten|brighter|ongeza mwanga|mwanga zaidi|lighten)$/.test(t)||/^(?:ongeza|ongeza kiasi cha)\s+mwanga(?:\s+(?:kwenye picha|kidogo|pekee))?$/.test(q))return 'Brightness';
 if(/^(?:darken|darker|punguza mwanga)$/.test(t))return 'Reduce brightness';
 if(/^(?:ongeza contrast|increase contrast|contrast zaidi)$/.test(t))return 'Contrast';
 return null;
}
function adjustPhotoPixels(pixels,style){
 const clamp=n=>Math.max(0,Math.min(255,n));
 for(let i=0;i<pixels.length;i+=4){
  if(!pixels[i+3])continue;
  let r=pixels[i],g=pixels[i+1],b=pixels[i+2];
  const lum=.2126*r+.7152*g+.0722*b;
  if(style==='Cinematic'){
   // Gentle tonal curve and restrained saturation; no geometry, face or object synthesis.
   const t=lum/255,curve=255*(t+.10*(t-.5)*4*t*(1-t)),delta=curve-lum;
   r=lum+(r-lum)*.94+delta;g=lum+(g-lum)*.94+delta;b=lum+(b-lum)*.94+delta;
  }else if(style==='Black & white'){r=g=b=lum}
  else if(style==='Brightness'){r*=1.10;g*=1.10;b*=1.10}
  else if(style==='Reduce brightness'){r*=.90;g*=.90;b*=.90}
  else if(style==='Contrast'){r=(r-128)*1.10+128;g=(g-128)*1.10+128;b=(b-128)*1.10+128}
  else throw Error('Unsupported photo adjustment');
  pixels[i]=clamp(r);pixels[i+1]=clamp(g);pixels[i+2]=clamp(b);
 }
 return pixels;
}
function makePhotoAdjustment(img,style,region=null){
 const w=img.naturalWidth,h=img.naturalHeight;if(!w||!h||w*h>30000000)throw Error('Invalid image dimensions');
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('Photo adjustment unavailable');ctx.drawImage(img,0,0,w,h);
 const x=region?Math.max(0,Math.floor(region.x*w)):0,y=region?Math.max(0,Math.floor(region.y*h)):0,right=region?Math.min(w,Math.ceil((region.x+region.w)*w)):w,bottom=region?Math.min(h,Math.ceil((region.y+region.h)*h)):h;
 if(right<=x||bottom<=y)throw Error('Invalid selected area');
 const frame=ctx.getImageData(x,y,right-x,bottom-y);adjustPhotoPixels(frame.data,style);ctx.putImageData(frame,x,y);
 const image=c.toDataURL('image/png').split(',')[1];if(!image||image.length>12000000)throw Error('Adjusted image is too large to save locally. Original preserved; use a smaller photo.');
 return {image,model:'WISE Canvas · Image',verification:'local-adjustment',style};
}
function renderPendingEdit(){
 const p=pendingEdit;if(!p||p.g!==generation||p.chat!==active)return;
 $('intro').hidden=true;$('dotPage').hidden=true;
 const box=document.createElement('div');box.className='message user pending-edit';const img=document.createElement('img');img.src=p.src;img.alt='Selected source image';const text=document.createElement('div');text.textContent=p.question;box.append(img,text);$('messages').append(box);
 const reply=document.createElement('div');reply.className='message assistant pending-edit';
 const note=document.createElement('small');note.textContent=p.stage;reply.append(note);
 if(p.result){
 const preview=document.createElement('img');preview.src=imageSrc(p.result.image);preview.alt='Edited image preview';const link=document.createElement('a');link.href=preview.src;link.download='wise-image.'+imageExtension(preview.src);link.textContent='Download image';reply.append(preview,link);
 if(p.saveFailed){const actions=document.createElement('div');actions.className='edit-save-actions';const retry=document.createElement('button');retry.type='button';retry.textContent='Retry save';retry.disabled=busy;retry.onclick=()=>retryPendingEdit(p);const dismiss=document.createElement('button');dismiss.type='button';dismiss.textContent='Dismiss preview';dismiss.disabled=busy;dismiss.onclick=()=>{if(busy||pendingEdit!==p)return;pendingEdit=null;clearMedia();render();status('Preview dismissed')};actions.append(retry,dismiss);reply.append(actions)}
 }
 if(p.failed&&!p.result){const retry=document.createElement('button');retry.type='button';retry.className='edit-retry';retry.textContent='Retry edit';retry.disabled=busy;retry.onclick=()=>{if(!busy&&pendingEdit===p)submitImageEdit(p.src,p.question,p.fileName,p.region)};reply.append(retry)}
 $('messages').append(reply);
}
function editSaveRows(p,uid,id){
 const data=p.result,content=data.verification==='region'?'Selected area composited locally; model '+data.sourceModel+'; final composite not visually verified.':data.verification==='local-adjustment'?'Photo adjusted locally · '+data.style+' · Original not regenerated.':data.verification==='local'?'Text added locally; original not regenerated.':(data.verification==='reviewed'?'Image edited · Reviewed by '+(data.reviewer||'AI'):'Image edited · Visual review incomplete')+(data.promptManager?' · Prompt: '+data.promptManager:'');
 if(!p.rows){const now=Date.now();p.rows=[{id:crypto.randomUUID(),user_id:uid,chat_id:id,role:'user',content:p.question+'\n[Image edit: '+p.fileName.slice(0,120)+']',model:null,created_at:new Date(now).toISOString()},{id:crypto.randomUUID(),user_id:uid,chat_id:id,role:'assistant',content,model:data.model,created_at:new Date(now+1).toISOString()}]}
 return p.rows;
}
function markEditSaveFailure(p,e){
 p.saveFailed=true;const code=e?.code||e?.status;const detail=typeof code==='number'||(typeof code==='string'&&/^[A-Z0-9_]{3,20}$/.test(code))?' ('+code+')':'';
 p.stage='Image ready · chat not saved'+detail+'. Retry save without editing again.';render();status(p.stage);
}
async function savePendingEdit(p,g){
 if(g!==generation||pendingEdit!==p||!p.result)return;
 const uid=userId();let id=p.chat;p.saveFailed=false;p.stage='Image ready · saving chat…';render();status(p.stage);
 if(!id){
   if(!p.newChatId)p.newChatId=crypto.randomUUID();
   const target=p.newChatId;
   let made=await table('wise_chats','',{method:'POST',prefer:'resolution=ignore-duplicates,return=representation',body:{id:target,user_id:uid,project_id:document.body.dataset.page==='dot'?null:project,title:document.body.dataset.page==='dot'?DOT_TITLE:p.question.slice(0,100)}});
   if(g!==generation||pendingEdit!==p)return;
   if(!made?.[0])made=await table('wise_chats','id=eq.'+encodeURIComponent(target)+'&select=*');
   if(g!==generation||pendingEdit!==p)return;
   if(!made?.[0]?.id)throw Error('Could not save chat');
   id=made[0].id;active=id;p.chat=id;if(!chats.some(c=>c.id===id))chats.unshift(made[0]);
 }
 const rows=editSaveRows(p,uid,id);
 // Keep the actual image on this device before committing its chat metadata.
 void rememberChatImage(rows[1].id,p.result.image,g);void rememberChatImage(rows[1].id+':source',p.base64,g);
 let saved=await table('wise_messages','',{method:'POST',prefer:'resolution=ignore-duplicates,return=representation',body:rows});
 if(g!==generation||pendingEdit!==p)return;
 if(!Array.isArray(saved)||saved.length!==2)saved=await table('wise_messages','select=id,role,content,model,created_at&chat_id=eq.'+encodeURIComponent(id)+'&id=in.('+rows.map(r=>r.id).join(',')+')');
 if(g!==generation||pendingEdit!==p)return;
 const userRow=saved?.find(x=>x.id===rows[0].id),reply=saved?.find(x=>x.id===rows[1].id);
 if(!reply||!userRow)throw Error('Could not save edit');
 for(const row of [userRow,reply])if(!messages.some(m=>m.id===row.id))messages.push(row);
 pendingEdit=null;if(pendingMedia===p.selected)clearMedia();render();status('Image ready');
 void table('wise_chats','id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{updated_at:new Date().toISOString()}}).catch(()=>{});
}
function retryPendingEdit(p){
 if(busy||pendingEdit!==p||!p.result||p.g!==generation)return;
 run(async g=>{try{await savePendingEdit(p,g)}catch(e){if(g===generation&&pendingEdit===p)markEditSaveFailure(p,e)}});
}
async function submitImageEdit(src,question,fileName='Selected image',region=null){
 question=question.replace(/^\/edit\s+/i,'').trim();
 if(!session||busy||!question.trim())return;
 const g0=generation,selected=pendingMedia,draft=$('prompt').value;
 if(pendingEdit?.result&&pendingEdit.saveFailed){status('Retry save or dismiss the previous image preview first.');return}
 if(question.length>(region?1750:2048)){status('Edit request too long');return}
 run(async g=>{
 if(g!==g0)return;
 const p={src,question,g,chat:active,stage:'Preparing image…',result:null};pendingEdit=p;setImageNext(false);setSearchNext(false);
 if(selected)$('mediaChip').hidden=true;
 $('prompt').value='';resizeComposer();render();status(p.stage);
 const update=(stage)=>{if(g===generation&&pendingEdit===p){p.stage=stage;status(stage);render()}};
 try{
 const img=new Image();await waitMedia(img,'load',()=>{img.src=src});if(g!==generation)return;
 const iw=img.naturalWidth,ih=img.naturalHeight;if(!iw||!ih||iw*ih>30000000)throw Error('Invalid image dimensions');
 const scale=Math.min(1,1280/Math.max(iw,ih));const width=Math.max(256,Math.round(iw*scale/16)*16),height=Math.max(256,Math.round(ih*scale/16)*16);const refScale=Math.min(1,500/Math.max(iw,ih));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(iw*refScale));canvas.height=Math.max(1,Math.round(ih*refScale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);const base64=canvas.toDataURL('image/png').split(',')[1];
 const words=region?null:textOverlayRequest(question),adjustment=photoAdjustmentIntent(question);let data;
 if(adjustment){update('Applying '+adjustment+' on your device…');data=makePhotoAdjustment(img,adjustment,region)}
 else if(words){update('Adding text on your device…');data=makeTextOverlay(img,words)}
 else{update('Editing image with FLUX.2 Klein 9B…');try{data=await aiAPI('image-edit',{image:base64,prompt:region?question+'\nEdit only the selected rectangle (relative image coordinates from top-left): '+JSON.stringify(region)+'. Keep original framing and alignment.':question,width,height},115000)}catch(e){if(e.name==='TimeoutError'||e.name==='AbortError')throw Error('Image edit timed out. Original preserved. Try again.');throw e}}
 if(g!==generation)return;
 if(typeof data.image!=='string'||data.image.length>12000000||!/^[A-Za-z0-9+/]+={0,2}$/.test(data.image)||!['FLUX.2 Klein · Image','FLUX.2 Klein 9B · Image','FLUX.2 Klein 4B · Image','WISE Canvas · Image','WISE Region · Image'].includes(data.model))throw Error('Image edit unavailable');
 if(region&&data.verification!=='local-adjustment'){update('Protecting original image outside selection…');data=await compositeEditRegion(img,data,region);if(g!==generation)return}
 p.result=data;update('Image ready · saving chat…');
 const originalBytes=src.startsWith('data:image/')?src.split(',')[1]:null;p.base64=originalBytes&&originalBytes.length<=12000000&&cachedImageMime(originalBytes)?originalBytes:base64;p.fileName=fileName;p.selected=selected;
 await savePendingEdit(p,g);
 }catch(e){if(g!==generation)return;if(p.result){markEditSaveFailure(p,e)}else{p.failed=true;p.region=region;p.fileName=fileName;p.stage=/AI quota reached/i.test(String(e.message||''))?'Cloud AI quota reached. Cinematic, brightness and black & white edits still work on-device. Other AI edits require available quota.':e.message||'Image edit failed. Original preserved.';if(pendingMedia===selected&&selected)$('mediaChip').hidden=false;if(!$('prompt').value)$('prompt').value=draft||question;resizeComposer();render();status(p.stage)}}
 });
}
$('viewerClose').onclick=closeImageViewer;$('chatImageViewer').addEventListener('cancel',e=>{e.preventDefault();closeImageViewer()});
$('viewerDownload').onclick=downloadViewer;$('viewerRatio').onchange=resizeViewer;
$('viewerShare').onclick=async()=>{if(!viewer)return;try{const blob=await (await fetch(viewer.src)).blob();const file=new File([blob],'wise-image.'+imageExtension(viewer.src),{type:blob.type});if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file]});else downloadViewer()}catch(e){if(e.name!=='AbortError')$('viewerNote').textContent='Sharing unavailable'}};
$('viewerRegenerate').onclick=()=>{if(!viewer||busy)return;const q=imagePromptFor(viewer.m);if(!q||viewer.m.model!=='FLUX.1 schnell · Image'){ $('viewerNote').textContent='Use Edit to make a new version of this image.';return}closeImageViewer();$('prompt').value='/image '+q;$('compose').requestSubmit()};
$('viewerEdit').onclick=()=>{$('viewerEditPanel').hidden=false;$('viewerEditText').focus()};
$('viewerApplyEdit').onclick=()=>{if(!viewer||busy||viewer.selecting)return;const q=$('viewerEditText').value.trim();if(!q)return;const src=viewer.src,region=viewer.region;if(!src.startsWith('data:image/')){ $('viewerNote').textContent='Image is not ready';return}const name=viewer.m.model==='WISE Original'&&pendingMedia?.name?pendingMedia.name:'Selected image';closeImageViewer();submitImageEdit(src,q,name,region)};
function renderChatImage(el,m){
 if(!session||!m.id)return;const key=imageStorageKey(m.id),g=generation,box=document.createElement('div');box.className='chat-generated-image';const note=document.createElement('small');note.textContent='Loading image…';box.append(note);el.append(box);
 const paint=base64=>{if(g!==generation||!session||!box.isConnected)return;if(typeof base64!=='string'||base64.length>12000000||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)){note.textContent='Image is not stored on this device. The chat text is saved; generate again to recreate it.';return}const src=imageSrc(base64),img=document.createElement('img');img.alt='WISE AI image. Tap for actions.';img.src=src;const open=document.createElement('button');open.type='button';open.className='chat-image-open';open.setAttribute('aria-label','Open image actions');open.append(img);open.onclick=()=>showImageViewer(src,m);const info=document.createElement('small');info.className='image-engine-info';info.textContent=imageEngineInfo(m);box.replaceChildren(open,info)};
 Promise.resolve().then(()=>readChatImage(key)).then(paint).catch(()=>paint(null));
}

function readProjectArtifact(content){
 const mark='[WISE_PROJECT_ARTIFACT_V1]';if(typeof content!=='string'||!content.startsWith(mark))return null;
 try{const x=JSON.parse(content.slice(mark.length));if(typeof x.summary!=='string'||x.summary.length>2000)return null;return {summary:x.summary,files:pbValidate(x.files)}}catch{return null}
}
function renderProjectArtifact(el,m,a){
 const card=document.createElement('section');card.className='live-artifact';
 const title=document.createElement('strong');title.textContent='Full-stack project starter';
 const summary=document.createElement('p');summary.textContent=a.summary;
 const note=document.createElement('small');note.textContent='Generated source files · not compiled or deployed. Open website to try the isolated frontend demo when available. Backend is not running.';
 const controls=document.createElement('div');controls.className='live-artifact-actions';
 const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;controls.append(b);return b};
 const list=document.createElement('select');list.setAttribute('aria-label','Project source file');
 for(const f of a.files){const o=document.createElement('option');o.value=f.path;o.textContent=f.path;list.append(o)}
 const code=document.createElement('pre');code.className='answer-code';code.hidden=true;code.textContent=a.files[0].code;
 list.onchange=()=>{code.textContent=a.files.find(f=>f.path===list.value)?.code||'';code.hidden=false};
 btn('Code',()=>{code.hidden=!code.hidden});
 const frame=document.createElement('iframe');frame.title='Static project frontend preview';frame.setAttribute('sandbox','');frame.setAttribute('credentialless','');frame.referrerPolicy='no-referrer';frame.hidden=true;
 const demo=a.files.find(f=>f.path.toLowerCase()==='preview.html');
 if(a.files.some(f=>/\.html$/i.test(f.path)))btn('Open website',()=>{try{if(demo){const artifact={html:demo.code};openWebsitePreview('Full-stack demo',liveArtifactDocument(artifact,false),liveArtifactDocument(artifact,true))}else openWebsitePreview('Full-stack static preview',pbStaticPreview(a.files))}catch(e){status(e.message)}});
 if(a.files.some(f=>/\.html$/i.test(f.path)))btn('Preview',()=>{if(!frame.hidden){frame.hidden=true;frame.removeAttribute('srcdoc');return}try{frame.srcdoc=pbStaticPreview(a.files);frame.hidden=false}catch(e){status(e.message)}});
 btn('Export ZIP',()=>{try{const url=URL.createObjectURL(pbZip(a.files)),link=document.createElement('a');link.href=url;link.download='wise-full-stack.zip';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(e){status(e.message||'Export failed')}});
 btn('Open in Project Builder',async()=>{if(!session||busy||pbBusy)return;const g=generation,chat=active;if(pbDirty&&!await wiseConfirm('Replace the unsaved Project Builder draft with these generated files?'))return;if(g!==generation||chat!==active||!session||busy||pbBusy)return;pbUndo=pbFiles.map(f=>({...f}));pbFiles=pbValidate(a.files);pbSelected=pbFiles[0].path;$('pbName').value='wise-full-stack';$('pbTask').value='';pbChanged();openProjectBuilder();pbStatus('Imported project · review before running.');});
 card.append(title,summary,note,controls,list,frame,code);el.append(card);
}
function readLiveArtifact(content){
 const marker='[WISE_LIVE_ARTIFACT_V1]';
 if(typeof content!=='string'||!content.startsWith(marker))return null;
 try{const a=JSON.parse(content.slice(marker.length));return typeof a.title==='string'&&a.title.length<=120&&typeof a.html==='string'&&a.html.length<=12000&&/<(?:html|body|main|div|section|h1)\b/i.test(a.html)&&!a.html.includes('\0')?a:null}catch{return null}
}
function websiteRequest(q,previous=false){
 const t=q.trim();
 if(/^\/website(?:-edit)?\s+\S/i.test(t))return t;
 if(/^\/project\s+\S/i.test(t)||/\bfull[-\s]*stack\b/i.test(t))return null;
 if(/^\//.test(t)||/\b(?:jinsi ya|how to|how do|explain|maelezo ya|what is|ni nini|tafuta|search|picha ya|screenshot)\b/i.test(t))return null;
 const creation=/^(?:(?:naomba|tafadhali|please|nataka)\s+)*(?:nitengenezee|tengeneza|nijengee|jenga|unda|create|build|make|generate|design|develop)\b/i.test(t);
 if(creation&&/\b(?:website|web\s*site|web\s*app|web\s*page|tovuti|landing page|dashboard|html app|mfumo wa mtandao|mfumo wa kusajili)\b/i.test(t))return '/website '+t;
 if(/\b(?:mfano|demo|prototype|preview|example)\b/i.test(t)&&/\b(?:website|web\s*app|tovuti|dashboard)\b/i.test(t)&&/\b(?:inayofanya kazi|inavyofanya kazi|inavofanya kazi|interactive|working|fungua ndani|open inside|live demo)\b/i.test(t))return '/website '+t;
 if(previous&&/^(?:(?:naomba|tafadhali|sasa|please|nataka)\s+)*(?:badili(?:sha)?|ibadili(?:she)?|rekebisha|boresha|ongeza|ondoa|weka|iweke|ifanye|iwe|change|update|improve|add|remove|make it|redesign)\b/i.test(t)&&!/\b(?:picha|image|habari|news)\b/i.test(t))return '/website-edit '+t;
 return null;
}
function liveArtifactDocument(artifact,interactive=false){
 // Parse into a detached template. Never mount generated markup in the WISE origin.
 const template=document.createElement('template');template.innerHTML=artifact.html;
 for(const el of template.content.querySelectorAll('meta,base,link,iframe,frame,frameset,object,embed,portal,fencedframe,svg,math,template,noscript,video,audio,source,track,img,picture'))el.remove();
 for(const el of template.content.querySelectorAll('*')){
  for(const attr of [...el.attributes]){
   const n=attr.name.toLowerCase();if(n.startsWith('on')||['src','srcset','href','action','formaction','target','ping','download','poster','background','data','srcdoc','xlink:href','attributionsrc','autofocus','is','http-equiv'].includes(n))el.removeAttribute(attr.name)
  }
  if(el.tagName==='SCRIPT'&&(!interactive||(el.getAttribute('type')&&!['text/javascript','application/javascript'].includes(el.getAttribute('type').toLowerCase()))))el.remove();
 }
 const policy="default-src 'none'; script-src "+(interactive?"'unsafe-inline'":"'none'")+"; style-src 'unsafe-inline'; connect-src 'none'; img-src data:; font-src 'none'; media-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'; worker-src 'none'";
 return '<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0}</style></head><body>'+template.innerHTML+'</body></html>';
}
let websitePreviewDialog=null,activeInlinePreview=null,pendingWebsiteWorkspace=null;
function stopInlineWebsitePreview(){const stop=activeInlinePreview;activeInlinePreview=null;if(stop)stop()}

function closeWebsitePreview(){
 const d=websitePreviewDialog;if(!d)return;websitePreviewDialog=null;
 const f=d.querySelector('iframe');if(f){f.removeAttribute('srcdoc');f.remove()}
 if(d.open)d.close();d.remove();
}
function openWebsitePreview(title,staticDoc,interactiveDoc=null,artifactContext=null){
 if(!session||busy)return;stopInlineWebsitePreview();closeWebsitePreview();
 const d=document.createElement('dialog');d.className='wise-website-preview';d.setAttribute('aria-label','Website preview');websitePreviewDialog=d;
 const bar=document.createElement('header');bar.className='wise-preview-bar';
 const name=document.createElement('strong');name.textContent=String(title||'Website preview').slice(0,120);
 const controls=document.createElement('div');controls.className='wise-preview-controls';
 const frame=document.createElement('iframe');frame.title='Isolated website demo';frame.setAttribute('sandbox','');frame.setAttribute('credentialless','');frame.referrerPolicy='no-referrer';
 const note=document.createElement('small');note.className='wise-preview-note';note.textContent=interactiveDoc?'Demo only · no live backend. Generated scripts are untrusted. Never enter personal data, passwords or keys.':'Static frontend example only. No backend or interactive JavaScript.';
 let running=false,phone=false;
 const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;controls.append(b);return b};
 const size=btn('Phone view',()=>{phone=!phone;d.classList.toggle('phone-preview',phone);size.textContent=phone?'Full width':'Phone view';size.setAttribute('aria-pressed',String(phone))});size.setAttribute('aria-pressed','false');
 const reload=btn('Restart',()=>{frame.srcdoc=running?interactiveDoc:staticDoc});
 if(interactiveDoc){const run=btn('Start demo',()=>{if(frame.hidden)return;running=!running;frame.setAttribute('sandbox',running?'allow-scripts':'');frame.srcdoc=running?interactiveDoc:staticDoc;run.textContent=running?'Stop demo':'Start demo';run.setAttribute('aria-pressed',String(running))});run.dataset.websiteRun='true';run.setAttribute('aria-pressed','false');}
 if(artifactContext){
  const source=document.createElement('pre');source.className='wise-preview-source';source.textContent=artifactContext.artifact.html;source.hidden=true;
  const code=btn('Code',()=>{const visible=source.hidden;if(visible&&running){running=false;frame.setAttribute('sandbox','');frame.srcdoc=staticDoc;const runButton=controls.querySelector('[data-website-run]');if(runButton){runButton.textContent='Start demo';runButton.setAttribute('aria-pressed','false')}}source.hidden=!visible;frame.hidden=visible;code.textContent=visible?'Preview':'Code';code.setAttribute('aria-pressed',String(visible))});code.setAttribute('aria-pressed','false');
  btn('Edit',()=>{if(!session||busy||active!==artifactContext.chat||messages.filter(x=>x.role==='assistant'&&readLiveArtifact(x.content)).at(-1)?.id!==artifactContext.message.id){status('Open the latest website in this chat to edit it.');return}if($('prompt').value.trim()){status('Your current draft is preserved.');closeWebsitePreview();return}closeWebsitePreview();$('prompt').value='/website-edit ';resizeComposer();$('prompt').focus();status('Describe your website changes.')});
  btn('Publish',()=>{const m=artifactContext.message;if(active!==artifactContext.chat||!messages.some(x=>x.id===m.id))return;closeWebsitePreview();openHosting(m)});
  btn('Close',closeWebsitePreview);bar.append(name,controls);d.append(bar,note,frame,source);
 }else{btn('Close',closeWebsitePreview);bar.append(name,controls);d.append(bar,note,frame);}
 d.addEventListener('cancel',e=>{e.preventDefault();closeWebsitePreview()});d.addEventListener('close',()=>{if(websitePreviewDialog===d)closeWebsitePreview()});
 document.body.append(d);frame.srcdoc=staticDoc;d.showModal();
}
function openArtifactWorkspace(m,artifact){
 if(!session||busy||!m||!artifact)return;
 openWebsitePreview(artifact.title,liveArtifactDocument(artifact,false),liveArtifactDocument(artifact,true),{chat:active,message:m,artifact});
}
function flushWebsiteWorkspace(){
 const item=pendingWebsiteWorkspace;pendingWebsiteWorkspace=null;
 if(!item||!session||busy||item.g!==generation||item.chat!==active||document.hidden||document.body.dataset.page==='more'||websitePreviewDialog?.open||$('hostingDialog').open)return;
 const m=messages.find(x=>x.id===item.id);const artifact=m&&readLiveArtifact(m.content);
 if(artifact)openArtifactWorkspace(m,artifact);
}
function renderLiveArtifact(el,m,a){
 const card=document.createElement('section');card.className='live-artifact';
 const title=document.createElement('strong');title.textContent=a.title||'Website prototype';
 const note=document.createElement('small');note.textContent='Frontend prototype · simulated data only. Run preview to enable interactions. No real backend. Generated code is untrusted; do not enter secrets or personal data.';
 const controls=document.createElement('div');controls.className='live-artifact-actions';
 const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;controls.append(b);return b};
 const frame=document.createElement('iframe');frame.title='WISE website preview';frame.setAttribute('sandbox','');frame.setAttribute('credentialless','');frame.referrerPolicy='no-referrer';frame.loading='lazy';frame.hidden=messages.filter(x=>x.role==='assistant'&&readLiveArtifact(x.content)).at(-1)?.id!==m.id;let running=false;if(!frame.hidden)frame.srcdoc=liveArtifactDocument(a,false);
 const code=document.createElement('pre');code.className='answer-code';code.textContent=a.html;code.hidden=true;
 btn('Open website',()=>openArtifactWorkspace(m,a));
 const stop=()=>{running=false;frame.setAttribute('sandbox','');frame.srcdoc=liveArtifactDocument(a,false);preview.textContent='Run preview';preview.setAttribute('aria-pressed','false');if(activeInlinePreview===stop)activeInlinePreview=null};
 const preview=btn('Run preview',()=>{if(!session||busy)return;if(running){stop();return}stopInlineWebsitePreview();running=true;activeInlinePreview=stop;frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=liveArtifactDocument(a,true);frame.hidden=false;code.hidden=true;preview.textContent='Stop preview';preview.setAttribute('aria-pressed','true')});preview.setAttribute('aria-pressed','false');
 btn('Code',()=>{code.hidden=!code.hidden});
 btn('Edit',()=>{if(!session||busy||messages.filter(x=>x.role==='assistant').filter(x=>readLiveArtifact(x.content)).at(-1)?.id!==m.id){status('Open the latest website in this chat to edit it.');return}const p=$('prompt');p.value='/website-edit ';resizeComposer();p.focus();status('Describe your website changes.')});
 btn('Publish',()=>openHosting(m));
 btn('Export HTML',()=>{status('Exported source may run outside preview restrictions. Review before opening or hosting.');const url=URL.createObjectURL(new Blob([a.html],{type:'text/html;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='wise-website.html';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 card.append(title,note,controls,frame,code);el.append(card);
}
function extractFollowupChoices(body){
 // Only render a short trailing list that is clearly an invitation to choose, not ordinary answer lists.
 const lines=String(body).split('\n'),nonempty=lines.map((l,i)=>({l:l.trim(),i})).filter(x=>x.l);
 if(nonempty.length<3||nonempty.some(x=>/^\x60{3}|^\[WISE_/.test(x.l)))return null;
 const cue=/^(?:\*\*)?(?:piga mwelekeo|chagua(?:\s+(?:moja|mojawapo|unachotaka|unachopendelea|jibu|kipengele|mwelekeo|hapa))?|niambie (?:unachotaka|unachopendelea|uchaguo wako)|choose(?:\s+(?:one|an option|your preferred option))?|pick(?:\s+(?:one|an option))?|select(?:\s+(?:one|an option))?|which (?:one|option) (?:do you prefer|would you like)|let me know which(?: one)?)(?:\*\*)?[.!?:\s]*$/i;
 let end=nonempty.length-1,tail=nonempty[end];const hasCue=cue.test(tail.l);if(hasCue)end--;
 const bullet=/^(?:[-*•]\s+|\d{1,2}[.)]\s+)(.+)$/;
 let start=end;while(start>=0&&bullet.test(nonempty[start].l))start--;start++;
 const count=end-start+1;if(count<2||count>6||start===0)return null;
 const intro=nonempty.slice(Math.max(0,start-2),start).map(x=>x.l).join(' ');
 const question=/\?|(?:choose|pick|select|chagua|unataka|ungependa|unapendelea|tuchunguze|tuanze|which|would you like|what would you)/i.test(intro);
 if(!question||(!hasCue&&!/\b(?:chagua|choose|pick|select|unataka|ungependa|unapendelea|tuchunguze|tuanze|which|would you like|what would you)\b/i.test(intro)))return null;
 const options=nonempty.slice(start,end+1).map(x=>x.l.match(bullet)[1].replace(/\*\*/g,'').trim());
 if(options.some(x=>!x||x.length>160||/https?:|[\x60<>]|\[\d+\]/i.test(x))||new Set(options.map(x=>x.toLowerCase())).size!==count)return null;
 const sw=/\b(?:chagua|unataka|ungependa|unapendelea|tuchunguze|tuanze|niambie|mwelekeo|kuhusu|kwa mfano)\b/i.test(intro+' '+(hasCue?tail.l:''));
 return {start:nonempty[start].i,end:hasCue?tail.i:nonempty[end].i,options,sw,visual:/\b(?:picha|image|photo|illustration|visual|artistic|kidhani|kidhanifu|design|muonekano|style|mchoro|poster|flyer|logo)\b/i.test(intro)};
}
function renderFollowupChoices(el,choice,m){
 const group=document.createElement('div');group.className='wise-followup-choices';group.setAttribute('role','group');group.setAttribute('aria-label',choice.sw?'Chagua jibu':'Choose an option');
 const chat=active,g=generation;
 for(const option of choice.options){
  const b=document.createElement('button');b.type='button';b.className='wise-choice';
  const label=document.createElement('span');label.textContent=option;
  const arrow=document.createElement('span');arrow.className='wise-choice-arrow';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');b.append(label,arrow);
  b.onclick=()=>{
   if(!session||busy||g!==generation||chat!==active||messages.at(-1)?.id!==m.id)return;
   const p=$('prompt');
   if(p.value.trim()||pendingMedia||pendingEdit?.result){status(choice.sw?'Malizia ujumbe uliopo, kisha chagua tena.':'Finish your current draft before choosing.');return}
   const answer=(choice.sw?'Nimechagua: ':'I choose: ')+option;
   setImageNext(false);setSearchNext(false);p.value=answer;resizeComposer();
   $('compose').requestSubmit();
  };
  group.append(b);
 }

 el.append(group);
}
function renderAnswer(el,text,m=null){const {body,sources,images}=splitWebSources(text);const choice=m&&m.id===messages.at(-1)?.id?extractFollowupChoices(body):null;
 if(images.length){const gallery=document.createElement('div');gallery.className='web-gallery';const track=document.createElement('div');track.className='web-image-track';const label=document.createElement('small');label.textContent='Web image examples · Tavily';let remaining=images.length;for(const s of images){const link=document.createElement('a');link.href=s.url;link.target='_blank';link.rel='noopener noreferrer';const img=document.createElement('img');img.alt=s.description||'Related search image';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>{link.remove();if(--remaining===0){track.remove();label.textContent='Related images could not load from their websites.'}},{once:true});const domain=document.createElement('small');domain.className='web-example-domain';domain.textContent=new URL(s.url).hostname.replace(/^www\./i,'');link.append(img,domain);track.append(link);img.src=s.url}gallery.append(track,label);el.append(gallery)}
 const lines=body.split('\n');let code=null;const cells=l=>l.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(s=>s.trim());
 for(let i=0;i<lines.length;i++){if(choice&&i===choice.start){renderFollowupChoices(el,choice,m);i=choice.end;continue}const line=lines[i];if(/^\s*\x60{3}/.test(line)){if(code){el.append(code);code=null}else{code=document.createElement('pre');code.className='answer-code'}continue}if(code){code.textContent+=line+'\n';continue}
 if(line.includes('|')&&i+1<lines.length&&/^\s*\|?\s*:?-{3,}/.test(lines[i+1])&&cells(lines[i+1]).every(c=>/^:?-{3,}:?$/.test(c))&&cells(line).length===cells(lines[i+1]).length&&cells(line).length>1){const wrap=document.createElement('div');wrap.className='answer-table-wrap';const t=document.createElement('table');const head=document.createElement('thead'),hr=document.createElement('tr');for(const val of cells(line)){const th=document.createElement('th');th.scope='col';answerInline(th,val,sources);hr.append(th)}head.append(hr);t.append(head);const count=cells(line).length,tb=document.createElement('tbody');i+=2;while(i<lines.length&&lines[i].includes('|')&&cells(lines[i]).length===count){const tr=document.createElement('tr');for(const val of cells(lines[i])){const td=document.createElement('td');answerInline(td,val,sources);tr.append(td)}tb.append(tr);i++}i--;t.append(tb);wrap.append(t);el.append(wrap);continue}
 if(/^\s*(\*\*\*+|---+)\s*$/.test(line)){el.append(document.createElement('hr'));continue}const direct=navigationSource(line,sources);if(direct){el.append(sourceCard(direct));continue}const p=document.createElement('div');const clean=line.replace(/^#{1,6}\s+/,'').replace(/^[-*]\s+/,'• ');if(/^#{1,6}\s+/.test(line))p.className='answer-heading';answerInline(p,clean,sources);el.append(p)}if(code)el.append(code);
 renderSourceSummary(el,sources);}
function openImages(prefill=''){if(!session||imageBusy)return;if(typeof prefill==='string'&&prefill){$('imageVariation').hidden=true;$('imagePrompt').value=prefill;$('imageStatus').textContent='Ready';$('imageResult').hidden=true;$('imageResult').removeAttribute('src');$('saveImage').hidden=true;$('saveImage').removeAttribute('href')}if(!$('imageStudio').open)$('imageStudio').showModal()}
function closeImages(){$('imageVariation').hidden=true;imageGeneration++;imageBusy=false;const d=$('imageStudio');if(d.open)d.close();$('imageResult').hidden=true;$('imageResult').removeAttribute('src');$('saveImage').hidden=true;$('saveImage').removeAttribute('href');$('imagePrompt').value='';$('imageStatus').textContent='';$('generateImage').disabled=false}
$('closeImages').onclick=closeImages;$('imageStudio').addEventListener('cancel',e=>{e.preventDefault();closeImages()});
$('imageVariation').onclick=()=>$('generateImage').click();
$('generateImage').onclick=async()=>{if(imageBusy||!session)return;const prompt=$('imagePrompt').value.trim();if(!prompt)return;const g=generation,ig=++imageGeneration;imageBusy=true;$('generateImage').disabled=true;$('imageStatus').textContent='Creating & checking image…';$('imageVariation').hidden=true;$('imageResult').hidden=true;$('saveImage').hidden=true;try{const data=await aiAPI('image',{prompt});if(g!==generation||ig!==imageGeneration)return;if(typeof data.image!=='string'||!/^[A-Za-z0-9+/=]+$/.test(data.image))throw Error('Invalid image response');const src='data:image/jpeg;base64,'+data.image;$('imageResult').src=src;$('imageResult').hidden=false;$('saveImage').href=src;$('saveImage').hidden=false;$('imageStatus').textContent=data.verification==='reviewed'?'':'Visual review incomplete';$('imageVariation').hidden=false;}catch(e){if(g===generation&&ig===imageGeneration)$('imageStatus').textContent=e.message||'Image generation failed'}finally{if(ig===imageGeneration){imageBusy=false;$('generateImage').disabled=false}}};


const ACTION_ICONS={"copy":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"3\"/><path d=\"M16 4H7a3 3 0 0 0-3 3v9\"/></svg>","up":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 10v10H4V10zm0 0 5-7c2 0 3 2 2 4l-1 3h5a3 3 0 0 1 3 3l-2 6a2 2 0 0 1-2 1H7\"/></svg>","down":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g transform=\"rotate(180 12 12)\"><path d=\"M7 10v10H4V10zm0 0 5-7c2 0 3 2 2 4l-1 3h5a3 3 0 0 1 3 3l-2 6a2 2 0 0 1-2 1H7\"/></g></svg>","share":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.7 10.5 6.6-4m-6.6 7 6.6 4\"/></svg>","more":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","retry":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 14-2l1 3M4 15l1 3a8 8 0 0 0 14-2\"/></svg>","branch":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 5h4c4 0 4 14 8 14h3m-5-5 5 5-5 5M5 19h4c4 0 4-14 8-14h3m-5-5 5 5-5 5\"/></svg>","voice":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4\"/></svg>"};
const feedback=new Map();let selectedResponse=null,voiceConversation=false;
function actionButton(label,icon,fn){const b=button('',fn);b.setAttribute('aria-label',label);b.title=label;b.innerHTML=icon;return b}
async function copyText(text){try{await navigator.clipboard.writeText(text);status('Copied')}catch{status('Clipboard unavailable. Select the text to copy.')}}
async function shareText(text,title){if(!await wiseConfirm('Share this text outside your private workspace?'))return;try{if(navigator.share){await navigator.share({title,text})}else{await copyText(text)}}catch(e){if(e.name!=='AbortError')status('Share unavailable')}}
function answerActions(m){const bar=document.createElement('div');bar.className='answer-actions';const key=m.id||m.created_at;bar.append(actionButton('Copy',ACTION_ICONS.copy,()=>copyText(readableAnswer(m.content))));for(const [value,icon] of [['up',ACTION_ICONS.up],['down',ACTION_ICONS.down]]){const b=actionButton(value==='up'?'Good response':'Bad response',icon,()=>{if(feedback.get(key)===value)feedback.delete(key);else feedback.set(key,value);for(const x of bar.querySelectorAll('[data-feedback]'))x.setAttribute('aria-pressed',String(feedback.get(key)===x.dataset.feedback));status(feedback.has(key)?'Feedback noted for this session':'Feedback cleared')});b.dataset.feedback=value;b.setAttribute('aria-pressed',String(feedback.get(key)===value));bar.append(b)}bar.append(actionButton('Read aloud or stop',SPEAKER,()=>readAnswer(readLiveArtifact(m.content)?.title||m.content,replyLanguages.get(m.created_at))),actionButton('Share response',ACTION_ICONS.share,()=>shareText(readableAnswer(m.content),'WISE AI response')),actionButton('More response options',ACTION_ICONS.more,()=>openResponseOptions(m)));return bar}
function openResponseOptions(m){selectedResponse=m;$('responseDate').textContent=new Date(m.created_at).toLocaleString();$('responseModel').textContent='Engine · '+(m.model||'WISE Auto');$('retryResponse').disabled=busy||!aiEnabled||!m.id||messages.at(-1)?.id!==m.id||/\[Attachment analyzed:/.test(messages[messages.indexOf(m)-1]?.content||'');$('branchResponse').disabled=busy;$('responseMenu').showModal()}
function closeResponseOptions(){selectedResponse=null;if($('responseMenu').open)$('responseMenu').close()}
$('closeResponseMenu').onclick=closeResponseOptions;$('responseMenu').addEventListener('cancel',e=>{e.preventDefault();closeResponseOptions()});$('responseMenu').addEventListener('click',e=>{if(e.target===$('responseMenu')){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeResponseOptions()}});
$('retryResponse').onclick=()=>{const m=selectedResponse,id=active;closeResponseOptions();if(!m?.id||messages.at(-1)?.id!==m.id)return;run(g=>generateReply(g,id,m.id))};
$('shareChat').onclick=()=>{const content=messages.map(m=>(m.role==='user'?'You':'WISE AI')+': '+m.content).join('\n\n');closeResponseOptions();shareText(content,'WISE AI chat text')};
$('branchResponse').onclick=async()=>{const m=selectedResponse,source=active,index=messages.indexOf(m),sourceProject=chats.find(c=>c.id===source)?.project_id||null;closeResponseOptions();if(index<0||!source)return;if(messages.length>=500&&!await wiseConfirm('Only the latest 500 messages are loaded. Branch using the available messages?'))return;const snapshot=messages.slice(0,index+1).map(x=>({role:x.role,content:x.content,created_at:x.created_at}));run(async g=>{const uid=userId(),title=('Branch · '+(chats.find(c=>c.id===source)?.title||'New chat')).slice(0,100);const made=await table('wise_chats','',{method:'POST',prefer:'return=representation',body:{user_id:uid,project_id:sourceProject,title}});if(g!==generation)return;const id=made[0].id;try{const copies=await table('wise_messages','',{method:'POST',prefer:'return=representation',body:snapshot.map(x=>({...x,user_id:uid,chat_id:id}))});if(g!==generation)return;active=id;project=sourceProject;messages=copies.sort((a,b)=>a.created_at.localeCompare(b.created_at));setPage('home');await refreshLists(g);status('Branch created · original chat unchanged')}catch(e){if(g===generation){try{await table('wise_chats','id=eq.'+encodeURIComponent(id),{method:'DELETE'})}catch{}throw e}}})};

let callPaused=false,callExpired=false,callTurns=0,callTimer=null,listenTimer=null,callLanguage='sw-TZ';
function setCallState(label,state){$('callState').textContent=label;$('voiceCall').dataset.state=state}
function pauseCall(label='Paused'){callPaused=true;clearTimeout(listenTimer);stopDictation();stopSpeaking();setCallState(label,'paused');$('callMute').hidden=true;$('callResume').hidden=false}
function endVoiceCall(){voiceConversation=false;callPaused=false;callExpired=false;clearTimeout(callTimer);clearTimeout(listenTimer);stopDictation();stopSpeaking();$('voiceMode').setAttribute('aria-pressed','false');if($('voiceCall').open)$('voiceCall').close();$('callTranscript').textContent='';$('callStart').hidden=false;$('callMute').hidden=true;$('callResume').hidden=true;$('callLanguage').disabled=false;setCallState('Ready to talk','ready')}
function scheduleListen(){clearTimeout(listenTimer);if(!voiceConversation||callPaused||!session||document.hidden)return;listenTimer=setTimeout(()=>{if(!voiceConversation||callPaused||!session||document.hidden)return;if(busy||speaking){scheduleListen();return}if(callTurns>=20){pauseCall('Call limit reached. End the call to start again.');return}startListening()},350)}
function startListening(){if(!voiceConversation||callPaused||busy||speaking||recognition)return;const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){pauseCall('This browser does not support speech recognition.');return}const r=new Speech(),g=generation;let final='',interim='';recognition=r;r.lang=callLanguage;r.interimResults=true;r.continuous=false;setCallState('Listening…','listening');r.onresult=e=>{if(recognition!==r||g!==generation)return;final='';interim='';for(const x of e.results){if(x.isFinal)final+=x[0].transcript+' ';else interim+=x[0].transcript+' '}$('callTranscript').textContent=(final+interim).trim()};r.onerror=e=>{if(recognition!==r)return;recognition=null;if(e.error==='no-speech'){pauseCall('No speech detected. Tap Continue to speak.');return}pauseCall('Microphone: '+e.error)};r.onend=()=>{if(recognition!==r)return;recognition=null;if(!voiceConversation||callPaused||g!==generation)return;const text=final.trim();if(!text){pauseCall('No speech detected. Tap Continue.');return}callTurns++;$('prompt').value=text;resizeComposer();setCallState('Thinking…','thinking');$('compose').requestSubmit()};try{r.start()}catch{recognition=null;pauseCall('Microphone could not start. Check permission.')}}
$('voiceMode').onclick=()=>{if(voiceConversation){endVoiceCall();return}if(!session||busy)return;if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){status('Speech recognition unavailable in this browser.');return}if($('prompt').value.trim()){status('Send or clear the draft before starting a call.');return}const last=messages.at(-1);const lang=document.body.dataset.page==='dot'?'sw':last?.role==='assistant'?(replyLanguages.get(last.created_at)||guessSpeechLang(last.content)):'sw';$('callLanguage').value=lang?.startsWith('en')?'en-US':lang?.startsWith('es')?'es-ES':'sw-TZ';$('callAttribution').hidden=$('callLanguage').value!=='sw-TZ';$('callName').textContent=document.body.dataset.page==='dot'?'WISE Dot':'WISE Voice';$('voiceCall').showModal()};
$('callLanguage').onchange=()=>{$('callAttribution').hidden=$('callLanguage').value!=='sw-TZ'};
$('callStart').onclick=async()=>{if(!session||busy)return;callLanguage=$('callLanguage').value;if(!await wiseConfirm('Start microphone? Your browser processes audio. Reply text may be sent to the voice provider.'))return;voiceConversation=true;callPaused=false;callExpired=false;callTurns=0;$('callLanguage').disabled=true;$('callStart').hidden=true;$('callMute').hidden=false;$('voiceMode').setAttribute('aria-pressed','true');callTimer=setTimeout(()=>{if(voiceConversation){callExpired=true;pauseCall('Ten-minute call limit reached. End the call to start again.')}},600000);startListening()};
$('callMute').onclick=()=>pauseCall();$('callResume').onclick=()=>{if(callTurns>=20||callExpired)return;callPaused=false;$('callResume').hidden=true;$('callMute').hidden=false;scheduleListen()};$('callPlay').onclick=()=>pendingPlayback?.();$('endCall').onclick=endVoiceCall;$('voiceCall').addEventListener('cancel',e=>{e.preventDefault();endVoiceCall()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('voiceCall').open)endVoiceCall()});

const DOT_TITLE='WISE Dot · Private companion';
let homeView=null,dotView=null,lastChatPage='home';
function isDotChat(c){return c?.title===DOT_TITLE&&!c.project_id}
function rememberCurrent(){const page=document.body.dataset.page;if(page!=='home'&&page!=='dot')return;const view={active,messages,project,draft:$('prompt').value};if(page==='dot')dotView=view;else homeView=view;lastChatPage=page}
function loadView(view){setAgentMode(false);pendingEdit=null;clearMedia();active=view?.active||null;messages=view?.messages||[];project=view?.project||null;$('prompt').value=view?.draft||'';resizeComposer()}
function switchWorkspace(page,fresh=false){if(!session||busy)return;setSearchNext(false);setImageNext(false);const current=document.body.dataset.page||'home';sidebar(false);if(page===current&&!fresh)return;rememberCurrent();endVoiceCall();stopDictation();stopSpeaking();voiceConversation=false;$('voiceMode').setAttribute('aria-pressed','false');if(page==='more'){setPage('more');render();return}if(page==='home'){loadView(fresh?null:homeView);if(fresh)homeView=null;setPage('home');lastChatPage='home';render();if(fresh)$('prompt').focus();return}const existing=chats.find(isDotChat);if(dotView){loadView(dotView);setPage('dot');lastChatPage='dot';render();return}if(!existing){loadView(null);setPage('dot');lastChatPage='dot';render();return}run(async g=>{const rows=await table('wise_messages','select=id,role,content,model,created_at&chat_id=eq.'+encodeURIComponent(existing.id)+'&order=created_at.desc&limit=500');if(g!==generation)return;loadView({active:existing.id,messages:rows.reverse(),project:null});setPage('dot');lastChatPage='dot';render()})}
$('dotCall').onclick=()=>{$('voiceMode').click()};$('moreSettings').onclick=()=>{if(mobile.matches)sidebar(true);showSide('settings')};
for(const b of document.querySelectorAll('[data-dot-prompt]'))b.onclick=()=>{if(!busy){$('prompt').value=b.dataset.dotPrompt;resizeComposer();$('prompt').focus()}};
const TOOL_CARDS=[['WISE Agent','chat','#80a8ee','Plan and execute bounded tasks in chat'],['Projects','folder','#60c8f7','Open project workspace'],['Images','image','#eab75a','Generate illustrations'],['Videos','video','#ac92f9','Turn generated images into a short animated video'],['Scheduled','clock','#b48cf5','Run recurring prompt jobs on a cron'],['Developer Workspace','code','#78a5ff','Edit, review and generate source files'],['Project Builder','folder','#78a5ff','Build and update multi-file starter projects'],['WISE Hosting','globe','#72b4ed','Publish and manage frontend website links'],['Connected Apps','apps','#60d2c0','Browse public GitHub repositories and import source code'],['Deep Research','globe','#72b4ed','Two bounded public searches · up to 2 credits'],['Game Studio','game','#e3a166','Generate and play small HTML5 games'],['Cyber Lab','shield','#75c9a2','Local password and code security checks'],['WISE Connect','link','#7cb0e5','Webhook inbox for your sites and forms'],['Social Manager','share','#ee9bba','Plan post drafts with platform limits'],['WISE Academy','book','#e7c874','Short lessons with quizzes and practice'],['Customize','user','#b89af3','Appearance and voice settings']];
let devEpoch=0,devBusy=false,devDirty=false,devProposal=null,devUndo=null;
function toolSearchReset(){$('toolSearch').value='';renderTools()}
const DEV_EXT={js:'javascript',mjs:'javascript',ts:'typescript',py:'python',html:'html',htm:'html',css:'css',sql:'sql',json:'json',mq5:'mql5',mqh:'mql5',md:'markdown',txt:'text'};
function devFilename(name,language){const clean=String(name||'').trim().replace(/[^a-zA-Z0-9_. -]/g,'_').replace(/^\.+/,'').slice(0,100);return clean||'main.'+(Object.keys(DEV_EXT).find(k=>DEV_EXT[k]===language)||'txt')}
function devState(){return {name:devFilename($('devName').value,$('devLanguage').value),language:$('devLanguage').value,code:$('devCode').value}}
function devKey(){return 'wise-dev-draft-'+userId()}
function devStatus(t){$('devStatus').textContent=t}
function clearDevProposal(){devProposal=null;$('devResult').textContent='';$('devProposedCode').value='';$('devProposalPanel').hidden=true;$('devApply').disabled=true}
function devControls(){for(const id of ['devImport','devSave','devLoad','devValidate','devRun','devAction','devTask','devCode','devName','devLanguage','devPush'])$(id).disabled=devBusy;$('devPush').disabled=devBusy||!githubWriteReady;$('devApply').disabled=devBusy||!devProposal;$('devUndo').disabled=devBusy||!devUndo;$('devDownload').disabled=false}
function devChanged(){devDirty=true;clearDevProposal();devControls();devStatus('Unsaved changes · Save draft or download.')}
function loadDevState(d){$('devName').value=d.name||'';$('devLanguage').value=Object.values(DEV_EXT).includes(d.language)?d.language:'text';$('devCode').value=String(d.code||'').slice(0,24000);$('devTask').value='';devDirty=false;devUndo=null;clearDevProposal();devControls()}
function openDeveloper(){if(!session||busy||devBusy)return;sidebar(false);if(!$('developerDialog').open)$('developerDialog').showModal();devControls();devStatus(devDirty?'Unsaved changes': 'Ready · local editor');}
function closeDeveloper(force=false){if(force){devEpoch++;devBusy=false;devDirty=false;devUndo=null;clearDevProposal();$('devCode').value='';$('devName').value='';$('devTask').value='';$('devImportInput').value='';devStatus('');devControls()}else if(devBusy){devStatus('AI request is still active.');return}if($('developerDialog').open)$('developerDialog').close()}
$('devClose').onclick=()=>closeDeveloper();
$('developerDialog').addEventListener('cancel',e=>{e.preventDefault();closeDeveloper()});
for(const id of ['devCode','devName','devLanguage'])$(id).addEventListener('input',devChanged);
$('devSave').onclick=()=>{if(!session||devBusy)return;try{localStorage.setItem(devKey(),JSON.stringify(devState()));devDirty=false;devStatus('Draft saved on this device.')}catch{devStatus('Local save failed. Download your code instead.')}};
$('devLoad').onclick=async()=>{if(!session||devBusy)return;const g=generation;if(devDirty&&!await wiseConfirm('Replace the unsaved editor content with the saved draft?'))return;if(g!==generation||!session||devBusy)return;try{const raw=localStorage.getItem(devKey());if(!raw){devStatus('No saved draft on this device.');return}const d=JSON.parse(raw);if(!d||typeof d.code!=='string'||d.code.length>24000)throw Error('Invalid draft');loadDevState(d);devStatus('Local draft loaded.')}catch{devStatus('Could not load saved draft.')}};
$('devImport').onclick=()=>{if(!devBusy){$('devImportInput').value='';$('devImportInput').click()}};
$('devImportInput').onchange=async e=>{const f=e.target.files?.[0],g=generation,epoch=devEpoch;if(!f||!session||devBusy)return;const language=DEV_EXT[f.name.split('.').pop().toLowerCase()];if(!language||f.size>96000){devStatus('Choose a supported text source file under 96 KB.');return}try{const code=await f.text();if(code.length>24000||code.includes('\0'))throw Error('File exceeds editor limit or is not text.');if(g!==generation||epoch!==devEpoch||!$('developerDialog').open)return;if(devDirty&&!await wiseConfirm('Replace the unsaved editor content with this file?'))return;if(g!==generation||epoch!==devEpoch||devBusy)return;loadDevState({name:f.name,language,code});devDirty=true;devStatus('File imported · not saved yet.')}catch(e){if(g===generation&&epoch===devEpoch)devStatus(e.message||'Could not read source file.')}};
$('devDownload').onclick=()=>{if(!session)return;const d=devState(),url=URL.createObjectURL(new Blob([d.code],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=d.name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);devStatus('Download requested.')};
$('devPush').onclick=async()=>{if(!session||devBusy||!githubWriteReady)return;const name=$('devName').value.trim(),code=$('devCode').value;if(!/^[A-Za-z0-9_][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9_][A-Za-z0-9_.-]*){0,4}$/.test(name)){devStatus('Enter a simple file name such as app.js or src/app.js before pushing.');return}if(!code){devStatus('Nothing to push. Add file content first.');return}if(!await wiseConfirm('Push "'+name+'" to '+githubWriteRepo+'? This creates or updates the file in a new GitHub commit.'))return;devBusy=true;devControls();devStatus('Pushing to GitHub…');try{const data=await aiAPI('github-write',{path:name,content:code,message:'WISE AI: update '+name},30000);devStatus(data.commit?'Pushed to GitHub · commit '+data.commit:'Pushed to GitHub · '+githubWriteRepo+'/'+name)}catch(e){devStatus(e.message||'GitHub push failed.')}finally{devBusy=false;devControls()}};
$('devValidate').onclick=()=>{const d=devState();if(!d.code.trim()){devStatus('Enter code first.');return}if(d.language!=='json'){devStatus('Local validation currently supports JSON only. Use AI Review for other languages; no compiler is connected.');return}try{JSON.parse(d.code);devStatus('Valid JSON syntax.')}catch{devStatus('Invalid JSON syntax. Check commas, quotes and brackets.')}};
$('devRun').onclick=async()=>{if(!session||devBusy||busy)return;const d=devState(),action=$('devAction').value,task=$('devTask').value.trim();if(d.code.length>18000){devStatus('AI input limit: 18,000 characters. Review a smaller source file.');return}if(action!=='generate'&&!d.code.trim()){devStatus('Enter code first.');return}if(['generate','edit'].includes(action)&&!task){devStatus('Describe what to create or change.');return}const g=generation,epoch=++devEpoch;clearDevProposal();devBusy=true;devControls();devStatus('Analyzing with WISE AI…');try{const out=await aiAPI('developer',{action,language:d.language,code:d.code,task},70000);if(g!==generation||epoch!==devEpoch)return;if(out.kind==='proposal'&&typeof out.code==='string'&&out.code.trim()&&out.code.length<=24000){devProposal={code:out.code,source:d.code,language:d.language,name:d.name};$('devResult').textContent=(out.summary||'Proposed changes')+'\n\nModel: '+(out.model||'WISE AI')+'\nNot compiled or tested.';$('devProposedCode').value=out.code;$('devProposalPanel').hidden=false;devStatus('Proposal ready · review before applying.')}else if(out.kind==='review'&&typeof out.answer==='string'){$('devResult').textContent=out.answer+'\n\nModel: '+(out.model||'WISE AI')+'\nStatic AI analysis only.';devStatus('Review ready.')}else throw Error('Incomplete response. Original unchanged.')}catch(e){if(g===generation&&epoch===devEpoch)devStatus(e.message||'Developer AI unavailable. Original unchanged.')}finally{if(g===generation&&epoch===devEpoch){devBusy=false;devControls()}}};
$('devApply').onclick=()=>{if(!devProposal||devBusy)return;const d=devState(),p=devProposal;if(d.code!==p.source||d.language!==p.language||d.name!==p.name){clearDevProposal();devControls();devStatus('Source changed. Request a new proposal.');return}devUndo=d;$('devCode').value=p.code;devDirty=true;clearDevProposal();devControls();devStatus('Proposal applied · Undo or save draft. Code not executed.')};
$('devUndo').onclick=()=>{if(!devUndo||devBusy)return;const old=devUndo;loadDevState(old);devDirty=true;devStatus('Previous code restored.')};
let pbFiles=[],pbSelected=null,pbProposal=null,pbUndo=null,pbBusy=false,pbDirty=false,pbEpoch=0;
function pbPathValid(path){return typeof path==='string'&&path.length<=100&&/^(?:[a-zA-Z0-9_-]+\/){0,4}[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*\.(?:html|css|js|mjs|ts|py|sql|json|md|txt)$/i.test(path)}
function pbValidate(files,empty=false){
 if(!Array.isArray(files)||files.length>8||(!empty&&!files.length))throw Error('Project needs 1–8 supported source files.');
 const seen=new Set();let count=0;
 return files.map(f=>{if(!f||!pbPathValid(f.path)||typeof f.code!=='string'||f.code.length>12000||f.code.includes('\0')||seen.has(f.path.toLowerCase()))throw Error('Invalid or duplicate source file.');seen.add(f.path.toLowerCase());count+=f.code.length;if(count>24000)throw Error('Project exceeds 24,000 source characters.');return {path:f.path,code:f.code}})
}
function pbMerge(base,changes){
 const map=new Map(pbValidate(base,true).map(f=>[f.path.toLowerCase(),f]));
 for(const f of pbValidate(changes)){const old=map.get(f.path.toLowerCase());if(old&&old.path!==f.path)throw Error('File path casing changed.');map.set(f.path.toLowerCase(),f)}
 return pbValidate([...map.values()]);
}
function pbStatus(t){$('pbStatus').textContent=t}
function pbKey(){return 'wise-project-builder-'+userId()}
function pbName(){return $('pbName').value.trim().replace(/[^a-zA-Z0-9_ -]/g,'_').slice(0,70)||'wise-project'}
function pbClearProposal(){pbProposal=null;$('pbProposalPanel').hidden=true;$('pbSummary').textContent='';$('pbChanges').replaceChildren();$('pbProposedCode').value=''}
function pbControls(){
 for(const id of ['pbName','pbTask','pbNew','pbSave','pbLoad','pbBuild','pbFileList','pbCode','pbAddFile','pbRemoveFile','pbClose'])$(id).disabled=pbBusy;
 $('pbCode').disabled=pbBusy||!pbSelected;$('pbRemoveFile').disabled=pbBusy||!pbSelected;$('pbApply').disabled=pbBusy||!pbProposal;$('pbUndo').disabled=pbBusy||!pbUndo;$('pbExport').disabled=!pbFiles.length;$('pbPreview').disabled=!pbFiles.some(f=>/\.html$/i.test(f.path));$('pbDiscard').disabled=pbBusy;
}
function pbHidePreview(){$('pbPreviewFrame').hidden=true;$('pbPreviewFrame').removeAttribute('srcdoc')}
function pbRender(){
 if(!pbFiles.some(f=>f.path===pbSelected))pbSelected=pbFiles[0]?.path||null;
 const list=$('pbFileList');list.replaceChildren();
 if(!pbFiles.length){const o=document.createElement('option');o.textContent='No files yet';o.value='';list.append(o)}
 for(const f of pbFiles){const o=document.createElement('option');o.value=f.path;o.textContent=f.path;list.append(o)}
 list.value=pbSelected||'';$('pbCode').value=pbFiles.find(f=>f.path===pbSelected)?.code||'';$('pbCount').textContent=pbFiles.length+'/8 files';$('pbBuild').textContent=pbFiles.length?'Propose project changes':'Build project';pbControls();
}
function pbChanged(){pbDirty=true;pbClearProposal();pbHidePreview();pbControls();pbStatus('Unsaved changes · Save project or export ZIP.')}
function openProjectBuilder(){if(!session||busy||pbBusy)return;sidebar(false);if(!$('projectBuilderDialog').open)$('projectBuilderDialog').showModal();pbRender();pbStatus(pbDirty?'Unsaved project changes':'Ready · describe what to build.')}
function closeProjectBuilder(force=false){
 if(force){pbEpoch++;pbFiles=[];pbSelected=null;pbBusy=false;pbDirty=false;pbUndo=null;pbClearProposal();pbHidePreview();$('pbName').value='';$('pbTask').value='';pbRender();pbStatus('')}
 else if(pbBusy){pbStatus('Project request is active.');return}
 pbHidePreview();if($('projectBuilderDialog').open)$('projectBuilderDialog').close();
}
$('pbClose').onclick=()=>closeProjectBuilder();
$('projectBuilderDialog').addEventListener('cancel',e=>{e.preventDefault();closeProjectBuilder()});
$('pbName').oninput=pbChanged;
$('pbFileList').onchange=()=>{pbSelected=$('pbFileList').value;pbRender()};
$('pbCode').oninput=()=>{const f=pbFiles.find(f=>f.path===pbSelected);if(!f)return;const code=$('pbCode').value;try{pbValidate(pbFiles.map(x=>x===f?{path:f.path,code}:x));f.code=code;pbChanged()}catch(e){$('pbCode').value=f.code;pbStatus(e.message)}};
$('pbTask').oninput=()=>{if(pbProposal){pbClearProposal();pbControls();pbStatus('Request changed · build a new proposal.')}};
$('pbNew').onclick=async()=>{const g=generation;if(pbDirty&&!await wiseConfirm('Discard unsaved project changes?'))return;if(!session||g!==generation||pbBusy)return;pbFiles=[];pbSelected=null;pbUndo=null;pbDirty=false;pbClearProposal();pbHidePreview();$('pbName').value='';$('pbTask').value='';pbRender();pbStatus('New project · describe your idea.')};
$('pbAddFile').onclick=async()=>{if(!session||pbBusy)return;const g=generation,name=await wiseAction('Enter a relative file path, e.g. src/app.js','');if(g!==generation||!session||pbBusy||name===null)return;const path=String(name).trim();try{pbFiles=pbValidate([...pbFiles,{path,code:''}]);pbSelected=path;pbChanged();pbRender()}catch(e){pbStatus(e.message)}};
$('pbRemoveFile').onclick=async()=>{const g=generation,path=pbSelected;if(!path||pbBusy||!await wiseConfirm('Remove '+path+' from this project?'))return;if(g!==generation||!session||pbBusy||pbSelected!==path)return;pbUndo=pbFiles.map(f=>({...f}));pbFiles=pbFiles.filter(f=>f.path!==path);pbSelected=null;pbChanged();pbRender()};
$('pbSave').onclick=()=>{if(!session||pbBusy)return;try{localStorage.setItem(pbKey(),JSON.stringify({name:pbName(),files:pbValidate(pbFiles,true)}));pbDirty=false;pbStatus('Project saved on this device. One local project slot.')}catch(e){pbStatus('Could not save local project. Export ZIP instead.')}};
$('pbLoad').onclick=async()=>{if(!session||pbBusy)return;const g=generation;if(pbDirty&&!await wiseConfirm('Replace unsaved project with the saved draft?'))return;if(g!==generation||!session||pbBusy)return;try{const raw=localStorage.getItem(pbKey());if(!raw){pbStatus('No saved project on this device.');return}const d=JSON.parse(raw);const files=pbValidate(d.files,true);pbFiles=files;pbSelected=null;pbUndo=null;pbDirty=false;pbClearProposal();pbHidePreview();$('pbName').value=String(d.name||'').slice(0,70);$('pbTask').value='';pbRender();pbStatus('Saved project loaded.')}catch{pbStatus('Saved project could not be loaded.')}};
$('pbBuild').onclick=async()=>{
 if(!session||busy||pbBusy)return;const task=$('pbTask').value.trim();if(!task||task.length>3000){pbStatus('Describe what to build or change (max 3,000 characters).');return}
 let base;try{base=pbValidate(pbFiles,true)}catch(e){pbStatus(e.message);return}
 const g=generation,epoch=++pbEpoch;pbClearProposal();pbBusy=true;pbControls();pbStatus('WISE AI · preparing project files…');
 try{
  const out=await aiAPI('project-builder',{action:base.length?'update':'create',task,files:base},80000);
  if(g!==generation||epoch!==pbEpoch)return;
  const changes=pbValidate(out.files),merged=pbMerge(base,changes);
  pbProposal={base:JSON.stringify(base),merged,changes};
  $('pbSummary').textContent=String(out.summary||'Proposed project').slice(0,2000)+'\nModel: '+String(out.model||'WISE AI')+'\nNot compiled, tested or deployed.';
  for(const f of changes){const o=document.createElement('option');o.value=f.path;o.textContent=(base.some(b=>b.path===f.path)?'Modify: ':'New: ')+f.path;$('pbChanges').append(o)}
  $('pbChanges').value=changes[0].path;$('pbProposedCode').value=changes[0].code;$('pbProposalPanel').hidden=false;pbStatus('Proposal ready · '+changes.length+' file(s). Review and apply.');
 }catch(e){if(g===generation&&epoch===pbEpoch)pbStatus(e.message||'Project build failed. Existing files unchanged.')}
 finally{if(g===generation&&epoch===pbEpoch){pbBusy=false;pbControls()}}
};
$('pbChanges').onchange=()=>{$('pbProposedCode').value=pbProposal?.changes.find(f=>f.path===$('pbChanges').value)?.code||''};
$('pbDiscard').onclick=()=>{pbClearProposal();pbControls();pbStatus('Proposal discarded. Existing files unchanged.')};
$('pbApply').onclick=()=>{if(!pbProposal||pbBusy)return;if(JSON.stringify(pbFiles)!==pbProposal.base){pbClearProposal();pbControls();pbStatus('Project changed. Request a new proposal.');return}pbUndo=pbFiles.map(f=>({...f}));pbFiles=pbProposal.merged;pbSelected=pbProposal.changes[0].path;pbChanged();pbRender();pbStatus('Project changes applied · not executed. Save or export ZIP.')};
$('pbUndo').onclick=()=>{if(!pbUndo||pbBusy)return;pbFiles=pbUndo;pbUndo=null;pbSelected=null;pbChanged();pbRender();pbStatus('Previous project files restored.')};
function pbStaticPreview(files){
 const main=files.find(f=>f.path==='index.html')||files.find(f=>/\.html$/i.test(f.path));if(!main)throw Error('No HTML file to preview.');
 // Parse into an inert template, then reconstruct only static presentation elements.
 const template=document.createElement('template');template.innerHTML=main.code;
 const allowed=new Set('main section article aside header footer nav div span p h1 h2 h3 h4 h5 h6 ul ol li dl dt dd table thead tbody tfoot tr td th caption strong em b i u s small pre code blockquote hr br figure figcaption button label input textarea select option details summary fieldset legend'.split(' '));
 const skipped=new Set(['SCRIPT','STYLE','LINK','META','BASE','IFRAME','FRAME','OBJECT','EMBED','SVG','MATH','TEMPLATE','NOSCRIPT','TITLE','HEAD']);
 const wrapper=document.createElement('div');
 function copy(node,parent,depth){if(depth>60)return;if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return}if(node.nodeType!==1||skipped.has(node.tagName))return;let el=parent;const tag=node.tagName.toLowerCase();if(allowed.has(tag)){el=document.createElement(tag);for(const key of ['class','id','title','style','placeholder','value','colspan','rowspan','type','checked','selected'])if(node.hasAttribute(key))el.setAttribute(key,node.getAttribute(key));if(['button','input','textarea','select'].includes(tag))el.setAttribute('disabled','');parent.append(el)}for(const child of node.childNodes)copy(child,el,depth+1)}
 for(const child of template.content.childNodes)copy(child,wrapper,0);
 const css=files.filter(f=>/\.css$/i.test(f.path)).map(f=>f.code).concat([...template.content.querySelectorAll('style')].map(el=>el.textContent)).join('\n').replace(/<\/style/gi,'<\\/style');
 return '<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:16px;font-family:system-ui}'+css+'</style></head><body>'+wrapper.innerHTML+'</body></html>';
}
$('pbPreview').onclick=()=>{try{$('pbPreviewFrame').srcdoc=pbStaticPreview(pbFiles);$('pbPreviewFrame').hidden=false;pbStatus('Static HTML/CSS preview · scripts, network and forms disabled.')}catch(e){pbStatus(e.message)}};
function pbZip(files){
 const encoder=new TextEncoder(),chunks=[],directory=[];let offset=0,dirSize=0;
 const crc32=bytes=>{let crc=0xffffffff;for(const b of bytes){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return (crc^0xffffffff)>>>0};
 for(const f of pbValidate(files)){
  const name=encoder.encode(f.path),data=encoder.encode(f.code),crc=crc32(data),local=new Uint8Array(30+name.length),l=new DataView(local.buffer);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);local.set(name,30);
  const central=new Uint8Array(46+name.length),c=new DataView(central.buffer);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);central.set(name,46);
  chunks.push(local,data);directory.push(central);offset+=local.length+data.length;dirSize+=central.length;
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,directory.length,true);e.setUint16(10,directory.length,true);e.setUint32(12,dirSize,true);e.setUint32(16,offset,true);
 return new Blob([...chunks,...directory,end],{type:'application/zip'});
}
$('pbExport').onclick=()=>{if(!session)return;try{const url=URL.createObjectURL(pbZip(pbFiles)),link=document.createElement('a');link.href=url;link.download=pbName()+'.zip';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);pbStatus('ZIP download requested.')}catch(e){pbStatus(e.message||'Export failed.')}};
let hostingEpoch=0,hostingBusy=false,hostingTarget=null,hostingReady=false,hostingOriginValue=null;
function hostingStatus(t){$('hostingStatus').textContent=t}
function hostingControls(){
 $('hostingPublish').disabled=hostingBusy||!hostingReady||!hostingTarget||!$('hostingConfirm').checked;
 $('hostingRefresh').disabled=hostingBusy;$('hostingConfirm').disabled=hostingBusy||!hostingReady||!hostingTarget;
 for(const b of $('hostingList').querySelectorAll('button'))b.disabled=hostingBusy;
}
function closeHosting(force=false){
 if(hostingBusy&&!force){hostingStatus('Hosting request active.');return}
 hostingEpoch++;hostingBusy=false;hostingTarget=null;hostingReady=false;hostingOriginValue=null;$('hostingConfirm').checked=false;$('hostingList').replaceChildren();$('hostingTarget').textContent='';$('hostingStatus').textContent='';$('hostingSource').textContent='';
 if($('hostingDialog').open)$('hostingDialog').close();
}
function hostingLink(id){
 if(!hostingOriginValue||typeof id!=='string'||!/^[0-9a-f-]{36}$/i.test(id))return null;
 try{const u=new URL(hostingOriginValue);return u.protocol==='https:'&&u.origin!==location.origin&&u.origin===hostingOriginValue?u.origin+'/s/'+id+'/':null}catch{return null}
}
function renderHostedSites(data){
 const root=$('hostingList');root.replaceChildren();
 for(const site of (Array.isArray(data.sites)?data.sites:[]).slice(0,100)){
  const url=hostingLink(site.id);if(!url)continue;
  const row=document.createElement('div');row.className='hosting-row';
  const name=document.createElement('strong');name.textContent=String(site.title||'Website').slice(0,120);
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=url;
  const actions=document.createElement('div');actions.className='hosting-actions';
  const copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';copy.onclick=()=>copyText(url);
  const back=document.createElement('button');back.type='button';back.textContent='Rollback';back.onclick=()=>rollbackHostedSite(site.id);
  const remove=document.createElement('button');remove.type='button';remove.textContent='Unpublish';remove.onclick=()=>removeHostedSite(site.id);
  actions.append(copy,back,remove);row.append(name,link,actions);root.append(row);
 }
 if(!root.childElementCount){const p=document.createElement('p');p.textContent='No published websites found.';root.append(p)}
 if(data.partial){const p=document.createElement('p');p.textContent='Only the first page of sites is shown.';root.append(p)}
}
async function refreshHosting(){
 if(!session||hostingBusy)return;
 const g=generation,epoch=hostingEpoch;hostingBusy=true;hostingControls();hostingStatus('Checking hosting connection…');
 try{
  const info=await aiAPI('hosting-status',{},20000);if(g!==generation||epoch!==hostingEpoch)return;
  hostingReady=info.ready===true;hostingOriginValue=hostingReady?info.origin:null;
  if(!hostingReady){$('hostingList').replaceChildren();
   const hints={free_confirmation:'Set WISE_HOSTING_FREE_CONFIRMED (Text: true) after confirming Free Plan.',kv_binding:'Bind WISE_HOSTING_KV to the dedicated hosting namespace in wise-ai.',origin_missing:'Set WISE_HOSTING_ORIGIN (Text) to the public Worker HTTPS URL.',origin_invalid:'WISE_HOSTING_ORIGIN must be the separate public HTTPS origin, with no path.'};
   const reasons=Array.isArray(info.missing)?info.missing.map(x=>hints[x]).filter(Boolean):[];
   hostingStatus(reasons.length?'Hosting setup incomplete: '+reasons.join(' '):'Hosting not connected. Check the active wise-ai deployment and its runtime variables and KV binding.');return
  }
  const list=await aiAPI('hosting-list',{},20000);if(g!==generation||epoch!==hostingEpoch)return;
  renderHostedSites(list);hostingStatus('Hosting configured · '+hostingOriginValue+'. Public availability has not been independently checked.');
 }catch(e){if(g===generation&&epoch===hostingEpoch){hostingReady=false;hostingStatus(e.message||'Hosting unavailable.')}}
 finally{if(g===generation&&epoch===hostingEpoch){hostingBusy=false;hostingControls()}}
}
function openHosting(m=null){
 if(!session||busy||hostingBusy)return;sidebar(false);
 const artifact=m&&readLiveArtifact(m.content);hostingTarget=artifact&&m.id?{id:m.id,title:artifact.title,content:m.content}:null;
 $('hostingTarget').textContent=hostingTarget?'Publish: '+hostingTarget.title:'Manage published websites';
 $('hostingSource').textContent=artifact?.html||'';$('hostingSourceReview').hidden=!artifact;$('hostingSourceReview').open=false;
 $('hostingConfirm').checked=false;$('hostingConfirmWrap').hidden=!hostingTarget;$('hostingPublish').hidden=!hostingTarget;
 hostingEpoch++;hostingReady=false;hostingOriginValue=null;if(!$('hostingDialog').open)$('hostingDialog').showModal();hostingControls();void refreshHosting();
}
$('hostingClose').onclick=()=>closeHosting();
$('hostingDialog').addEventListener('cancel',e=>{e.preventDefault();closeHosting()});
$('hostingRefresh').onclick=()=>refreshHosting();
$('hostingConfirm').onchange=hostingControls;
$('hostingPublish').onclick=async()=>{
 if(!session||hostingBusy||!hostingReady||!hostingTarget||!$('hostingConfirm').checked)return;
 const g=generation,epoch=hostingEpoch,id=hostingTarget.id;hostingBusy=true;hostingControls();hostingStatus('Publishing approved website…');
 let success=false;
 try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(hostingTarget.content));if(g!==generation||epoch!==hostingEpoch)return;const digest=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');const result=await aiAPI('hosting-publish',{id,confirm:true,digest},30000);if(g!==generation||epoch!==hostingEpoch)return;const url=hostingLink(id);if(!result.ok||!url||result.url!==url)throw Error('Unexpected hosting response');success=true;$('hostingConfirm').checked=false;const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=url;$('hostingStatus').replaceChildren(document.createTextNode('Website saved to hosting storage. Public link may take time to become available: '),link);}
 catch(e){if(g===generation&&epoch===hostingEpoch)hostingStatus(e.message||'Publish failed.')}
 finally{if(g===generation&&epoch===hostingEpoch){hostingBusy=false;hostingControls();if(success){$('hostingRefresh').textContent='Refresh sites'}}}
};
async function removeHostedSite(id){
 if(!session||hostingBusy||!hostingReady)return;
 const g=generation,epoch=hostingEpoch;if(!await wiseConfirm('Unpublish this public website? Removal may take time and cannot recall downloaded copies.'))return;
 if(g!==generation||epoch!==hostingEpoch||!session||hostingBusy)return;
 hostingBusy=true;hostingControls();hostingStatus('Removing public website…');let success=false;
 try{const result=await aiAPI('hosting-unpublish',{id,confirm:true},30000);if(g!==generation||epoch!==hostingEpoch)return;if(!result.ok)throw Error('Unpublish failed');success=true;hostingStatus('Removal requested. Cached copies may remain briefly.')}
 catch(e){if(g===generation&&epoch===hostingEpoch)hostingStatus(e.message||'Unpublish failed.')}
 finally{if(g===generation&&epoch===hostingEpoch){hostingBusy=false;hostingControls();if(success)void refreshHosting()}}
}
async function rollbackHostedSite(id){
 if(!session||hostingBusy||!hostingReady)return;
 const g=generation,epoch=hostingEpoch;if(!await wiseConfirm('Restore the previous hosted version of this website? The current hosted copy stays in history.'))return;
 if(g!==generation||epoch!==hostingEpoch||!session||hostingBusy)return;
 hostingBusy=true;hostingControls();hostingStatus('Restoring previous version…');
 try{const out=await aiAPI('hosting-rollback',{id,confirm:true},30000);if(g!==generation||epoch!==hostingEpoch)return;hostingStatus(out.restored?'Previous version restored.':'No previous version stored for this site.');await refreshHosting()}
 catch(e){if(g===generation&&epoch===hostingEpoch)hostingStatus(e.message||'Rollback failed.')}
 finally{if(g===generation&&epoch===hostingEpoch){hostingBusy=false;hostingControls()}}
}

function researchDraft(value){
 const raw=String(value||'');if(!raw.trim())return '/research ';
 if(/^\/research(?:\s|$)/i.test(raw.trim()))return raw.trim()==='/research'?'/research ':raw;
 if(deepResearchIntent(raw))return raw;
 // Do not turn another explicit tool command into a research query.
 if(/^\/[a-z][\w-]*(?:\s|$)/i.test(raw.trim()))return null;
 return '/research '+raw;
}
function openDeepResearch(){
 if(!session||busy)return false;
 if(!searchEnabled){showToolNotice('Deep Research · Web search is not configured. A Tavily key and permitted plan are required.');return false}
 if(document.body.dataset.page!=='home')switchWorkspace('home');
 const p=$('prompt'),draft=researchDraft(p.value);
 if(draft===null){status('Existing command preserved. Finish or clear it before starting Deep Research.');p.focus();return false}
 setAgentMode(false);setImageNext(false);setSearchNext(false);p.value=draft;resizeComposer();p.focus();status('Deep Research · up to 2 basic search credits');return true
}
function openWiseAgent(){if(!session||busy)return;if(document.body.dataset.page!=='home')switchWorkspace('home');setImageNext(false);setSearchNext(false);setAgentMode(true);const p=$('prompt');p.value=p.value.replace(/^\/agent(?:-web)?(?:\s+|$)/i,'');resizeComposer();p.focus();status('WISE Agent · Ready. Tap the globe for optional web research.');}
const WISE_PLUGINS=[["gmail","Gmail","Email and inbox","https://mail.google.com","Productivity"],["drive","Google Drive","Drive, Docs, Sheets and Slides","https://drive.google.com","Productivity"],["calendar","Google Calendar","Calendar and events","https://calendar.google.com","Productivity"],["outlook","Outlook Email","Email and inbox","https://outlook.live.com","Productivity"],["canva","Canva","Graphics and creative designs","https://www.canva.com","Creative"],["github","GitHub","Browse public repositories","https://github.com","Developer",true],["wikipedia","Wikipedia","Search public encyclopedia articles","https://www.wikipedia.org","Research",true],["openlibrary","Open Library","Find books and authors","https://openlibrary.org","Research",true],["pypi","PyPI","Look up Python package metadata","https://pypi.org","Developer",true],["supabase","Supabase","Database and authentication","https://supabase.com","Developer"],["cloudflare","Cloudflare","Hosting and deployment","https://www.cloudflare.com","Developer"],["figma","Figma","UI and UX design","https://www.figma.com","Creative"],["notion","Notion","Notes and workspaces","https://www.notion.so","Productivity"],["slack","Slack","Team communication","https://slack.com","Productivity"],["teams","Microsoft Teams","Meetings and collaboration","https://teams.microsoft.com","Productivity"],["onedrive","OneDrive","Cloud files","https://onedrive.live.com","Productivity"],["dropbox","Dropbox","Cloud files","https://www.dropbox.com","Productivity"],["trello","Trello","Task boards","https://trello.com","Productivity"],["asana","Asana","Project management","https://asana.com","Productivity"],["linear","Linear","Issue tracking","https://linear.app","Developer"],["gitlab","GitLab","Search public projects","https://gitlab.com","Developer",true],["vercel","Vercel","Web deployment","https://vercel.com","Developer"],["netlify","Netlify","Web deployment","https://www.netlify.com","Developer"],["firebase","Firebase","App backend","https://firebase.google.com","Developer"],["youtube","YouTube","Search public videos","https://www.youtube.com","Media",true],["spotify","Spotify","Music and podcasts","https://open.spotify.com","Media"],["instagram","Instagram","Social media","https://www.instagram.com","Media"],["facebook","Facebook","Social media","https://www.facebook.com","Media"],["whatsapp","WhatsApp","Messaging","https://www.whatsapp.com","Media"],["telegram","Telegram","Messaging","https://telegram.org","Media"],["heygen","HeyGen","AI video creation","https://www.heygen.com","Creative"],["adobe","Adobe Express","Creative design","https://www.adobe.com/express/","Creative"],["microsoft","Microsoft 365","Office documents","https://www.microsoft365.com","Productivity"],["maps","Google Maps","Places and maps","https://maps.google.com","Research"]];
WISE_PLUGINS.push(...[["tradingview","TradingView","Trading charts and technical analysis","https://www.tradingview.com","Trading"],["gocharting","GoCharting","Order flow, options chain and volume profile","https://gocharting.com","Trading"],["mt5","MetaTrader 5","Forex, gold and broker charts","https://www.metatrader5.com","Trading"],["forexfactory","Forex Factory","Economic calendar and forex news","https://www.forexfactory.com","Trading"],["investing","Investing.com","Market news and economic calendar","https://www.investing.com","Trading"],["binance","Binance Market Data","Spot candles, RSI, SMA and volume","https://www.binance.com","Trading",true],["dexscreener","DEX Screener","DEX pairs, meme coins, liquidity and volume","https://dexscreener.com","Trading",true],["frankfurter","Frankfurter FX","Daily forex reference rates","https://frankfurter.dev","Trading",true],["coingecko","CoinGecko","Crypto market research · owner API key required","https://www.coingecko.com","Trading",true],["coinmarketcap","CoinMarketCap","Crypto market research · owner API key required","https://coinmarketcap.com","Trading",true],["cme","CME Group","Gold futures and options market information","https://www.cmegroup.com","Trading"],["fred","FRED","Macroeconomic and interest rate data · owner API key required","https://fred.stlouisfed.org","Trading",true],["myfxbook","Myfxbook","Forex analytics and economic calendar","https://www.myfxbook.com","Trading"],["coinbase","Coinbase","Public spot candles and indicators","https://www.coinbase.com","Trading",true],["kraken","Kraken","Public spot candles and indicators","https://www.kraken.com","Trading",true]]);
WISE_PLUGINS.push(['twelvedata','Twelve Data · Gold','XAU/USD intraday analysis · owner API key required','https://twelvedata.com','Trading',true]);
const WISE_MARKET_PROVIDERS=['binance','kraken','coinbase','dexscreener','frankfurter','coingecko','coinmarketcap','fred','twelvedata'];
const WISE_CANDLE_PROVIDERS=['binance','kraken','coinbase','twelvedata'];
const ACCOUNT_PLUGIN_IDS=['supabase','notion','slack','figma','firebase','trello','vercel'];
const ACCOUNT_PLUGIN_SETUP={supabase:'Owner setup: set WISE_SUPABASE_URL and WISE_SUPABASE_KEY in Cloudflare Worker secrets (anon key reads; service_role key also enables inserts).',notion:'Owner setup: set WISE_NOTION_TOKEN in Cloudflare Worker secrets and share your pages with the integration. Optional WISE_NOTION_PARENT for page creation.',slack:'Owner setup: set WISE_SLACK_BOT_TOKEN in Cloudflare Worker secrets and invite the bot to your channels.',figma:'Owner setup: set WISE_FIGMA_TOKEN in Cloudflare Worker secrets.',firebase:'Owner setup: set WISE_FIREBASE_PROJECT and WISE_FIREBASE_SERVICE_ACCOUNT (full service-account JSON) in Cloudflare Worker secrets.',trello:'Owner setup: set WISE_TRELLO_KEY and WISE_TRELLO_TOKEN in Cloudflare Worker secrets.',vercel:'Owner setup: set WISE_VERCEL_TOKEN in Cloudflare Worker secrets. Publish in chat with /vercel deploy.'};
const WISE_MARKET_SETUP={twelvedata:'Owner API key and permitted plan required. XAU/USD intraday candles; not broker quotes.',coingecko:'CoinGecko Demo API key required; aggregate crypto snapshot, not candles.',coinmarketcap:'CoinMarketCap API key and eligible quota required; aggregate crypto snapshot.',fred:'FRED API key required; published economic observations, not intraday quotes.'};
const WISE_MARKET_NOTES={binance:'Public spot candles. If Binance is unavailable, independent exchange data may be used with its source and exact pair clearly labeled.',kraken:'Public Kraken Spot candles; not broker quotes.',coinbase:'Public Coinbase Spot candles; 30m and 4h can be aggregated from complete smaller candles.',dexscreener:'DEX pair snapshots, liquidity and volume; not historical candles.',frankfurter:'Daily FX reference rates only; not intraday forex or gold.',tradingview:'Official charts website. A licensed or separately connected datafeed is needed for in-app analysis; no TradingView account data is connected.',gocharting:'Open the official platform for order flow, volume profile and options chain. No licensed feed connected.',mt5:'Broker-specific forex and gold candles need an authorized terminal or broker data bridge. No account connection or order execution.',forexfactory:'Open the official economic calendar. No direct calendar data integration connected.',investing:'Open official market news and calendar. No direct data integration connected.',cme:'Open official futures and options information. A licensed market feed is not connected.',myfxbook:'Open official analytics. Account/API authorization is not configured.'};
function marketWebsiteResearch(app,query){
 if(!app||app[4]!=='Trading'||app[5]||!Object.hasOwn(WISE_MARKET_NOTES,app[0]))return null;
 const q=String(query||'').trim();if(!q||q.length>160||webSensitive(q)||/https?:\/\/|[@<>]/i.test(q))return null;
 return '/search '+app[1]+' '+q+' public information and official sources';
}
function prepareMarketWebsiteResearch(){
 const draft=marketWebsiteResearch(pluginSelected,$('pluginQuery').value);if(!draft){$('pluginQueryStatus').textContent='Enter a public research question without account details.';return}
 closeConnectedApps();switchWorkspace('home');$('prompt').value=draft;resizeComposer();$('prompt').focus();status('Public web research draft · Send to review web permission. Not a connected market feed.');
}
let pluginSelected=null,pluginEpoch=0,pluginBusy=false,pluginInstalledOnly=false;
let connectEpoch=0,connectBusy=false,connectRepo='',connectPath='',connectFile=null;
function connectStatus(t){$('connectStatus').textContent=t}
function connectControls(){
 $('connectRepo').disabled=connectBusy;$('connectLoad').disabled=connectBusy;$('connectBack').disabled=connectBusy||!connectPath;$('connectImport').disabled=connectBusy||!connectFile;
 $('githubAccountBrowse').disabled=connectBusy;for(const b of $('githubQuick').querySelectorAll('button'))b.disabled=connectBusy||b.dataset.unreadable==='yes';for(const b of $('connectEntries').querySelectorAll('button'))b.disabled=connectBusy||b.dataset.unreadable==='yes';
}
function closeConnectedApps(force=false){
 $('pluginHealthResult').replaceChildren();
 resetDriveBrowser();resetGithubBrowser();$('pluginPublicSummary').hidden=true;pluginConnectionMap={};githubAccountState=null;githubPrivateMode=false;
 pluginEpoch++;pluginBusy=false;pluginSelected=null;pluginInstalledOnly=false;$('pluginSearch').value='';$('pluginResults').replaceChildren();$('pluginQuery').value='';$('pluginDetail').hidden=true;$('pluginDirectory').hidden=false;$('pluginGithub').hidden=true;
 connectEpoch++;connectBusy=false;connectRepo='';connectPath='';connectFile=null;$('connectRepo').value='';$('connectEntries').replaceChildren();$('connectLocation').textContent='';$('connectCode').textContent='';$('connectCode').hidden=true;connectStatus('');connectControls();
 if($('connectedDialog').open)$('connectedDialog').close();
}

function pluginIcon(app){const node=sourceIcon({url:app[3],title:app[1]});node.classList.add('plugin-logo');return node}
let pluginConnectionMap={},githubAccountState=null,githubPrivateMode=false;
function pluginStatus(app){if(Object.hasOwn(WISE_MARKET_SETUP,app[0]))return 'Owner API key required · Read only';if(app[4]==='Trading'&&!app[5])return 'Official website · Direct feed not connected';const s=pluginConnectionMap[app[0]];if(s?.unknown)return 'Status unavailable';if(s?.connected)return 'Connected · Read only';if(app[0]==='youtube')return s?.ready?'Public access · Video search':s?'Setup required · API key':'Checking setup';if(app[0]==='github')return s?.ready?'Ready to connect · Public access':'Public access · Private setup required';if(Object.hasOwn(googleApps,app[0]))return s?s.ready?'Ready to connect':'Setup required':'Checking connection';if(ACCOUNT_PLUGIN_IDS.includes(app[0])){const s=pluginConnectionMap[app[0]];if(s?.unknown)return 'Status unavailable';return s?.ready?'Connected · Owner key active':'Owner setup · API key required'}return app[5]?'Public access · No login needed':'Website only · Integration not available'}
function pluginCanPin(app){if(Object.hasOwn(WISE_MARKET_SETUP,app[0]))return false;return !!app[5]&&app[0]!=='youtube'}
function pluginAvailable(app){if(ACCOUNT_PLUGIN_IDS.includes(app[0]))return pluginConnectionMap[app[0]]?.ready===true;return !!app[5]||Object.hasOwn(googleApps,app[0])}
function pluginInstalledIds(){return [...new Set([...Object.keys(pluginConnectionMap).filter(id=>pluginConnectionMap[id]?.connected),...pluginPins(),...(pluginConnectionMap.youtube?.ready?['youtube']:[])])]}
async function refreshPluginConnections(){const g=generation;try{const s=await aiAPI('plugins-status',{},18000);if(g!==generation||!$('connectedDialog').open)return;pluginConnectionMap=s;if(!pluginSelected)pluginRender();else if(pluginSelected[0]==='youtube')$('pluginDetailStatus').textContent=pluginStatus(pluginSelected)}catch{if(g===generation&&$('connectedDialog').open&&!pluginSelected){pluginConnectionMap={drive:{unknown:true},gmail:{unknown:true},calendar:{unknown:true},github:{unknown:true},youtube:{unknown:true},dropbox:{unknown:true},supabase:{unknown:true},notion:{unknown:true},slack:{unknown:true},figma:{unknown:true}};pluginRender()}}}
async function checkGithubAccount(){const g=generation,epoch=pluginEpoch;try{const s=await aiAPI('github-private',{action:'status'},15000);if(g!==generation||epoch!==pluginEpoch)return;githubAccountState=s;pluginConnectionMap.github=s;$('githubAccountStatus').textContent=s.connected?'Connected · selected repository · Read only':s.ready?'Ready to connect selected repository':'Private setup required · Public repositories work without login';$('githubAccountConnect').textContent=s.mode==='oauth'?'Connect with GitHub':'Connect selected repository';$('githubAccountConnect').hidden=!s.ready||s.connected;$('githubAccountDisconnect').hidden=!s.connected;$('githubAccountBrowse').hidden=!s.connected;$('githubSetup').hidden=!!s.ready;$('pluginDetailStatus').textContent=pluginStatus(pluginSelected);$('pluginDetailStatus').classList.toggle('drive-connected',!!s.connected)}catch(e){if(g===generation&&epoch===pluginEpoch)$('githubAccountStatus').textContent=e.message}}

function pluginPins(){const defaults=['github','wikipedia','openlibrary','pypi','binance','dexscreener','frankfurter'];try{const v=JSON.parse(localStorage.getItem('wise-plugin-pins-'+userId())||'null');if(Array.isArray(v))return v.filter(id=>WISE_PLUGINS.some(x=>x[0]===id&&pluginCanPin(x)))}catch{}return defaults}
function pluginPin(id,on){const pins=new Set(pluginPins());on?pins.add(id):pins.delete(id);try{localStorage.setItem('wise-plugin-pins-'+userId(),JSON.stringify([...pins]))}catch{return false}return true}
const WISE_PLUGIN_ACTION_MARKS={"next":"<svg class=\"ui-icon wise-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg>","plus":"<svg class=\"ui-icon wise-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5.5v13m-6.5-6.5h13\"/></svg>","external":"<svg class=\"ui-icon wise-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13 5h6v6m0-6-9 9\"/><path d=\"M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5\"/></svg>"};
function pluginRender(){
 const q=$('pluginSearch').value.trim().toLowerCase(),pins=pluginInstalledIds(),installed=$('pluginInstalled'),list=$('pluginList');installed.replaceChildren();list.replaceChildren();
 $('pluginInstalledSection').hidden=!!q;$('pluginInstalled').hidden=pluginInstalledOnly;$('pluginListTitle').textContent=pluginInstalledOnly?'Installed & connected':q?'Search results':$('pluginCategory').value||'Popular';
 $('pluginInstalledToggle').textContent=pluginInstalledOnly?'Show all':'Installed & connected ›';
 for(const id of pins){const app=WISE_PLUGINS.find(x=>x[0]===id);if(!app)continue;const b=document.createElement('button');b.type='button';b.title=app[1];b.setAttribute('aria-label',app[1]);b.append(pluginIcon(app));b.onclick=()=>pluginOpen(app);installed.append(b)}
 const category=$('pluginCategory').value;const entries=WISE_PLUGINS.filter(x=>(!pluginInstalledOnly||pins.includes(x[0]))&&(!category||x[4]===category)&&(!q||x.slice(0,5).join(' ').toLowerCase().includes(q)));
 for(const app of entries){
  const row=document.createElement('div');row.className='plugin-row';const main=document.createElement('button');main.type='button';main.className='plugin-main';main.append(pluginIcon(app));const info=document.createElement('span'),name=document.createElement('strong'),desc=document.createElement('small');name.textContent=app[1];desc.textContent=app[2];const state=document.createElement('small');state.className='plugin-state';state.dataset.state=pluginConnectionMap[app[0]]?.connected?'connected':app[5]?'public':pluginAvailable(app)?'setup':'website';state.textContent=pluginStatus(app);info.append(name,desc,state);main.append(info);main.onclick=()=>void pluginSelectFromDirectory(app);
  const action=document.createElement('button');action.type='button';action.className='plugin-action';action.innerHTML=WISE_PLUGIN_ACTION_MARKS[pins.includes(app[0])?'next':pluginAvailable(app)?'plus':'external'];action.setAttribute('aria-label',(pins.includes(app[0])?'Open ':'View ')+app[1]);action.onclick=()=>void pluginSelectFromDirectory(app);row.append(main,action);list.append(row)
 }
 $('pluginEmpty').hidden=entries.length>0;
}
function pluginHome(){
 resetDriveBrowser();resetGithubBrowser();$('pluginPublicSummary').hidden=true;
 pluginEpoch++;pluginBusy=false;pluginSelected=null;connectEpoch++;connectBusy=false;connectRepo='';connectPath='';connectFile=null;$('connectRepo').value='';$('connectEntries').replaceChildren();$('connectLocation').textContent='';$('connectCode').textContent='';$('connectCode').hidden=true;connectStatus('');connectControls();$('pluginQuery').value='';$('pluginResults').replaceChildren();$('pluginDetail').hidden=true;$('pluginGithub').hidden=true;$('pluginDirectory').hidden=false;$('pluginTitle').textContent='Plugins';$('pluginSearchWrap').hidden=false;pluginRender();
}
function googleConnectorB64(bytes){return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
const googleApps={dropbox:{name:'Dropbox',note:'View file and folder names and modification dates only, in the app folder.',list:'List files',provider:'dropbox'},drive:{name:'Google Drive',note:'View file names, types and modification dates only.',list:'List recent files'},gmail:{name:'Gmail',note:'View sender, subject and date for recent inbox messages only. No bodies or attachments.',list:'List recent email headers'},calendar:{name:'Google Calendar',note:'View titles and times of upcoming primary-calendar events only (next 30 days).',list:'List upcoming events'}};
let driveConnectorState=null;

let driveRows=[],driveSynced=null,drivePartial=false,driveCategory='all';
const driveKinds={folder:['Folder','#e6b653','M3 6h7l2 2h9v12H3z'],doc:['Document','#6b9cff','M6 3h9l4 4v14H6z M9 12h7 M9 16h7'],sheet:['Spreadsheet','#48ba83','M5 3h14v18H5z M5 9h14 M5 15h14 M12 9v12'],slide:['Presentation','#e8b74a','M4 4h16v16H4z M7 8h10v7H7z'],image:['Image','#b193f5','M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M15 8h.1'],pdf:['PDF','#f07d7d','M6 3h9l4 4v14H6z M9 15h7 M9 11h4'],shortcut:['Shortcut','#94a7c2','M6 18 18 6 M8 6h10v10'],other:['File','#a3a3a3','M6 3h9l4 4v14H6z M14 3v5h5']};
function driveKind(mime){const t=String(mime||'').toLowerCase();if(t==='application/vnd.google-apps.folder')return 'folder';if(t.includes('google-apps.document')||t.includes('wordprocessingml')||t==='application/msword'||t==='text/plain')return 'doc';if(t.includes('google-apps.spreadsheet')||t.includes('spreadsheetml')||t==='application/vnd.ms-excel'||t==='text/csv')return 'sheet';if(t.includes('google-apps.presentation')||t.includes('presentationml')||t==='application/vnd.ms-powerpoint')return 'slide';if(t.startsWith('image/'))return 'image';if(t==='application/pdf')return 'pdf';if(t.includes('shortcut'))return 'shortcut';return 'other'}
function driveFilterRows(rows,category,query){const q=String(query||'').trim().toLowerCase();return rows.filter(x=>(category==='all'||driveKind(x.mimeType)===category)&&(!q||String(x.name||'').toLowerCase().includes(q)))}
function driveDate(value,withTime=false){const d=new Date(value);if(!Number.isFinite(d.getTime()))return 'Unknown date';return new Intl.DateTimeFormat(undefined,withTime?{hour:'numeric',minute:'2-digit'}:{day:'numeric',month:'short',year:'numeric'}).format(d)}
function driveIcon(kind){const [label,color,path]=driveKinds[kind];const el=document.createElement('span');el.className='drive-file-icon';el.style.setProperty('--file-accent',color);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');p.setAttribute('d',path);svg.append(p);el.append(svg);return el}
function driveEl(tag,cls,value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
function resetDriveBrowser(){driveRows=[];driveSynced=null;drivePartial=false;driveCategory='all';$('driveFiles').replaceChildren();$('driveBrowser').hidden=true;$('driveSearch').value='';$('driveQuick').replaceChildren();$('driveSummary').replaceChildren();$('driveFilters').replaceChildren();$('driveCount').textContent='';}

driveKinds.mail=['Email','#e87979','M3 5h18v14H3z M3 6l9 7 9-7'];
driveKinds.event=['Event','#6b9cff','M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M8 14h4'];
driveKinds.code=['Source file','#8ca9f7','M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18'];
driveKinds.result=['Result','#8ca9f7','M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h5'];
function workspaceStats(root,items){root.replaceChildren();for(const [label,value] of items){const card=driveEl('div','drive-stat');card.append(driveEl('small','',label),driveEl('strong','',String(value)));root.append(card)}}
function workspaceDateTime(value){if(/^\d{4}-\d{2}-\d{2}$/.test(value||''))return value+' · All day';const d=new Date(value);return Number.isFinite(d.getTime())?new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(d):'Unknown time'}
function renderGoogleOther(app){const gmail=app==='gmail',query=$('driveSearch').value.trim().toLowerCase(),rows=driveRows.filter(x=>[x.name,x.mimeType,x.modifiedTime].some(v=>String(v||'').toLowerCase().includes(query)));$('driveBrowser').hidden=false;$('driveWorkspaceLabel').textContent=(gmail?'GMAIL':'GOOGLE CALENDAR')+' / READ ONLY';$('driveWorkspaceTitle').textContent=gmail?'Your inbox':'Your schedule';$('driveSearch').placeholder=gmail?'Search loaded email headers':'Search loaded events';$('driveFilters').replaceChildren();$('driveQuickWrap').hidden=true;$('driveRecentTitle').textContent=gmail?'Recent emails':'Upcoming events';workspaceStats($('driveSummary'),[[gmail?'Emails loaded':'Events loaded',driveRows.length],['Access','Read only'],['Last sync',driveDate(driveSynced,true)]]);$('driveCount').textContent=rows.length+' of '+driveRows.length+' loaded';$('driveScope').textContent=(drivePartial?'Partial results. ':'')+(gmail?'Sender, subject and date only.':'Upcoming primary calendar events only.')+' Search applies to loaded items.';$('driveFiles').replaceChildren();for(const f of rows){const row=driveEl('div','drive-file-card'),info=driveEl('div','drive-file-info');info.append(driveEl('strong','',f.name||'Untitled'),driveEl('small','',gmail?(f.mimeType||'Unknown sender')+' · '+workspaceDateTime(f.modifiedTime):'Starts: '+workspaceDateTime(f.mimeType)+' · Ends: '+workspaceDateTime(f.modifiedTime)));row.append(driveIcon(gmail?'mail':'event'),info);$('driveFiles').append(row)}if(!rows.length)$('driveFiles').append(driveEl('p','drive-empty',query?'No matching items.':gmail?'No recent email headers.':'No upcoming events.'))}

function renderDriveBrowser(){const app=pluginSelected?.[0];if(!Object.hasOwn(googleApps,app||'')||!driveConnectorState?.connected||!driveSynced)return;if(app!=='drive'&&app!=='dropbox'){renderGoogleOther(app);return}$('driveWorkspaceLabel').textContent=(app==='dropbox'?'DROPBOX':'GOOGLE DRIVE')+' / READ ONLY';$('driveWorkspaceTitle').textContent='Your workspace';$('driveSearch').placeholder='Search recent files';$('driveRecentTitle').textContent='Recent files';const count=driveRows.filter(x=>driveKind(x.mimeType)==='folder').length;const query=$('driveSearch').value,filtered=driveFilterRows(driveRows,driveCategory,query);$('driveBrowser').hidden=false;$('driveSummary').replaceChildren();for(const [label,value] of [['Recent files',String(driveRows.length-count)],['Recent folders',String(count)],['Last sync',driveDate(driveSynced,true)]]){const card=driveEl('div','drive-stat');card.append(driveEl('small','',label),driveEl('strong','',value));$('driveSummary').append(card)}
 $('driveFilters').replaceChildren();for(const [id,label] of [['all','All'],['folder','Folders'],['doc','Docs'],['sheet','Sheets'],['slide','Slides'],['image','Images'],['pdf','PDF'],['shortcut','Shortcuts'],['other','Other']]){const b=driveEl('button','drive-filter',label);b.type='button';b.setAttribute('aria-pressed',String(driveCategory===id));b.onclick=()=>{driveCategory=id;renderDriveBrowser();$('driveFilters').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})};$('driveFilters').append(b)}
 const quick=driveRows.filter(x=>driveKind(x.mimeType)==='folder').slice(0,3);$('driveQuickWrap').hidden=!quick.length||!!query.trim()||driveCategory!=='all';$('driveQuick').replaceChildren();for(const f of quick){const b=driveEl('button','drive-quick-card');b.type='button';b.append(driveIcon('folder'),driveEl('strong','',f.name||'Untitled'),driveEl('small','','Filter by name'));b.onclick=()=>{driveCategory='folder';$('driveSearch').value=f.name||'';renderDriveBrowser();$('driveRecentTitle').scrollIntoView({block:'nearest'})};$('driveQuick').append(b)}
 $('driveCount').textContent=filtered.length+' of '+driveRows.length+' loaded';$('driveFiles').replaceChildren();for(const f of filtered){const kind=driveKind(f.mimeType),row=driveEl('div','drive-file-card'),info=driveEl('div','drive-file-info');info.append(driveEl('strong','',f.name||'Untitled'),driveEl('small','',driveKinds[kind][0]+' · '+driveDate(f.modifiedTime)));row.append(driveIcon(kind),info);$('driveFiles').append(row)}if(!filtered.length)$('driveFiles').append(driveEl('p','drive-empty',query.trim()||driveCategory!=='all'?'No matching items in loaded results.':'No recent files found.'));
 $('driveScope').textContent=(drivePartial?'Showing up to 30 items. More may be available in '+googleApps[app].name+'.':'Showing items returned by '+googleApps[app].name+'.')+' Search and filters apply only to loaded items.';
}
$('driveSearch').addEventListener('input',renderDriveBrowser);

async function checkDriveConnector(){
 const g=generation,epoch=pluginEpoch,app=pluginSelected[0];$('driveConnect').disabled=true;$('driveDisconnect').hidden=true;$('driveList').hidden=true;$('driveStatus').textContent='Checking connection…';
 try{const data=await aiAPI('connector-status',{app},15000);if(g!==generation||epoch!==pluginEpoch||!Object.hasOwn(googleApps,pluginSelected?.[0]||''))return;driveConnectorState=data;pluginConnectionMap[app]=data;$('driveStatus').textContent=!data.ready?(Array.isArray(data.issues)&&data.issues.length?'Setup required: '+data.issues.join(' · '):'OAuth setup required by WISE AI owner.'):data.connected?'Connected · Read only.':'Ready to connect · '+(app==='dropbox'?'Dropbox':'Google')+' will ask for permission.';$('driveConnect').disabled=!data.ready||data.connected;$('driveDisconnect').hidden=!data.connected;$('driveList').hidden=!data.connected;$('pluginDetailStatus').textContent=data.connected?'Connected · Read only':'Not connected · Owner OAuth setup required';$('pluginDetailStatus').classList.toggle('drive-connected',!!data.connected);$('driveConnect').hidden=!!data.connected;if(!data.connected)resetDriveBrowser();}catch(e){if(g===generation&&epoch===pluginEpoch)$('driveStatus').textContent=e.message}
}
async function startGoogleConnection(){
 if(!session||busy||pluginBusy||!Object.hasOwn(googleApps,pluginSelected?.[0]||'')||!driveConnectorState?.ready||driveConnectorState.connected)return;
 const g=generation,epoch=pluginEpoch,app=pluginSelected[0];pluginBusy=true;$('driveConnect').disabled=true;
 try{
 if(!await wiseConfirm('Connect '+googleApps[app].name+'? '+googleApps[app].note+' You will choose an account and grant permission on '+(app==='dropbox'?'Dropbox':'Google')+'.'))return;
 if(g!==generation||epoch!==pluginEpoch||!session||pluginSelected?.[0]!==app)return;
 const verifier=googleConnectorB64(crypto.getRandomValues(new Uint8Array(32))),challenge=googleConnectorB64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));const data=await aiAPI('connector-start',{app,confirm:true,challenge},18000);if(g!==generation||epoch!==pluginEpoch)return;const url=new URL(data.url);const provider=googleApps[app].provider||'google',valid=provider==='dropbox'?url.origin==='https://www.dropbox.com'&&url.pathname==='/oauth2/authorize':url.origin==='https://accounts.google.com'&&url.pathname==='/o/oauth2/v2/auth';if(!valid)throw Error('Invalid provider authorization URL');sessionStorage.setItem('wise-'+provider+'-verifier',JSON.stringify({owner:userId(),app,verifier,at:Date.now()}));location.assign(url.href)}
 catch(e){if(g===generation&&epoch===pluginEpoch){$('driveStatus').textContent=e.message;$('driveConnect').disabled=false}}finally{if(g===generation&&epoch===pluginEpoch){pluginBusy=false;$('driveConnect').disabled=!driveConnectorState?.ready||!!driveConnectorState?.connected}}
}
$('driveConnect').onclick=()=>void startGoogleConnection();
async function finishGoogleConnector(g,provider='google'){
 let pending,verifier;try{const raw=sessionStorage.getItem('wise-'+provider+'-return');if(!raw)return;sessionStorage.removeItem('wise-'+provider+'-return');pending=JSON.parse(raw);verifier=JSON.parse(sessionStorage.getItem('wise-'+provider+'-verifier')||'null');sessionStorage.removeItem('wise-'+provider+'-verifier')}catch{return}
 if(!session||g!==generation||!verifier||!Object.hasOwn(googleApps,verifier.app||'')||(googleApps[verifier.app].provider||'google')!==provider||verifier.owner!==userId()||Date.now()-verifier.at>600000){status('Authorization expired. Connect again.');return}
 if(pending.error){status('Authorization canceled or denied. Nothing installed.');if(!busy&&!devBusy){openConnectedApps();const app=WISE_PLUGINS.find(x=>x[0]===verifier.app);if(app&&$('connectedDialog').open)pluginOpen(app)}return}
 try{const out=await aiAPI('connector-finish',{app:verifier.app,code:pending.code,state:pending.state,verifier:verifier.verifier},25000);if(g===generation){status(out.connected?googleApps[verifier.app].name+' connected · Read only.':'Connection not completed.');if(out.connected){pluginConnectionMap[verifier.app]={ready:true,connected:true};if(!busy&&!devBusy){if(!$('connectedDialog').open)openConnectedApps();const app=WISE_PLUGINS.find(x=>x[0]===verifier.app);if(app&&$('connectedDialog').open){pluginOpen(app,false);await checkDriveConnector();}}}}}catch(e){if(g===generation){const message=e.message||'Authorization failed.';status(message);if(!busy&&!devBusy){openConnectedApps();const app=WISE_PLUGINS.find(x=>x[0]===verifier.app);if(app&&$('connectedDialog').open){pluginOpen(app,false);const epoch=pluginEpoch;await checkDriveConnector();if(g===generation&&epoch===pluginEpoch&&!driveConnectorState?.connected){$('driveStatus').textContent=message;$('driveStatus').setAttribute('role','alert')}}}}}
}
$('driveDisconnect').onclick=async()=>{
 if(!session||pluginBusy||!Object.hasOwn(googleApps,pluginSelected?.[0]||'')||!driveConnectorState?.connected)return;
 const g=generation,epoch=pluginEpoch,app=pluginSelected[0];if(!await wiseConfirm('Disconnect '+googleApps[app].name+' and revoke WISE AI access?'))return;if(g!==generation||epoch!==pluginEpoch||pluginBusy)return;pluginBusy=true;$('driveDisconnect').disabled=true;
 try{const result=await aiAPI('connector-disconnect',{app,confirm:true},20000);if(g!==generation||epoch!==pluginEpoch)return;resetDriveBrowser();await checkDriveConnector();if(g===generation&&epoch===pluginEpoch&&!result.revoked)$('driveStatus').textContent='Local connection removed. Provider revoke not confirmed. Remove access in '+(app==='dropbox'?'Dropbox connected apps settings.':'myaccount.google.com/permissions.')}catch(e){if(g===generation&&epoch===pluginEpoch)$('driveStatus').textContent=e.message}finally{if(g===generation&&epoch===pluginEpoch){pluginBusy=false;$('driveDisconnect').disabled=false}}
};
$('driveList').onclick=async()=>{
 if(!session||pluginBusy||!Object.hasOwn(googleApps,pluginSelected?.[0]||'')||!driveConnectorState?.connected)return;const g=generation,epoch=pluginEpoch,app=pluginSelected[0];pluginBusy=true;$('driveList').disabled=true;$('driveStatus').textContent='Loading recent items…';
 if(app!=='drive')$('driveFiles').replaceChildren();
 try{const out=await aiAPI('connector-list',{app},25000);if(g!==generation||epoch!==pluginEpoch)return;
 driveRows=(Array.isArray(out.files)?out.files:[]).slice(0,30);driveSynced=new Date();drivePartial=!!out.partial;renderDriveBrowser();$('driveList').textContent=app==='drive'||app==='dropbox'?'Refresh files':app==='gmail'?'Refresh inbox':'Refresh events';$('driveStatus').textContent='Connected · Read only.';
 }catch(e){if(g===generation&&epoch===pluginEpoch)$('driveStatus').textContent=e.message}finally{if(g===generation&&epoch===pluginEpoch){pluginBusy=false;$('driveList').disabled=false}}
};
function pluginChatPrompt(text){const q=text.trim();if(/^\/(?:plugin|plugins)\b/i.test(q))return q;if(/^(?:plugins status|connected apps|apps gani zimeunganishwa|(?:je )?(?:github|google drive|gmail|google calendar) (?:imeunganishwa|imeconnect|ipo connected|is connected)\??)$/i.test(q))return '/plugins';const m=q.match(/^(?:(?:naomba|please)\s+)?(?:github|(?:angalia|fungua|soma|browse|read)\s+(?:github\s+)?)(?:\s+|\s*:\s*)(https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?|[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\s*$/i);return m?'/plugin github '+m[1]:null}
function marketPrompt(text){const plugin=pluginChatPrompt(text);if(plugin)return plugin;
 const q=text.trim();if(/^\/market\b/i.test(q))return q;
 if(!/^(?:(?:naomba|please)\s+)?(?:chambua|fanya analysis ya|analysis ya|analyze|analyse)\s+/i.test(q))return null;
 const m=q.match(/^(?:(?:naomba|please)\s+)?(?:chambua|fanya analysis ya|analysis ya|analyze|analyse)\s+([A-Z0-9]{2,12}(?:\/?[A-Z0-9]{2,12})?)(?:\s+(?:kwenye\s+|timeframe\s+)?(M1|M5|M15|M30|H1|H4|D1|1m|5m|15m|30m|1h|4h|1d))?[?.!]?$/i);if(!m)return null;
 const symbol=m[1].toUpperCase().replace('/',''),tf=({M1:'1m',M5:'5m',M15:'15m',M30:'30m',H1:'1h',H4:'4h',D1:'1d'})[(m[2]||'').toUpperCase()]||m[2]?.toLowerCase()||'15m';
 if(/^(?:GOLD|XAUUSD)$/.test(symbol))return '/market twelvedata XAUUSD '+tf;
 if(/^(?:BTC|ETH|SOL|BNB|XRP|DOGE|ADA|AVAX|LINK|SUI|TRX|DOT|LTC|PEPE)(?:USD|USDT|USDC)?$/.test(symbol))return '/market binance '+(/(?:USD|USDT|USDC)$/.test(symbol)?symbol:symbol+'USDT')+' '+tf;
 if(/^(?:EUR|GBP|USD|JPY|CHF|AUD|CAD|NZD)(?:EUR|GBP|USD|JPY|CHF|AUD|CAD|NZD)$/.test(symbol)&&!m[2])return '/market frankfurter '+symbol;
 return null;
}
$('pluginAnalyze').onclick=()=>{
 if(!session||busy||pluginBusy||!pluginSelected||pluginSelected[0]==='github')return;if(pluginSelected[4]==='Trading'&&!pluginSelected[5]){prepareMarketWebsiteResearch();return}if(!pluginSelected[5])return;
 const app=pluginSelected[0],query=$('pluginQuery').value.trim(),interval=$('pluginInterval').value;if(!query||query.length>100||/[@<>]|https?:\/\/|\b(?:password|passcode|api.?key|secret|token|otp|nywila|nenosiri)\b/i.test(query)){$('pluginQueryStatus').textContent='Enter a public market symbol first.';return}
 const text=(WISE_MARKET_PROVIDERS.includes(app)?'/market ':'/plugin ')+app+' '+query+(WISE_CANDLE_PROVIDERS.includes(app)?' '+interval:'');closeConnectedApps();switchWorkspace('home');$('prompt').value=text;resizeComposer();$('prompt').focus();status('Plugin request ready · Send to fetch public data only.');
};
async function pluginSelectFromDirectory(app){
 if(!session||busy||pluginBusy)return;
 const id=app[0];
 if(id==='github'){pluginOpen(app,false);const g=generation,epoch=pluginEpoch;await checkGithubAccount();if(g===generation&&epoch===pluginEpoch&&$('connectedDialog').open&&githubAccountState?.mode==='oauth'&&githubAccountState.ready&&!githubAccountState.connected)await startGithubConnection();return;}
 if(Object.hasOwn(googleApps,id)){
  pluginOpen(app,false);
  const g=generation,epoch=pluginEpoch;
  await checkDriveConnector();
  if(g!==generation||epoch!==pluginEpoch||!$('connectedDialog').open||pluginSelected?.[0]!==id)return;
  if(driveConnectorState?.ready&&!driveConnectorState.connected)await startGoogleConnection();
  return;
 }
 pluginOpen(app);
}
function pluginOpen(app,check=true){
 resetDriveBrowser();githubPrivateMode=false;githubAccountState=null;$('githubAccountConnect').hidden=true;$('githubAccountDisconnect').hidden=true;$('githubAccountBrowse').hidden=true;$('githubSetup').hidden=true;$('githubAccountStatus').textContent='Checking connection…';$('pluginDetail').classList.add('drive-premium');$('pluginDetail').dataset.provider=app[0];resetGithubBrowser();$('pluginPublicSummary').hidden=true;$('pluginDetailStatus').classList.remove('drive-connected');
 pluginEpoch++;pluginBusy=false;pluginSelected=app;$('pluginDirectory').hidden=true;$('pluginSearchWrap').hidden=true;$('pluginTitle').textContent=app[1];$('pluginDetail').hidden=false;$('pluginGithub').hidden=app[0]!=='github';const websiteResearch=app[4]==='Trading'&&!app[5];const accountApp=ACCOUNT_PLUGIN_IDS.includes(app[0]);$('pluginPublicSearch').hidden=(!app[5]&&!websiteResearch&&!accountApp)||app[0]==='github';$('pluginPublicSearch').querySelector('.connect-note').textContent=websiteResearch?'Draft a public web research request for WISE AI. No direct platform datafeed or account connection.':accountApp?'Run a command against your connected account. Results stay in this owner session and are never sent to the AI.':'Search sends this public query to the selected provider. No account connection, AI upload or private data access.';$('pluginQueryRun').textContent=websiteResearch?'Research in chat':accountApp?'Run':'Search';$('pluginDetailLogo').replaceChildren(pluginIcon(app));$('pluginDetailName').textContent=app[1];$('pluginDetailDescription').textContent=app[2];$('pluginDetailStatus').textContent=pluginStatus(app);$('pluginUnavailable').hidden=pluginAvailable(app);if(accountApp&&!pluginConnectionMap[app[0]]?.ready)$('pluginUnavailable').textContent=ACCOUNT_PLUGIN_SETUP[app[0]];$('pluginOfficial').href=app[3];$('pluginQuery').value='';$('pluginResults').replaceChildren();$('pluginQueryStatus').textContent=app[0]==='youtube'&&!pluginConnectionMap.youtube?.ready?'Owner setup: enable YouTube Data API v3 and configure WISE_YOUTUBE_API_KEY in Cloudflare. Public search only.':accountApp&&!pluginConnectionMap[app[0]]?.ready?ACCOUNT_PLUGIN_SETUP[app[0]]:'';$('pluginQueryRun').disabled=false;$('pluginQuery').disabled=false;$('pluginQuery').placeholder=app[0]==='pypi'?'Python package name':'Search public information';$('pluginLanguage').hidden=app[0]!=='wikipedia';$('pluginInterval').hidden=!WISE_CANDLE_PROVIDERS.includes(app[0]);$('pluginMarketNote').hidden=app[4]!=='Trading';$('pluginQuery').placeholder=({binance:'BTCUSDT or SOLUSDT',kraken:'BTCUSD or BTCUSDT',coinbase:'BTCUSD or ETHUSD',twelvedata:'XAUUSD or GOLD',coingecko:'bitcoin or BTC',coinmarketcap:'bitcoin or BTC',fred:'DGS10 or CPIAUCSL',dexscreener:'SOL/USDC or token address',frankfurter:'EUR/USD or GBP/JPY',youtube:'Search YouTube videos',supabase:'tables, describe users, users, insert into users {"name":"Asha"}',notion:'search project notes, read My Page, create Meeting notes | agenda line',slack:'channels, history general, post general Standup at 9am',figma:'Paste a Figma file link or key',firebase:'collections, users, get users/doc1, add users {"name":"Asha"}',trello:'boards, cards My Board, add Build login -- My Board/Backlog',vercel:'list'})[app[0]]||$('pluginQuery').placeholder;if(app[4]==='Trading')$('pluginMarketNote').textContent=WISE_MARKET_SETUP[app[0]]||WISE_MARKET_NOTES[app[0]]||'Read-only market information.';
 $('driveConnector').hidden=!Object.hasOwn(googleApps,app[0]);$('driveFiles').replaceChildren();$('driveList').disabled=false;$('driveConnect').hidden=false;driveConnectorState=null;if(Object.hasOwn(googleApps,app[0])){$('driveNote').textContent=googleApps[app[0]].note+' No write access. No data sent to AI. '+(app[0]==='dropbox'?'Dropbox':'Google')+' asks for permission.';$('driveConnect').textContent='Connect with '+(app[0]==='dropbox'?'Dropbox':'Google');$('driveList').textContent=googleApps[app[0]].list;if(check)void checkDriveConnector();}$('pluginAnalyze').hidden=!app[5]||app[0]==='github';$('pluginPin').hidden=!pluginCanPin(app);$('pluginPin').textContent=pluginPins().includes(app[0])?'Remove from Installed':'Add to Installed';if(app[0]==='github'&&check)void checkGithubAccount();
}

let pluginHealthBusy=false;
$('pluginHealthRun').onclick=async()=>{
 if(!session||pluginHealthBusy||pluginSelected)return;
 const g=generation,epoch=pluginEpoch;
 pluginHealthBusy=true;$('pluginHealthRun').disabled=true;
 try{
  if(!await wiseConfirm('Check all connected accounts using read-only provider requests? No account contents will be displayed or sent to AI.'))return;
  if(g!==generation||epoch!==pluginEpoch||!$('connectedDialog').open)return;
  $('pluginHealthResult').textContent='Checking connected apps…';
  const data=await aiAPI('plugins-health',{confirm:true},45000);
  if(g!==generation||epoch!==pluginEpoch||!$('connectedDialog').open)return;
  const labels={verified:'Access verified',check_failed:'Check failed · inspect connection',setup_required:'Setup required',not_connected:'Not connected',unavailable:'Status unavailable',configured_not_tested:'Configured · live check not run'};
  const names={drive:'Google Drive',gmail:'Gmail',calendar:'Google Calendar',github:'GitHub',youtube:'YouTube',dropbox:'Dropbox'};
  const root=$('pluginHealthResult');root.replaceChildren();
  for(const id of Object.keys(names)){const p=document.createElement('div');p.textContent=names[id]+': '+(labels[data.apps?.[id]?.status]||'Status unavailable');root.append(p)}
  const note=document.createElement('small');note.textContent='One-time read-only check. Other public tools are not tested. No permissions changed.';root.append(note);
 }catch(e){if(g===generation&&epoch===pluginEpoch&&$('connectedDialog').open)$('pluginHealthResult').textContent='Connection check unavailable. Try again later.'}
 finally{pluginHealthBusy=false;$('pluginHealthRun').disabled=false}
};

function openConnectedApps(){if(!session||busy||devBusy)return;sidebar(false);pluginInstalledOnly=false;$('pluginSearch').value='';$('pluginCategory').value='';pluginHome();if(!$('connectedDialog').open)$('connectedDialog').showModal();void refreshPluginConnections()}
$('pluginBack').onclick=()=>{if(pluginSelected)pluginHome();else closeConnectedApps()};
$('pluginSearch').oninput=pluginRender;$('pluginCategory').onchange=pluginRender;
$('pluginInstalledToggle').onclick=()=>{pluginInstalledOnly=!pluginInstalledOnly;pluginRender()};
$('pluginPin').onclick=()=>{if(!session||!pluginSelected||!pluginCanPin(pluginSelected))return;const id=pluginSelected[0],on=!pluginPins().includes(id);if(pluginPin(id,on))$('pluginPin').textContent=on?'Remove from Installed':'Add to Installed';else $('pluginDetailStatus').textContent='Could not save preference on this device.'};
function renderMarketChart(chart,root){
 const p=(Array.isArray(chart?.points)?chart.points:[]).slice(-60),candles=chart.kind==='candles';if(!p.length||p.some(x=>!Number.isFinite(x.close)||!Number.isFinite(x.time)||candles&&![x.open,x.high,x.low].every(Number.isFinite)))return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 170');svg.setAttribute('role','img');svg.setAttribute('aria-label',String(chart.label||'Market chart'));svg.classList.add('plugin-market-chart');
 const lows=p.map(x=>candles?x.low:x.close),highs=p.map(x=>candles?x.high:x.close),lo=Math.min(...lows),hi=Math.max(...highs),range=hi-lo||Math.max(Math.abs(hi)*.01,.00000001),y=v=>145-(v-lo)/range*125,step=280/p.length,x=i=>12+(i+.5)*step;
 function shape(tag,attrs){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e}
 for(const val of [lo,hi]){shape('line',{x1:8,y1:y(val),x2:300,y2:y(val),stroke:'currentColor','stroke-opacity':.15});const t=shape('text',{x:310,y:y(val)-3,'text-anchor':'end','font-size':9,fill:'currentColor'});t.textContent=String(Number(val.toPrecision(6)))}
 if(candles){p.forEach((c,i)=>{const color=c.close>=c.open?'#19a779':'#e25b60';shape('line',{x1:x(i),x2:x(i),y1:y(c.high),y2:y(c.low),stroke:color,'stroke-width':1});shape('rect',{x:x(i)-step*.32,y:Math.min(y(c.open),y(c.close)),width:Math.max(1,step*.64),height:Math.max(1,Math.abs(y(c.open)-y(c.close))),fill:color})})}
 else shape('polyline',{points:p.map((c,i)=>x(i)+','+y(c.close)).join(' '),fill:'none',stroke:'#578de0','stroke-width':2});
 const title=document.createElement('strong');title.textContent=String(chart.label||'Market chart').slice(0,100);const cap=document.createElement('small');cap.className='connect-note';cap.textContent=new Date(p[0].time).toISOString().slice(0,16).replace('T',' ')+' — '+new Date(p.at(-1).time).toISOString().slice(0,16).replace('T',' ')+' UTC · snapshot';root.append(title,svg,cap);
}
$('pluginQueryForm').onsubmit=async e=>{
 e.preventDefault();if(!session||busy||pluginBusy||!pluginSelected||pluginSelected[0]==='github')return;const accountApp=ACCOUNT_PLUGIN_IDS.includes(pluginSelected[0]);if(pluginSelected[4]==='Trading'&&!pluginSelected[5]){prepareMarketWebsiteResearch();return}if(!pluginSelected[5]&&!accountApp)return;
 let query=$('pluginQuery').value.trim();if(accountApp&&pluginSelected[0]==='figma')query=query.replace(/^https?:\/\/(?:www\.)?figma\.com\/(?:file|design|proto|board)\/([A-Za-z0-9]+)\/?.*$/i,'$1');const bad=accountApp?!query||query.length>1200||/\b(?:password|passcode|otp|nywila|nenosiri)\b|xox[baprs]-|ntn_|secret_[A-Za-z0-9]|sk-[A-Za-z0-9]{20,}/i.test(query):!query||query.length>160||/[@<>]|https?:\/\/|\b(?:password|passcode|api.?key|secret|token|otp|nywila|nenosiri)\b/i.test(query);if(bad){$('pluginQueryStatus').textContent=accountApp?'Enter a command such as tables, channels or history general.':'Use public search terms only.';return}
 const g=generation,epoch=++pluginEpoch,app=pluginSelected[0];pluginBusy=true;$('pluginQueryRun').disabled=true;$('pluginQuery').disabled=true;$('pluginResults').replaceChildren();$('pluginPublicSummary').hidden=true;$('pluginQueryStatus').textContent='Searching '+pluginSelected[1]+'…';
 try{const data=await aiAPI('plugin-public',{app,query,language:$('pluginLanguage').value,interval:$('pluginInterval').value},WISE_CANDLE_PROVIDERS.includes(app)?42000:18000);if(g!==generation||epoch!==pluginEpoch||!$('connectedDialog').open)return;
 if(data.chart)renderMarketChart(data.chart,$('pluginResults'));
 if(data.note){const p=document.createElement('p');p.className='connect-note';p.style.whiteSpace='pre-wrap';p.textContent=String(data.note).slice(0,4000);$('pluginResults').append(p)}
 for(const item of (data.items||[]).slice(0,8)){const url=safeWebUrl(item.url,true);if(!url)continue;const a=document.createElement('a'),name=document.createElement('strong'),desc=document.createElement('small');a.className='plugin-result drive-file-card';a.href=url;a.target='_blank';a.rel='noopener noreferrer';name.textContent=item.title;desc.textContent=item.description;const info=driveEl('div','drive-file-info');info.append(name,desc);a.append(driveIcon('result'),info);$('pluginResults').append(a)}
 workspaceStats($('pluginPublicSummary'),[['Results',$('pluginResults').querySelectorAll('a').length],['Access',data.access||'Public'],['Last sync',driveDate(new Date(),true)]]);$('pluginPublicSummary').hidden=false;$('pluginQueryStatus').textContent=data.statusText||($('pluginResults').childElementCount?'Public results · select to open source.':'No public results found.');
 }catch(e){if(g===generation&&epoch===pluginEpoch)$('pluginQueryStatus').textContent=e.message||'Provider unavailable.'}
 finally{if(g===generation&&epoch===pluginEpoch){pluginBusy=false;$('pluginQueryRun').disabled=false;$('pluginQuery').disabled=false}}
};
for(const [id,page] of [['pluginNavHome','home'],['pluginNavDot','dot'],['pluginNavMore','more']])$(id).onclick=()=>{closeConnectedApps();switchWorkspace(page)};


let githubRows=[],githubSynced=null,githubFilter='all',githubPartial=false;
function resetGithubBrowser(){githubRows=[];githubSynced=null;githubFilter='all';githubPartial=false;$('githubBrowser').hidden=true;$('githubPublicPanel').open=false;$('githubSearch').value='';$('githubSummary').replaceChildren();$('githubFilters').replaceChildren();$('githubQuick').replaceChildren();$('githubQuickWrap').hidden=true;$('githubCount').textContent='';$('connectEntries').replaceChildren();$('connectCode').textContent='';$('connectCode').hidden=true;$('connectLocation').textContent='';connectEpoch++;connectBusy=false;connectRepo='';connectPath='';connectFile=null;connectControls()}
function githubEntryKind(item){if(item.type==='dir')return 'folder';if(/\.md$|\.txt$|^README$/i.test(item.name))return 'doc';if(/\.(js|ts|py|html?|css|jsonc?|sql|mjs|mq5|mqh)$/i.test(item.name))return 'code';if(/\.(png|jpe?g|svg|webp|gif)$/i.test(item.name))return 'image';return 'other'}
function githubFiltered(rows,kind,query){const q=String(query||'').trim().toLowerCase();return rows.filter(x=>(kind==='all'||(kind==='folder'?x.type==='dir':x.type!=='dir'))&&(!q||String(x.name||'').toLowerCase().includes(q)))}
function renderGithubRows(){if(pluginSelected?.[0]!=='github'||!githubSynced||connectFile)return;const query=$('githubSearch').value,rows=githubFiltered(githubRows,githubFilter,query),folders=githubRows.filter(x=>x.type==='dir');$('githubBrowser').hidden=false;$('githubSearchWrap').hidden=false;$('githubFilters').hidden=false;$('githubModeLabel').textContent=githubPrivateMode?'GITHUB / CONNECTED · READ ONLY':'GITHUB / PUBLIC ACCESS';workspaceStats($('githubSummary'),[['Files',githubRows.length-folders.length],['Folders',folders.length],['Last sync',driveDate(githubSynced,true)]]);$('githubFilters').replaceChildren();for(const [id,label] of [['all','All'],['folder','Folders'],['file','Files']]){const b=driveEl('button','drive-filter',label);b.type='button';b.setAttribute('aria-pressed',String(id===githubFilter));b.onclick=()=>{githubFilter=id;renderGithubRows();$('githubFilters').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})};$('githubFilters').append(b)}
 $('githubQuickWrap').hidden=!folders.length||!!query.trim()||githubFilter!=='all';$('githubQuick').replaceChildren();for(const item of folders.slice(0,3)){const b=driveEl('button','drive-quick-card');b.type='button';b.append(driveIcon('folder'),driveEl('strong','',item.name),driveEl('small','','Open folder'));b.dataset.unreadable=item.readable?'no':'yes';b.disabled=connectBusy||!item.readable;b.onclick=()=>readConnectedRepo(connectRepo,item.path);$('githubQuick').append(b)}
 $('githubCount').textContent=rows.length+' of '+githubRows.length+' loaded'+(githubPartial?' · partial':'');$('connectEntries').replaceChildren();for(const item of rows){const kind=githubEntryKind(item),action=!!item.readable,b=driveEl(action?'button':'div','drive-file-card github-file-card'),info=driveEl('div','drive-file-info');info.append(driveEl('strong','',item.name),driveEl('small','',driveKinds[kind][0]+(item.type==='dir'?' · Browse':githubPrivateMode?' · Metadata only':action?' · View source':' · Preview unavailable')));b.append(driveIcon(kind),info);if(action){b.type='button';b.dataset.unreadable='no';b.disabled=connectBusy;const end=driveEl('span','github-file-arrow');end.innerHTML=WISE_PLUGIN_ACTION_MARKS.next;b.append(end);b.onclick=()=>readConnectedRepo(connectRepo,item.path)}$('connectEntries').append(b)}if(!rows.length)$('connectEntries').append(driveEl('p','drive-empty',query?'No matching entries.':'No items in this folder.'));}
$('githubSearch').addEventListener('input',renderGithubRows);

function renderConnectedResult(data){
 connectRepo=data.repo;connectPath=data.path;connectFile=null;$('connectLocation').textContent=data.repo+(data.path?' / '+data.path:'');$('connectEntries').replaceChildren();$('connectCode').hidden=true;$('connectCode').textContent='';
 $('githubBrowser').hidden=false;$('githubModeLabel').textContent=githubPrivateMode?'GITHUB / CONNECTED · READ ONLY':'GITHUB / PUBLIC ACCESS';
 if(data.kind==='directory'){githubRows=(Array.isArray(data.entries)?data.entries:[]).slice(0,80);githubSynced=new Date();githubFilter='all';githubPartial=!!data.partial;$('githubSearch').value='';renderGithubRows();connectStatus(data.partial?'Partial directory listing.':githubPrivateMode?'Connected repository · folder and file names only.':'Public repository · select a folder or source file.');
 }else if(data.kind==='file'&&typeof data.code==='string'){
  githubRows=[];githubSynced=null;$('githubSummary').replaceChildren();$('githubFilters').hidden=true;$('githubSearchWrap').hidden=true;$('githubQuickWrap').hidden=true;$('githubCount').textContent='';connectFile=data;$('connectCode').textContent=data.code;$('connectCode').hidden=false;connectStatus('Public source loaded. Import to edit locally; GitHub remains unchanged.');
 }else throw Error('Invalid repository response.');
 connectControls();
}
async function readConnectedRepo(repo,path=''){
 if(!session||busy||connectBusy||pluginBusy||pluginSelected?.[0]!=='github')return;repo=String(repo).trim().replace(/^https:\/\/github\.com\//i,'').replace(/\/$/,'');
 if(!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100}$/.test(repo)){connectStatus('Enter owner/repository or its GitHub link.');return}
 const g=generation,epoch=++connectEpoch;connectBusy=true;connectControls();connectStatus(githubPrivateMode?'Reading selected private repository…':'Reading public GitHub repository…');
 try{const data=await aiAPI(githubPrivateMode?'github-private':'github-public',githubPrivateMode?{action:'browse',repo,path}:{repo,path},18000);if(g!==generation||epoch!==connectEpoch||!$('connectedDialog').open||pluginSelected?.[0]!=='github')return;renderConnectedResult(data)}
 catch(e){if(g===generation&&epoch===connectEpoch)connectStatus(e.message||'GitHub unavailable.')}
 finally{if(g===generation&&epoch===connectEpoch){connectBusy=false;connectControls()}}
}
$('connectLoad').onclick=()=>{if(connectBusy||pluginBusy)return;const repo=$('connectRepo').value;resetGithubBrowser();$('githubPublicPanel').open=true;githubPrivateMode=false;readConnectedRepo(repo)};
async function startGithubConnection(){
 if(!session||pluginBusy||!githubAccountState?.ready||githubAccountState.connected||pluginSelected?.[0]!=='github')return;
 const g=generation,epoch=pluginEpoch,mode=githubAccountState.mode;pluginBusy=true;$('githubAccountConnect').disabled=true;
 try{
  if(!await wiseConfirm('Connect only the selected GitHub repository with read-only access?'))return;
  if(g!==generation||epoch!==pluginEpoch||!session)return;
  if(mode==='oauth'){
   const verifier=googleConnectorB64(crypto.getRandomValues(new Uint8Array(32))),challenge=googleConnectorB64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
   const out=await aiAPI('github-private',{action:'start',confirm:true,challenge},18000);
   if(g!==generation||epoch!==pluginEpoch)return;
   const u=new URL(out.url);if(u.origin!=='https://github.com'||u.pathname!=='/login/oauth/authorize')throw Error('Invalid GitHub authorization URL');
   sessionStorage.setItem('wise-github-verifier',JSON.stringify({owner:userId(),verifier,at:Date.now()}));location.assign(u.href);
  }else{await aiAPI('github-private',{action:'connect',confirm:true},20000);if(g===generation&&epoch===pluginEpoch)await checkGithubAccount()}
 }catch(e){if(g===generation&&epoch===pluginEpoch)$('githubAccountStatus').textContent=e.message}
 finally{if(g===generation&&epoch===pluginEpoch){pluginBusy=false;$('githubAccountConnect').disabled=false}}
}
$('githubAccountConnect').onclick=()=>void startGithubConnection();
async function finishGithubConnector(g){
 let pending,verifier;try{const raw=sessionStorage.getItem('wise-github-return');if(!raw)return;sessionStorage.removeItem('wise-github-return');pending=JSON.parse(raw);verifier=JSON.parse(sessionStorage.getItem('wise-github-verifier')||'null');sessionStorage.removeItem('wise-github-verifier')}catch{return}
 if(!session||g!==generation||!verifier||verifier.owner!==userId()||Date.now()-verifier.at>600000){status('GitHub authorization expired. Connect again.');return}
 let message='GitHub authorization canceled or denied.';
 if(!pending.error)try{const out=await aiAPI('github-private',{action:'finish',code:pending.code,state:pending.state,verifier:verifier.verifier},45000);if(!out.connected)throw Error('GitHub connection incomplete.');message='GitHub connected · Read only.'}catch(e){message=e.message}
 if(g!==generation)return;status(message);
 if(!busy&&!devBusy){if(!$('connectedDialog').open)openConnectedApps();const app=WISE_PLUGINS.find(x=>x[0]==='github');if(app&&$('connectedDialog').open){pluginOpen(app,false);const epoch=pluginEpoch;await checkGithubAccount();if(g===generation&&epoch===pluginEpoch&&!githubAccountState?.connected)$('githubAccountStatus').textContent=message;}}
}
$('githubAccountDisconnect').onclick=async()=>{if(!session||pluginBusy||!await wiseConfirm('Disconnect WISE AI locally? Remove authorization in GitHub settings too. For legacy tokens, remove the Cloudflare secret separately.'))return;const g=generation,epoch=pluginEpoch;if(pluginSelected?.[0]!=='github')return;pluginBusy=true;try{await aiAPI('github-private',{action:'disconnect',confirm:true},15000);if(g===generation&&epoch===pluginEpoch){githubPrivateMode=false;resetGithubBrowser();await checkGithubAccount()}}catch(e){if(g===generation&&epoch===pluginEpoch)$('githubAccountStatus').textContent=e.message}finally{if(g===generation&&epoch===pluginEpoch)pluginBusy=false}};
$('githubAccountBrowse').onclick=()=>{if(!githubAccountState?.connected||connectBusy||pluginBusy)return;const repo=githubAccountState.repo;resetGithubBrowser();githubPrivateMode=true;readConnectedRepo(repo)};
$('connectBack').onclick=()=>readConnectedRepo(connectRepo,connectPath.split('/').slice(0,-1).join('/'));
$('connectClose').onclick=()=>closeConnectedApps();
$('connectedDialog').addEventListener('cancel',e=>{e.preventDefault();closeConnectedApps()});
$('connectImport').onclick=async()=>{
 if(!session||busy||devBusy||connectBusy||!connectFile)return;
 const f=connectFile,g=generation,epoch=connectEpoch;
 if(devDirty&&!await wiseConfirm('Replace unsaved Developer Workspace content with this public source file?'))return;
 if(!session||g!==generation||epoch!==connectEpoch||devBusy||connectBusy)return;
 const name=f.path.split('/').at(-1),language=/^README$/i.test(name)?'text':/\.jsonc$/i.test(name)?'json':DEV_EXT[name.split('.').pop().toLowerCase()];
 if(!language||f.code.length>18000)return;
 closeConnectedApps();loadDevState({name,language,code:f.code});devDirty=true;$('devAction').value='review';openDeveloper();devStatus('Imported public GitHub source · local copy only. Review before running or sharing.');
};
function showToolNotice(message){
 status(message);const note=$('toolNotice');note.textContent=message;note.hidden=false;
}
function toolLaunchBlock(name,state){
 if(!state.session)return 'Sign in to open this tool.';
 if(state.busy)return 'WISE AI is finishing another task. Open this tool again when it is ready.';
 if((name==='Connected Apps'||name==='Developer Workspace')&&state.devBusy)return 'The developer workspace is finishing a task.';
 if(name==='Project Builder'&&state.pbBusy)return 'Project Builder is finishing a task.';
 if(name==='WISE Hosting'&&state.hostingBusy)return 'WISE Hosting is finishing a task.';
 if(name==='Images'&&state.imageBusy)return 'Image Studio is finishing an image request.';
 if(name==='Deep Research'&&!state.searchEnabled)return 'Deep Research · Web search is not configured. A Tavily key and permitted plan are required.';
 return '';
}
function launchTool(name){
 const block=toolLaunchBlock(name,{session:!!session,busy,devBusy,pbBusy,hostingBusy,imageBusy,searchEnabled});
 if(block){showToolNotice(block);return false}
 $('toolNotice').hidden=true;
 if(name==='Connected Apps'){openConnectedApps();return true}
 if(name==='WISE Hosting'){openHosting();return true}
 if(name==='Project Builder'){openProjectBuilder();return true}
 if(name==='Developer Workspace'){openDeveloper();return true}
 if(name==='WISE Agent'){openWiseAgent();return true}
 if(name==='Deep Research')return openDeepResearch();
 if(name==='Images'){openImages();return true}
 if(name==='Customize'){if(mobile.matches)sidebar(true);showSide('settings');return true}
 if(name==='Projects'){if(mobile.matches)sidebar(true);showSide('more');$('projects').scrollIntoView({block:'nearest'});return true}
 const item=TOOL_CARDS.find(x=>x[0]===name);showToolNotice(name+' · '+(item?.[3]||'Unavailable'));return false
}
const WISE_TOOL_MARKS={"WISE Agent":"<path d=\"M12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2z\"/><path d=\"M19 2v4m-2-2h4\"/>","Projects":"<path d=\"M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v1M3 9h18l-2 11H3z\"/><path d=\"M8 14h8\"/>","Images":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1.6\"/><path d=\"m3 16 5-5 5 5 3-3 5 5\"/>","Videos":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3zM6 2v3m12-3v3M6 19v3m12-3v3\"/>","Scheduled":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 3v4m10-4v4M3 10h18\"/><circle cx=\"12\" cy=\"15.5\" r=\"3\"/><path d=\"M12 13.6v2l1.3.7\"/>","Developer Workspace":"<rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"17\" rx=\"3\"/><path d=\"M2.5 8h19M6 6h.01M9 6h.01M8.5 11.5 5.5 14.5 8.5 17.5M15.5 11.5l3 3-3 3M13.5 11l-3 7\"/>","Project Builder":"<path d=\"m12 2.5 9 5-9 5-9-5zM3 7.5v9l9 5 9-5v-9M12 12.5v9M7.5 5l9 5\"/><path d=\"m16 14 2 1.2\"/>","WISE Hosting":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01M11 6.5h6m-6 11h6M12 10v4\"/>","Connected Apps":"<rect x=\"3\" y=\"3\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"15\" y=\"3\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"15\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"6\" rx=\"1.5\"/><path d=\"M9 6h6M6 9v6m12-6v6m-9 3h6\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>","Deep Research":"<circle cx=\"10\" cy=\"10\" r=\"6.5\"/><path d=\"m15 15 6 6M7 10h6m-3-3v6M20 2v4m-2-2h4\"/>","Game Studio":"<path d=\"M7 7h10c2 0 3.5 1.6 4 4l1 5c.5 2.5-2 4-4 2l-3-3H9l-3 3c-2 2-4.5.5-4-2l1-5c.5-2.4 2-4 4-4zM7.5 9.5v5m-2.5-2.5h5M16 10.5h.01M19 13h.01\"/>","Cyber Lab":"<path d=\"m12 2 8 3v6c0 5-3.3 8.5-8 11-4.7-2.5-8-6-8-11V5z\"/><path d=\"m8 11 3 3 5-5M12 5v1\"/>","WISE Connect":"<path d=\"M9 7 11 5a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0M15 17l-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0\"/><path d=\"m10 14 4-4\"/>","Social Manager":"<circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.6 10.5 6.8-4m-6.8 7 6.8 4\"/>","WISE Academy":"<path d=\"m2 8 10-5 10 5-10 5zM5 10v6c4 3 10 3 14 0v-6M22 8v7\"/>","Customize":"<path d=\"M4 6h16M4 12h16M4 18h16\"/><circle cx=\"8\" cy=\"6\" r=\"2\" fill=\"var(--tool-glass-fill)\"/><circle cx=\"16\" cy=\"12\" r=\"2\" fill=\"var(--tool-glass-fill)\"/><circle cx=\"10\" cy=\"18\" r=\"2\" fill=\"var(--tool-glass-fill)\"/>"};
function wiseToolMark(name,fallback){const mark=WISE_TOOL_MARKS[name];if(!mark)return iconMarkup(fallback);const template=document.createElement('template');template.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+mark+'</svg>';return template.content.cloneNode(true)}

/* WISE motion: visible cards only, finite compositor-friendly animations. */
const wiseMotionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let wiseCardObserver=null;
function wiseStopCardMotion(){if(wiseCardObserver)wiseCardObserver.disconnect();wiseCardObserver=null;for(const card of $('toolGrid').children){card.classList.remove('wise-motion-reveal');card.style.removeProperty('--wise-motion-delay')}}
function wiseObserveCards(){
 wiseStopCardMotion();
 if(wiseMotionPreference.matches||document.body.dataset.page!=='more'||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  if(wiseCardObserver!==observer||wiseMotionPreference.matches||document.body.dataset.page!=='more')return;
  let index=0;
  for(const entry of entries){if(!entry.isIntersecting)continue;const card=entry.target;observer.unobserve(card);if(!card.isConnected)continue;card.style.setProperty('--wise-motion-delay',Math.min(index++,3)*38+'ms');card.classList.add('wise-motion-reveal');card.addEventListener('animationend',()=>{card.classList.remove('wise-motion-reveal');card.style.removeProperty('--wise-motion-delay')},{once:true})}
 },{root:$('workspace'),threshold:0.15});
 wiseCardObserver=observer;
 for(const card of $('toolGrid').children)observer.observe(card);
}
function wisePageMotion(page,previous){if(page===previous)return;if(page==='more')wiseObserveCards();else wiseStopCardMotion()}
wiseMotionPreference.addEventListener?.('change',()=>{if(wiseMotionPreference.matches)wiseStopCardMotion();else if(document.body.dataset.page==='more')wiseObserveCards()});

// One curated showcase per existing tool. Photos are illustrative, never claims of actual tool output.
const showcasePhoto=(id)=>'https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w=900';
const showcaseUnsplash=(id)=>'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=900&q=75';
const TOOL_SHOWCASES={
 'WISE Agent':{photo:showcasePhoto(8640080),tone:'#83a9ff',ready:true,headline:'From intention to result.',description:'Describe a task. WISE Agent prepares a plan, performs supported in-chat steps and returns a useful result.',scenes:[['Understand','Describe the outcome you need.'],['Plan','Break the task into clear steps.'],['Deliver','Review the completed in-chat result.']]},
 'Projects':{photo:showcasePhoto(7413991),tone:'#64c8e9',ready:true,headline:'Make room for your ideas.',description:'Organize conversations and project context in your private WISE workspace.',scenes:[['Create','Start a dedicated project.'],['Organize','Keep related conversations together.'],['Continue','Return to your work without starting over.']]},
 'Images':{photo:showcaseUnsplash('1679312995134-bb397e265e4d'),tone:'#e9b66f',ready:true,headline:'Turn imagination into imagery.',description:'Generate original visuals and edit supported images with a prompt. Results are generative and may change details.',scenes:[['Imagine','Describe the image and creative direction.'],['Create','Generate a visual from your prompt.'],['Refine','Review, edit or export the image.']]},
 'Videos':{photo:showcaseUnsplash('1764664035187-e89b27d54c7b'),tone:'#c296ff',ready:true,headline:'A vision in motion.',description:'Generate image frames, then animate them into a short WebM video with pan, zoom and crossfades — recorded on your device.',scenes:[['Storyboard','Plan shots and a narrative.'],['Motion','Illustrate a cinematic sequence.'],['Publish','Concept for reviewing a finished video.']]},
 'Scheduled':{photo:showcasePhoto(29509447),tone:'#c0a2ff',ready:true,headline:'Give every task its time.',description:'Hourly or daily prompt jobs run on the Worker cron and keep the latest result in this screen.',scenes:[['Set a goal','Choose a task and its timing.'],['Schedule','Illustrate a recurring workflow.'],['Review','Concept for receiving results.']]},
 'Developer Workspace':{photo:showcaseUnsplash('1778146476147-5f8d4bd03c79'),tone:'#79abff',ready:true,headline:'Build with confidence.',description:'Generate, edit and review source code. Inspect proposals before applying changes; code is not automatically executed.',scenes:[['Write','Import or generate a source file.'],['Review','Inspect suggested changes.'],['Export','Save or download your code.']]},
 'Project Builder':{photo:showcasePhoto(6120209),tone:'#8ec3ff',ready:true,headline:'A whole project, not just a snippet.',description:'Generate multi-file starter projects, review proposed changes and export ZIP. Frontend previews are examples; backend execution is not connected.',scenes:[['Describe','Explain your website or app.'],['Build','Generate organized source files.'],['Preview','Inspect the frontend and export ZIP.']]},
 'WISE Hosting':{photo:showcasePhoto(4508751),tone:'#81c6f7',ready:true,headline:'Take your frontend online.',description:'Publish and manage frontend links when hosting is configured. Review the source and confirm before publishing.',scenes:[['Prepare','Choose a supported website artifact.'],['Confirm','Review hosting readiness and permissions.'],['Publish','Manage the resulting link if configured.']]},
 'Connected Apps':{photo:showcasePhoto(6466141),tone:'#73d4c2',ready:true,headline:'Bring your workspace together.',description:'Browse public tools and connect supported private read-only accounts where provider setup is complete.',scenes:[['Discover','Find an app in the directory.'],['Connect','Grant permission through the official provider.'],['Explore','Use supported data access without write permission.']]},
 'Deep Research':{photo:showcasePhoto(7172825),tone:'#87c7ef',ready:true,headline:'Look beyond the surface.',description:'Run bounded public web research, compare evidence and receive a sourced report when search is configured.',scenes:[['Question','Define what you want to know.'],['Investigate','Collect relevant public evidence.'],['Synthesize','Read findings with sources and limitations.']]},
 'Game Studio':{photo:showcasePhoto(12380741),tone:'#efaa72',ready:true,headline:'Imagine another world.',description:'Play built-in HTML5 games instantly or generate a custom one with AI — sandboxed, no network.',scenes:[['World','Develop a game concept.'],['Design','Imagine environments and mechanics.'],['Play','Concept for testing a prototype.']]},
 'Cyber Lab':{photo:showcasePhoto(17489156),tone:'#79cda9',ready:true,headline:'Security starts with understanding.',description:'Password strength and code secret scans that run entirely on this device — nothing is uploaded.',scenes:[['Learn','Understand security concepts.'],['Assess','Concept for authorized checks.'],['Protect','Plan safer configurations.']]},
 'WISE Connect':{photo:showcasePhoto(5480781),tone:'#8ab6e6',ready:true,headline:'Designed to connect.',description:'Token-gated webhook inbox: point your site forms at an endpoint and read submissions here.',scenes:[['Discover','Explore service connections.'],['Authorize','Concept for consent-based access.'],['Coordinate','Illustrate a connected workflow.']]},
 'Social Manager':{photo:showcaseUnsplash('1764664035133-0d2ca12016dd'),tone:'#ef9dbb',ready:true,headline:'Tell a better story.',description:'Draft planner with platform character limits, caption templates, local storage and export — no auto-posting.',scenes:[['Plan','Imagine a content calendar.'],['Create','Develop campaign ideas.'],['Share','Concept for reviewing content before publication.']]},
 'WISE Academy':{photo:showcasePhoto(6283212),tone:'#e5c879',ready:true,headline:'Knowledge, one step at a time.',description:'Six short lessons with quizzes, saved progress on this device and practice prompts that open in chat.',scenes:[['Explore','Choose a subject.'],['Practice','Imagine guided exercises.'],['Progress','Concept for tracking learning.']]},
 'Customize':{photo:showcasePhoto(32489243),tone:'#bd9df2',ready:true,headline:'Make WISE feel like yours.',description:'Adjust the existing appearance and voice preferences for your workspace.',scenes:[['Appearance','Choose your theme.'],['Voice','Review available voice options.'],['Personalize','Keep the experience comfortable.']]}
};
/* Curated local action demos. No AI calls, real accounts, publishing or external actions. */
const TOOL_ACTION_DEMOS=Object.freeze({
 'Images':{label:'IMAGE STUDIO',prompt:'Create a cinematic editorial image.',phases:['Write prompt','Generate image','Compare result'],files:[]},
 'Videos':{label:'UGC STORYBOARD',prompt:'A 15-second creator product commercial.',phases:['Plan the shots','Edit timeline','Review storyboard'],files:[]},
 'Developer Workspace':{label:'CODE WORKSPACE',prompt:'Build a responsive product card.',phases:['Write request','Edit source','Inspect result'],files:[['index.html','<article class="product">\n  <h2>Studio One</h2>\n  <button>Explore</button>\n</article>'],['style.css','.product {\n  display: grid;\n  gap: 12px;\n  border-radius: 20px;\n}'],['app.js','// Example UI interaction\nbutton.onclick = () => {\n  button.textContent = "Selected";\n};']]},
 'Project Builder':{label:'PROJECT BUILDER',prompt:'Build a premium coffee shop website.',phases:['Describe idea','Create files','Try frontend'],files:[['index.html','Responsive storefront'],['style.css','Layout and animation'],['app.js','Sample cart interaction'],['README.md','Project instructions']]},
 'WISE Hosting':{label:'HOSTING WORKFLOW',prompt:'Prepare the sample coffee website.',phases:['Choose project','Prepare deployment','Inspect example link'],files:[]},
 'Deep Research':{label:'RESEARCH WORKSPACE',prompt:'How can a small café reduce food waste?',phases:['Ask question','Compare evidence','Review sample report'],files:[]},
 'WISE Agent':{label:'AGENT WORKFLOW',prompt:'Prepare a launch checklist for a coffee shop.',phases:['Set objective','Run sample plan','Review deliverable'],files:[]},
 'Projects':{label:'PROJECT WORKSPACE',prompt:'Organize the Studio Coffee launch.',phases:['Create workspace','Organize conversations','Browse project'],files:[]},
 'Scheduled':{label:'SCHEDULE CONCEPT',prompt:'Prepare a weekly planning summary.',phases:['Describe task','Set sample schedule','Review timing'],files:[]},
 'Connected Apps':{label:'APP CONNECTIONS',prompt:'Connect a sample workspace with read-only access.',phases:['Choose service','Review permissions','Inspect sample connection'],files:[]},
 'Game Studio':{label:'GAME CONCEPT',prompt:'Design a coastal city adventure.',phases:['Imagine the world','Plan game mechanics','Try a mini prototype'],files:[]},
 'Cyber Lab':{label:'DEFENSIVE SECURITY',prompt:'Review a fictional workspace security checklist.',phases:['Define scope','Review safeguards','Explore recommendations'],files:[]},
 'WISE Connect':{label:'WORKFLOW CONCEPT',prompt:'Connect a fictional project and notification workflow.',phases:['Describe workflow','Link sample steps','Test local flow'],files:[]},
 'Social Manager':{label:'SOCIAL CAMPAIGN',prompt:'Plan a coffee launch campaign.',phases:['Set creative brief','Arrange content calendar','Preview sample copy'],files:[]},
 'WISE Academy':{label:'LEARNING CONCEPT',prompt:'Learn the basics of website development.',phases:['Choose topic','Explore mini lesson','Try a quiz'],files:[]},
 'Customize':{label:'PERSONAL WORKSPACE',prompt:'Explore your ideal WISE workspace.',phases:['Choose preferences','Preview appearance','Adjust sample theme'],files:[]}
});
function renderToolActionDemo(panel,name,phase,advance,replay,photoURL){
 const c=TOOL_ACTION_DEMOS[name];if(!c)return;
 panel.replaceChildren();panel.dataset.phase=String(phase);panel.dataset.tool=name;
 const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
 const button=(label,fn,cls='wise-demo-button')=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;return b};
 const row=(label,value)=>{const n=el('div','wise-demo-row');n.append(el('span','',label),el('strong','',value));return n};
 const top=el('div','wise-demo-top');const dots=el('span','wise-demo-lights','•••');top.append(dots,el('small','',c.label),el('small','wise-demo-example','SIMULATION'));panel.append(top);
 const body=el('div','wise-demo-body');panel.append(body);
 const prompt=()=>{body.append(el('span','wise-demo-label','Example prompt'),el('div','wise-demo-prompt wise-demo-typing',c.prompt));};
 const progress=(label,percent)=>{const bar=el('div','wise-demo-progress');bar.setAttribute('aria-label',label);const fill=el('span','wise-demo-fill');fill.style.setProperty('--demo-progress','0%');bar.append(fill);const line=row(label,'0%');line.lastElementChild.classList.add('wise-demo-percent');body.append(line,bar);};
 const photo=(cls)=>{const img=el('img',cls);img.alt='Illustrative stock photo';img.decoding='async';img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();img.src=photoURL;return img};
 const fileRows=()=>{for(const f of c.files)body.append(row(f[0],f[1].includes('\n')?'Source':f[1]));};
 if(phase===0){prompt();}
 else if(name==='Images'){
  if(phase===1){const art=el('div','wise-demo-image wise-demo-generating');art.append(photo('wise-demo-image-photo'),el('span','wise-demo-scan'));body.append(art);progress('Illustrative generation',72);}
  else{const art=el('div','wise-demo-image wise-demo-compare');const before=photo('wise-demo-image-photo wise-demo-before'),after=photo('wise-demo-image-photo wise-demo-after');art.append(before,after);art.style.setProperty('--compare','50%');const slider=el('input','wise-demo-slider');slider.type='range';slider.min='0';slider.max='100';slider.value='50';slider.setAttribute('aria-label','Compare sample photo treatment');slider.oninput=()=>art.style.setProperty('--compare',slider.value+'%');body.append(art,row('Before / after','Drag to compare'),slider);}
 }else if(name==='Videos'){
  if(phase===1){const track=el('div','wise-demo-shots');for(const [i,label] of ['Hook','Product','Call to action'].entries()){const card=el('div','wise-demo-shot');card.append(photo('wise-demo-shot-photo'),el('span','',String(i+1)+' · '+label));track.append(card)}body.append(track);progress('Sample edit sequence',66);}
  else{const shot=el('div','wise-demo-video');shot.append(photo('wise-demo-image-photo'));const caption=el('span','wise-demo-subtitle','01 · Introduce the product');shot.append(caption);const seek=el('input','wise-demo-slider');seek.type='range';seek.min='0';seek.max='14';seek.value='0';seek.setAttribute('aria-label','Storyboard timeline');seek.oninput=()=>{const i=Number(seek.value);caption.textContent=i<5?'01 · Introduce the product':i<10?'02 · Show the benefit':'03 · Call to action';shot.dataset.shot=String(Math.floor(i/5));};body.append(shot,row('Storyboard scrub','0–15 seconds'),seek);}
 }else if(name==='Developer Workspace'){
  const tabs=el('div','wise-demo-tabs'),code=el('pre','wise-demo-code');let selected=phase===1?0:1;const select=i=>{selected=i;code.textContent=c.files[i][1];for(let j=0;j<tabs.children.length;j++)tabs.children[j].setAttribute('aria-current',String(j===selected))};for(const [i,f] of c.files.entries())tabs.append(button(f[0],()=>select(i),'wise-demo-tab'));body.append(tabs,code);select(selected);body.append(row(phase===1?'Editing source':'Review status',phase===1?'Example draft':'Sample files ready'));
 }else if(name==='Project Builder'){
  if(phase===1){fileRows();progress('Sample file generation',75);}
  else{const shop=el('div','wise-demo-shop');shop.append(el('small','','STUDIO COFFEE'),el('strong','','Find your morning ritual.'),el('span','','Sample espresso · $3'));let count=0;const cart=button('Add to cart · 0',()=>{count++;cart.textContent='Add to cart · '+count});shop.append(cart);body.append(shop,row('Preview','Local sample cart'));}
 }else if(name==='WISE Hosting'){
  if(phase===1){body.append(row('Project','coffee-demo'),row('Assets','HTML · CSS · JS'));progress('Illustrative deployment',82);}
  else{body.append(row('Example status','Ready for review'),el('div','wise-demo-link','https://coffee-demo.example'),row('Network action','None — simulation'));const info=el('div','wise-demo-disclosure','Publishing requires configured hosting and your confirmation.');info.hidden=true;body.append(button('Show publish requirements',()=>{info.hidden=!info.hidden}),info);}
 }else if(name==='Deep Research'){
  if(phase===1){for(const x of [['Source A','Inventory tracking'],['Source B','Portion planning'],['Source C','Donation options']])body.append(row(x[0]+' · sample',x[1]));progress('Example synthesis',67);}
  else{body.append(el('strong','wise-demo-report-title','Sample findings'));for(const [title,detail] of [['Track surplus','Measure unused food daily.'],['Plan portions','Adjust preparation to demand.'],['Review weekly','Compare waste before and after.']]){const d=el('details','wise-demo-finding');d.append(el('summary','',title),el('p','',detail));body.append(d)}body.append(el('small','wise-demo-disclosure','Illustrative report, not live research or verified sources.'));}
 }else if(name==='WISE Agent'){
  if(phase===1){for(const [i,t] of ['Define launch goals','Draft opening checklist','Review dependencies'].entries())body.append(row('Step '+(i+1),t));progress('Sample plan',70);}
  else{const tasks=['Confirm opening hours','Prepare sample menu','Review launch announcement'];let done=0;const tally=el('strong','wise-demo-report-title','0 of 3 complete');body.append(tally);for(const t of tasks){const b=button('○ '+t,()=>{const checked=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',String(!checked));b.textContent=(checked?'○ ':'✓ ')+t;done+=checked?-1:1;tally.textContent=done+' of 3 complete'},'wise-demo-choice');b.setAttribute('aria-pressed','false');body.append(b)}}
 }else if(name==='Projects'){
  if(phase===1){for(const [i,t] of ['Brand direction','Website brief','Launch plan'].entries())body.append(row('Conversation '+(i+1),t));progress('Example workspace setup',80);}
  else{const tabs=el('div','wise-demo-tabs'),detail=el('div','wise-demo-prompt','Select a sample conversation.');for(const [title,copy] of [['Brand','Warm colors and a minimal identity.'],['Website','Responsive menu and opening hours.'],['Launch','Prepare an opening-day checklist.']])tabs.append(button(title,()=>{detail.textContent=copy},'wise-demo-tab'));body.append(tabs,detail);}
 }else if(name==='Scheduled'){
  if(phase===1){body.append(row('Frequency','Weekly'),row('Day','Monday'),row('Time','08:00 EAT'));progress('Example schedule setup',70);}
  else{const label=el('div','wise-demo-prompt','Monday · 08:00 EAT');const days=el('div','wise-demo-tabs');for(const day of ['Monday','Wednesday','Friday'])days.append(button(day,()=>{label.textContent=day+' · 08:00 EAT'},'wise-demo-tab'));body.append(label,days,el('small','wise-demo-disclosure','Local timing preview. No reminder or scheduled task is created.'));}
 }else if(name==='Connected Apps'){
  if(phase===1){const graph=el('div','wise-demo-connection-map');graph.append(el('strong','wise-demo-hub','WISE'));for(const [glyph,service] of [['△','Drive'],['⌘','GitHub'],['◇','Dropbox']]){const node=el('div','wise-demo-connection-node');node.append(el('b','',glyph),el('span','',service));graph.append(node)}body.append(graph,row('Scope','Read-only example'));progress('Simulated consent review',75);}
  else{const result=el('div','wise-demo-prompt','Select a sample service to inspect access.');const tabs=el('div','wise-demo-tabs');for(const [app,scope] of [['Drive','File names and metadata'],['GitHub','Selected repository contents'],['Dropbox','App-folder metadata']])tabs.append(button(app,()=>{result.textContent=scope+' · simulated access'},'wise-demo-tab'));body.append(tabs,result,el('small','wise-demo-disclosure','No account connected. Real access requires provider setup and consent.'));}
 }else if(name==='Game Studio'){
  if(phase===1){body.append(row('World','Coastal city'),row('Mission','Find the checkpoint'),row('Controls','Move left / right'));progress('Concept layout',75);}
  else{const track=el('div','wise-demo-game-track');const token=el('span','wise-demo-game-token','●');track.append(token,el('span','wise-demo-game-goal','★'));let pos=0;const result=el('small','wise-demo-disclosure','Move toward the star.');const controls=el('div','wise-demo-tabs');const move=n=>{pos=Math.max(0,Math.min(4,pos+n));track.style.setProperty('--game-pos',(pos*22)+'%');result.textContent=pos===4?'Checkpoint reached · sample complete':'Move toward the star.'};controls.append(button('← Left',()=>move(-1)),button('Right →',()=>move(1)));body.append(track,controls,result);}
 }else if(name==='Cyber Lab'){
  if(phase===1){for(const [k,v] of [['Account protection','Review MFA'],['Data protection','Review backup'],['Access control','Review least privilege']])body.append(row(k,v));progress('Fictional checklist',75);}
  else{const result=el('div','wise-demo-prompt','Choose a defensive recommendation.');const tabs=el('div','wise-demo-tabs');for(const [label,copy] of [['MFA','Enable a second sign-in factor.'],['Backups','Keep tested recovery copies.'],['Access','Grant only required permissions.']])tabs.append(button(label,()=>{result.textContent=copy},'wise-demo-tab'));body.append(tabs,result,el('small','wise-demo-disclosure','No live system scan performed.'));}
 }else if(name==='WISE Connect'){
  if(phase===1){body.append(row('Trigger','Sample project updated'),row('Action','Format a status message'),row('Destination','Local preview'));progress('Example workflow',75);}
  else{const flow=el('div','wise-demo-flow');for(const label of ['Trigger','Format','Preview'])flow.append(el('span','wise-demo-node',label));const result=el('div','wise-demo-prompt','Ready for a local test.');let n=0;body.append(flow,result,button('Run local test',()=>{n++;result.textContent='Sample message '+n+': Project updated.';flow.dataset.complete='true'}));}
 }else if(name==='Social Manager'){
  if(phase===1){for(const [day,content] of [['Mon','Launch teaser'],['Wed','Product story'],['Fri','Opening reminder']])body.append(row(day,content));progress('Sample campaign plan',75);}
  else{const shot=el('div','wise-demo-image');shot.append(photo('wise-demo-image-photo'));const result=el('div','wise-demo-prompt','Meet your new morning ritual.');const tabs=el('div','wise-demo-tabs');for(const [label,copy] of [['Teaser','Something fresh is brewing.'],['Story','Meet your new morning ritual.'],['Launch','Join us for opening day.']])tabs.append(button(label,()=>{result.textContent=copy},'wise-demo-tab'));body.append(shot,tabs,result,el('small','wise-demo-disclosure','Example copy only. Nothing is posted.'));}
 }else if(name==='WISE Academy'){
  if(phase===1){body.append(row('HTML','Structure'),row('CSS','Appearance'),row('JavaScript','Behavior'));progress('Sample lesson',75);}
  else{const result=el('div','wise-demo-prompt','Which language styles a webpage?');const feedback=el('small','wise-demo-disclosure','Choose an answer.');const tabs=el('div','wise-demo-tabs');for(const label of ['HTML','CSS','JavaScript'])tabs.append(button(label,()=>{feedback.textContent=label==='CSS'?'Correct! CSS controls appearance.':'Try again. Think about styling.'},'wise-demo-tab'));body.append(result,tabs,feedback);}
 }else if(name==='Customize'){
  if(phase===1){body.append(row('Appearance','Dark / Light'),row('Voice','Available preferences'),row('Scope','Local example'));progress('Preference preview',75);}
  else{const sample=el('div','wise-demo-theme');sample.append(el('strong','','WISE AI'),el('span','','Your workspace, your way.'));const tabs=el('div','wise-demo-tabs');for(const theme of ['Dark','Light'])tabs.append(button(theme,()=>{sample.dataset.theme=theme.toLowerCase()},'wise-demo-tab'));body.append(sample,tabs,el('small','wise-demo-disclosure','Preview only. Your actual settings are unchanged.'));}
 }
 if(phase===0){const foot=el('div','wise-demo-foot');const run=button(name==='Connected Apps'?'Inspect':name==='Images'?'Generate':'Run',advance);run.dataset.demoRun='true';foot.append(el('small','','Sample request'),run);panel.append(foot);}
}
// Approved, self-hosted commercial clips only. Empty until actual media files are reviewed and uploaded.
const WISE_TOOL_FILMS=Object.freeze({});
function showcaseFilmPath(name){const f=WISE_TOOL_FILMS[name];return typeof f==='string'&&/^\/media\/showcases\/[a-z0-9-]+\.mp4$/.test(f)?f:null}
function mountShowcaseFilm(hero,name){
 const src=showcaseFilmPath(name);if(!src||window.matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return null;
 const video=document.createElement('video');video.className='wise-showcase-film';video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=true;video.preload='none';video.setAttribute('aria-hidden','true');video.setAttribute('tabindex','-1');
 video.addEventListener('error',()=>{video.pause();video.removeAttribute('src');video.load();video.remove()},{once:true});
 hero.append(video);video.src=src;return video;
}
/* The cursor drives only the local illustrative demo; never clicks a real workspace control. */
const SHOWCASE_CHOREOGRAPHY=Object.freeze({
 'Images':[{selector:'.wise-demo-slider',values:[15,42,78,100]}],
 'Videos':[{selector:'.wise-demo-slider',values:[1,6,11,14]}],
 'Developer Workspace':[{selector:'.wise-demo-tab:nth-child(2)'},{selector:'.wise-demo-tab:nth-child(3)'}],
 'Project Builder':[{selector:'.wise-demo-shop .wise-demo-button'},{selector:'.wise-demo-shop .wise-demo-button'}],
 'WISE Hosting':[{selector:'.wise-demo-body .wise-demo-button'}],
 'Deep Research':[{selector:'.wise-demo-finding:first-of-type summary'},{selector:'.wise-demo-finding:nth-of-type(2) summary'}],
 'WISE Agent':[{selector:'.wise-demo-choice:nth-of-type(1)'},{selector:'.wise-demo-choice:nth-of-type(2)'},{selector:'.wise-demo-choice:nth-of-type(3)'}],
 'Projects':[{selector:'.wise-demo-tab:nth-child(1)'},{selector:'.wise-demo-tab:nth-child(2)'}],
 'Scheduled':[{selector:'.wise-demo-tab:nth-child(2)'},{selector:'.wise-demo-tab:nth-child(3)'}],
 'Connected Apps':[{selector:'.wise-demo-tab:nth-child(1)'},{selector:'.wise-demo-tab:nth-child(2)'}],
 'Game Studio':[{selector:'.wise-demo-tabs .wise-demo-button:last-child',repeat:4}],
 'Cyber Lab':[{selector:'.wise-demo-tab:nth-child(1)'},{selector:'.wise-demo-tab:nth-child(2)'}],
 'WISE Connect':[{selector:'.wise-demo-body .wise-demo-button'}],
 'Social Manager':[{selector:'.wise-demo-tab:nth-child(1)'},{selector:'.wise-demo-tab:nth-child(3)'}],
 'WISE Academy':[{selector:'.wise-demo-tab:nth-child(2)'}],
 'Customize':[{selector:'.wise-demo-tab:nth-child(2)'},{selector:'.wise-demo-tab:nth-child(1)'}]
});
// Each film uses a shared physical camera rig, with a tool-specific shot list.
const SPATIAL_SHOTS=Object.freeze({
 'Images':['Creative brief','Image treatment','Compare output'],
 'Videos':['Ad concept','Shot sequence','Storyboard review'],
 'Developer Workspace':['Product brief','Source editor','File review'],
 'Project Builder':['Website brief','Source files','Storefront demo'],
 'WISE Hosting':['Select project','Prepare assets','Review requirements'],
 'Deep Research':['Question','Evidence cards','Sample findings'],
 'WISE Agent':['Objective','Plan of action','Checklist'],
 'Projects':['Workspace','Conversation set','Project content'],
 'Scheduled':['Task','Timing','Schedule preview'],
 'Connected Apps':['Choose service','Permission map','Scope review'],
 'Game Studio':['World concept','Mission design','Checkpoint'],
 'Cyber Lab':['Review scope','Safeguards','Recommendations'],
 'WISE Connect':['Workflow brief','Trigger and action','Local test'],
 'Social Manager':['Campaign brief','Content plan','Copy preview'],
 'WISE Academy':['Topic','Lesson','Knowledge check'],
 'Customize':['Preferences','Appearance','Theme preview']
});
// Camera positions are in CSS pixels and degrees: [x,y,z,pitch,yaw,roll].
const SPATIAL_CAMERA=Object.freeze({
 'Images':[[4,4,-45,3,-19,-3],[-6,2,35,-3,11,1],[0,-4,25,0,0,0]],
 'Videos':[[-6,4,-55,8,17,2],[5,-3,20,-5,-15,-2],[0,-2,30,1,2,0]],
 'Developer Workspace':[[3,3,-40,7,-16,-2],[-4,0,38,-3,16,1],[0,-4,25,0,-2,0]],
 'Project Builder':[[-3,3,-50,6,13,2],[3,-2,32,-4,-15,-1],[0,0,35,0,0,0]],
 'Connected Apps':[[0,4,-55,9,-22,-3],[0,-3,18,-8,21,2],[0,-4,34,0,0,0]],
 'WISE Hosting':[[4,5,-45,8,-12,-1],[-5,1,20,-7,10,1],[0,-2,35,0,-2,0]],
 'Deep Research':[[2,6,-40,6,13,1],[-3,-2,25,-5,-11,-1],[0,-4,32,0,1,0]],
 'WISE Agent':[[5,3,-42,4,-15,-2],[-2,-1,23,-5,12,1],[0,-2,33,0,0,0]],
 'Projects':[[-4,3,-45,7,12,1],[4,0,28,-4,-13,-1],[0,-2,29,0,0,0]],
 'Scheduled':[[3,4,-46,7,-10,-2],[-3,-2,24,-5,8,1],[0,-2,30,0,0,0]],
 'Game Studio':[[-5,4,-55,9,20,3],[5,-2,23,-7,-18,-2],[0,-3,35,0,0,0]],
 'Cyber Lab':[[4,3,-44,6,-16,-2],[-4,-1,24,-5,12,1],[0,-2,31,0,0,0]],
 'WISE Connect':[[4,3,-43,6,-20,-2],[-4,-2,20,-5,18,2],[0,-2,32,0,0,0]],
 'Social Manager':[[-3,3,-45,6,15,2],[3,-2,24,-5,-11,-1],[0,-2,30,0,0,0]],
 'WISE Academy':[[3,4,-43,6,-12,-1],[-3,-2,24,-5,11,1],[0,-2,31,0,0,0]],
 'Customize':[[-4,4,-42,5,14,1],[4,-2,23,-4,-14,-1],[0,-2,30,0,0,0]]
});
function spatialCameraFrame(world,name,phase){
 const shot=SPATIAL_CAMERA[name][phase];
 ['x','y','z','rx','ry','rz'].forEach((axis,i)=>world.style.setProperty('--cam-'+axis,shot[i]+(i<3?'px':'deg')));
}
function spatialIllustration(node,name,phase,photo){
 node.replaceChildren();node.dataset.kind=name;node.dataset.phase=String(phase);
 const make=(tag,cls,text)=>{const x=document.createElement(tag);x.className=cls;if(text!==undefined)x.textContent=text;return x};
 if(name==='Images'||name==='Videos'||name==='Social Manager'){
  const img=make('img','wise-spatial-print');img.alt='';img.referrerPolicy='no-referrer';img.decoding='async';img.src=photo;img.onerror=()=>img.remove();node.append(img);
  if(name==='Videos')node.append(make('span','wise-spatial-filmframe',phase===0?'00:00':phase===1?'00:08':'00:15'));
 }else if(name==='Connected Apps'||name==='WISE Connect'){
  for(const [i,s] of ['Drive','GitHub','Dropbox'].entries()){const n=make('span','wise-spatial-chip',name==='WISE Connect'?['Trigger','Format','Preview'][i]:s);node.append(n)}
 }else if(name==='Developer Workspace'){
  for(const line of phase===0?['index.html','style.css','app.js']:phase===1?['<article>','  <button>','</article>']:['.product {','  display: grid;','}'])node.append(make('code','wise-spatial-code-line',line));
 }else if(name==='Project Builder'||name==='WISE Hosting'){
  const site=make('div','wise-spatial-mini-site');site.append(make('small','','STUDIO COFFEE'),make('b','','Morning ritual.'),make('span','','Explore menu'));node.append(site);
 }else{
  for(let i=0;i<3;i++){const line=make('span','wise-spatial-mini-row');line.append(make('i','',String(i+1)),make('b','',TOOL_ACTION_DEMOS[name].phases[i]));node.append(line)}
 }
}
let toolShowcase=null;
function closeToolShowcase(){
 const d=toolShowcase;if(!d)return;toolShowcase=null;
 if(typeof d.disposeShowcase==='function')d.disposeShowcase();
 for(const video of d.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load()}
 if(d.open)d.close();d.remove();
}
function openTool(name){
 if(!session)return;if(busy){showToolNotice('WISE AI is finishing another task. Open this tool again when it is ready.');return}const config=TOOL_SHOWCASES[name];if(!config){launchTool(name);return}
 closeToolShowcase();
 const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(config.ready&&preference.matches){launchTool(name);return}
 const d=document.createElement('dialog');d.className='wise-tool-showcase';d.dataset.cinematic='true';d.setAttribute('aria-label',name+' introduction');d.style.setProperty('--showcase-accent',config.tone);toolShowcase=d;
 const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
 const bar=make('div','wise-showcase-bar'),brand=make('span','wise-showcase-brand','WISE AI / '+name),back=make('button','wise-showcase-back','Close');back.type='button';back.onclick=closeToolShowcase;
 const nav=make('div','wise-showcase-nav');nav.append(back);bar.append(brand,nav);
 const hero=make('div','wise-showcase-hero');hero.classList.add('has-action-demo');
 const photo=make('img','wise-showcase-photo');photo.alt='';photo.decoding='async';photo.referrerPolicy='no-referrer';photo.onerror=()=>photo.remove();photo.src=config.photo;
 const shade=make('div','wise-showcase-shade');shade.setAttribute('aria-hidden','true');
 const world=make('div','wise-spatial-world');const depth=make('div','wise-showcase-depth wise-spatial-rig');
 const floor=make('div','wise-spatial-floor');floor.setAttribute('aria-hidden','true');
 const plate=make('div','wise-spatial-plate');plate.setAttribute('aria-hidden','true');const plateLabel=make('span','wise-spatial-label'),plateValue=make('strong','wise-spatial-value');const visual=make('div','wise-spatial-illustration');plate.append(plateLabel,plateValue,visual);
 const slate=make('div','wise-spatial-slate');slate.setAttribute('aria-hidden','true');const slateNo=make('span','wise-spatial-label'),slateTitle=make('strong','wise-spatial-value');slate.append(slateNo,slateTitle);
 const device=make('div','wise-spatial-device');const deviceBack=make('div','wise-spatial-back');deviceBack.setAttribute('aria-hidden','true');
 const icon=make('div','wise-showcase-orb');const item=TOOL_CARDS.find(x=>x[0]===name);icon.append(wiseToolMark(name,item?.[1]||'chat'));
 const scene=make('div','wise-showcase-scene'),tag=make('small','wise-showcase-kicker',config.ready?'WISE IN ACTION':'CONCEPT PREVIEW'),stage=make('strong','wise-showcase-stage'),detail=make('span','wise-showcase-detail');scene.append(tag,stage,detail);
 const actionPanel=make('section','wise-action-demo');actionPanel.inert=true;actionPanel.setAttribute('aria-hidden','true');device.append(deviceBack,actionPanel);depth.append(floor,plate,slate,icon,device);
 const cursor=make('div','wise-showcase-cursor');cursor.setAttribute('aria-hidden','true');cursor.hidden=true;cursor.innerHTML='<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2L21 16L13 17L9 25L3 2Z" fill="white" stroke="#10131a" stroke-width="1.5" stroke-linejoin="round"/></svg>';
 const scenery=make('div','wise-spatial-scenery');scenery.append(photo);const film=mountShowcaseFilm(scenery,name);world.append(scenery,depth);hero.append(shade,world,scene,cursor);
 d.dataset.spatial='true';hero.dataset.tool=name;
 const copy=make('div','wise-showcase-copy'),statusLabel=make('small','wise-showcase-status',config.ready?'Illustrative demo · no live action':'Concept only · not connected'),description=make('p','',config.description);copy.append(statusLabel,description);
 const controls=make('div','wise-showcase-controls'),dots=make('div','wise-showcase-dots');
 const timebar=make('span','wise-showcase-timebar');for(let i=0;i<3;i++)dots.append(make('span','wise-showcase-dot'));dots.setAttribute('aria-hidden','true');controls.append(dots,timebar);
 let cancelled=false,finished=false,transitioning=false;const timers=new Set();
 const alive=()=>toolShowcase===d&&!cancelled&&d.open&&!!session;
 const later=(ms,fn)=>{const t=setTimeout(()=>{timers.delete(t);if(alive()&&!document.hidden)fn()},ms);timers.add(t);return t};
 const clear=()=>{for(const t of timers)clearTimeout(t);timers.clear();cursor.hidden=true;d.dataset.playing='false';if(film)film.pause()};
 const move=(target)=>{if(!target||!target.isConnected)return;const bounds=actionPanel.getBoundingClientRect();const initial=target.getBoundingClientRect();if(initial.bottom>bounds.bottom)actionPanel.scrollTop+=initial.bottom-bounds.bottom+8;if(initial.top<bounds.top)actionPanel.scrollTop-=bounds.top-initial.top+8;const r=target.getBoundingClientRect(),h=hero.getBoundingClientRect();cursor.style.setProperty('--cursor-x',Math.max(6,Math.min(h.width-24,r.left-h.left+r.width*.64))+'px');cursor.style.setProperty('--cursor-y',Math.max(6,Math.min(h.height-30,r.top-h.top+r.height*.62))+'px');cursor.hidden=false;cursor.classList.remove('is-clicking')};
 const hit=(target,fn)=>{if(!target||!actionPanel.contains(target))return;move(target);later(280,()=>{if(!actionPanel.contains(target))return;cursor.classList.add('is-clicking');fn();later(140,()=>cursor.classList.remove('is-clicking'))})};
 const type=(node,text,ms,done=()=>{})=>{if(!node){done();return}node.textContent='';node.classList.add('is-auto-typing');const n=Math.max(1,text.length),step=Math.max(16,Math.round(ms/n));let i=0;const tick=()=>{if(!actionPanel.contains(node))return;node.textContent=text.slice(0,++i);if(i<n)later(step,tick);else{node.classList.remove('is-auto-typing');done()}};tick()};
 const show=(i)=>{const next=config.scenes[i];stage.textContent=next[0];detail.textContent=next[1];hero.dataset.scene=String(i);d.dataset.scene=String(i);
  spatialCameraFrame(world,name,i);spatialIllustration(visual,name,i,config.photo);const c=TOOL_ACTION_DEMOS[name];plateLabel.textContent=['01 / INPUT','02 / ACTION','03 / RESULT'][i];plateValue.textContent=c.phases[i];slateNo.textContent='SHOT 0'+(i+1);slateTitle.textContent=SPATIAL_SHOTS[name][i];
  renderToolActionDemo(actionPanel,name,i,()=>{if(i===0)runAction()},()=>{},config.photo);for(const n of actionPanel.querySelectorAll('button,input,summary,[tabindex]'))n.tabIndex=-1;for(let j=0;j<dots.children.length;j++)dots.children[j].dataset.active=j<=i?'true':'false'};

 const enter=()=>{if(!alive()||!config.ready)return;const animate=transitioning&&!preference.matches;closeToolShowcase();if(animate){document.body.classList.add('wise-spatial-arrival');setTimeout(()=>document.body.classList.remove('wise-spatial-arrival'),550)}if(!launchTool(name))document.body.classList.remove('wise-spatial-arrival')};
 const skip=make('button','wise-showcase-back wise-showcase-skip','Skip intro');skip.type='button';skip.onclick=enter;if(config.ready)nav.prepend(skip);
 const end=()=>{if(!alive()||finished)return;finished=true;cursor.hidden=true;if(!config.ready){d.dataset.playing='false';d.dataset.complete='true';statusLabel.textContent='Concept only · not connected';back.textContent='Done';if(film)film.pause();return}transitioning=true;d.dataset.handoff='true';statusLabel.textContent='Opening '+name+'…';later(950,enter)};
 const result=()=>{show(2);const steps=SHOWCASE_CHOREOGRAPHY[name]||[];let offset=780;
  for(const step of steps){if(step.values){for(const value of step.values){const time=offset;later(time,()=>{const target=actionPanel.querySelector(step.selector);hit(target,()=>{target.value=String(value);target.dispatchEvent(new Event('input',{bubbles:true}))})});offset+=480}}else{for(let j=0;j<(step.repeat||1);j++){const time=offset;later(time,()=>{const target=actionPanel.querySelector(step.selector);hit(target,()=>target.click())});offset+=520}}}
  later(Math.max(2150,offset+520),end);
 };
 function runAction(){if(!alive()||d.dataset.scene!=='0')return;show(1);cursor.hidden=true;
  if(name==='Developer Workspace'){const code=actionPanel.querySelector('.wise-demo-code');if(code)type(code,code.textContent,1150)}
  const fill=actionPanel.querySelector('.wise-demo-fill'),percent=actionPanel.querySelector('.wise-demo-percent');
  if(fill&&percent){for(let i=1;i<=10;i++)later(i*145,()=>{if(!actionPanel.contains(fill))return;fill.style.setProperty('--demo-progress',(i*10)+'%');percent.textContent=(i*10)+'%'})}
  later(1800,result)
 }
 const begin=()=>{clear();finished=false;transitioning=false;delete d.dataset.handoff;delete d.dataset.complete;back.textContent='Close';statusLabel.textContent=config.ready?'Illustrative demo · no live action':'Concept only · not connected';show(0);d.dataset.playing='true';if(film?.isConnected)film.play().catch(()=>{});const p=actionPanel.querySelector('.wise-demo-prompt');if(p)p.textContent='';const runWhenTyped=()=>later(180,()=>{const run=actionPanel.querySelector('[data-demo-run]');if(run)hit(run,()=>run.click());else runAction()});later(650,()=>{if(p)move(p);type(p,TOOL_ACTION_DEMOS[name].prompt,1150,runWhenTyped)})};
 const visibility=()=>{if(document.hidden){clear();if(transitioning){finished=false;transitioning=false;delete d.dataset.handoff}}else if(toolShowcase===d&&!finished&&!preference.matches)begin()};
 const reduced=()=>{if(preference.matches&&toolShowcase===d){clear();if(config.ready)enter();else{show(2);finished=true;back.textContent='Done'}}};
 d.disposeShowcase=()=>{cancelled=true;clear();document.removeEventListener('visibilitychange',visibility);preference.removeEventListener?.('change',reduced)};
 d.append(bar,hero,copy,controls);d.addEventListener('cancel',e=>{e.preventDefault();closeToolShowcase()});d.addEventListener('close',()=>{if(toolShowcase===d)closeToolShowcase()});document.addEventListener('visibilitychange',visibility);preference.addEventListener?.('change',reduced);
 document.body.append(d);d.showModal();if(preference.matches){show(2);finished=true;back.textContent='Done'}else if(!document.hidden)begin();
}
function renderTools(){const q=$('toolSearch').value.trim().toLowerCase();const items=TOOL_CARDS.filter(x=>x[0].toLowerCase().includes(q));$('toolGrid').replaceChildren(...items.map(([name,icon,color,description])=>{const b=document.createElement('button');b.className='tool-card';b.onclick=()=>openTool(name);const label=document.createElement('strong');label.textContent=name;const mark=document.createElement('span');mark.className='tool-mark';mark.style.setProperty('--tool-color',color);mark.append(wiseToolMark(name,icon));b.append(label,mark);b.title=description;return b}));$('toolEmpty').hidden=items.length!==0;wiseObserveCards()}
$('toolSearch').oninput=()=>{$('toolNotice').hidden=true;renderTools()};
renderTools();

let recognition=null,dictationBase='',dictationGeneration=0;
function stopDictation(){if(recognition){const r=recognition;recognition=null;try{r.abort()}catch{}}$('mic').setAttribute('aria-pressed','false')}
function setPage(page){const previousPage=document.body.dataset.page;document.body.dataset.page=page;if(page!=='home')setAgentMode(false);$('dotPage').hidden=page!=='dot'||!!active;$('morePage').hidden=page!=='more';$('moreSearchBar').hidden=page!=='more';$('intro').hidden=page!=='home'||!!active;$('messages').hidden=page==='more';$('dotHeader').hidden=page!=='dot';$('dotCall').hidden=page!=='dot';$('moreSettings').hidden=page!=='more';$('voiceMode').hidden=page!=='home';$('topNew').hidden=page!=='home';document.querySelector('.topname').hidden=page==='dot';$('headerWordmark').hidden=page==='more';$('headerPageTitle').hidden=page!=='more';updateAgentComposer();for(const id of ['navHome','navDot','navMore'])$(id).removeAttribute('aria-current');$(page==='dot'?'navDot':page==='more'?'navMore':'navHome').setAttribute('aria-current','page');wisePageMotion(page,previousPage)}
$('navHome').onclick=()=>switchWorkspace('home');
$('navDot').onclick=()=>switchWorkspace('dot');
$('navMore').onclick=()=>switchWorkspace('more');
$('mic').onclick=async()=>{if(recognition){stopDictation();return}if(!session)return;const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){status('Voice dictation is not supported in this browser. Use your keyboard microphone.');return}if(!voiceConversation&&!await wiseConfirm('Start voice dictation? Your browser may send audio to its speech recognition service.'))return;const r=new Speech();recognition=r;dictationBase=$('prompt').value;dictationGeneration=generation;r.lang='sw-TZ';r.interimResults=true;r.continuous=false;r.onresult=e=>{if(recognition!==r||generation!==dictationGeneration||!session)return;const spoken=Array.from(e.results).map(x=>x[0].transcript).join(' ');$('prompt').value=(dictationBase?dictationBase+' ':'')+spoken;resizeComposer()};r.onerror=e=>{if(recognition!==r)return;stopDictation();status('Voice dictation unavailable: '+e.error)};r.onend=()=>{if(recognition===r){recognition=null;$('mic').setAttribute('aria-pressed','false');if(voiceConversation&&session&&generation===dictationGeneration&&$('prompt').value.trim()!==dictationBase.trim()&&$('prompt').value.trim())$('compose').requestSubmit()}};try{r.start();$('mic').setAttribute('aria-pressed','true')}catch{stopDictation();status('Microphone could not start.')}};
setThemeIcon(document.documentElement.dataset.theme||'dark');
function safeUpdate(){if(activeInlinePreview||toolShowcase?.open||websitePreviewDialog?.open||$('connectedDialog').open||connectBusy||$('hostingDialog').open||hostingBusy||$('projectBuilderDialog').open||pbDirty||pbBusy||$('developerDialog').open||devDirty||devBusy||agentMode||!$('attachmentMenu').hidden||$('chatImageViewer').open||pendingEdit?.result||pendingMedia||bootMode||$('voiceCall').open||$('memoryDialog').open||$('blueprintDialog').open||$('manageDialog').open)return false;return document.body.dataset.page==='home'&&!$('responseMenu').open&&!$('imageStudio').open&&!speaking&&!recognition&&!busy&&!restoring&&!refreshJob&&document.visibilityState==='visible'&&!$('prompt').value.trim()&&!$('loginPassword').value&&!document.body.classList.contains('open')&&(!document.activeElement?.matches('input,textarea,select')||document.activeElement.id==='prompt')}
async function checkUpdate(){if(updateChecking||document.visibilityState!=='visible')return;updateChecking=true;try{const r=await fetch('/version.json?check='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!r.ok)return;const data=await r.json();updatePending=typeof data.version==='string'&&data.version!==APP_VERSION;if(!updatePending||!safeUpdate())return;const key='wise-reload-'+data.version;try{if(sessionStorage.getItem(key))return;if(session)sessionStorage.setItem('wise-view',JSON.stringify({owner:userId(),active,project}));sessionStorage.setItem(key,'1')}catch{return}const next=new URL(location.href);next.searchParams.set('v',data.version);location.replace(next.href)}catch{}finally{updateChecking=false}}
function resume(){updateGreetings();if(document.visibilityState!=='visible')return;if(bootMode){if(!busy)restoreSession()}else if(session){renewSession().catch(()=>{});}checkUpdate()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopInlineWebsitePreview()});document.addEventListener('visibilitychange',resume);window.addEventListener('online',resume);setInterval(checkUpdate,30000);window.addEventListener('focus',resume);
let fullHeight=window.visualViewport?.height||window.innerHeight,lastWidth=window.innerWidth;function syncViewport(){const height=window.visualViewport?.height||window.innerHeight;const focused=!!document.activeElement?.matches('input,textarea,[contenteditable=true]');if(Math.abs(window.innerWidth-lastWidth)>80){fullHeight=height;lastWidth=window.innerWidth}if(!focused)fullHeight=Math.max(fullHeight,height);document.body.classList.toggle('keyboard-open',focused&&(fullHeight-height>100||window.innerHeight-height>100));if(height>0)document.documentElement.style.setProperty('--wise-visible-height',Math.round(height)+'px')}document.addEventListener('focusin',()=>{syncViewport();setTimeout(syncViewport,200)});document.addEventListener('focusout',()=>setTimeout(syncViewport,200));
window.addEventListener('resize',syncViewport);window.visualViewport?.addEventListener('resize',syncViewport);syncViewport();
updateGreetings();setInterval(updateGreetings,60000);clearSession('',true);playIntro();restoreSession();checkUpdate();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});setInterval(()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})},60000)}).catch(console.warn);

$('wiseDataControls').onclick=()=>{if(session)openConnectedApps()};

/* ===== WISE tool modules (0.8.80) ===== */
function openVideos(){if(!session||busy)return;sidebar(false);if(!$('videoStudioDialog').open)$('videoStudioDialog').showModal()}
$('vidClose').onclick=()=>$('videoStudioDialog').close();
let vidFrames=[],vidRecording=false;
$('vidGenerate').onclick=async()=>{if(vidRecording||imageBusy)return;const prompt=$('vidPrompt').value.trim();if(!prompt){$('vidStatus').textContent='Describe the video first.';return}$('vidGenerate').disabled=true;$('vidRecord').hidden=true;$('vidFilm').replaceChildren();vidFrames=[];try{const n=Number($('vidCount').value)||4;for(let i=0;i<n;i++){$('vidStatus').textContent='Frame '+(i+1)+' of '+n+'…';const data=await aiAPI('image',{prompt:prompt+(n>1?' — scene '+(i+1)+' of '+n+', same characters and style':'')},90000);const src='data:image/jpeg;base64,'+data.image;vidFrames.push(src);const img=document.createElement('img');img.src=src;img.alt='Frame '+(i+1);$('vidFilm').append(img)}$('vidStatus').textContent=vidFrames.length+' frames ready · tap Record video';$('vidRecord').hidden=false}catch(e){$('vidStatus').textContent=e.message||'Frame generation failed'}finally{$('vidGenerate').disabled=false}};
$('vidRecord').onclick=async()=>{if(vidRecording||!vidFrames.length)return;vidRecording=true;$('vidRecord').disabled=true;$('vidStatus').textContent='Loading frames…';try{const imgs=[];for(const src of vidFrames){const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(Error('Frame load failed'));img.src=src});imgs.push(img)}
 const canvas=$('vidCanvas'),ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 if(!canvas.captureStream||!window.MediaRecorder){$('vidStatus').textContent='This browser cannot record video. Frames are saved above — download them or use another browser.';return}
 const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>window.MediaRecorder.isTypeSupported(t))||'';
 const rec=new MediaRecorder(canvas.captureStream(30),mime?{mimeType:mime}:undefined),chunks=[];
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 const stopped=new Promise(res=>{rec.onstop=res});
 const DUR=2800,FADE=600,total=imgs.length*DUR;rec.start();
 await new Promise(resolve=>{const start=performance.now();const draw=now=>{const t=now-start;if(t>=total){resolve();return}const idx=Math.min(imgs.length-1,Math.floor(t/DUR)),local=t-idx*DUR,p=local/DUR,img=imgs[idx];
  const zoom=1.04+0.12*p,scale=Math.max(W/img.width,H/img.height)*zoom,dw=img.width*scale,dh=img.height*scale,panX=(idx%2?-1:1)*(p-.5)*40;
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.drawImage(img,(W-dw)/2+panX,(H-dh)/2,dw,dh);
  if(local>DUR-FADE&&idx<imgs.length-1){const a=(local-(DUR-FADE))/FADE,nx=imgs[idx+1],s2=Math.max(W/nx.width,H/nx.height)*1.04,d2w=nx.width*s2,d2h=nx.height*s2;ctx.globalAlpha=a;ctx.drawImage(nx,(W-d2w)/2,(H-d2h)/2,d2w,d2h);ctx.globalAlpha=1}
  requestAnimationFrame(draw)};requestAnimationFrame(draw)});
 rec.stop();await stopped;
 const blob=new Blob(chunks,{type:'video/webm'}),url=URL.createObjectURL(blob);
 $('vidResult').src=url;$('vidResult').hidden=false;$('vidSave').href=url;$('vidSave').hidden=false;
 $('vidStatus').textContent='Video ready · '+Math.round(blob.size/1024)+' KB · preview or download';
}catch(e){$('vidStatus').textContent=e.message||'Recording failed'}finally{vidRecording=false;$('vidRecord').disabled=false}};

function openGameStudio(){if(!session||busy)return;sidebar(false);if(!$('gameStudioDialog').open)$('gameStudioDialog').showModal()}
$('gmClose').onclick=()=>{$('gameStudioDialog').close();$('gmFrame').srcdoc=''};
let gameCurrent='';
function gameFragment(code){if(!/<html[\s>]/i.test(code))return code;const doc=new DOMParser().parseFromString(code,'text/html');const css=doc.querySelector('style')?.textContent||'';const js=Array.from(doc.querySelectorAll('script')).map(s=>s.textContent).join('\n');return (css?'<style>'+css+'</style>':'')+(js?'<script>'+js+'<\/script>':'')}
function gameSrcDoc(html){const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; img-src data:; font-src 'none'; media-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'; worker-src 'none'";return '<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#0e0e12;color:#eee}</style></head><body>'+html+'</body></html>'}
function gameShow(html){gameCurrent=html;$('gmFrame').srcdoc=gameSrcDoc(html);$('gmFrame').hidden=false;$('gmDownload').hidden=false;$('gmStatus').textContent='Playing · sandboxed, no network'}
const GAME_SNAKE='<style>body{background:#0e0e12;text-align:center}canvas{background:#14141b;border:2px solid #2a2a36}</style><h3 id="s">Snake · 0</h3><canvas id="c" width="320" height="320"></canvas><script>const c=document.getElementById("c"),x=c.getContext("2d");let s=[{x:8,y:8}],d={x:1,y:0},f={x:15,y:10},score=0,dead=false;function draw(){x.fillStyle="#14141b";x.fillRect(0,0,320,320);x.fillStyle="#e05a5a";x.fillRect(f.x*16+2,f.y*16+2,12,12);s.forEach((p,i)=>{x.fillStyle=i?"#6dc26d":"#9be89b";x.fillRect(p.x*16+1,p.y*16+1,14,14)});document.getElementById("s").textContent="Snake · "+score+(dead?" · GAME OVER — Space to restart":"")}function step(){if(dead)return;const h={x:s[0].x+d.x,y:s[0].y+d.y};if(h.x<0||h.x>19||h.y<0||h.y>19||s.some(p=>p.x===h.x&&p.y===h.y)){dead=true;draw();return}s.unshift(h);if(h.x===f.x&&h.y===f.y){score+=10;f={x:Math.random()*20|0,y:Math.random()*20|0}}else s.pop();draw()}addEventListener("keydown",e=>{if(e.key===" "&&dead){s=[{x:8,y:8}];d={x:1,y:0};score=0;dead=false;draw();return}const m={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}}[e.key];if(m&&!(m.x===-d.x&&m.y===-d.y))d=m});draw();setInterval(step,140)<\/script>';
const GAME_BREAKOUT='<style>body{background:#0e0e12;text-align:center}canvas{background:#14141b;border:2px solid #2a2a36}</style><h3 id="s">Breakout · 0</h3><canvas id="c" width="360" height="260"></canvas><script>const c=document.getElementById("c"),x=c.getContext("2d");let px=150,bx=180,by=200,vx=2.2,vy=-2.2,score=0,over=false;const rows=4,cols=8,bricks=[];for(let r=0;r<rows;r++)for(let col=0;col<cols;col++)bricks.push({x:col*44+6,y:r*18+24,on:true});function draw(){x.fillStyle="#14141b";x.fillRect(0,0,360,260);bricks.forEach(b=>{if(b.on){x.fillStyle="hsl("+Math.round(b.x/3%360)+",60%,60%)";x.fillRect(b.x,b.y,40,12)}});x.fillStyle="#9be89b";x.fillRect(px,246,60,8);x.fillStyle="#eee";x.fillRect(bx-4,by-4,8,8);document.getElementById("s").textContent="Breakout · "+score+(over?" · GAME OVER — Space to restart":"")}function step(){if(over)return;bx+=vx;by+=vy;if(bx<4||bx>356)vx*=-1;if(by<4)vy*=-1;if(by>240&&by<256&&bx>px&&bx<px+60){vy=-Math.abs(vy);vx=Math.max(-3.5,Math.min(3.5,vx+((bx-px-30)/30)))}if(by>260){over=true;draw();return}for(const b of bricks){if(b.on&&bx>b.x&&bx<b.x+40&&by>b.y&&by<b.y+12){b.on=false;vy*=-1;score+=10;break}}if(bricks.every(b=>!b.on)){score+=100;over=true}draw()}c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();px=Math.max(0,Math.min(300,(e.clientX-r.left)*(360/r.width)-30))});addEventListener("keydown",e=>{if(e.key===" "&&over){for(let r=0;r<rows;r++)for(let col=0;col<cols;col++)bricks[r*cols+col].on=true;bx=180;by=200;vx=2.2;vy=-2.2;score=0;over=false}});draw();setInterval(step,16)<\/script>';
const GAME_MEMORY='<style>body{background:#0e0e12;text-align:center;font-family:system-ui}#g{display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center;margin-top:12px}.b{width:64px;height:64px;font-size:26px;background:#1c1c26;border:1px solid #2a2a36;border-radius:8px;cursor:pointer;color:#eee}</style><h3 id="s">Memory · 0/8 pairs</h3><div id="g"></div><script>const emojis=["🍎","🚀","🎧","🌵","⚽","🐳","🔥","🎲"];let cards=[...emojis,...emojis].sort(()=>Math.random()-.5),open=[],matched=0,moves=0,lock=false;const g=document.getElementById("g");cards.forEach((e,i)=>{const b=document.createElement("button");b.className="b";b.textContent="?";b.onclick=()=>{if(lock||b.textContent!=="?"||open.includes(i))return;b.textContent=e;open.push(i);if(open.length===2){moves++;lock=true;const[a,c]=open;if(cards[a]===cards[c]){matched++;open=[];lock=false;document.getElementById("s").textContent=matched===8?"You won in "+moves+" moves!":matched+"/8 pairs · "+moves+" moves"}else setTimeout(()=>{g.children[a].textContent="?";g.children[c].textContent="?";open=[];lock=false;document.getElementById("s").textContent=matched+"/8 pairs · "+moves+" moves"},700)}};g.append(b)});<\/script>';
const GAME_TEMPLATES={snake:GAME_SNAKE,breakout:GAME_BREAKOUT,memory:GAME_MEMORY};
$('gmPlay').onclick=()=>{const t=$('gmGenre').value;if(!GAME_TEMPLATES[t])return;gameShow(GAME_TEMPLATES[t])};
$('gmBuild').onclick=async()=>{const task=$('gmTask').value.trim()||('Build a small playable '+$('gmGenre').value+' game as one self-contained HTML file with keyboard controls, a score and a restart. No external resources.');$('gmBuild').disabled=true;$('gmStatus').textContent='Generating game…';try{const out=await aiAPI('developer',{action:'generate',language:'html',task},70000);if(out.kind!=='proposal'||typeof out.code!=='string'||!out.code.trim())throw Error('Generator returned no game code. Try a simpler description.');gameShow(gameFragment(out.code));$('gmStatus').textContent='Generated with AI · '+(out.model||'WISE AI')}catch(e){$('gmStatus').textContent=e.message||'Generation failed'}finally{$('gmBuild').disabled=false}};
$('gmDownload').onclick=()=>{if(!gameCurrent)return;const url=URL.createObjectURL(new Blob([gameCurrent],{type:'text/html'}));const a=document.createElement('a');a.href=url;a.download='wise-game.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

function openCyberLab(){if(!session||busy)return;sidebar(false);if(!$('cyberDialog').open)$('cyberDialog').showModal()}
$('cbClose').onclick=()=>$('cyberDialog').close();
function cyberScore(p){let s=Math.min(70,p.length*3);const classes=[/[a-z]/,/[A-Z]/,/[0-9]/,/[^A-Za-z0-9]/].filter(r=>r.test(p)).length;s+=classes*7;const issues=[];if(p.length<12)issues.push('use 12+ characters');if(classes<3)issues.push('mix character types');if(/^(?:password|123456|qwerty|admin|letmein|wise)/i.test(p))issues.push('common pattern');if(/(.)\1{3,}/.test(p))issues.push('repeated characters');if(/(?:abc|123|qwerty|abcd)/i.test(p))issues.push('sequence');s=Math.max(5,Math.min(100,s-issues.length*8));return {score:s,label:s>=80?'Strong':s>=55?'Moderate':'Weak',issues}}
$('cbPassRun').onclick=()=>{const p=$('cbPass').value;if(!p){$('cbPassOut').textContent='Type a password first (it never leaves this device).';return}const r=cyberScore(p);$('cbPassOut').textContent='Score '+r.score+'/100 · '+r.label+(r.issues.length?' · '+r.issues.join(' · '):' · looks good')};
const CYBER_PATTERNS=[[/\b(?:password|passwd|pwd|secret|api[_-]?key|token)\s*[:=]\s*["'][^"']{6,}["']/gi,'High','Hardcoded credential'],[/\bAKIA[0-9A-Z]{16}\b/g,'High','AWS access key'],[/-----BEGIN [A-Z ]*PRIVATE KEY-----/g,'High','Private key material'],[/\b(?:ghp|gho|ghs|ghu)_[A-Za-z0-9]{36}\b/g,'High','GitHub token'],[/\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g,'High','Slack token'],[/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,'High','JWT token'],[/\beval\s*\(/g,'Medium','eval() usage'],[/\b(?:md5|sha1)\s*\(/gi,'Medium','Weak hash'],[/localStorage\.setItem\([^)]*(?:token|secret|password|apikey)/gi,'Medium','Secret in localStorage'],[/\bhttp:\/\//g,'Low','Plain http:// URL'],[/\b(?:DEBUG\s*[:=]\s*true|debug\s*=\s*true)/g,'Low','Debug flag enabled']];
$('cbScan').onclick=()=>{const text=$('cbCode').value;if(!text.trim()){$('cbFindings').textContent='Paste code or config to scan.';return}const found=[];for(const [re,sev,label] of CYBER_PATTERNS){re.lastIndex=0;let m;while((m=re.exec(text))&&found.length<40){const line=text.slice(0,m.index).split('\n').length;found.push({sev,label,line,sample:m[0].slice(0,4)+'…'+m[0].slice(-3)})}}
 const box=$('cbFindings');box.replaceChildren();
 if(!found.length){box.textContent='No matching risky patterns found. This is a static local check, not a full security audit.';return}
 for(const f of found){const p=document.createElement('p');p.className='connect-note';p.textContent='['+f.sev+'] '+f.label+' · line '+f.line+' · '+f.sample;box.append(p)}
 const sum=document.createElement('p');sum.className='connect-note';sum.textContent=found.length+' finding(s) · all computed on this device';box.prepend(sum)};

function openScheduled(){if(!session||busy)return;sidebar(false);if(!$('scheduledDialog').open){$('scheduledDialog').showModal();scheduledList()}}
$('schClose').onclick=()=>$('scheduledDialog').close();
async function scheduledList(){const box=$('schList');box.replaceChildren();$('schStatus').textContent='Loading jobs…';try{const data=await aiAPI('scheduled',{action:'list'},15000);const jobs=data.jobs||[];$('schStatus').textContent=jobs.length?jobs.length+' job(s) · cron runs hourly':'No jobs yet. Add one above.';for(const j of jobs){const row=document.createElement('div');row.className='drive-file-card';const info=document.createElement('div');info.className='drive-file-info';const name=document.createElement('strong');name.textContent=j.name+' · '+j.cadence;const meta=document.createElement('small');const last=j.lastRun?'Last: '+new Date(j.lastRun.at).toLocaleString()+' — '+j.lastRun.text.slice(0,120):j.lastError?'Last error: '+j.lastError.text:'Not run yet';meta.textContent=last;info.append(name,meta);const del=document.createElement('button');del.type='button';del.textContent='Delete';del.onclick=async()=>{try{await aiAPI('scheduled',{action:'delete',id:j.id},15000);scheduledList()}catch(e){$('schStatus').textContent=e.message}};row.append(info,del);box.append(row)}}catch(e){$('schStatus').textContent=e.message||'Could not load jobs'}}
$('schAdd').onclick=async()=>{const name=$('schName').value.trim(),prompt=$('schPrompt').value.trim(),cadence=$('schCadence').value;if(!name||!prompt){$('schStatus').textContent='Enter a name and a prompt.';return}$('schAdd').disabled=true;try{await aiAPI('scheduled',{action:'create',name,prompt,cadence},15000);$('schName').value='';$('schPrompt').value='';scheduledList()}catch(e){$('schStatus').textContent=e.message||'Could not add job'}finally{$('schAdd').disabled=false}};

function openWISEConnect(){if(!session||busy)return;sidebar(false);if(!$('connectDialog').open){$('connectDialog').showModal();hxList()}}
$('hxClose').onclick=()=>$('connectDialog').close();
$('hxBack').onclick=()=>{$('hxEntries').hidden=true;$('hxEntries').replaceChildren();hxList()};
async function hxList(){const box=$('hxList');box.replaceChildren();$('hxEntries').hidden=true;$('hxBack').hidden=true;$('hxStatus').textContent='Loading hooks…';try{const data=await aiAPI('connect-hooks',{action:'list'},15000);const hooks=data.hooks||[];$('hxStatus').textContent=hooks.length?hooks.length+' webhook(s)':'No webhooks yet. Create one above.';for(const hk of hooks){const row=document.createElement('div');row.className='drive-file-card';const info=document.createElement('div');info.className='drive-file-info';const name=document.createElement('strong');name.textContent=hk.name+' · '+hk.count+' submissions';const urlEl=document.createElement('small');urlEl.textContent=hk.url;info.append(name,urlEl);const actions=document.createElement('div');actions.className='plugin-detail-actions';
 const copy=document.createElement('button');copy.type='button';copy.textContent='Copy URL';copy.onclick=async()=>{try{await navigator.clipboard.writeText(hk.url);$('hxStatus').textContent='Webhook URL copied.'}catch{$('hxStatus').textContent='Copy failed — select the URL manually.'}};
 const view=document.createElement('button');view.type='button';view.textContent='View';view.onclick=()=>hxEntries(hk);
 const del=document.createElement('button');del.type='button';del.textContent='Delete';del.onclick=async()=>{try{await aiAPI('connect-hooks',{action:'delete',id:hk.id},15000);hxList()}catch(e){$('hxStatus').textContent=e.message}};
 actions.append(copy,view,del);row.append(info,actions);box.append(row)}}catch(e){$('hxStatus').textContent=e.message||'Could not load hooks'}}
async function hxEntries(hk){const box=$('hxEntries');box.replaceChildren();$('hxList').hidden=true;$('hxBack').hidden=false;$('hxStatus').textContent='Loading submissions…';try{const data=await aiAPI('connect-hooks',{action:'entries',id:hk.id},15000);const entries=data.entries||[];$('hxStatus').textContent=hk.name+' · '+entries.length+' recent submission(s)';if(!entries.length){box.textContent='No submissions yet.'}for(const e of entries){const p=document.createElement('p');p.className='connect-note';p.style.whiteSpace='pre-wrap';let body=String(e.body||'');try{body=JSON.stringify(JSON.parse(body),null,1)}catch{}p.textContent=new Date(e.at).toLocaleString()+(e.ip?' · '+e.ip:'')+'\n'+body.slice(0,600);box.append(p)}}catch(err){$('hxStatus').textContent=err.message||'Could not load entries'}}
$('hxCreate').onclick=async()=>{const name=$('hxName').value.trim()||'Webhook';$('hxCreate').disabled=true;try{const data=await aiAPI('connect-hooks',{action:'create',name},15000);$('hxName').value='';$('hxStatus').textContent='Created · URL copied to the list below';hxList();try{await navigator.clipboard.writeText(data.hook.url)}catch{}}catch(e){$('hxStatus').textContent=e.message||'Could not create hook'}finally{$('hxCreate').disabled=false}};

function openSocial(){if(!session||busy)return;sidebar(false);if(!$('socialDialog').open){$('socialDialog').showModal();socialRender()}}
$('soClose').onclick=()=>$('socialDialog').close();
const SOC_LIMITS={x:280,instagram:2200,linkedin:3000,facebook:5000};
const SOC_TEMPLATES={launch:'Big news: we just launched 🚀\n\nHere is what it does and why it matters:\n\nTry it today:',update:'Update from the team 👇\n\nWhat changed:\n• \n• \n\nWhy it matters:',tip:'Quick tip 💡\n\n',question:'Question for you 👀\n\n',behind:'Behind the scenes 🎬\n\nA day in building this:'};
function socialDrafts(){try{return JSON.parse(localStorage.getItem('wise-social-drafts')||'[]')}catch{return[]}}
function socialSave(list){try{localStorage.setItem('wise-social-drafts',JSON.stringify(list))}catch{}}
function socialRender(){const box=$('soList');box.replaceChildren();const list=socialDrafts().sort((a,b)=>String(a.date).localeCompare(String(b.date)));$('soStatus').textContent=list.length?list.length+' draft(s) · stored on this device':'No drafts yet.';for(const d of list){const row=document.createElement('div');row.className='drive-file-card';const info=document.createElement('div');info.className='drive-file-info';const name=document.createElement('strong');name.textContent=(d.date||'unscheduled')+' · '+d.net;const meta=document.createElement('small');meta.textContent=d.text.slice(0,120);info.append(name,meta);const del=document.createElement('button');del.type='button';del.textContent='Delete';del.onclick=()=>{socialSave(socialDrafts().filter(x=>x.id!==d.id));socialRender()};row.append(info,del);box.append(row)}}
$('soNet').onchange=()=>{$('soCount').textContent=$('soText').value.length+' / '+(SOC_LIMITS[$('soNet').value]||280)};
$('soText').oninput=()=>{$('soCount').textContent=$('soText').value.length+' / '+(SOC_LIMITS[$('soNet').value]||280)};
$('soTemplate').onchange=()=>{const t=SOC_TEMPLATES[$('soTemplate').value];if(t){$('soText').value=t;$('soText').dispatchEvent(new Event('input'));$('soTemplate').value=''}};
$('soAdd').onclick=()=>{const net=$('soNet').value,text=$('soText').value.trim(),date=$('soDate').value,limit=SOC_LIMITS[net]||280;if(!text){$('soStatus').textContent='Write a draft first.';return}if(text.length>limit){$('soStatus').textContent='Too long for '+net+' ('+text.length+'/'+limit+').';return}const list=socialDrafts();list.push({id:String(Date.now()),net,date,text,created:new Date().toISOString()});socialSave(list);$('soText').value='';$('soText').dispatchEvent(new Event('input'));socialRender()};
$('soExport').onclick=()=>{const list=socialDrafts();if(!list.length){$('soStatus').textContent='Nothing to export.';return}const text=list.map(d=>'['+(d.date||'no date')+'] '+d.net+'\n'+d.text).join('\n\n---\n\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='wise-social-drafts.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('soStatus').textContent='Exported '+list.length+' draft(s).'};

const ACADEMY_LESSONS=[
 {id:'basics',title:'WISE AI basics',minutes:3,sections:[{h:'Your workspace',p:['Chat is the home screen. The sidebar holds chats, Dot (personal planning), More tools and Settings.','Every reply starts with a [lang:sw] or [lang:en] tag. Ordinary answers stay short; ask for detail when you need it.']},{h:'Engines',p:['Ordinary chat runs on Qwen 3.8 as the main engine, with Llama 70B as backup. /gpt and /claude are power commands — free by default.','The label under each reply shows which engine actually answered.']}],quiz:[{q:'Which command opens the power engine for GPT?',choices:['/gpt','/video','/game'],correct:0},{q:'Where are your chats stored?',choices:['On this device only','In your private workspace cloud database','Nowhere'],correct:1}],practice:'Show me three things I can do in WISE AI that I might not know about'},
 {id:'website',title:'Build & preview websites',minutes:4,sections:[{h:'From prompt to preview',p:['Type a website request in chat (or /website …). WISE AI builds it and opens an in-app preview you can edit with code, re-roll and publish.','Previews run in a sandboxed frame with no network — generated code cannot phone home.']},{h:'Publishing',p:['WISE Hosting publishes the reviewed HTML to a public link after you confirm the checkbox. Anyone with the link can view it — never publish secrets or logins.','Custom domains are connected by you in Cloudflare.']}],quiz:[{q:'Where does a generated website preview run?',choices:['In a sandboxed in-app frame','In a new browser tab only','On a public server immediately'],correct:0},{q:'What must you do before publishing?',choices:['Pay money','Review the source and confirm the checkbox','Nothing'],correct:1}],practice:'Build me a simple one-page portfolio website and open the preview'},
 {id:'plugins',title:'Plugins & connections',minutes:4,sections:[{h:'Three tiers',p:['No-setup public tools (Wikipedia, GitHub public, market data) work immediately.','Owner-key plugins (Supabase, Notion, Slack, Figma, YouTube) activate when the owner sets Worker secrets — the detail screen names the exact secret.','OAuth screens (Drive, Gmail, Calendar, Dropbox) connect once from the app; contents are metadata-only and never sent to AI.']},{h:'Webhooks',p:['WISE Connect gives your site a token-gated endpoint. Form posts land in the inbox with 30-day retention.']}],quiz:[{q:'What shows until an owner-key plugin is configured?',choices:['A fake success message','Exact setup instructions naming the secret','Nothing'],correct:1},{q:'Are OAuth file contents sent to AI?',choices:['Yes, always','No — metadata only, contents stay out','Only images'],correct:1}],practice:'What secrets do I need to set to connect Supabase?'},
 {id:'security',title:'Data security basics',minutes:4,sections:[{h:'Secrets',p:['Secrets go into Cloudflare Worker secrets with wrangler secret put — never into chat, prompts or repository files.','GitHub push refuses credential-looking paths and secret-shaped content; account-plugin errors redact secret values.']},{h:'What reaches AI',p:['Only your request, bounded history, explicit attachments, search excerpts and enabled memory recall. OAuth tokens, private connector contents and keys never go to providers.','Rate limits guard the expensive endpoints; login is brute-force protected.']}],quiz:[{q:'Where should an API key live?',choices:['In chat with the AI','As a Worker secret','In a repository file'],correct:1},{q:'Do private connector contents go to AI?',choices:['Yes','No — never','Only for paid plans'],correct:1}],practice:'Summarize what data WISE AI sends to AI providers'},
 {id:'power',title:'Power & engines',minutes:3,sections:[{h:'Free by default',p:['/gpt and /claude run free stand-ins (GPT-OSS 120B / Qwen 3.8). Paid providers activate only when the owner configures keys and confirms — consent appears only then.','Code and math route to GPT-OSS 120B automatically; greetings stay light on Gemma.']},{h:'Speed',p:['Internal engines answer first with full context. External providers only run as rescue, so replies stay fast.']}],quiz:[{q:'When does the paid consent dialog appear?',choices:['Every time','Only when paid keys are configured','Never'],correct:1},{q:'Which engine answers ordinary chat?',choices:['Qwen 3.8','Gemma 4 only','GPT-6'],correct:0}],practice:'Explain the difference between /gpt free and paid mode'},
 {id:'creator',title:'Content toolkit',minutes:4,sections:[{h:'Video & social',p:['WISE Videos turns generated image frames into a short animated WebM with pan, zoom and crossfades — recorded on your device.','Social Manager plans drafts with platform limits and caption templates. It never auto-posts; social APIs are not connected by design.']},{h:'Practice',p:['Cyber Lab analyzes passwords and scans code entirely on-device. Academy lessons end with practice prompts that open in chat.']}],quiz:[{q:'Where is a slideshow video recorded?',choices:['On this device via the browser','On a video server','In the cloud GPU'],correct:0},{q:'Does Social Manager publish posts?',choices:['Yes, automatically','No — drafts and export only','Only to X'],correct:1}],practice:'Help me plan three social posts for my product launch'}
];
function academyProgress(){try{return JSON.parse(localStorage.getItem('wise-academy')||'{}')}catch{return{}}}
function academySave(p){try{localStorage.setItem('wise-academy',JSON.stringify(p))}catch{}}
function openAcademy(){if(!session||busy)return;sidebar(false);if(!$('academyDialog').open){$('academyDialog').showModal();academyRender()}}
$('acClose').onclick=()=>$('academyDialog').close();
function academyRender(){const box=$('acList');box.replaceChildren();$('acLesson').hidden=true;box.hidden=false;const prog=academyProgress();const done=Object.keys(prog).length;$('acProgress').textContent=done+' of '+ACADEMY_LESSONS.length+' lessons complete';for(const L of ACADEMY_LESSONS){const row=document.createElement('button');row.type='button';row.className='drive-file-card';row.style.textAlign='left';const info=document.createElement('div');info.className='drive-file-info';const name=document.createElement('strong');name.textContent=(prog[L.id]?'✓ ':'')+L.title;const meta=document.createElement('small');meta.textContent=L.minutes+' min · '+L.sections.length+' sections · quiz';info.append(name,meta);row.append(info);row.onclick=()=>academyLesson(L);box.append(row)}}
function academyLesson(L){const box=$('acLesson');box.replaceChildren();$('acList').hidden=true;box.hidden=false;const prog=academyProgress();
 const back=document.createElement('button');back.type='button';back.textContent='← All lessons';back.onclick=()=>{$('acList').hidden=false;box.hidden=true};box.append(back);
 const title=document.createElement('h3');title.textContent=L.title;box.append(title);
 for(const s of L.sections){const h=document.createElement('h4');h.textContent=s.h;box.append(h);for(const t of s.p){const p=document.createElement('p');p.className='connect-note';p.textContent=t;box.append(p)}}
 const qh=document.createElement('h4');qh.textContent='Quiz';box.append(qh);
 let score=0,answered=0;
 L.quiz.forEach((q,qi)=>{const qp=document.createElement('p');qp.textContent=q.q;box.append(qp);const wrap=document.createElement('div');wrap.className='plugin-detail-actions';q.choices.forEach((c,ci)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>{if(wrap.dataset.done)return;answered++;if(ci===q.correct){score++;b.textContent='✓ '+c}else{b.textContent='✗ '+c;wrap.children[q.correct].textContent='✓ '+q.choices[q.correct]}wrap.dataset.done='1';if(answered===L.quiz.length){const best=Math.max(prog[L.id]||0,score);prog[L.id]=best;academySave(prog);const res=document.createElement('p');res.className='connect-note';res.textContent='Score '+score+'/'+L.quiz.length+' · best saved';box.append(res)}};wrap.append(b)});box.append(wrap)});
 const practice=document.createElement('button');practice.type='button';practice.textContent='Practice in chat';practice.onclick=()=>{$('academyDialog').close();if(document.body.dataset.page!=='home')switchWorkspace('home');$('prompt').value=L.practice;resizeComposer();$('prompt').focus();status('Academy · practice prompt ready')};box.append(practice)}
