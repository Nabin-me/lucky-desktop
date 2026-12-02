(() => {
  'use strict';
  const s=window.XPSound, rows=document.querySelector('#sound-rows'), notice=document.querySelector('#notice'), mute=document.querySelector('#mute');
  const slots={startup:'Windows startup',shutdown:'Windows shutdown',click:'Navigation click',error:'Critical stop'};
  for(const [key,label] of Object.entries(slots)){
    const row=document.createElement('div');row.className='sound';
    row.innerHTML='<div><strong>'+label+'</strong><small id="'+key+'-name">Default cue</small></div><button type="button" data-play="'+key+'" aria-label="Preview '+label+'">Play</button><label class="browse">Browse…<input type="file" data-key="'+key+'" accept="audio/*,.wav,.mp3,.ogg,.m4a" aria-label="Choose '+label+' sound"></label><button type="button" data-reset="'+key+'" aria-label="Restore '+label+' sound">Reset</button>';
    rows.append(row);
  }
  function status(text,error=false){notice.textContent=text;notice.toggleAttribute('data-error',error);}
  function update(){
    for(const key of ['wallpaper',...Object.keys(slots)]){
      document.getElementById(key+'-name').textContent=s.getName(key)||(key==='wallpaper'?'Green Hills (included)':'Default cue');
      document.querySelector('[data-reset='+key+']').disabled=!s.getName(key);
    }
    mute.checked=s.getMuted();
  }
  document.querySelectorAll('[role=tab]').forEach(tab=>tab.addEventListener('click',()=>{
    for(const other of document.querySelectorAll('[role=tab]')){
      const active=other===tab;other.setAttribute('aria-selected',String(active));
      document.getElementById(other.getAttribute('aria-controls')).hidden=!active;
    }
    status('');
  }));
  document.querySelectorAll('[data-key]').forEach(i=>i.addEventListener('change',async()=>{
    if(!i.files[0])return;
    try{await s.set(i.dataset.key,i.files[0]);status('Saved on this browser.');}
    catch(e){status(e.message||'Could not save the file.',true);}finally{i.value='';}
  }));
  document.querySelectorAll('[data-reset]').forEach(b=>b.addEventListener('click',async()=>{
    try{await s.set(b.dataset.reset,null);status('Default restored.');}catch{status('Could not reset the file.',true);}
  }));
  document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',async()=>{
    if(!await s.play(b.dataset.play,{force:true}))status('Preview blocked. Tap Play again.',true);else status('Playing preview…');
  }));
  mute.addEventListener('change',()=>{s.setMuted(mute.checked);status(mute.checked?'Sounds muted.':'Sounds enabled.');});
  window.addEventListener('xp-media',update);window.addEventListener('xp-mute',update);s.ready.then(update);
})();
