import http from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFile, realpath, cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, relative, extname, join } from 'node:path';
import { homedir } from 'node:os';

export const name = 'dsh-plugin-wallpaper-engine-jingjing';
export const inject = ['wallpaperEngineHost', 'webServer'];
const root = fileURLToPath(new URL('../wallpaper/', import.meta.url));
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.gif':'image/gif','.mp3':'audio/mpeg','.ttf':'font/ttf'};
export async function createAssetServer() {
  const token = randomBytes(24).toString('hex');
  const canonical = await realpath(root);
  const server = http.createServer(async (req, res) => {
    if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405).end(); return;}
    try {
      const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if (!path.startsWith('/'+token+'/')) throw Error('token');
      const suffix = path.slice(token.length+2) || 'index.html';
      const file = await realpath(resolve(canonical,suffix));
      const rel = relative(canonical,file);
      if (!rel || rel.startsWith('..') || rel.includes(':')) throw Error('path');
      const body = await readFile(file);
      res.writeHead(200, {'Content-Type':mime[extname(file)]||'application/octet-stream','Access-Control-Allow-Origin':'*','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(req.method==='HEAD'?undefined:body);
    } catch {res.writeHead(404).end();}
  });
  await new Promise((yes,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',yes);});
  return {server, url:`http://127.0.0.1:${server.address().port}/${token}/index.html`};
}
export async function apply(ctx) {
  const asset = await createAssetServer();
  let disposed=false;
  ctx.effect(()=>()=>{disposed=true;asset.server.closeAllConnections();asset.server.close();});
  const off=ctx.webServer.register({kind:'prefix',path:'/wallpaper-engine/jingjing',handler(req,res){
    if(req.method!=='GET'){res.writeHead(405).end();return;}
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({url:asset.url}));
  }});
  ctx.effect(()=>()=>off?.());
  const data=process.env.DSH_WE_DATA_DIR || join(homedir(),'.dsh-wallpaper-engine');
  // A versioned private copy: no source checkout or dependency on a user's drive.
  const destination=join(process.env.DSH_WE_UPLOAD_DIR || data+'/uploads','jingjing-extension');
  if(!disposed){await mkdir(destination,{recursive:true});await cp(root,destination,{recursive:true});}
}
