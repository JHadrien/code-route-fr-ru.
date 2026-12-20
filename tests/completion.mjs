import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
const ctx=vm.createContext({window:{},document:{getElementById:()=>({})},localStorage:{getItem:()=>null}});
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const f of ['organisation','entrainement-fr-ru','videos-reelles']) vm.runInContext(read('content/'+f+'.js'),ctx);
const html=read('index.html');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new vm.Script(js);
const res=vm.runInContext(js.slice(0,js.indexOf('const db='))+'\n;({q,groups,standardSets,cats,clips:[...realVideo]})',ctx);
const {q,groups,standardSets:b,cats,clips}=res;
const norm=ctx.window.PermitOrganisation.normalize;
let usage=new Set(),stems=[new Set(),new Set()];
assert.equal(cats.length,10);
for (const sets of b.train){
 assert.equal(sets.length,5,'5 series in each category');
 for(const ids of sets){
  assert.equal(ids.length,20);
  for(const id of ids){assert(!usage.has(id),'repeated training question');usage.add(id);for(let n=0;n<2;n++){const s=norm(q[id][n]);assert(!stems[n].has(s),'repeated stem '+id);stems[n].add(s)}}
 }
}
let assessment=new Set();
for(const e of b.exams){
 assert.equal(e.length,40);
 assert(e.filter(id=>b.films.includes(id)).length>=1,'every exam includes an authentic clip');
 for(const id of e){assert(!assessment.has(id),'repeated exam question');assessment.add(id);if(b.reservedAll)assert(!usage.has(id),'exam question appeared in training')}
 for(const group of groups){assert(e.filter(id=>group.includes(id)).length>=4,'four questions per theme')}
}
for(const [id,m] of clips){
 assert.equal(b.films.includes(id),true);
 assert.match(m.source,/^https:\/\/commons.wikimedia.org/);
 for(const field of ['author','licence','licenceUrl'])assert(m[field]);
 const path=new URL('../'+m.src,import.meta.url).pathname;
 const data=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=codec_name,pix_fmt,duration','-of','json',path]));
 assert.equal(data.streams[0].codec_name,'h264');assert.equal(data.streams[0].pix_fmt,'yuv420p');assert(data.streams[0].duration>4);
 execFileSync('ffmpeg',['-v','error','-xerror','-i',path,'-f','null','-']);
}
console.log(JSON.stringify({total:q.length,themed:[...usage].length,exams:b.exams.map(e=>({questions:e.length,videos:e.filter(id=>b.films.includes(id)).length})),separateFromPractice:b.reservedAll,realFilms:clips.length},null,2));
