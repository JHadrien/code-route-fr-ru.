import {createHash} from 'node:crypto';
import {realpath,readFile,writeFile} from 'node:fs/promises';
import {basename,dirname,isAbsolute,join,relative,resolve,sep} from 'node:path';

const SOURCE='/tmp/permis-env-0430/main.html';
const EXPECTED='d8b4f86f43ba3e00157e33262475b50169238bb9b044b063dafc9e49cd54f149';

export function preparerInterface(source){
 if(createHash('sha256').update(source).digest('hex')!==EXPECTED)
  throw new Error('Entrée non reconnue : index de main e47ab7 attendu.');
 let html=source;
 const change=(anchor,out)=>{
  if(html.split(anchor).length!==2)throw new Error('Ancre absente ou non unique : '+anchor);
  html=html.replace(anchor,()=>out);
 };
 const scripts='<script src="content/photos-reelles.js"></script>';
 change(scripts,scripts+'\n<link rel="stylesheet" href="editorial/interface-photos.css">\n<script src="editorial/interface-photos.js"></script>\n<script src="content/photos-validees.js"></script>');
 const previousSets='const standardSets=window.PermitOrganisation.build(q,groups,[...realVideo.keys()]);';
 change(previousSets,`const photoModel=window.PERMIT_PHOTO_RELEASE;
const photoUI=window.PermitPhotoUI;
const validPhotoId=id=>typeof id==='string'&&/^photo:[a-zA-Z0-9_-]+$/.test(id)&&Object.hasOwn(photoModel.byId,id)&&Object.hasOwn(photoModel.illustrations,id);
const validPool=(pool,n)=>Array.isArray(pool)&&pool.length===n&&pool.every(validPhotoId);
const validGroup=group=>Array.isArray(group)&&group.length===5&&group.every(pool=>validPool(pool,20));
const released=photoModel?.standardSets;
if(!photoUI?.wire||!photoUI?.markup||!photoUI?.loaded||!photoModel?.byId||!photoModel?.illustrations||
 !Array.isArray(photoModel.groups)||photoModel.groups.length!==10||
 !released?.reservedAll||released.train?.length!==10||!released.train.every(validGroup)||
 released.exams?.length!==3||!released.exams.every(pool=>validPool(pool,40))||
 !Array.isArray(released.mixed)||!released.mixed.every(pool=>validPool(pool,20))){
 v.textContent=t('La banque de photos validée est indisponible.','Проверенная фотобаза недоступна.');
 throw new Error('Banque de photos validée requise : aucune reprise du catalogue historique.');
}
const photoIds=[...released.train.flat(2),...released.exams.flat(),...released.mixed.flat()];
const activePhotoIds=new Set(photoIds);
if(activePhotoIds.size!==photoIds.length||!photoModel.groups.every(pool=>Array.isArray(pool)&&pool.every(id=>activePhotoIds.has(id)))||
 new Set(photoModel.groups.flat()).size!==photoIds.length||
 Object.keys(photoModel.byId).some(id=>!validPhotoId(id))||
 photoIds.some(id=>!/^media\\/(?:photos|editorial)\\/[a-zA-Z0-9/_-]+\\.jpe?g$/i.test(photoModel.illustrations[id].src))){
 v.textContent=t('La banque de photos validée est incohérente.','Ошибка в проверенной фотобазе.');
 throw new Error('Identifiants ou images de la banque photo non conformes.');
}
Object.assign(q,photoModel.byId);
const standardSets={...released,allIds:photoIds,films:[...realVideo.keys()]};
function seriesKey(g,n){return 'photos-v1:'+g+':'+n}
function questionPhotoReady(){
 const id=ids[i];
 if(!activePhotoIds.has(id))return true;
 return Boolean(v.querySelector('[data-photo-required="1"] img'))&&photoUI.loaded(v);
}
function uiText(id,s){return photoModel.illustrations[id]?escapePhoto(s):s}
`);
 change('function scene(id){','function scene(id){\n const approved=photoModel.illustrations[id];\n if(approved)return photoUI.markup(approved,t,page===\'quiz\');');
 change('function choose(a){if(checked)return;', "function choose(a){if(page!=='quiz'||checked||!questionPhotoReady())return;");
 change('function validate(){if(answer===null||checked)return;', "function validate(){if(page!=='quiz'||answer===null||checked||!questionPhotoReady())return;");
 change('originalRender();if(page===\'profile\')','originalRender();photoUI.wire(v,{isAnswered:()=>checked,answer:()=>answer});if(page===\'profile\')');
 change("sets.map((_,n)=>g+':'+n)","sets.map((_,n)=>seriesKey(g,n))");
 change("standardSets.mixed.map((_,n)=>'-1:'+n)","standardSets.mixed.map((_,n)=>seriesKey(-1,n))");
 change("!finishedSeries.includes(currentGroup+':'+activeSeries))finishedSeries.push(currentGroup+':'+activeSeries)",'!finishedSeries.includes(seriesKey(currentGroup,activeSeries)))finishedSeries.push(seriesKey(currentGroup,activeSeries))');
 const legacyTheme="finishedSeries.includes(i+':'+n)";
 change("sets.filter((_,n)=>"+legacyTheme+")","sets.filter((_,n)=>finishedSeries.includes(seriesKey(i,n)))");
 change(legacyTheme,"finishedSeries.includes(seriesKey(i,n))");
 change("finishedSeries.includes('-1:'+n)","finishedSeries.includes(seriesKey(-1,n))");
 change("let all=[...new Set(g>=0?groups[g]:q.map((_,n)=>n))]",'let all=[...new Set(g>=0?(photoModel.groups[g]||[]):standardSets.allIds)]');
 change("realVideo.has(id)||Boolean(window.PERMIT_PHOTO_BY_QUESTION?.[id])",'activePhotoIds.has(id)');
 change("Math.min(...groups.map((p,g)=>p.includes(a)?pct(g):101))-Math.min(...groups.map((p,g)=>p.includes(b)?pct(g):101))","Math.min(...photoModel.groups.map((p,g)=>p.includes(a)?pct(g):101))-Math.min(...photoModel.groups.map((p,g)=>p.includes(b)?pct(g):101))");
 change("function pct(g){let p=[...new Set(groups[g])];return Math.round", "function pct(g){let p=photoModel.groups[g];if(!p?.length)return 0;return Math.round");
 change("+'</span></button></div><p>'+q.length+' '","+'</span></button></div><p>'+standardSets.allIds.length+' '");
 change("exam?r[0]:(assist||mode==='vocab')?(r[0]+(translated?'<br>'+r[1]:'')):t(r[0],r[1])",
 "exam?uiText(ids[i],r[0]):(assist||mode==='vocab')?(uiText(ids[i],r[0])+(translated?'<br>'+uiText(ids[i],r[1]):'')):uiText(ids[i],t(r[0],r[1]))");
 change("+'>'+label+'</button>').join('')","+'>'+uiText(ids[i],label)+'</button>').join('')");
 change("+t(q[id][0],q[id][1])"," +uiText(id,t(q[id][0],q[id][1]))");
 change("+answerLabel(q[id],a)","+uiText(id,answerLabel(q[id],a))");
 change("+answerLabel(q[id],q[id][2])","+uiText(id,answerLabel(q[id],q[id][2]))");
 change("+t(q[id][3],q[id][4])","+uiText(id,t(q[id][3],q[id][4]))");
 return html;
}

async function main(){
 const dest=process.argv[2];
 if(process.argv.length!==3||!isAbsolute(dest)||!dest.endsWith('.html'))
  throw new Error('Indiquer un nouveau fichier HTML absolu dans un dossier temporaire sous /tmp.');
 const temp=await realpath('/tmp'),folder=await realpath(dirname(resolve(dest)));
 const rel=relative(temp,folder);
 if(!rel||rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel))
  throw new Error('Sortie refusée : utiliser un sous-dossier temporaire sous /tmp.');
 // Exclusive write avoids replacing a prior file or following a symlink.
 const path=join(folder,basename(dest));
 const html=preparerInterface(await readFile(SOURCE,'utf8'));
 await writeFile(path,html,{flag:'wx'});
 console.log('Interface brouillon prête : '+path);
}

if(process.argv[1]&&resolve(process.argv[1])===new URL(import.meta.url).pathname)
 await main();
