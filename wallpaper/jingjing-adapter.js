(() => {
  const style=document.createElement('style');
  style.textContent='html.jj-clean #layoutStage > :not(#character):not(#hugGlow),html.jj-clean #chatterBubble{visibility:hidden!important;pointer-events:none!important}';
  document.head.append(style);
  document.documentElement.classList.add('jj-clean');
  let channel='';
  const send=(action)=>{if(channel) parent.postMessage({type:'jingjing-event',channel,action},'*');};
  const overlay=document.getElementById('settingsOverlay');
  const isSettingsOpen=()=>!!overlay&&!overlay.hidden;
  const reportSettings=()=>send(isSettingsOpen()?'settings-open':'settings-closed');
  if(overlay)new MutationObserver(reportSettings).observe(overlay,{attributes:true,attributeFilter:['hidden']});
  addEventListener('message',e=>{
    if(e.source!==parent || e.data?.type!=='jingjing-control' || typeof e.data.channel!=='string')return;
    channel=e.data.channel;
    const d=e.data;
    if(typeof d.clean==='boolean')document.documentElement.classList.toggle('jj-clean',d.clean);
    if(d.action==='pause')window.wallpaperPropertyListener?.setPaused(true);
    if(d.action==='resume')window.wallpaperPropertyListener?.setPaused(false);
    const ids={feed:'feedButton',study:'studyButton',hug:'hugButton',settings:'settingsButton',closeSettings:'closeSettings'};
    if(ids[d.action])document.getElementById(ids[d.action])?.click();
    reportSettings();
  });
  addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(isSettingsOpen()){e.stopPropagation();document.getElementById('closeSettings')?.click();}
    else send('exit');
  },true);
})();
