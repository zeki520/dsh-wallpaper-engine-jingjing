import {access,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../wallpaper/',import.meta.url));
try{for(const p of ['index.html','app.js','project.json','jingjing-adapter.js','assets/character/idle.png','LICENSE','ASSETS.md','THIRD_PARTY_NOTICES.md'])await access(join(root,p));}
catch{throw Error('Wallpaper assets missing. Download/build the original wallpaper, then run npm run prepare:wallpaper -- <dist path>.');}
if(!(await readFile(join(root,'index.html'),'utf8')).includes('src="jingjing-adapter.js"'))throw Error('Missing wallpaper adapter. Run prepare:wallpaper first.');
