import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../cloudflare/index.js';
const api='https://vantier-orders.example.workers.dev',origin=api;
const env={TELEGRAM_BOT_TOKEN:'123456789:THIS_IS_A_FAKE_TOKEN_FOR_UNIT_TESTS_ONLY',TELEGRAM_CHAT_IDS:'123456789',TURNSTILE_EXPECTED_HOSTNAME:'vantier-orders.example.workers.dev',TURNSTILE_SITE_KEY:'mock-site-key',TURNSTILE_SECRET_KEY:'mock-secret-key',BOOKING_RATE_LIMIT:{limit:async()=>({success:true})}};
const payload={id:'cloudflare-test-00001',type:'Трансфер',from:'Test A',to:'Test B',asap:true,date:'',time:'',passengers:'2',duration:'',car:'v',name:'Test',phone:'+375000000000',notes:'',consent:true,turnstileToken:'mock-challenge'};
const req=(method='POST',data=payload,src=origin,path='/api/booking')=>new Request(api+path,{method,headers:{Origin:src,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},...(method==='POST'?{body:JSON.stringify(data)}:{})});
test('same-origin and configuration',async()=>{
 const bad=await worker.fetch(req('POST',payload,'https://evil.example'),env);assert.equal(bad.status,403);assert.equal(bad.headers.get('Access-Control-Allow-Origin'),null);
 const opt=await worker.fetch(req('OPTIONS'),env);assert.equal(opt.status,405);assert.equal(opt.headers.get('Access-Control-Allow-Origin'),null);
 const off=await worker.fetch(req('GET',null,origin,'/api/booking/status'),{...env,TURNSTILE_SECRET_KEY:''});assert.deepEqual(await off.json(),{configured:false});
 const on=await worker.fetch(req('GET',null,origin,'/api/booking/status'),env);assert.deepEqual(await on.json(),{configured:true,siteKey:'mock-site-key'});
});
test('anti-spam validation before relay',async()=>{
 const real=globalThis.fetch;let sent=0,checked=0;let verify={success:true,hostname:'vantier-orders.example.workers.dev',action:'vantier_booking'};
 globalThis.fetch=async(url,options)=>{
  if(url.includes('siteverify')){checked++;return Response.json(verify)}
  assert.ok(url.endsWith('/sendMessage'));sent++;const body=JSON.parse(options.body);assert.equal(body.chat_id,'123456789');assert.ok(body.text.includes('Test A'));assert.ok(!body.text.includes('mock-challenge'));return Response.json({ok:true,result:{message_id:42}});
 };
 try{
  assert.equal((await worker.fetch(req('POST',{...payload,turnstileToken:''}),env)).status,403);
  assert.equal((await worker.fetch(req(),{...env,BOOKING_RATE_LIMIT:{limit:async()=>({success:false})}})).status,429);
  assert.equal(checked,0);assert.equal(sent,0);
  verify={...verify,hostname:'evil.example'};assert.equal((await worker.fetch(req(),env)).status,403);assert.equal(sent,0);
  verify={success:true,hostname:'vantier-orders.example.workers.dev',action:'other'};assert.equal((await worker.fetch(req(),env)).status,403);assert.equal(sent,0);
  verify={success:true,hostname:'vantier-orders.example.workers.dev',action:'vantier_booking'};
  const ok=await worker.fetch(req(),env);assert.equal(ok.status,200);assert.equal((await ok.json()).delivery,'all');assert.equal(sent,1);
 }finally{globalThis.fetch=real}
});
