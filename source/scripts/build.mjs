import {readdir,readFile,writeFile,mkdir,rm,copyFile} from 'node:fs/promises';
import {resolve,join,extname,relative} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const base=join(root,'public');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.woff':'font/woff','.txt':'text/plain; charset=utf-8'};
const assets={};
async function walk(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory())await walk(path);
  else if(types[extname(path)])assets['/'+relative(base,path).replaceAll('\\','/')]=[types[extname(path)],(await readFile(path)).toString('base64')];
 }
}
await walk(base);
if(!assets['/index.html']||!assets['/app.js'])throw Error('Missing frontend');
const worker=await readFile(join(root,'worker/index.js'),'utf8');
if(!worker.includes('/*__STATIC_ASSETS__*/ {}'))throw Error('Missing asset placeholder');
await rm(join(root,'dist'),{recursive:true,force:true});
await mkdir(join(root,'dist/server'),{recursive:true});
await mkdir(join(root,'dist/.openai'),{recursive:true});
await writeFile(join(root,'dist/server/index.js'),worker.replace('/*__STATIC_ASSETS__*/ {}',JSON.stringify(assets)));
await copyFile(join(root,'.openai/hosting.json'),join(root,'dist/.openai/hosting.json'));
console.log('Packaged',Object.keys(assets).length,'frontend assets and booking relay');
