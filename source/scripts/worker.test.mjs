import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
const origin='https://vantier.example';
const env={TELEGRAM_BOT_TOKEN:'123456789:THIS_IS_A_FAKE_TOKEN_FOR_UNIT_TESTS_ONLY',TELEGRAM_CHAT_IDS:'123456789,234567890,345678901'};
const payload={id:'mock-request-1234567',type:'Трансфер',from:'Тестовый адрес A',to:'Тестовый адрес B',asap:true,date:'',time:'',passengers:'2',duration:'',car:'v',name:'Тест',phone:'+375000000000',notes:'Тестовая заявка',consent:true};
const req=(data,src=origin)=>new Request(origin+'/api/booking',{method:'POST',headers:{'Origin':src,'Content-Type':'application/json'},body:JSON.stringify(data)});
test('all pages and frontend assets are served',async()=>{
 for(const path of ['/','/contacts.html','/booking.html','/fleet.html','/car.html?id=v','/app.js','/style.css','/assets/hero-light.webp']){
  const res=await worker.fetch(new Request(origin+path),{});
  assert.equal(res.status,200,path);
  assert.ok((await res.arrayBuffer()).byteLength>100,path);
 }
});
test('configuration status and disabled relay',async()=>{
 let res=await worker.fetch(new Request(origin+'/api/booking/status'),{});
 assert.deepEqual(await res.json(),{configured:false});
 res=await worker.fetch(req(payload),{});
 assert.equal(res.status,503);
 res=await worker.fetch(new Request(origin+'/api/booking/status'),env);
 assert.deepEqual(await res.json(),{configured:true});
 for(const ids of ['123456789','123456789,234567890']){const r=await worker.fetch(new Request(origin+'/api/booking/status'),{...env,TELEGRAM_CHAT_IDS:ids});assert.deepEqual(await r.json(),{configured:true})}
 for(const ids of ['123456789,123456789,345678901','-1001234567890,234567890,345678901','1,2,3,4']){
  const invalid=await worker.fetch(new Request(origin+'/api/booking/status'),{...env,TELEGRAM_CHAT_IDS:ids});assert.deepEqual(await invalid.json(),{configured:false});
 }
});
test('same origin, consent and payload validation',async()=>{
 assert.equal((await worker.fetch(req(payload,'https://evil.example'),env)).status,403);
 assert.equal((await worker.fetch(req({...payload,consent:false}),env)).status,400);
 assert.equal((await worker.fetch(req({...payload,phone:'invalid'}),env)).status,400);
 assert.equal((await worker.fetch(req({...payload,notes:'a'.repeat(9000)}),env)).status,413);
});
test('Telegram relay with mocked network, duplicate and delivery error',async()=>{
 const original=globalThis.fetch;
 let calls=0;const actual=[];
 try{
  globalThis.fetch=async (url,options)=>{
   calls++;
   assert.ok(url.endsWith('/sendMessage'));
   const body=JSON.parse(options.body);
   actual.push(body.chat_id);assert.ok(env.TELEGRAM_CHAT_IDS.split(',').includes(body.chat_id));
   assert.ok(body.text.includes('НОВАЯ ЗАЯВКА'));
   assert.ok(body.text.includes('Mercedes-Benz V-Class'));
   assert.ok(body.text.includes('Тестовый адрес A'));
   assert.equal(body.parse_mode,undefined);
   return Response.json({ok:true,result:{message_id:123}});
  };
  let res=await worker.fetch(req(payload),env);assert.equal(res.status,200);assert.equal((await res.json()).delivery,'all');
  res=await worker.fetch(req(payload),env);assert.equal(res.status,200);assert.equal(calls,3);assert.deepEqual(actual.sort(),env.TELEGRAM_CHAT_IDS.split(',').sort());
  const solo={...env,TELEGRAM_CHAT_IDS:'123456789'};
  res=await worker.fetch(req({...payload,id:'mock-request-one-user'}),solo);assert.equal(res.status,200);assert.equal((await res.json()).delivery,'all');assert.equal(calls,4);
  globalThis.fetch=async(url,o)=>JSON.parse(o.body).chat_id==='123456789'?Response.json({ok:true,result:{message_id:123}}):Response.json({ok:false},{status:403});
  res=await worker.fetch(req({...payload,id:'mock-request-partial'}),env);assert.equal(res.status,200);assert.equal((await res.json()).delivery,'partial');
  globalThis.fetch=async()=>Response.json({ok:false},{status:403});
  res=await worker.fetch(req({...payload,id:'mock-request-failure'}),env);assert.equal(res.status,502);assert.equal((await res.json()).ok,false);
 }finally{globalThis.fetch=original}
});
