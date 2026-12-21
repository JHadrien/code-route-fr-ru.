/*
 * End-to-end test of a generated draft page. Local-only Supabase stub; this
 * never uses a real account and never deploys the fixture.
 * CHROMIUM=... node editorial/test-parcours-photos.mjs /tmp/draft.html [chemin/photos-validees.js]
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {adapterPhotos} from './adaptateur-photos.mjs';
const [draft,releasePath,...extra]=process.argv.slice(2);
if(!draft||extra.length)throw Error('Indiquer le brouillon HTML généré, puis éventuellement le chemin de photos-validees.js.');
const {chromium,devices}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
let model,fixture;
if(releasePath){
 let source;
 try{source=await fs.readFile(releasePath,'utf8')}catch(cause){throw new Error('Artefact réel demandé mais inaccessible : '+releasePath,{cause})}
 const json=/^(?:\/\*[^]*?\*\/\s*)?window\.PERMIT_PHOTO_RELEASE\s*=\s*(\{[^]*\});\s*$/.exec(source.trim())?.[1];
 if(!json)throw Error('Artefact réel invalide : utiliser la sortie JSON de exporter-photos.mjs.');
 model=JSON.parse(json);
}else{
 const questions=Array.from({length:1159},(_,i)=>({group:i%10,photo:'p'+i,fr:'Question de test '+i,ru:'Тестовый вопрос '+i,clue:'Indice unique '+i,clueRu:'Подсказка '+i,answers:[['Bonne réponse','Правильный вариант'],['Option deux','Вариант два'],['Option trois','Вариант три'],['Option quatre','Вариант четыре']],correct:i%4}));
 const media=Object.fromEntries(questions.map((q,i)=>[q.photo,{src:'media/editorial/test/'+q.photo+'.jpg',author:'Auteur de test',source:'https://example.test/answer-in-title',licence:i%2?'Domaine public (DVIDS)':'CC BY SA 4.0',licenceUrl:i%2?'https://www.dvidshub.net/about/copyright':'https://creativecommons.org/licenses/by-sa/4.0/',width:960,height:540}]));
 model=adapterPhotos({questions,media});
 fixture=await fs.readFile(new URL('media/photos/stop.jpg',root));
}
const {train,exams,mixed}=model.standardSets;
assert.equal(train.length,10);
assert(train.every(sets=>sets.length===5&&sets.every(set=>set.length===20)));
assert.equal(exams.length,3);
assert(exams.every(exam=>exam.length===40));
assert(mixed.every(set=>set.length===20));
const allocated=[...train.flat(2),...exams.flat(),...mixed.flat()];
assert.equal(new Set(allocated).size,allocated.length,'Une question est affectée à plusieurs parcours');
assert.deepEqual(new Set(allocated),new Set(model.standardSets.allIds));
const assetPaths=new Set();
for(const id of allocated){
 assert(/^photo:[a-zA-Z0-9_-]+$/.test(id),'Identifiant photo invalide : '+id);
 const row=model.byId[id], image=model.illustrations[id];
 assert(row?.[5]?.length===4&&[1,2,4,8].includes(row[2]),'Réponse invalide : '+id);
 assert(/^media\/(?:photos|editorial)\/[a-zA-Z0-9/_-]+\.jpe?g$/i.test(image?.src),'Photo locale absente : '+id);
 assert(!assetPaths.has('/'+image.src),'Fichier photo réutilisé : '+image.src);
 assetPaths.add('/'+image.src);
 if(releasePath)assert((await fs.stat(new URL(image.src,root))).isFile(),'Fichier photo non trouvé : '+id);
}
const testHTML=await fs.readFile(draft);
const js='window.PERMIT_PHOTO_RELEASE='+JSON.stringify(model)+';';
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://127.0.0.1').pathname;
 if(path==='/'||path==='/index.html')return res.writeHead(200,{'Content-Type':'text/html;charset=UTF-8'}).end(testHTML);
 if(path==='/content/photos-validees.js')return res.writeHead(200,{'Content-Type':'text/javascript;charset=UTF-8'}).end(js);
 if(fixture&&path.startsWith('/media/editorial/test/'))return res.writeHead(200,{'Content-Type':'image/jpeg'}).end(fixture);
 const u=new URL(path.slice(1),root);if(!u.href.startsWith(root.href))return res.writeHead(403).end();
 try{const b=await fs.readFile(u);return res.writeHead(200,{'Content-Type':path.endsWith('.css')?'text/css;charset=UTF-8':path.endsWith('.mp4')?'video/mp4':/\.jpe?g$/i.test(path)?'image/jpeg':'text/javascript;charset=UTF-8'}).end(b);}
 catch{return res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const p=await browser.newPage({...devices['iPhone 13']});
 const errors=[],origin='http://127.0.0.1:'+server.address().port;
 await p.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://cdn.jsdelivr.net/**',route=>route.fulfill({contentType:'text/javascript',body:`window.savedStates=[];window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user:{id:"fixture-local"}}}})},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:{state:{errors:[0],history:[80],finishedSeries:["0:0"],mastery:{"0":{ok:3,bad:0,streak:3}}}},error:null})})}),upsert:async p=>{window.savedStates.push(p.state);return {error:null};}})})};`}));
 let attempts=0;
 await p.route(url=>url.origin===origin&&assetPaths.has(url.pathname),r=>++attempts===1?r.abort():r.continue());
 await p.goto(origin);
 await p.locator('.homegrid button').first().click();
 assert.equal(await p.locator('.themeTile').count(),10);
 for(let i=0;i<10;i++){
  await p.locator('.themeTile').nth(i).click();
  assert.equal(await p.locator('button[onclick^="start(false,false,20,"]').count(),5);
  if(i<9)await p.evaluate(()=>openPage('training'));
 }
 await p.evaluate(()=>theme(0));
 assert(!/Terminée/.test(await p.locator('button[onclick^="start(false,false,20,"]').first().innerText()),'old progress must not mark new series complete');
 await p.locator('button[onclick^="start(false,false,20,"]').first().click();
 const retry=p.locator('[data-required-retry]').first();
 await retry.waitFor({state:'visible'});
 assert(await p.locator('[data-quiz-choice]').first().isDisabled());
 await p.evaluate(()=>{choose(1);validate();});
 assert.equal(await p.evaluate(()=>i),0);
 assert.equal(attempts,1);
 await retry.click();
 await p.waitForFunction(()=>{const img=document.querySelector('[data-photo-required="1"] img');return img?.complete&&img.naturalWidth>0;});
 assert(attempts>=2,'La relance doit réellement demander le fichier photo.');
 const used=new Set();
 const answer=async n=>{
  for(let k=0;k<n;k++){
   const id=await p.evaluate(()=>ids[i]);
   assert(allocated.includes(id),'Question absente de la répartition active : '+id);
   assert.equal((await p.locator('#view section > small').first().innerText()).trim(),(k+1)+' / '+n);
   const row=model.byId[id],img=p.locator('[data-photo-required="1"] img');
   assert.equal(new URL(await img.getAttribute('src'),origin).pathname,'/'+model.illustrations[id].src);
   assert(!used.has(id),'repeated question: '+id);used.add(id);
   const good=p.locator('[data-quiz-choice="'+row[2]+'"]');
   if(n===40)assert.equal((await good.innerText()).trim(),row[5][Math.log2(row[2])].trim(), 'Les réponses d’examen sont présentées en français.');
   await good.click();
   await p.locator('[data-quiz-next]').click();
  }
 };
 const assertCorrections=async n=>{
  const correction=p.locator('.correction');
  await correction.first().waitFor();
  assert.equal(await correction.count(),n);
  assert.equal(await p.locator('#view h1').innerText(),n+' / '+n);
  const first=await p.evaluate(()=>results[0][0]);
  assert((await correction.first().innerText()).includes(model.byId[first][3]),'Indice de correction absent.');
 };
 await answer(20);
 await assertCorrections(20);
 await p.waitForFunction(()=>window.savedStates.length===1);
 const saved=await p.evaluate(()=>window.savedStates[0]);
 assert(saved.finishedSeries.includes('0:0'));
 assert(saved.finishedSeries.includes('photos-v1:0:0'));
 assert.equal(saved.mastery[0].streak,3);
 assert(saved.errors.includes(0));
 assert.deepEqual(saved.history,[80,100]);
 assert.equal(saved.sessions[0].total,20);
 for(let j=0;j<3;j++){
  await p.evaluate(()=>openPage('exam'));
  assert.equal(await p.locator('button[onclick^="start(true,false,40,"]').count(),3);
  await p.locator('button[onclick^="start(true,false,40,"]').nth(j).click();
  await answer(40);
  await assertCorrections(40);
 }
 assert.equal(used.size,140);
 await p.evaluate(()=>openPage('mixed'));
 assert.equal(await p.locator('button[onclick^="start(false,false,20,-1,"]').count(),mixed.length);
 if(mixed.length){
  await p.locator('button[onclick^="start(false,false,20,-1,"]').first().click();
  assert.deepEqual(new Set(await p.evaluate(()=>ids)),new Set(mixed[0]));
 }
 await p.evaluate(()=>smart('errors'));
 assert((await p.evaluate(()=>ids)).every(id=>allocated.includes(id)));
 await p.evaluate(()=>{page='home';startRealVideos();});
 assert.equal(await p.evaluate(()=>ids.length),10);
 assert((await p.evaluate(()=>ids.every(id=>realVideo.has(id)))));
 assert.deepEqual(errors,[]);
 console.log((releasePath?'Artefact réel':'Données de test')+' • Parcours intégrés : 10 thèmes, 50 séries accessibles, 3 examens complets, 140 questions disjointes, 10 vidéos conservées et historique non écrasé.');
}finally{await browser?.close();server.close()}
