import {db} from './config.js';
import {connect} from './storage.js';
import {build,metrics,review,success,categories,reviewModes} from './engine.js';

const bank=build(window.COURSE), root=document.querySelector('#app'), nav=document.querySelector('#nav'), tools=document.querySelector('#tools');
const icons={
 home:'M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10',training:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15',exams:'M5 4h14v17H5z M8 10l2 2 5-5 M8 16h8',smart:'M20 9a8 8 0 1 0 0 7 M20 3v6h-6',stats:'M3 3v18h18 M7 17v-6 M12 17V6 M17 17v-9',profile:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 8 0 0 1 16 0',
 lights:'M8 2h8v17H8z M12 19v3 M11 6h2 M11 10h2 M11 14h2',wheel:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M4 10l6 3 2 8 2-8 6-3',road:'M3 21 9 3 M21 21 15 3 M12 4v3 M12 11v3 M12 18v3',bike:'M8 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M22 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M5 16l5-8 5 8H5 M19 16l-4-12h-2 M8 8h4',document:'M5 2h10l4 4v16H5z M14 2v5h5 M8 11h8 M8 16h7',aid:'M3 7h18v14H3z M8 7V4h8v3 M12 10v8 M8 14h8',door:'M3 21v-9l7-9h9v18z M7 12l5-6h4v6z M14 16h2',tool:'M14 4a6 6 0 0 0-7 8l-5 6 3 3 6-6a6 6 0 0 0 8-8l-4 4-3-3z',shield:'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z M8 12l3 3 5-6',leaf:'M20 3C10 2 3 6 4 14s16 9 16-11z M3 22 15 9'
};
const menus=[['home','Accueil','Главная'],['training','Entraînement','Тренировки'],['exams','Examens','Экзамены'],['smart','Révision','Повторение'],['stats','Progression','Прогресс'],['profile','Profil','Профиль']];
let account=null,store=null,lang='both',page='home',draft=null,last=null,sessionEpoch=0,statusKey='',focusQuestion=false;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=(fr,ru,l=lang)=>l==='fr'?fr:l==='ru'?ru:fr+' / '+ru;
const tx=(fr,ru,l=lang)=>l==='both'?esc(fr)+'<span class="ru" lang="ru">'+esc(ru)+'</span>':esc(l==='fr'?fr:ru);
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+(icons[k]||icons.training)+'"/></svg>';
const btn=(a,html,attrs='')=>'<button type="button" data-action="'+a+'" '+attrs+'>'+html+'</button>';
const action=(a,fr,ru,attrs='')=>btn(a,tx(fr,ru),attrs);
const title=(fr,ru)=>'<h1>'+tx(fr,ru)+'</h1>';
const rate=(a,b)=>b?Math.round(a*100/b):0;
const meter=(v,label)=>'<progress aria-label="'+esc(label)+'" max="100" value="'+v+'"></progress>';
const ring=v=>'<div class="ring" style="--pct:'+v+'%"><b>'+v+'%</b></div>';
const metric=(v,fr,ru)=>'<div class="metric"><b>'+esc(v)+'</b>'+tx(fr,ru)+'</div>';
const entry=(a,fr,ru,k,detail='',attrs='')=>btn(a,'<span class="ico">'+icon(k)+'</span><span><strong>'+tx(fr,ru)+'</strong><small>'+detail+'</small></span>','class="card" '+attrs);
const safeUrl=url=>{try{const u=new URL(url,location.href);return ['http:','https:'].includes(u.protocol)?esc(u.href):''}catch{return ''}};
const date=n=>new Date(n).toLocaleString(lang==='ru'?'ru-RU':'fr-FR',{dateStyle:'medium',timeStyle:'short'});
const getMetrics=()=>metrics(bank,store.state.sessions);
function setStatus(key){statusKey=key;document.querySelector('#status').textContent=key==='pending'?plain('Sauvegarde en attente. Nouvelle tentative automatique.','Данные ожидают синхронизации. Повторим автоматически.'):''}
function theme(dark){document.body.classList.toggle('dark',dark);localStorage.setItem('road-display-dark',dark?'1':'0')}
theme((localStorage.getItem('road-display-dark')??localStorage.getItem('dark'))==='1');
function login(message=''){
  account=null;store?.close();store=null;draft=null;last=null;page='login';nav.innerHTML='';tools.innerHTML='';setStatus('');
  root.innerHTML='<section class="panel login"><h1>Le permis d’Anjelika</h1><p lang="ru">Подготовка к французскому экзамену по ПДД</p><form id="loginForm"><label>Identifiant / Логин<input id="loginName" autocomplete="username" required pattern="[a-zA-Z0-9._\\-]+"></label><label>Mot de passe / Пароль<input id="loginPass" type="password" autocomplete="current-password" required></label><button class="primary">Se connecter / Войти</button><p role="status" id="loginMessage">'+esc(message)+'</p></form></section>';
}
async function load(user){
  const token=++sessionEpoch;
  try{
    const next=await connect(user,setStatus);
    if(token!==sessionEpoch){next.close();return}
    store?.close();store=next;account=user;lang=store.state.preferences.language?.value||'both';
    if(store.state.preferences.dark)theme(store.state.preferences.dark.value);
    draft=null;page='home';draw();
  }catch{if(token===sessionEpoch)login('Connexion à la progression impossible. Réessaie. / Не удалось загрузить прогресс. Попробуй ещё раз.')}
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='loginForm')return;e.preventDefault();
  const form=e.target, button=form.querySelector('button'),msg=form.querySelector('#loginMessage');
  button.disabled=true;msg.textContent='Connexion… / Вход…';
  try{
    const {error,data}=await db.auth.signInWithPassword({email:form.querySelector('#loginName').value.trim().toLowerCase()+'@code-route.example',password:form.querySelector('#loginPass').value});
    if(error)throw error;
    await load(data.user);
  }catch{msg.textContent='Connexion impossible. Vérifie tes identifiants et ta connexion. / Не удалось войти. Проверь логин, пароль и подключение.'}finally{button.disabled=false}
});
function shell(){
  document.documentElement.lang=lang==='ru'?'ru':'fr';
  tools.innerHTML='<select id="lang" aria-label="Langue / Язык">'+[['fr','Français'],['ru','Русский'],['both','FR + RU']].map(([key,text])=>'<option value="'+key+'" '+(lang===key?'selected':'')+'>'+text+'</option>').join('')+'</select>';
  nav.innerHTML=menus.map(([to,fr,ru])=>btn('nav',icon(to)+'<span class="dual-nav">'+tx(fr,ru)+'</span>','data-to="'+to+'" '+(page===to?'class="active" aria-current="page"':''))).join('');
  if(statusKey)setStatus(statusKey);
}
function resumeList(){
  const open=Object.values(store.state.drafts).filter(d=>!store.state.sessions[d.key]&&!d.closed&&d.ids?.length&&d.ids.every(id=>bank.byId.has(id))).sort((a,b)=>b.at-a.at);
  if(!open.length)return '';
  return '<section class="panel"><h2>'+tx('À reprendre','Продолжить занятие')+'</h2>'+open.map(d=>btn('resume',kindName(d)+' · '+d.answers.length+'/'+d.ids.length,'data-id="'+esc(d.key)+'"')).join(' ')+'</section>';
}
function home(m){
 const next=bank.complete.findIndex((ok,g)=>ok&&!m.finished.has(g));
 return '<section class="hero"><h1>'+tx('Ton code de la route','Твои правила дорожного движения')+'</h1><p>'+tx(m.finished.size+' séries terminées sur 10', 'Завершено серий: '+m.finished.size+' из 10')+'</p>'+
 (next>=0?btn('train',tx('Étudier','Изучить')+' · '+tx(...categories[next].slice(0,2)),'data-group="'+next+'"'):action('nav','Voir mes examens','Перейти к экзаменам','data-to="exams"'))+'</section>'+resumeList()+
 '<div class="numbers">'+metric(m.total,'Questions réalisées','Решено вопросов')+metric(m.total?rate(m.ok,m.total)+'%':'—','Réussite globale','Верных ответов')+metric(Object.values(m.byId).filter(x=>!x.lastOk).length,'Erreurs à revoir','Ошибок для повторения')+'</div><div class="grid">'+menus.slice(1,5).map(([k,fr,ru])=>entry('nav',fr,ru,k,'','data-to="'+k+'"')).join('')+'</div>';
}
function training(m){
 return title('Entraînement','Тренировки')+resumeList()+'<div class="grid">'+categories.map(([fr,ru,k],g)=>bank.complete[g]?entry('train',fr,ru,k,tx('20 questions · 6 vidéos','20 вопросов · 6 видео')+(m.finished.has(g)?' · ✓':''),'data-group="'+g+'"'):'').join('')+'</div>';
}
function exams(m){
 const left=categories.filter((_,g)=>!m.finished.has(g));
 return title('Examens blancs','Пробные экзамены')+'<section class="panel"><strong>'+tx('Séries terminées','Завершено серий')+' '+m.finished.size+'/10</strong>'+meter(m.finished.size*10,'Séries / Серии')+(left.length?'<p>'+tx('À terminer pour débloquer les examens','Для доступа к экзаменам нужно завершить')+'</p><ul>'+left.map(c=>'<li>'+tx(c[0],c[1])+'</li>').join('')+'</ul>':'')+'</section>'+resumeList()+'<p>'+tx('40 questions en français. Réussite à partir de 35/40. Tu peux demander une traduction pendant l’épreuve.','40 вопросов на французском. Для сдачи нужно 35 из 40. Во время экзамена можно открыть перевод.')+'</p><div class="grid">'+bank.exams.map((_,g)=>entry('exam','Examen '+(g+1),'Экзамен '+(g+1),'exams',tx(left.length?'Verrouillé':'Disponible',left.length?'Закрыт':'Доступен'),'data-group="'+g+'" '+(left.length?'disabled':''))).join('')+'</div>';
}
function smart(m){
 return title('Révision intelligente','Умное повторение')+'<div class="grid">'+reviewModes.map(([k,fr,ru])=>{
  const n=review(bank,m,k).length;return entry('review',fr,ru,'smart',n?tx(n+' question'+(n>1?'s':''),'Вопросов: '+n):tx('Aucune question à revoir actuellement','Пока нет вопросов для повторения'),'data-mode="'+k+'" '+(n?'':'disabled'));
 }).join('')+'</div>';
}
function kindName(s){
 if(s.kind==='train')return tx(categories[s.group][0],categories[s.group][1]);
 if(s.kind==='exam')return tx('Examen blanc '+(s.group+1),'Пробный экзамен '+(s.group+1));
 const r=reviewModes.find(r=>r[0]===s.mode);return r?tx(r[1],r[2]):tx('Révision','Повторение');
}
function begin(kind,group,mode){
 const m=getMetrics();
 if(kind==='exam'&&(m.finished.size!==10||!bank.exams[group]))return;
 if(kind==='train'&&!bank.complete[group])return;
 const ids=kind==='train'?bank.groups[group].map(q=>q.id):kind==='exam'?bank.exams[group]:review(bank,m,mode);
 if(!ids.length)return;
 draft={key:crypto.randomUUID(),kind,group,mode,ids:[...ids],answers:[],selected:[],translated:false,started:Date.now()};
 persist();page='quiz';focusQuestion=true;draw();
}
function persist(){store.record('drafts',draft.key,structuredClone(draft))}
function visual(q,correction=false){
 const m=q.media,src=safeUrl(m.src),label=plain('Support de la question','Материал к вопросу');
 const media=m.type==='video'?'<video src="'+src+'" controls playsinline preload="metadata" aria-label="'+esc(label)+'"></video>':'<img '+(correction?'loading="lazy" ':'')+'src="'+src+'" alt="'+esc(label)+'">';
 const attribution=correction?'<figcaption><small>'+esc(m.credit)+' · '+(m.url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.url)+'">'+esc(m.license)+'</a>':esc(m.license))+'</small></figcaption>':'';
 return '<figure class="visual">'+media+attribution+'</figure>';
}
function qLang(){return draft.kind==='exam'||draft.mode==='vocab'?(draft.translated?'both':'fr'):(draft.translated&&lang==='fr'?'both':lang)}
function questionBody(q){
 const l=qLang(),n=q.correct.length,idx=draft.answers.length;
 return '<h1 id="statement" tabindex="-1" style="font-size:1.55rem">'+tx(q.fr,q.ru,l)+'</h1><p>'+tx(n===1?'Coche une réponse.':'Coche '+n+' réponses.','Выбери '+n+(n===1?' ответ.':n===2||n===3||n===4?' ответа.':' ответов.'),l)+'</p>'+
 q.choicesFr.map((choice,j)=>btn('choice','<b>'+String.fromCharCode(65+j)+'</b><span>'+tx(choice,q.choicesRu[j],l)+'</span>','class="choice" data-index="'+j+'" aria-pressed="'+draft.selected.includes(j)+'"')).join('')+
 '<div class="actions">'+action('validate',idx+1===draft.ids.length?'Valider et terminer':'Valider et continuer',idx+1===draft.ids.length?'Завершить':'Подтвердить и продолжить','class="primary" '+(draft.selected.length===n?'':'disabled'))+
 (l==='fr'?action('translate','Afficher le russe','Показать перевод'):'')+('speechSynthesis' in window?action('speak','Écouter','Прослушать'):'')+'</div>';
}
function quiz(){
 const ix=draft.answers.length,q=bank.byId.get(draft.ids[ix]);
 return '<section class="panel quiz"><small>'+kindName(draft)+'</small><p>'+tx('Question','Вопрос')+' '+(ix+1)+' / '+draft.ids.length+'</p>'+meter(100*ix/draft.ids.length,'Progression / Прогресс')+visual(q)+'<div id="questionBody">'+questionBody(q)+'</div></section>';
}
function validate(){
 const q=bank.byId.get(draft.ids[draft.answers.length]);if(!q||draft.selected.length!==q.correct.length)return;
 draft.answers.push({id:q.id,indices:[...draft.selected],ok:success(q,draft.selected),translated:draft.translated,frenchOnly:qLang()==='fr'});
 draft.selected=[];draft.translated=false;
 if(draft.answers.length===draft.ids.length){
   last={...structuredClone(draft),date:Date.now(),score:draft.answers.filter(a=>a.ok).length};
   store.record('sessions',last.key,last);
   // The session is also a completion marker for drafts saved on another device.
   store.record('drafts',draft.key,{key:draft.key,closed:true});
   page='result';draft=null;
 }else{persist();focusQuestion=true}
 draw();
}
function result(){
 const s=last, n=s.ids.length, missed=new Set(s.answers.filter(a=>!a.ok).map(a=>bank.byId.get(a.id)?.g).filter(Number.isInteger));
 const selected=(q,indices)=>indices.map(j=>tx(q.choicesFr[j],q.choicesRu[j])).join(' · ');
 return '<section class="panel"><h1>'+tx('Résultat','Результат')+'</h1><div class="row">'+ring(rate(s.score,n))+'<div><h2>'+s.score+' / '+n+'</h2>'+kindName(s)+'</div></div>'+(s.kind==='exam'?'<p>'+examLabel(s)+'</p>':'')+
 '<h3>'+tx('Notions à retravailler','Темы для повторения')+'</h3>'+(missed.size?[...missed].map(g=>tx(categories[g][0],categories[g][1])).join(' · '):tx('Toutes les réponses sont correctes.','Все ответы верны.'))+
 '<div class="actions">'+action('restart','Recommencer','Пройти ещё раз','class="primary"')+action('nav','Ma progression','Мой прогресс','data-to="stats"')+'</div></section>'+
 s.answers.map((a,i)=>{const q=bank.byId.get(a.id);return '<details><summary class="'+(a.ok?'good':'bad')+'">'+(i+1)+'. '+(a.ok?'✓ ':'✗ ')+tx(q.fr,q.ru)+'</summary>'+visual(q,true)+'<p><b>'+tx('Ta réponse','Твой ответ')+'</b><br>'+selected(q,a.indices)+'</p><p><b>'+tx('Correction','Правильный ответ')+'</b><br>'+selected(q,q.correct)+'</p><p>'+tx(q.exFr,q.exRu)+'</p><a target="_blank" rel="noopener" href="'+safeUrl(q.source)+'">'+tx('Consulter la référence','Открыть источник')+'</a></details>'}).join('');
}
function examLabel(s){
 const used=s.answers.some(a=>a.translated);
 return tx((s.score>=35?'Réussi':'À retravailler')+' · '+(used?'avec traduction':'sans traduction'),(s.score>=35?'Сдан':'Требуется повторение')+' · '+(used?'с переводом':'без перевода'));
}
function stats(m){
 const ex=m.ordered.filter(s=>s.kind==='exam'),recent=ex.slice(-3), vocab=Object.values(m.byId).filter(v=>v.unaided>0).length;
 const overall=m.total?rate(m.ok,m.total):0;
 const mastery=m.byGroup.map((s,g)=>({g,...s,p:rate(s.ok,s.n),coverage:bank.groups[g].filter(q=>m.byId[q.id]).length}));
 const prepared=recent.length?Math.round(recent.reduce((t,s)=>t+s.score/40,0)*100/recent.length):null;
 const timeline=m.ordered.slice(-12),legacy=store.legacy.sessions||[];
 return title('Ma progression','Мой прогресс')+'<div class="numbers">'+metric(m.finished.size+'/10','Séries terminées','Завершено серий')+metric(m.total,'Questions réalisées','Решено вопросов')+metric(m.total?overall+'%':'—','Réussite globale','Верных ответов')+metric(Object.values(m.byId).filter(a=>!a.lastOk).length,'Erreurs à retravailler','Осталось ошибок')+'</div><section class="panel"><h2>'+tx('Préparation estimée','Оценка готовности')+'</h2>'+
 (prepared===null?tx('Le premier examen blanc donnera une estimation.','Первая оценка появится после пробного экзамена.'):'<div class="row">'+ring(prepared)+tx('Moyenne des '+recent.length+' derniers examens, avec ou sans assistance. Cette estimation ne garantit pas la réussite.','Средний результат последних экзаменов (до трёх), с переводом или без. Это ориентир, а не гарантия сдачи.')+'</div>')+'</section>'+
 '<section class="panel"><h2>'+tx('Résultats par catégorie','Результаты по темам')+'</h2>'+mastery.map(({g,n,p,coverage})=>'<p><strong>'+tx(categories[g][0],categories[g][1])+'</strong> · '+(n?p+'%':'—')+' · '+(coverage>=20&&p>=85?tx('Maîtrisée','Освоено'):n&&p<80?tx('À retravailler','Нужно повторить'):n?tx('En cours','В процессе'):tx('À découvrir','Ещё не начато'))+meter(p,categories[g][0])+'</p>').join('')+'</section>'+
 '<section class="panel"><h2>'+tx('Vocabulaire français','Французская лексика')+'</h2>'+vocab+' / '+bank.all.length+' · '+tx('questions réussies en français sans traduction','вопросов решено по-французски без перевода')+meter(rate(vocab,bank.all.length),'Vocabulaire / Лексика')+'</section>'+
 '<section class="panel"><h2>'+tx('Évolution des résultats','Динамика результатов')+'</h2>'+(timeline.length?'<div class="plot" role="img" aria-label="'+esc(timeline.map(s=>date(s.date)+' '+s.score+'/'+s.ids.length).join(', '))+'">'+timeline.map(s=>'<span style="height:'+rate(s.score,s.ids.length)+'%" title="'+s.score+'/'+s.ids.length+'"></span>').join('')+'</div>':tx('Termine une série pour voir ton premier résultat.','Заверши серию, чтобы увидеть первый результат.'))+'</section>'+
 '<section class="panel"><h2>'+tx('Historique','История занятий')+'</h2>'+[...m.ordered].reverse().map(s=>btn('past',kindName(s)+' · '+s.score+'/'+s.ids.length+' · '+esc(date(s.date))+(s.kind==='exam'?' · '+examLabel(s):''),'class="choice" data-id="'+esc(s.key)+'"')).join('')+
 (legacy.length?'<details><summary>'+tx('Historique des anciennes séries','История прежних серий')+'</summary>'+[...legacy].reverse().map(s=>'<p>'+esc(date(s.date))+' · '+esc(s.score)+' / '+esc(s.total)+'</p>').join('')+'</details>':'')+'</section>';
}
function profile(){
 return title('Mon profil','Мой профиль')+'<section class="panel"><h2>'+esc(account.email?.split('@')[0]||'Anjelika')+'</h2><p>'+tx('Langue de l’apprentissage','Язык обучения')+'</p><div class="actions">'+[['fr','Français'],['ru','Русский'],['both','Français + Русский']].map(([l,s])=>btn('language',s,'data-lang="'+l+'" aria-pressed="'+(l===lang)+'"')).join('')+'</div>'+action('dark',document.body.classList.contains('dark')?'Passer au mode clair':'Passer au mode sombre',document.body.classList.contains('dark')?'Светлая тема':'Тёмная тема')+'</section>'+action('logout','Se déconnecter','Выйти');
}
function draw(){
 if(!store)return;shell();const m=getMetrics();
 const views={home:()=>home(m),training:()=>training(m),exams:()=>exams(m),smart:()=>smart(m),stats:()=>stats(m),profile,quiz,result};
 root.innerHTML=views[page]();window.scrollTo(0,0);
 if(focusQuestion){focusQuestion=false;root.querySelector('#statement')?.focus({preventScroll:true})}
}
function changeLanguage(l){if(!['fr','ru','both'].includes(l))return;lang=l;store.record('preferences','language',{value:l});if(page==='quiz'){shell();root.querySelector('#questionBody').innerHTML=questionBody(bank.byId.get(draft.ids[draft.answers.length]))}else draw()}
document.addEventListener('change',e=>{if(e.target.id==='lang'&&store)changeLanguage(e.target.value)});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-action]');if(!b||!store||b.disabled)return;
 const {action:a,to,id,mode}=b.dataset,g=Number(b.dataset.group);
 if(a==='choice'){
   const n=Number(b.dataset.index),selected=draft.selected;
   draft.selected=selected.includes(n)?selected.filter(v=>v!==n):[...selected,n];
   b.setAttribute('aria-pressed',String(draft.selected.includes(n)));
   root.querySelector('[data-action=validate]').disabled=draft.selected.length!==bank.byId.get(draft.ids[draft.answers.length]).correct.length;
   persist();return;
 }
 if(a==='translate'){if(!draft.translated){draft.translated=true;persist();root.querySelector('#questionBody').innerHTML=questionBody(bank.byId.get(draft.ids[draft.answers.length]))}return}
 if(a==='speak'){
   const q=bank.byId.get(draft.ids[draft.answers.length]),l=qLang();
   speechSynthesis.cancel();for(const langCode of l==='both'?['fr','ru']:[l]){
     const u=new SpeechSynthesisUtterance([langCode==='ru'?q.ru:q.fr,...(langCode==='ru'?q.choicesRu:q.choicesFr)].join('. '));u.lang=langCode==='ru'?'ru-RU':'fr-FR';speechSynthesis.speak(u)
   }return;
 }
 if(window.speechSynthesis)window.speechSynthesis.cancel();
 if(a==='nav'){page=to;draw()}
 if(a==='train'||a==='exam')begin(a,g,'standard');
 if(a==='review')begin('review',-1,mode);
 if(a==='validate')validate();
 if(a==='restart')begin(last.kind,last.group,last.mode);
 if(a==='past'){last=store.state.sessions[id];if(last){page='result';draw()}}
 if(a==='resume'){const d=store.state.drafts[id];if(d&&!d.closed&&!store.state.sessions[id]){draft=structuredClone(d);page='quiz';draw()}}
 if(a==='language')changeLanguage(b.dataset.lang);
 if(a==='dark'){theme(!document.body.classList.contains('dark'));store.record('preferences','dark',{value:document.body.classList.contains('dark')});draw()}
 if(a==='logout'){await store.flush();const {error}=await db.auth.signOut({scope:'local'});if(error){document.querySelector('#status').textContent=plain('Déconnexion impossible. Réessaie.','Не удалось выйти. Попробуй ещё раз.');return}++sessionEpoch;login()}
});
window.addEventListener('online',()=>store?.flush());setInterval(()=>store?.flush(),30000);
db.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'){++sessionEpoch;login()}});
login();
db.auth.getSession().then(({data,error})=>{if(!error&&data.session&&!store)load(data.session.user)}).catch(()=>login('Connexion indisponible / Нет связи'));
