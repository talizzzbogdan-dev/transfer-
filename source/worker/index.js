/* VANTIER — same-origin booking relay. All credentials live in runtime secrets. */
const ASSETS = /*__STATIC_ASSETS__*/ {};
const MAX_BODY = 8192;
const recent = new Map();
const inFlight = new Set();
const accepted = new Map();
const types = new Set(['Трансфер', 'Межгород', 'Водитель на день']);
const cars = {'any':'Подобрать автомобиль','v':'Mercedes-Benz V-Class','s':'Mercedes-Benz S-Class W222'};
const durations = new Set(['2 часа','4 часа','6 часов','8 часов','12 часов','По согласованию']);
const json = (body,status=200) => Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
// One to three approved private chat IDs. No public subscription or recipient input.
function recipients(env){
 const ids=String(env?.TELEGRAM_CHAT_IDS||'').split(',').map(x=>x.trim());
 return ids.length>=1&&ids.length<=3&&new Set(ids).size===ids.length&&ids.every(id=>/^[1-9]\d{0,15}$/.test(id))?ids:[];
}
const configured = env => typeof env?.TELEGRAM_BOT_TOKEN === 'string' && /^\d{5,}:[\w-]{20,}$/.test(env.TELEGRAM_BOT_TOKEN) && recipients(env).length>=1;
const field = (value,max) => typeof value==='string' && value.trim().length <= max ? value.trim().replace(/[\x00-\x1F\x7F]/g,' ') : null;
function validate(input){
 if (!input || typeof input!=='object' || Array.isArray(input) || input.consent!==true) return null;
 const id=field(input.id,64),type=field(input.type,30),from=field(input.from,200),to=field(input.to,200),passengers=field(input.passengers,3),car=field(input.car,3),name=field(input.name,80),phone=field(input.phone,35),notes=field(input.notes,600),date=field(input.date,10),time=field(input.time,5),duration=field(input.duration,25);
 const asap=input.asap;
 if (!id || !/^[a-zA-Z0-9-]{8,64}$/.test(id) || !types.has(type) || !from || to===null || (type!=='Водитель на день'&&!to) || !/^(?:[1-8]|9\+)$/.test(passengers||'') || !Object.hasOwn(cars,car) || name===null || notes===null || date===null || time===null || duration===null || typeof asap!=='boolean')return null;
 if(!phone||!/^[-+0-9\s().]+$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15)return null;
 if(!asap&&(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||isNaN(Date.parse(date+'T'+time+':00'))))return null;
 if(type==='Водитель на день'&&!durations.has(duration))return null;
 return {id,type,from,to,passengers,car,name,phone,notes,date,time,duration,asap};
}
function message(q){
 return [
  'НОВАЯ ЗАЯВКА · VANTIER',
  'ID: '+q.id.slice(0,8).toUpperCase(),
  '',
  'Поездка: '+q.type,
  'Откуда: '+q.from,
  'Куда / маршрут: '+(q.to||'Уточняется'),
  'Подача: '+(q.asap?'Как можно скорее':q.date.split('-').reverse().join('.')+' в '+q.time),
  'Пассажиры: '+q.passengers,
  ...(q.type==='Водитель на день'?['Длительность: '+q.duration]:[]),
  'Автомобиль: '+cars[q.car],
  '',
  'Имя: '+(q.name||'Не указано'),
  'Телефон: '+q.phone,
  'Пожелания: '+(q.notes||'Не указаны'),
  '',
  'Статус: новая · требуется связаться с клиентом'
 ].join('\n');
}
function trimCaches(now){
 for(const [k,v] of recent)if(now-v.start>60000)recent.delete(k);
 for(const [k,v] of accepted)if(now-v.at>10*60000)accepted.delete(k);
 if(recent.size>2000)recent.clear();
 if(accepted.size>2000)accepted.clear();
}
async function booking(request,env){
 if(!configured(env))return json({ok:false,code:'not_configured'},503);
 const url=new URL(request.url);
 // Booking is called only from the site itself. Never allow cross-site relay.
 if(request.headers.get('Origin')!==url.origin || !/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type')||''))return json({ok:false,code:'forbidden'},403);
 const size=Number(request.headers.get('Content-Length')||0);
 if(size>MAX_BODY)return json({ok:false,code:'too_large'},413);
 let input;
 try{
  // Stream limit also covers missing Content-Length.
  const reader=request.body?.getReader();
  if(!reader)return json({ok:false,code:'invalid'},400);
  const chunks=[];let total=0;
  while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BODY){await reader.cancel();return json({ok:false,code:'too_large'},413)}chunks.push(value)}
  const data=new Uint8Array(total);let offset=0;for(const x of chunks){data.set(x,offset);offset+=x.byteLength}
  input=JSON.parse(new TextDecoder().decode(data));
 }catch{return json({ok:false,code:'invalid'},400)}
 const q=validate(input);
 if(!q)return json({ok:false,code:'invalid'},400);
 const now=Date.now();trimCaches(now);
 if(accepted.has(q.id))return json({ok:true,id:q.id,delivery:accepted.get(q.id).delivery});
 if(inFlight.has(q.id))return json({ok:false,code:'pending'},409);
 // The deployment retains its restricted audience. These per-isolate limits are
 // additional protection, not an Internet-wide rate limiter.
 const user=request.headers.get('oai-authenticated-user-id')||request.headers.get('CF-Connecting-IP')||'unknown';
 const limit=recent.get(user)||{start:now,count:0};
 if(limit.count>=5)return json({ok:false,code:'rate_limited'},429);
 if(inFlight.size>=32)return json({ok:false,code:'busy'},503);
 limit.count++;recent.set(user,limit);inFlight.add(q.id);
 try{
  const targets=recipients(env),body=message(q);
  const statuses=await Promise.all(targets.map(async chat_id=>{
   try{
    const result=await fetch('https://api.telegram.org/bot'+env.TELEGRAM_BOT_TOKEN+'/sendMessage',{
     method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id,text:body,link_preview_options:{is_disabled:true}}),
     signal:AbortSignal.timeout(10000)
    });
    const reply=await result.json();
    return Boolean(result.ok&&reply?.ok===true&&reply?.result?.message_id);
   }catch{return false}
  }));
  const count=statuses.filter(Boolean).length;
  if(count===0)return json({ok:false,code:'delivery_not_confirmed'},502);
  const delivery=count===targets.length?'all':'partial';
  // A lead delivered to any approved operator is received; exposing private IDs
  // or automatically repeating a possibly delivered message is not safe.
  if(delivery==='partial')console.warn('VANTIER delivery incomplete:',count,'of',targets.length);
  accepted.set(q.id,{at:Date.now(),delivery});
  return json({ok:true,id:q.id,delivery});
 }catch{return json({ok:false,code:'delivery_not_confirmed'},502)}
 finally{inFlight.delete(q.id)}
}
function staticResponse(path,method){
 const asset=ASSETS[path==='/'?'/index.html':path];
 if(!asset)return new Response('Не найдено',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 const [mime,base64]=asset;
 const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
 return new Response(method==='HEAD'?null:bytes,{headers:{'Content-Type':mime,'Cache-Control':mime.startsWith('text/html')||mime.includes('javascript')||mime.includes('css')?'no-cache':'public, max-age=3600','X-Content-Type-Options':'nosniff','Content-Length':String(bytes.length)}});
}
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==='/api/booking/status'&&request.method==='GET')return json({configured:configured(env)});
 if(url.pathname==='/api/booking'&&request.method==='POST')return booking(request,env);
 if(url.pathname.startsWith('/api/'))return json({ok:false,code:'not_found'},404);
 if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});
 return staticResponse(url.pathname,request.method);
}};
