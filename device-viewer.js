/* Exact-model 3D asset registry. Add only licensed, validated model/finish GLB URLs.
   Key: category/model-id/finish (case-sensitive). No cross-model or cross-finish substitutes. */
(function(){
  const assets=Object.freeze({});
  const states=new WeakMap();let library;
  function loadLibrary(){
    if(customElements.get('model-viewer'))return Promise.resolve();
    if(!library)library=Promise.race([import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js').then(()=>customElements.whenDefined('model-viewer')),new Promise((_,reject)=>setTimeout(()=>reject(new Error('Viewer timeout')),12000))]).catch(e=>{library=null;throw e});
    return library;
  }
  function update(model,category,finish,photo=document.getElementById('selectedProductImage')){
    if(!photo)return;
    const media=photo.parentElement;
    const key=[category,model.id,finish].join('/');
    if(states.get(media)?.key===key&&media.querySelector('.at-view-status'))return;
    const version={key};states.set(media,version);media.classList.add('at-view-host');
    media.querySelectorAll('model-viewer,.at-view-status,.at-view-reset').forEach(n=>n.remove());
    media.classList.remove('at-show-3d');
    const status=document.createElement('div');status.className='at-view-status';status.setAttribute('role','status');media.append(status);
    const src=assets[key];
    if(!src){status.textContent='Product photo · 3D model not available';return}
    status.textContent='Loading 3D model…';
    loadLibrary().then(()=>{
      if(states.get(media)!==version)return;
      const viewer=document.createElement('model-viewer');
      viewer.setAttribute('alt',model.name+' in '+finish+' interactive 3D model');
      viewer.setAttribute('camera-controls','');viewer.setAttribute('touch-action','pan-y');
      viewer.setAttribute('interaction-prompt','none');
      viewer.setAttribute('camera-orbit','0deg 75deg auto');
      viewer.setAttribute('shadow-intensity','0.5');
      const reset=document.createElement('button');reset.type='button';reset.className='at-view-reset';reset.textContent='Reset view';reset.hidden=true;
      reset.onclick=()=>{viewer.cameraOrbit='0deg 75deg auto';viewer.fieldOfView='auto';viewer.jumpCameraToGoal()};
      let timer;
      function fallback(){clearTimeout(timer);if(states.get(media)!==version)return;viewer.remove();reset.remove();media.classList.remove('at-show-3d');status.textContent='Product photo · 3D unavailable'}
      viewer.addEventListener('error',fallback);
      viewer.addEventListener('load',()=>{clearTimeout(timer);if(states.get(media)!==version)return;media.classList.add('at-show-3d');status.textContent='Drag to rotate · pinch or scroll to zoom';reset.hidden=false},{once:true});
      media.append(viewer,reset);timer=setTimeout(fallback,20000);viewer.src=src;
    }).catch(()=>{if(states.get(media)===version)status.textContent='Product photo · 3D viewer unavailable'});
  }
  window.ATViewer={update};
})();
