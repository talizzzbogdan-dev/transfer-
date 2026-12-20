import http from 'node:http';
import {spawnSync} from 'node:child_process';
const build=spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});
if(build.status!==0)process.exit(build.status||1);
const {default:worker}=await import('../dist/server/index.js');
const argv=process.argv.slice(2);
const val=(name,fallback)=>argv.includes(name)?argv[argv.indexOf(name)+1]:fallback;
const port=Number(val('--port',process.env.PORT||4173));
const host=val('--host','0.0.0.0');
const srv=http.createServer(async(req,res)=>{
 try{
  const origin='http://'+(req.headers.host||'localhost:'+port);
  const chunks=[];for await(const chunk of req)chunks.push(chunk);
  const data=Buffer.concat(chunks);
  const method=req.method||'GET';
  const request=new Request(origin+req.url,{method,headers:req.headers,...(!['GET','HEAD'].includes(method)?{body:data}: {})});
  const response=await worker.fetch(request,{});
  res.writeHead(response.status,Object.fromEntries(response.headers));
  if(method==='HEAD')res.end();else res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(500);res.end('Preview error')}
});
srv.listen(port,host,()=>console.log('VANTIER preview ready:',port));
