import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const {chromium,devices}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mp4':'video/mp4','.jpg':'image/jpeg'};
const server=http.createServer(async(req,res)=>{
 const name=new URL(req.url,'http://127.0.0.1').pathname;
 const p=resolve(root,'.'+(name==='/'?'/index.html':name));
 try{
  if(!p.startsWith(resolve(root)+sep))throw Error('invalid path');
  const bytes=await fs.readFile(p), type=types[extname(p)]||'application/octet-stream';
  const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if(range){
   const start=+range[1], end=range[2]?Math.min(+range[2],bytes.length-1):bytes.length-1;
   res.writeHead(206,{'Content-Type':type,'Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${bytes.length}`,'Content-Length':end-start+1});res.end(bytes.subarray(start,end+1));
  }else{res.writeHead(200,{'Content-Type':type,'Content-Length':bytes.length,'Accept-Ranges':'bytes'});res.end(bytes)}
 }catch{res.writeHead(404);res.end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({...devices['iPhone 13']});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://cdn.jsdelivr.net/**',route=>route.fulfill({contentType:'text/javascript',body:`window.__writes=[];window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:null}}),signInWithPassword:async()=>({data:{user:{id:'test-study-id'}}}),signOut:async()=>({})},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:{state:{sessions:[],finishedSeries:[],assist:false}},error:null})})}),upsert:async value=>{window.__writes.push(value);return {error:null}}})})}`}));
 await page.route('https://commons.wikimedia.org/**',route=>route.abort());
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.locator('#loginName').fill('test');
 await page.locator('#loginPass').fill('test');
 await page.locator('#loginForm button').click();
 const homeIcons=await page.locator('.homegrid button .home-category-icon').allTextContents();
 assert.deepEqual(homeIcons,['📚','📝','🎬','🧠','🎯','📈']);
 assert.equal(await page.locator('.homegrid .home-category-icon[aria-hidden="true"]').count(),6);
 assert.equal(await page.locator('.homegrid .home-category-label small[lang="ru"]').count(),6);
 const size=await page.locator('.homegrid button').evaluateAll(nodes=>nodes.map(el=>({
  width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,
  blank:el.getBoundingClientRect().width-Array.from(el.children).reduce((s,c)=>s+c.getBoundingClientRect().width,0)
 })));
 assert(size.every(b=>b.height>=44&&b.height<=67&&b.blank<=36),JSON.stringify(size));

 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
 await page.locator('.homegrid button').first().click();
 assert.equal(await page.locator('.themeTile').count(),10);
 for(let g=0;g<10;g++){
  await page.locator('.themeTile').nth(g).click();
  assert.equal(await page.locator('button[onclick^="start(false,false,20"]').count(),5);
  await page.evaluate(()=>openPage('training'));
 }
 await page.locator('.themeTile').nth(7).click();
 await page.locator('button[onclick^="start(false,false,20"]').first().click();
 await page.waitForFunction(()=>document.querySelector('.real-photo img')?.naturalWidth>0);
 assert.equal(await page.locator('.real-photo figcaption').count(),1);
 await page.evaluate(()=>openPage('training'));
 await page.locator('button[onclick="startRealVideos()"]').click();
 const video=page.locator('video').first();
 await video.waitFor();
 const supports=await video.evaluate(v=>v.canPlayType('video/mp4; codecs="avc1.42E01E"'));
 if(supports){
  await page.waitForFunction(()=>document.querySelector('video')?.readyState>=1);
  assert(await video.evaluate(v=>Number.isFinite(v.duration)&&v.duration>4));
  await video.evaluate(v=>v.setAttribute('data-preserved','yes'));
 }
 await page.locator('[data-quiz-choice]').first().click();
 assert.equal(await page.locator('[data-quiz-choice]').first().getAttribute('aria-pressed'),'true');
 if(supports) assert.equal(await video.getAttribute('data-preserved'),'yes','selecting a response should not reset the clip');
 await page.evaluate(()=>openPage('exam'));
 const examBtn=page.locator('button[onclick^="start(true,false,40"]');
 assert.equal(await examBtn.count(),3);
 await examBtn.first().click();
 for(let n=0;n<40;n++){
  const mask=await page.evaluate(()=>q[ids[i]][2]);
  for(let j=0;j<4;j++) if(mask&(1<<j))await page.locator('[data-quiz-choice]').nth(j).click();
  await page.locator('[data-quiz-next]').click();
 }
 assert.equal(await page.locator('#view h1').first().innerText(),'40 / 40');
 assert.equal(await page.locator('.correction').count(),40);
 assert.equal(await page.locator('.correction figure img, .correction figure video').count(),40);
 assert(await page.evaluate(()=>window.__writes.some(x=>x.state.sessions?.at(-1)?.score===40)));
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
 assert.deepEqual(errors,[]);
 console.log('Mobile: sign-in mock, all 50 series shown, video, 40/40 exam, correction and sync mock. H.264 browser support:',supports||'not available');
}finally{await browser?.close();server.close()}
