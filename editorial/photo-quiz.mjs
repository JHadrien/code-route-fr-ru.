const response=await fetch('./aperçu.json');
if(!response.ok)throw Error('Impossible de charger le brouillon.');
const data=await response.json(), items=data.questions, catalog=data.media;
const root=document.querySelector('#quiz'), status=document.querySelector('#status');
let pos=0,good=0;
function element(tag,text='',attrs={}){
 const x=document.createElement(tag);if(text)x.textContent=text;
 for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);
 return x;
}
function tr(tag,fr,ru,attrs={}){
 const el=element(tag,fr,attrs);el.append(element('span',ru,{class:'line-ru',lang:'ru'}));return el;
}
function draw(){
 root.replaceChildren();status.textContent='';
 if(pos>=items.length){
  root.append(tr('h2','Résultat : '+good+' / '+items.length,'Результат: '+good+' / '+items.length));
  const next=tr('button','Recommencer','Пройти снова');next.onclick=()=>{pos=0;good=0;draw()};root.append(next);return;
 }
 const q=items[pos],p=catalog[q.photo],src='../'+p.src;
 const n=element('p',(pos+1)+' / '+items.length),h=tr('h2',q.fr,q.ru,{id:'stem'});
 const figure=element('figure'),img=element('img','',{alt:'Photographie à examiner / Фото для задания',width:p.width,height:p.height,id:'exercise-photo'});
 const caption=tr('figcaption','Observe la photo avant de répondre.','Сначала посмотри на фото.');
 if(p.licence==='Domaine public (DVIDS)'){
  const loc=element('span',p.author+' — The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement. ',{class:'line-ru',lang:'en'});
  loc.append(element('a','Conditions DVIDS',{href:p.licenceUrl,target:'_blank',rel:'noopener noreferrer'}));caption.append(loc);
 }
 const zoom=tr('button','Agrandir la photo','Увеличить фото',{type:'button',disabled:'',id:'zoom'});
 const retry=tr('button','Réessayer de charger la photo','Загрузить фото снова',{type:'button',hidden:'',id:'retry'});
 const menu=element('div','',{class:'answers','aria-labelledby':'stem'}),buttons=[];
 const feedback=element('section','',{id:'feedback',hidden:''});
 const next=tr('button','Question suivante','Следующий вопрос',{type:'button',class:'primary',hidden:''});
 for (const [i,answer] of q.answers.entries()){
  const b=tr('button',answer[0],answer[1],{type:'button',disabled:''});buttons.push(b);menu.append(b);
  b.onclick=()=>{
   if(img.naturalWidth===0||!next.hidden)return;
   for(const option of buttons)option.disabled=true;
   if(i===q.correct)good++;
   const correct=q.answers[q.correct];
   feedback.append(tr('strong',i===q.correct?'Bonne réponse':'Réponse correcte : '+correct[0],i===q.correct?'Верно':'Правильный ответ: '+correct[1]),tr('p',q.clue,q.clueRu));
   const credit=element('p');credit.append(element('a',p.author,{href:p.source,target:'_blank',rel:'noopener noreferrer'}),document.createTextNode(' · '),element('a',p.licence,{href:p.licenceUrl,target:'_blank',rel:'noopener noreferrer'}));if(p.adaptation&&p.licence!=='Domaine public (DVIDS)')credit.append(document.createTextNode(' · '+p.adaptation));feedback.append(credit);
   feedback.hidden=false;next.hidden=false;next.focus();
  };
 }
 function error(){
  buttons.forEach(b=>b.disabled=true);zoom.disabled=true;retry.hidden=false;
  status.textContent='Photo non chargée. Réessaie avant de répondre. / Фото не загрузилось. Повтори попытку, прежде чем ответить.';
 }
 function ready(){
  if(!img.naturalWidth){error();return;}
  buttons.forEach(b=>b.disabled=false);zoom.disabled=false;retry.hidden=true;status.textContent='';
 }
 img.addEventListener('load',ready);img.addEventListener('error',error);
 retry.onclick=()=>{status.textContent='Chargement… / Загрузка…';retry.hidden=true;img.src=src+'?retry='+Date.now()};
 zoom.onclick=()=>{
  const modal=element('dialog'),large=element('img','',{src:img.currentSrc,alt:img.alt});const close=tr('button','Fermer','Закрыть');modal.append(close,large);if(p.licence==='Domaine public (DVIDS)')modal.append(caption.lastElementChild.cloneNode(true));document.body.append(modal);
  close.onclick=()=>modal.close();modal.addEventListener('close',()=>{modal.remove();zoom.focus()});modal.showModal();close.focus();
 };
 next.onclick=()=>{pos++;draw();document.querySelector('#stem')?.scrollIntoView({block:'start'});};
 figure.append(img,caption,zoom,retry);root.append(n,h,figure,menu,feedback,next);img.src=src;
}
draw();
