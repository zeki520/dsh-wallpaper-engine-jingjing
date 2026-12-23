window.__ModuleLoader__.load({id:'dsh-plugin-wallpaper-engine-jingjing',factory:(require)=>{
  const host=require('dsh-plugin-wallpaper-engine');
  // Keep one registration per host instance across client hot reloads.
  const bridgeKey=Symbol.for('dsh.jingjing.layer-hooks');
  let bridge=window[bridgeKey];
  if(!bridge || bridge.host!==host){
    bridge={host,runtime:null};window[bridgeKey]=bridge;
    host.registerLayerHooks('jingjing', {sync:()=>bridge.runtime?.sync(),dispose:()=>bridge.runtime?.dispose()});
  }
  return {inject:[],apply(ctx){
    bridge.runtime?.dispose();
    let frame=null,immersive=false,settingsOpen=false,clean=true,url='',gone=false,remembered=[];
    let frameMode='';
    const channel=crypto.randomUUID();
    const toolbar=document.createElement('div');toolbar.id='jj-toolbar';
    const style=document.createElement('style');
    style.textContent=`
      #jj-toolbar{position:fixed;right:10px;top:90px;z-index:2147483647;display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;font:13px system-ui;color:white}
      #jj-toolbar[hidden]{display:none!important}
      #jj-toolbar button{border:1px solid #ffffff26;border-radius:12px;padding:9px 12px;background:rgba(30,45,58,.14);color:#f3f8fb;text-shadow:0 1px 3px #0009;cursor:pointer;pointer-events:auto;font:inherit;white-space:nowrap}
      #jj-toolbar button:hover{background:rgba(235,247,255,.15);border-color:#ffffff60}
      #jj-toolbar button:focus-visible{background:rgba(235,247,255,.15);outline:2px solid #b7e6ee;outline-offset:2px}
      #jj-toolbar .jj-handle{opacity:.42;min-width:38px;min-height:38px;padding:8px;transition:opacity .16s}
      #jj-toolbar:hover .jj-handle,#jj-toolbar:focus-within .jj-handle{opacity:1}
      #jj-toolbar .jj-label{display:inline-block;max-width:0;opacity:0;overflow:hidden;vertical-align:middle;transition:max-width .18s,opacity .18s}
      #jj-toolbar:hover .jj-label,#jj-toolbar:focus-within .jj-label{max-width:100px;opacity:1;margin-left:6px}
      #jj-toolbar .jj-actions{display:flex;flex-direction:column;gap:6px;padding:7px;border:1px solid #ffffff30;border-radius:15px;background:rgba(255,255,255,.055);backdrop-filter:blur(8px) saturate(110%);box-shadow:0 4px 16px #0002;pointer-events:auto;max-height:calc(100dvh - 110px);overflow-y:auto}
      #jj-toolbar .jj-actions button{pointer-events:auto;text-align:left;min-width:112px}
      #jj-toolbar .jj-status:empty{display:none}#jj-toolbar .jj-status{max-width:230px;background:#381e29;padding:8px;border-radius:8px}
      #jj-stage{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483640;background:#151c25}
      #jj-stage[data-mode="background"]{z-index:-2;pointer-events:none}
      body[data-jj-shared] > .we-layer{visibility:hidden!important}
      @media(prefers-reduced-motion:reduce){#jj-toolbar *{transition:none!important}}
    `;
    document.head.append(style);document.body.append(toolbar);
    function send(win,extra){try{win.postMessage({type:'jingjing-control',channel,clean,...extra},'*');}catch{}}
    function broadcast(win=window,depth=0){if(depth>3)return;try{for(const f of win.document.querySelectorAll('iframe')){send(f.contentWindow,{clean:f===frame?clean:true});broadcast(f.contentWindow,depth+1);}}catch{}}
    function restoreHost(){for(const [wp,wasPaused] of remembered){if(!wasPaused)try{wp.resume();}catch{}}remembered=[];document.body.removeAttribute('data-jj-shared');}
    function exit(){immersive=false;settingsOpen=false;syncFrame();render();}
    function syncFrame(){
      if(!frame)return;
      const active=isWhale()&&!gone;
      const mode=active?(immersive?'immersive':'background'):'paused';
      if(mode!==frameMode){
        frameMode=mode;frame.dataset.mode=mode;frame.hidden=!active;
        send(frame.contentWindow,{clean:immersive?clean:true,action:active?'resume':'pause'});
      }
      if(active){
        document.body.setAttribute('data-jj-shared','');
        for(const f of document.querySelectorAll('iframe.we-live-iframe')){try{const wp=f.contentWindow.__wp;if(wp){if(!remembered.some(([known])=>known===wp))remembered.push([wp,host.selection?.paused===true]);wp.pause();}}catch{}}
      }else restoreHost();
    }
    async function enter(){
      if(immersive){exit();return;}
      if(!isWhale())return;
      if(!frame){
        if(!url){const r=await host.apiFetch('/wallpaper-engine/jingjing');if(!r.ok||!r.data?.url)throw Error('扩展服务未就绪，请重启 DSH 后重试');url=r.data.url;}
        if(gone)return;
        frame=document.createElement('iframe');frame.id='jj-stage';frame.title='鲸鲸共享互动壁纸';frame.setAttribute('sandbox','allow-scripts');frame.allow='autoplay';
        frame.onload=()=>send(frame.contentWindow,{clean:immersive?clean:true,action:isWhale()?'resume':'pause'});frame.src=url;
        document.body.append(frame);
      }
      immersive=true;syncFrame();render();frame.focus();
    }
    function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>Promise.resolve().then(fn).catch(e=>{status.textContent=e.message;});return b;}
    const status=document.createElement('span');status.className='jj-status';status.setAttribute('role','status');
    function isWhale(){
      const sel=host.selection;
      if(!sel?.id)return false;
      if(sel.id==='up-dir-jingjing-extension')return true;
      const item=sel.inventory?.wallpapers?.find(w=>w.id===sel.id);
      return item?.type==='web' && ['鲸鲸 · 清爽背景（扩展包）','Deepseek 图鲸鲸 · 大肥鱼数字生命控制台'].includes(item.title);
    }
    function render(){
      toolbar.hidden=gone||(immersive&&settingsOpen)||(!immersive&&!isWhale());
      toolbar.dataset.mode=immersive?'immersive':'background';
      toolbar.replaceChildren();
      if(!immersive){
        const handle=button('🐳',enter);
        handle.className='jj-handle';handle.setAttribute('aria-label','沉浸互动');handle.title='沉浸互动';
        const label=document.createElement('span');label.className='jj-label';label.textContent='沉浸互动';handle.append(label);
        toolbar.append(handle);
      }
      if(immersive){
        const menu=document.createElement('div');menu.className='jj-actions';menu.setAttribute('aria-label','互动操作');
        menu.append(button('返回工作区',exit));
        menu.append(button(clean?'显示壁纸文字':'隐藏壁纸文字',()=>{clean=!clean;send(frame.contentWindow,{});render();}));
        for(const [label,action] of [['喂饭','feed'],['学习 / 休息','study'],['抱抱','hug'],['设置','settings']])menu.append(button(label,()=>send(frame.contentWindow,{action})));
        toolbar.append(menu);
      }
      toolbar.append(status);
    }
    const onMessage=e=>{
      if(e.source!==frame?.contentWindow||e.data?.type!=='jingjing-event'||e.data.channel!==channel)return;
      if(e.data.action==='exit')exit();
      else if(['settings-open','settings-closed'].includes(e.data.action)){settingsOpen=e.data.action==='settings-open';sync();}
    };
    const onKey=e=>{if(e.key==='Escape'&&immersive){if(settingsOpen)send(frame.contentWindow,{action:'closeSettings'});else exit();}};
    addEventListener('message',onMessage);addEventListener('keydown',onKey);
    function sync(){if(gone)return;if(!isWhale()&&immersive){immersive=false;settingsOpen=false;render();}syncFrame();toolbar.hidden=(immersive&&settingsOpen)||(!immersive&&!isWhale());}
    render();
    // Native background loading is asynchronous; refresh the clean preference on load.
    const onLoad=()=>{broadcast();syncFrame();};document.addEventListener('load',onLoad,true);
    function dispose(){if(gone)return;gone=true;frame?.remove();frame=null;restoreHost();toolbar.remove();style.remove();removeEventListener('message',onMessage);removeEventListener('keydown',onKey);document.removeEventListener('load',onLoad,true);if(bridge.runtime?.dispose===dispose)bridge.runtime=null;}
    bridge.runtime={sync,dispose};
    ctx.effect(()=>dispose);
  }};
}});
