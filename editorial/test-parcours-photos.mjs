/*
 * End-to-end test of a generated draft page. Local-only Supabase stub; this
 * never uses a real account and never deploys the fixture.
 * CHROMIUM=... node editorial/test-parcours-photos.mjs /tmp/draft.html
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {adapterPhotos} from './adaptateur-photos.mjs';
const {chromium,devices}=createRequire(import.meta.url)('playwright');
const draft=process.argv[2];if(!draft)throw Error('Indiquer le brouillon HTML généré.');
const root=new URL('../',import.meta.url),questions=Array.from({length:1159},(_,i)=>({group:i%10,photo:'p'+i,fr:'Question de test '+i,ru:'Тестовый вопрос '+i,clue:'Indice unique '+i,clueRu:'Подсказка '+i,answers:[['Bonne réponse','Правильный вариант'],['Option deux','Вариант два'],['Option trois','Вариант три'],['Option quatre','Вариант четыре']],correct:0}));
const media=Object.fromEntries(questions.map((q,i)=>[q.photo,{src:'media/editorial/test/'+q.photo+'.jpg',author:'Auteur de test',source:'https://example.test/answer-in-title',licence:i%2?'Domaine public (DVIDS)':'CC BY SA 4.0',licenceUrl:i%2?'https://www.dvidshub.net/about/copyright':'https://creativecommons.org/licenses/by-sa/4.0/',width:960,height:540}]));
const model=adapterPhotos({questions,media});
const testHTML=await fs.readFile(draft);
const js='window.PERMIT_PHOTO_RELEASE='+JSON.stringify(model)+';';
const fixture=await fs.readFile(new URL('media/photos/stop.jpg',root));
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://127.0.0.1').pathname;
 if(path==='/'||path==='/index.html')return res.writeHead(200,{'Content-Type':'text/html;charset=UTF-8'}).end(testHTML);
 if(path==='/content/photos-validees.js')return res.writeHead(200,{'Content-Type':'text/javascript;charset=UTF-8'}).end(js);
 if(path.startsWith('/media/editorial/test/'))return res.writeHead(200,{'Content-Type':'image/jpeg'}).end(fixture);
 const u=new URL(path.slice(1),root);if(!u.href.startsWith(root.href))return res.writeHead(403).end();
 try{const b=await fs.readFile(u);return res.writeHead(200,{'Content-Type':path.endsWith('.css')?'text/css;charset=UTF-8':path.endsWith('.mp4')?'video/mp4':'text/javascript;charset=UTF-8'}).end(b);}
 catch{return res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const p=await browser.newPage({...devices['iPhone 13']});
 const errors=[];
 p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://cdn.jsdelivr.net/**',route=>route.fulfill({contentType:'text/javascript',body:`window.savedStates=[];window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user:{id:"fixture-local"}}}})},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:{state:{errors:[0],history:[80],finishedSeries:["0:0"],mastery:{"0":{ok:3,bad:0,streak:3}}}},error:null})})}),upsert:async p=>{window.savedStates.push(p.state);return {error:null};}})})};`}));
 let attempts=0;
 await p.route('**/media/editorial/test/**',r=>++attempts===1?r.abort():r.continue());
 await p.goto('http://127.0.0.1:'+server.address().port);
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
 await retry.click();
 const used=new Set();
 const answer=async n=>{
  for(let k=0;k<n;k++){
   const id=await p.evaluate(()=>ids[i]);
   assert(/^photo:p\d+$/.test(id));
   assert(!used.has(id),'repeated question: '+id);used.add(id);
   await p.locator('[data-quiz-choice="1"]').click();
   await p.locator('[data-quiz-next]').click();
  }
 };
 await answer(20);
 await p.locator('.correction').first().waitFor();
 assert.equal(await p.locator('.correction').count(),20);
 assert.match(await p.locator('.correction').first().innerText(),/Indice unique/);
 await p.waitForFunction(()=>window.savedStates.length===1);
 const saved=await p.evaluate(()=>window.savedStates[0]);
 assert(saved.finishedSeries.includes('0:0'));
 assert(saved.finishedSeries.includes('photos-v1:0:0'));
 assert.equal(saved.mastery[0].streak,3);
 assert(saved.errors.includes(0));
 assert.equal(saved.sessions[0].total,20);
 for(let j=0;j<3;j++){
  await p.evaluate(()=>openPage('exam'));
  assert.equal(await p.locator('button[onclick^="start(true,false,40,"]').count(),3);
  await p.locator('button[onclick^="start(true,false,40,"]').nth(j).click();
  assert.match(await p.locator('[data-quiz-choice]').first().innerText(),/^Bonne réponse$/);
  await answer(40);
  await p.locator('.correction').first().waitFor();
  assert.equal(await p.locator('.correction').count(),40);
  assert.match(await p.locator('.correction').first().innerText(),/Indice unique/);
 }
 assert.equal(used.size,140);
 await p.evaluate(()=>smart('errors'));
 assert((await p.evaluate(()=>ids)).every(id=>typeof id==='string'||realVideo.has(id)));
 await p.evaluate(()=>{page='home';startRealVideos();});
 assert.equal(await p.evaluate(()=>ids.length),10);
 assert((await p.evaluate(()=>ids.every(id=>realVideo.has(id)))));
 assert.deepEqual(errors,[]);
 console.log('Parcours intégrés : 10 thèmes, 50 séries accessibles, 3 examens complets, 140 questions disjointes, 10 vidéos conservées et historique non écrasé.');
}finally{await browser?.close();server.close()}
