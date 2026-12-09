// Dedicated public host. Never attach WISE AI secrets, authentication or AI bindings.
const POLICY="sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; font-src 'none'; media-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'; worker-src 'none'; frame-ancestors 'none'";
function reply(body,status=200,html=false,head=false){
 return new Response(head?null:body,{status,headers:{'Content-Type':html?'text/html; charset=utf-8':'text/plain; charset=utf-8','Content-Security-Policy':POLICY,'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()','Cross-Origin-Opener-Policy':'same-origin'}});
}
export default {async fetch(req,env){
 const url=new URL(req.url),head=req.method==='HEAD';
 if(req.method!=='GET'&&!head)return reply('Method not allowed',405);
 const id=url.pathname.match(/^\/s\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/)?.[1];
 if(!id)return reply('Website not found',404,false,head);
 if(!env.WISE_HOSTING_KV)return reply('Hosting unavailable',503,false,head);
 try{
  const site=await env.WISE_HOSTING_KV.get('site:'+id,{type:'json'});
  if(!site||typeof site.html!=='string'||site.html.length>12000)return reply('Website not found or unpublished',404,false,head);
  return reply(site.html,200,true,head);
 }catch{return reply('Hosting temporarily unavailable',503,false,head)}
}};
