/* Intended browser integration. This helper does not change the live site. */
window.PermitPhotoUI = (() => {
 const en='The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.';
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function markup(p,t,quiz){
  const legal=p.licence==='Domaine public (DVIDS)'?'<span class="photo-notice" lang="en">'+en+'</span>':'';
  const credits='<span class="photo-credit"><a href="'+e(p.source)+'" target="_blank" rel="noopener noreferrer">'+e(p.author)+'</a> · <a href="'+e(p.licenceUrl)+'" target="_blank" rel="noopener noreferrer">'+e(p.licence)+'</a>'+(p.adaptation&&p.licence!=='Domaine public (DVIDS)'?' · '+e(p.adaptation):'')+legal+'</span>';
  const labels={open:t('Agrandir la photo','Увеличить фото'),close:t('Fermer la photo','Закрыть фото'),retry:t('Réessayer','Повторить'),missing:t('Photo indisponible : réessaie avant de répondre.','Фото недоступно: загрузите снова, чтобы ответить.'),waiting:t('Chargement de la photo…','Загрузка фото…')};
  // Original links may contain the answer in their title; show them only in
  // correction. DVIDS author credit and no-endorsement notice appear in quiz.
  const creditShown=quiz?(legal?'<span class="photo-credit">'+e(p.author)+' · <a href="'+e(p.licenceUrl)+'" target="_blank" rel="noopener noreferrer">DVIDS</a>'+legal+'</span>':''):credits;
  return '<figure class="real-photo" data-photo-required="'+(quiz?'1':'0')+'" data-photo-missing="'+e(labels.missing)+'" data-photo-waiting="'+e(labels.waiting)+'" data-photo-close="'+e(labels.close)+'">'+
   '<img src="'+e(p.src)+'" width="'+e(p.width)+'" height="'+e(p.height)+'" alt="'+e(t('Photographie à examiner','Фото для задания'))+'" decoding="async"'+(quiz?'':' loading="lazy"')+'>'+
   '<button type="button" class="photo-button" data-required-zoom disabled>'+e(labels.open)+'</button>'+
   '<button type="button" class="photo-button" data-required-retry hidden>'+e(labels.retry)+'</button>'+
   '<p role="status" data-required-status>'+e(quiz?labels.waiting:'')+'</p>'+
   '<figcaption>'+creditShown+'</figcaption></figure>';
 }
 function loaded(root){
  const image=root.querySelector('[data-photo-required="1"] img');
  return !image||(image.complete&&image.naturalWidth>0);
 }
 function wire(root,{isAnswered,answer}={}){
  for(const f of root.querySelectorAll('[data-photo-required]')){
   if(f.dataset.readyWired)continue;
   f.dataset.readyWired='1';
   const image=f.querySelector('img'),retry=f.querySelector('[data-required-retry]'),zoom=f.querySelector('[data-required-zoom]'),status=f.querySelector('[data-required-status]');
   const required=f.dataset.photoRequired==='1', choices=required?[...root.querySelectorAll('[data-quiz-choice]')]:[], next=required?root.querySelector('[data-quiz-next]'):null;
   const update=state=>{
    if(!f.isConnected)return;
    const good=state==='ready';
    zoom.disabled=!good;retry.hidden=state!=='missing';
    status.textContent=state==='missing'?f.dataset.photoMissing:state==='wait'&&required?f.dataset.photoWaiting:'';
    for(const b of choices)b.disabled=!good||Boolean(isAnswered?.());
    if(next)next.disabled=!good||answer?.()==null||Boolean(isAnswered?.());
   };
   const assess=()=>update(image.complete&&image.naturalWidth?'ready':image.complete?'missing':'wait');
   image.addEventListener('load',assess); image.addEventListener('error',()=>update('missing'));
   retry.onclick=()=>{update('wait');const url=new URL(image.getAttribute('src'),document.baseURI);url.searchParams.set('retry',Date.now());image.src=url.href;};
   zoom.onclick=()=>{
    if(!image.complete||!image.naturalWidth)return;
    const modal=document.createElement('dialog'),close=document.createElement('button'),large=document.createElement('img');
    modal.className='permit-photo-dialog';close.type='button';close.textContent=f.dataset.photoClose;large.alt=image.alt;large.src=image.currentSrc;
    modal.append(close,large);
    const credit=f.querySelector('.photo-credit');if(credit)modal.append(credit.cloneNode(true));
    document.body.append(modal);close.onclick=()=>modal.close();
    modal.addEventListener('close',()=>{modal.remove();if(zoom.isConnected)zoom.focus();});
    modal.showModal();close.focus();
   };
   assess();
  }
 }
 return {markup,wire,loaded};
})();
