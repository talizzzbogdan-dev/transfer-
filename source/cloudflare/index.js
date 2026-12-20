/* VANTIER public booking API. Telegram credentials remain in Worker secrets. */
import core from '../worker/index.js';
const MAX_BODY=8192;
const headers={
 'Cache-Control':'no-store',
 'X-Content-Type-Options':'nosniff'
};
const response=(body,status=200)=>Response.json(body,{status,headers});
const error=(code,status)=>response({ok:false,code},status);
const configured=async(request,env)=>{
 if(env?.TURNSTILE_EXPECTED_HOSTNAME!==new URL(request.url).hostname||!env?.TURNSTILE_SITE_KEY||!env?.TURNSTILE_SECRET_KEY||typeof env?.BOOKING_RATE_LIMIT?.limit!=='function')return false;
 const status=await core.fetch(new Request(new URL('/api/booking/status',request.url)),env);
 return (await status.json()).configured===true;
};
async function readJson(request){
 if(Number(request.headers.get('Content-Length')||0)>MAX_BODY)throw new RangeError();
 const reader=request.body?.getReader();
 if(!reader)throw new Error('missing body');
 const chunks=[];let total=0;
 while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BODY){await reader.cancel();throw new RangeError()}chunks.push(value)}
 const bytes=new Uint8Array(total);let offset=0;
 for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength}
 return JSON.parse(new TextDecoder().decode(bytes));
}
export default {async fetch(request,env){
 const url=new URL(request.url),origin=request.headers.get('Origin');
 if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
 if(url.pathname!=='/api/booking/status'&&url.pathname!=='/api/booking')return error('not_found',404);
 // Only a form loaded from this Worker's own origin may submit.
 if(request.method==='POST'&&origin!==url.origin)return error('forbidden',403);
 try{
  const ready=await configured(request,env);
  if(url.pathname==='/api/booking/status'&&request.method==='GET')return response({configured:ready,...(ready?{siteKey:env.TURNSTILE_SITE_KEY}:{})});
  if(url.pathname!=='/api/booking'||request.method!=='POST')return error('method_not_allowed',405);
  if(!ready)return error('not_configured',503);
  if(!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type')||''))return error('invalid',400);
  const ip=request.headers.get('CF-Connecting-IP');
  if(!ip)return error('forbidden',403);
  const [perIp,overall]=await Promise.all([env.BOOKING_RATE_LIMIT.limit({key:'ip:'+ip}),env.BOOKING_RATE_LIMIT.limit({key:'global'})]);
  if(!perIp.success||!overall.success)return error('rate_limited',429);
  let input;
  try{input=await readJson(request)}catch(e){return e instanceof RangeError?error('too_large',413):error('invalid',400)}
  if(!input||typeof input!=='object'||Array.isArray(input)||input.consent!==true)return error('invalid',400);
  const {turnstileToken,...payload}=input;
  if(typeof turnstileToken!=='string'||turnstileToken.length<1||turnstileToken.length>2048)return error('challenge_required',403);
  let verification;
  try{
   const checked=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:env.TURNSTILE_SECRET_KEY,response:turnstileToken,remoteip:ip}),signal:AbortSignal.timeout(8000)});
   if(!checked.ok)return error('challenge_unavailable',503);
   verification=await checked.json();
  }catch{return error('challenge_unavailable',503)}
  if(verification?.success!==true||verification.hostname!==env.TURNSTILE_EXPECTED_HOSTNAME||verification.action!=='vantier_booking')return error('challenge_failed',403);
  // Only after verified Turnstile: invoke the existing validated, same-origin
  // Telegram relay internally. Strip the challenge token and untrusted headers.
  const forwarded=new Request(url,{method:'POST',headers:{'Origin':url.origin,'Content-Type':'application/json','CF-Connecting-IP':ip},body:JSON.stringify(payload)});
  const result=await core.fetch(forwarded,env);
  return new Response(result.body,{status:result.status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
 }catch{return error('unavailable',503)}
}};
