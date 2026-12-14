// 本机灵识启动器：把同目录的 index.html 放到 http://127.0.0.1 下，
// 浏览器才会放行对 Ollama 的请求（file:// 页面会被跨域拦截）。
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {exec} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname,join,resolve} from 'node:path';

const here=dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.XY_PORT||8787);
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8'};

const server=createServer(async(req,res)=>{
  const path=decodeURIComponent((req.url||'/').split('?')[0]);
  const file=resolve(here,path==='/'?'index.html':path.replace(/^\/+/,''));
  if(!file.startsWith(here)){res.writeHead(403);res.end('forbidden');return}
  try{
    const data=await readFile(file);
    const ext=file.slice(file.lastIndexOf('.'));
    res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('没有这个文件')}
});

server.on('error',error=>{
  console.error('端口 '+port+' 用不了：'+error.message);
  console.error('可以先关掉占用它的程序，或设置环境变量 XY_PORT 换一个端口。');
  process.exit(1);
});

server.listen(port,'127.0.0.1',async()=>{
  const url='http://127.0.0.1:'+port+'/';
  console.log('灵识服务已开：'+url);
  try{
    const probe=await fetch('http://127.0.0.1:11434/api/tags',{signal:AbortSignal.timeout(1500)});
    const data=await probe.json();
    const names=(data.models||[]).map(model=>model.name).join('、')||'（还没有模型）';
    console.log('本机 Ollama 在线，可用模型：'+names);
  }catch{
    console.log('没连上本机 Ollama。先启动 Ollama，再刷新页面；灵识会退回本地对白。');
  }
  exec('start "" "'+url+'"');
  console.log('关掉这个窗口就停止服务。');
});
