/*
 * Editorial quality gate. Default checks and prints the current draft.
 * --release fails until every required slot has a reviewed, exclusive photo.
 * Running this script never publishes anything.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import first from './observations-photos.mjs';
import second from './observations-photos-lot2.mjs';
import { repartirPhotos } from './repartition-photos.mjs';

const root=new URL('../',import.meta.url);
const themes=['Circulation','Conducteur','Route','Autres usagers','Notions diverses','Premiers secours','Installation','Mécanique','Sécurité','Environnement'];
const target=[115,116,116,116,116,116,116,116,116,116];
const ctx={window:{}};
vm.runInNewContext(await fs.readFile(new URL('content/photos-reelles.js',root),'utf8'),ctx);
const meta={...ctx.window.PERMIT_PHOTOS};
const lotsURL=new URL('lots/',import.meta.url);
let files=[];
try{files=(await fs.readdir(lotsURL)).sort();}catch(e){if(e.code!=='ENOENT')throw e;}
const entries=[...first,...second], incomplete=[];
for(const name of files.filter(n=>n.endsWith('.mjs'))){
 const images=name.replace(/\.mjs$/,'-media.json');
 if(!files.includes(images)){incomplete.push(name);continue;}
 const m=JSON.parse(await fs.readFile(new URL(images,lotsURL),'utf8'));
 for(const [key,value] of Object.entries(m)){
  if(Object.hasOwn(meta,key))throw Error('Clé de photo déjà utilisée : '+key);
  meta[key]=value;
 }
 const list=(await import(new URL(name,lotsURL))).default;
 assert(Array.isArray(list),name);
 entries.push(...list);
}
const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const dvidsSource=/^https:\/\/www\.dvidshub\.net\/image\/([0-9]+)\/[a-z0-9-]+$/;
const dvidsCopyright='https://www.dvidshub.net/about/copyright';
const dvidsDisclaimer='The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.';
const original=s=>{
 const u=new URL(s);
 // Equal File: names are one photo even if encoded differently or presented
 // in another language on the file-description page.
 if(dvidsSource.test(s))return 'dvids:'+s.match(dvidsSource)[1];
 if(u.hostname.startsWith('panoramax.'))return 'panoramax:'+String(u.searchParams.get('pic')).toLowerCase();
 return decodeURIComponent(u.pathname).replaceAll('_',' ').normalize('NFC').trim().toLowerCase();
};
const seenPhoto=new Map(),seenBinary=new Map(),seenFR=new Set(),seenRU=new Set();
const total=Array(10).fill(0);
for(const [i,row] of entries.entries()){
 const label='Question '+(i+1)+' ('+row.photo+')';
 assert(Number.isInteger(row.group)&&row.group>=0&&row.group<10,label+' thème');
 assert(typeof row.fr==='string'&&typeof row.ru==='string'&&row.fr.length>17&&row.ru.length>17,label+' énoncé');
 assert(!seenFR.has(normalize(row.fr))&&!seenRU.has(normalize(row.ru)),label+' énoncé répété');
 seenFR.add(normalize(row.fr));seenRU.add(normalize(row.ru));
 assert(typeof row.clue==='string'&&typeof row.clueRu==='string'&&row.clue.length>16&&row.clueRu.length>16,label+' manque le détail de la photo');
 assert(Array.isArray(row.answers)&&row.answers.length===4&&row.answers.every(a=>Array.isArray(a)&&a.length===2&&a.every(s=>typeof s==='string'&&s.trim())),label+' réponses');
 for(let lang=0;lang<2;lang++)assert.equal(new Set(row.answers.map(a=>normalize(a[lang]))).size,4,label+' réponses répétées');
 assert(Number.isInteger(row.correct)&&row.correct>=0&&row.correct<=3,label+' barème');
 const p=meta[row.photo];assert(p,label+' photo absente du manifeste');
 assert.match(p.src,/^media\/(?:photos|editorial)\/[a-zA-Z0-9/_-]+\.jpe?g$/i,label+' format');
 const official=dvidsSource.test(p.source);
 if(official) {
  assert(p.licence==='Domaine public (DVIDS)'&&p.licenceUrl===dvidsCopyright&&String(p.adaptation).includes(dvidsDisclaimer),label+' DVIDS : conditions publiques et mention obligatoires');
 } else {
  assert.match(p.source,/^https:\/\/(?:commons\.wikimedia\.org\/wiki\/File:|panoramax\.(?:openstreetmap|ign)\.fr\/\?pic=[0-9a-f-]+)/i,label+' source');
  assert(/^https?:\/\/creativecommons\.org\//.test(p.licenceUrl)||(p.licence.startsWith('Domaine public')&&p.licenceUrl===p.source+'#Licensing'),label+' licence');
 }
 assert(p.author&&p.licence&&p.width>150&&p.height>150,label+' crédits, licence ou taille');
 const key=original(p.source);
 assert(!seenPhoto.has(key),label+' copie de '+seenPhoto.get(key));seenPhoto.set(key,label);
 const bytes=await fs.readFile(new URL(p.src,root));assert(bytes[0]===255&&bytes[1]===216,label+' JPEG non valide');
 const hash=createHash('sha256').update(bytes).digest('hex');
 assert(!seenBinary.has(hash),label+' fichier identique à '+seenBinary.get(hash));seenBinary.set(hash,label);
 total[row.group]++;
}
const missing=target.map((n,g)=>Math.max(0,n-total[g]));
const result={questions:entries.length,lotsSansManifeste:incomplete,cible:target.reduce((s,n)=>s+n,0),restent:missing.reduce((s,n)=>s+n,0),parTheme:themes.map((nom,i)=>({nom,prêtes:total[i],cible:target[i]})),condition:'Un test ne peut pas garantir la pertinence visuelle ; contrôle éditorial obligatoire.'};
console.log(JSON.stringify(result,null,2));
if(process.argv.includes('--release')){
 assert(!result.restent&&!incomplete.length, 'Catalogue incomplet : publication interdite.');
 const allocation=repartirPhotos(entries);
 const actual=[...allocation.train.flat(2),...allocation.exams.flat(),...allocation.mixed.flat(),...allocation.reserve];
 assert.equal(actual.length,entries.length,'Répartition : question perdue');
 assert.equal(new Set(actual).size,actual.length,'Répartition : photo utilisée plusieurs fois');
}

if(process.argv.includes('--preview'))await fs.writeFile(new URL('aperçu.json',import.meta.url),JSON.stringify({questions:entries,media:Object.fromEntries(entries.map(q=>[q.photo,meta[q.photo]])),status:result})+'\n');
