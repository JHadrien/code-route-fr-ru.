import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
const base=new URL('../',import.meta.url);
const file=name=>new URL(name,base);
const read=name=>fs.readFileSync(file(name),'utf8');
const ctx=vm.createContext({window:{},document:{getElementById:()=>({})},localStorage:{getItem:()=>null}});
for(const f of ['organisation','entrainement-fr-ru','videos-reelles','photos-reelles'])vm.runInContext(read('content/'+f+'.js'),ctx);
const js=[...read('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new vm.Script(js);
const out=vm.runInContext(js.slice(0,js.indexOf('const db='))+'\n;({q,b:standardSets,vid:[...realVideo.keys()],media:q.map((_,i)=>scene(i)), resultExample:(page="result",scene(7))})',ctx);
const M=ctx.window.PERMIT_PHOTO_BY_QUESTION,P=ctx.window.PERMIT_PHOTOS,V=new Set(out.vid);
assert.equal(Object.keys(M).length+V.size,out.q.length);
assert.equal(new Set(Object.values(M)).size,Object.keys(P).length);
assert.match(out.resultExample,/photo-credit.*https:\/\/commons\.wikimedia\.org/);
assert.equal(M[0],'stop');assert.equal(M[20],'crosswalk');
for(const [i,tag] of Object.entries(M)){
 assert(!V.has(+i), 'video item should not load a duplicate photo');
 assert(P[tag], 'missing asset metadata '+i);
 assert.match(out.media[i],/<img .*src="media\/photos\/[\w-]+\.jpg"/,'no photo in UI '+i);
}
for(const i of V)assert.match(out.media[i],/<video .*src="media\/reel\/[\w-]+\.mp4"/);
for(const [key,p] of Object.entries(P)){
 assert.match(p.src,/^media\/photos\/[\w-]+\.jpg$/);
 assert.match(p.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
 assert.match(p.licenceUrl,/^https:\/\/creativecommons\.org\//);
 assert.ok(p.author&&p.fr&&p.ru&&p.adaptation);
 const data=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=codec_name,width,height','-of','csv=p=0',file(p.src).pathname],{encoding:'utf8'}).trim();
 assert.equal(data,`mjpeg,${p.width},${p.height}`,key);
}
console.log(JSON.stringify({total:out.q.length,questionsWithPhotos:Object.keys(M).length,questionsWithVideo:V.size,distinctPhotos:Object.keys(P).length}));
