import http from 'node:http';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium,devices}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
const server=http.createServer(async(req,res)=>{
 const dest=new URL(new URL(req.url,'http://127.0.0.1').pathname.slice(1),root);
 if(!dest.href.startsWith(root.href))return res.writeHead(403).end();
 try{
  const path=fileURLToPath(dest);
  res.writeHead(200,{'Content-Type':path.endsWith('.html')?'text/html; charset=utf-8':path.endsWith('.css')?'text/css':path.endsWith('.jpg')?'image/jpeg':path.endsWith('.json')?'application/json; charset=utf-8':'text/javascript; charset=utf-8'});
  res.end(await fs.readFile(dest));
 }catch{res.end('export default [];')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const p=await browser.newPage({...devices['iPhone 13']});
 let attempts=0;
 await p.route('**/media/photos/stop.jpg*',r=>{if(++attempts===1)return r.abort();return r.continue()});
 await p.goto('http://127.0.0.1:'+server.address().port+'/editorial/index.html');
 await p.locator('#retry').waitFor({state:'visible'});
 assert(await p.locator('.answers button').first().isDisabled(),'answers must not be offered for a missing photo');
 assert.match(await p.locator('#status').innerText(),/Photo non chargée/);
 await p.locator('#retry').click();
 await p.waitForFunction(()=>document.querySelector('#exercise-photo')?.naturalWidth>0);
 assert(!(await p.locator('.answers button').first().isDisabled()));
 await p.locator('#zoom').click();
 assert(await p.locator('dialog').isVisible());
 await p.locator('dialog button').click();
 await p.locator('.answers button').nth(2).click();
 assert.match(await p.locator('#feedback').innerText(),/Bonne réponse.*|STOP/);
 assert.equal(await p.locator('#feedback a').count(),2);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
 await p.locator('button.primary').click();
 assert.equal(await p.locator('#quiz > p').first().innerText().then(s=>s.split(' / ')[0]),'2');
 // Verify the conditions of use of a DVIDS photo both in a quiz and at zoom.
 const source=JSON.parse(await fs.readFile(new URL('aperçu.json',import.meta.url),'utf8'));
 const official=source.questions.find(q=>source.media[q.photo].licence==='Domaine public (DVIDS)');
 if(official){
  const n=await browser.newPage({...devices['iPhone 13']});
  await n.route('**/aper%C3%A7u.json',r=>r.fulfill({json:{questions:[official],media:{[official.photo]:source.media[official.photo]}}}));
  await n.goto('http://127.0.0.1:'+server.address().port+'/editorial/index.html');
  await n.waitForFunction(()=>document.querySelector('#exercise-photo')?.naturalWidth>0);
  assert.match(await n.locator('figure').innerText(),/does not imply or constitute DoW endorsement/);
  await n.locator('#zoom').click();
  assert.match(await n.locator('dialog').innerText(),/does not imply or constitute DoW endorsement/);
  await n.close();
 }
 console.log('Mobile: blocked without photo, retry, zoom, answer, clue and optional photo credits verified.');
}finally{await browser?.close();server.close()}
