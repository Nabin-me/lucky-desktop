(() => {
  'use strict';
  const DB='lucky-desktop-personal', STORE='media', MUTE='lucky-xp-muted';
  const keys=['wallpaper','startup','shutdown','click','error'];
  const custom={}; const urls={}; let audio, pending, muted=false, channel, currentClip;
  try{ muted=localStorage.getItem(MUTE)==='1'; }catch{}
  try{channel=new BroadcastChannel(DB);}catch{}
  const db=new Promise((resolve,reject)=>{
    try{ const req=indexedDB.open(DB,1);
      req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error);
    }catch(error){reject(error);}
  });
  db.catch(()=>{});
  function request(mode,fn){
    return db.then(d=>new Promise((resolve,reject)=>{
      const tx=d.transaction(STORE,mode), result=fn(tx.objectStore(STORE));
      tx.oncomplete=()=>resolve(result.result);
      tx.onerror=tx.onabort=()=>reject(tx.error||result.error||new Error('Local media storage failed.'));
    }));
  }
  async function refresh(key){
    try{
      custom[key]=await request('readonly',s=>s.get(key));
      if(urls[key]){ URL.revokeObjectURL(urls[key]); delete urls[key]; }
      if(custom[key]?.blob) urls[key]=URL.createObjectURL(custom[key].blob);
      if(key==='wallpaper'){
        if(urls[key]) document.documentElement.style.setProperty('--xp-wallpaper','url("'+urls[key]+'")');
        else document.documentElement.style.removeProperty('--xp-wallpaper');
      }
    }catch{}
    window.dispatchEvent(new CustomEvent('xp-media',{detail:key}));
  }
  const ready=Promise.all(keys.map(refresh));
  function context(){
    if(!audio){
      const C=window.AudioContext||window.webkitAudioContext;
      if(!C)return null;
      try{audio=new C();}catch{return null;}
    }
    return audio;
  }
  const f=n=>440*Math.pow(2,(n-69)/12);
  // Original mini sound cues, composed for the recreation.
  const phrases={
    startup:[[55,0,.88,.095],[62,.015,.98,.075],[69,.14,1.32,.091],[74,.31,1.35,.102],[78,.55,1.2,.085],[81,.73,1.5,.084],[86,.95,.68,.039],[57,.66,1.27,.09],[64,.82,1.2,.065]],
    shutdown:[[76,0,.68,.09],[72,.15,.8,.104],[67,.39,1.04,.093],[60,.62,1.28,.101],[55,.72,1.25,.079],[64,.71,1.06,.05]],
    click:[[92,0,.045,.08],[80,.011,.052,.046]],
    error:[[52,0,.25,.095],[56,.085,.25,.059],[47,.19,.36,.083]]
  };
  function synth(kind){
    const c=context(); if(!c||c.state!=='running')return false;
    const t=c.currentTime+.012;
    for(const [note,delay,len,v] of phrases[kind]||[]){
      const g=c.createGain(), p=c.createStereoPanner?.(), start=t+delay;
      g.gain.value=.0001;
      g.gain.setValueAtTime(.0001,start);
      g.gain.exponentialRampToValueAtTime(v,start+Math.min(.085,len*.22));
      g.gain.exponentialRampToValueAtTime(.0001,start+len);
      if(p){p.pan.value=Math.sin(note)*.4;g.connect(p).connect(c.destination);} else g.connect(c.destination);
      for(const [mult,gain,type] of [[1,1,'sine'],[2,.11,'triangle'],[3,.035,'sine']]){
        const osc=c.createOscillator(), level=c.createGain();osc.type=type;osc.frequency.value=f(note)*mult;level.gain.value=gain;
        osc.connect(level).connect(g);osc.start(start);osc.stop(start+len+.018);
      }
    }
    return true;
  }
  function play(kind,{force=false}={}){
    if((muted&&!force)||!phrases[kind])return Promise.resolve(false);
    if(urls[kind]){
      const clip=new Audio(urls[kind]);clip.volume=kind==='click'?.33:.7;currentClip=clip;
      return clip.play().then(()=>true,()=>{if(kind==='startup')pending=kind;return synth(kind);});
    }
    const c=context();
    if(c?.state==='running')return Promise.resolve(synth(kind));
    if(kind==='startup')pending=kind;
    if(navigator.userActivation?.isActive && c)
      return c.resume().then(()=>{if(pending===kind)pending=null;return synth(kind);},()=>false);
    return Promise.resolve(false);
  }
  function unlock(){
    if(muted)return;
    const c=context();
    if(pending){
      const kind=pending;
      pending=null;
      play(kind);
      return;
    }
    if(c?.state==='suspended')c.resume().catch(()=>{});
  }
  window.addEventListener('pointerdown',unlock,{capture:true});window.addEventListener('keydown',unlock,{capture:true});
  channel?.addEventListener('message',e=>{if(keys.includes(e.data)) refresh(e.data);});
  window.addEventListener('storage',e=>{if(e.key===MUTE){muted=e.newValue==='1';pending=null;if(muted)currentClip?.pause();window.dispatchEvent(new Event('xp-mute'));}});
  function setMuted(v){muted=Boolean(v);if(muted){pending=null;currentClip?.pause();}try{localStorage.setItem(MUTE,muted?'1':'0');}catch{}window.dispatchEvent(new Event('xp-mute'));}
  async function set(key,file){
    if(!keys.includes(key))throw new Error('Unknown media slot.');
    if(file){
      const pattern=key==='wallpaper'?/^image\/(png|jpeg|webp|bmp|x-ms-bmp|gif)$/i:/^audio\//i;
      const ext=key==='wallpaper'?/\.(png|jpe?g|webp|bmp|gif)$/i:/\.(wav|mp3|ogg|oga|m4a|aac|flac)$/i;
      if(!pattern.test(file.type)&&!(file.type===''&&ext.test(file.name)))throw new Error(key==='wallpaper'?'Choose a PNG, JPG, WebP, BMP, or GIF.':'Choose a WAV, MP3, OGG, M4A, AAC, or FLAC.');
      if(file.size>12*1024*1024)throw new Error('This file must be 12 MB or smaller.');
      const url=URL.createObjectURL(file);
      try{
        await new Promise((resolve,reject)=>{
          const media=key==='wallpaper'?new Image():new Audio();
          const timer=setTimeout(()=>reject(new Error('This browser could not preview the file.')),5000);
          const done=fn=>()=>{clearTimeout(timer);fn();};
          media.onerror=done(()=>reject(new Error('This browser could not open that file.')));
          if(key==='wallpaper')media.onload=done(resolve);else media.onloadedmetadata=done(resolve);
          media.src=url;
        });
      }finally{URL.revokeObjectURL(url);}
      await request('readwrite',s=>s.put({name:file.name,blob:file},key));
    } else await request('readwrite',s=>s.delete(key));
    await refresh(key); channel?.postMessage(key);
  }
  window.XPSound={play,getMuted:()=>muted,setMuted,ready,set,getName:key=>custom[key]?.name||'',getUrl:key=>urls[key]||''};
})();
