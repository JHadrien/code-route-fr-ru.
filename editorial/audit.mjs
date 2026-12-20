import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import first from './observations-photos.mjs';
import second from './observations-photos-lot2.mjs';
const observations=[...first,...second];
const root=new URL('../',import.meta.url);
const w={window:{}};
for(const name of ['photos-reelles','videos-reelles'])vm.runInNewContext(fs.readFileSync(new URL('content/'+name+'.js',root),'utf8'),w);
const media=w.window.PERMIT_PHOTOS,current=w.window.PERMIT_PHOTO_BY_QUESTION;
const src=x=>new URL(x.source).pathname.replaceAll('_',' ').normalize('NFC').toLowerCase();
const groups=new Set(),origins=new Set(),sums=new Set(),keys=new Set();
for(const q of observations){
 assert(q.group>=0&&q.group<=9);groups.add(q.group);
 const p=media[q.photo];assert(p, 'no licence/image for '+q.photo);
 assert(!keys.has(q.photo));keys.add(q.photo);
 assert(!origins.has(src(p)));origins.add(src(p));
 const binary=fs.readFileSync(new URL(p.src,root)), hash=createHash('sha256').update(binary).digest('hex');
 assert(!sums.has(hash));sums.add(hash);
 for(const l of ['fr','ru','clue','clueRu'])assert(q[l].length>17);
 assert.equal(q.answers.length,4);assert(q.correct>=0&&q.correct<=3);
}
const used=new Set(Object.values(current));
const originsLive=new Set([...used].map(k=>src(media[k])));
console.log(JSON.stringify({questionsPhotographiquesEnLigne:Object.keys(current).length,visuelsEnLigne:used.size,sourcesDistinctesEnLigne:originsLive.size,lignesPhotoRelues:observations.length,themesCouvertsParLeBrouillon:groups.size,sourceDePhotoSansReemploi:origins.size,questionsPhotoRestantes:Object.keys(current).length-observations.length}));
assert.equal(observations.length,40);assert.equal(groups.size,10);
assert.deepEqual([0,1,2,3].map(i=>first.filter(q=>q.correct===i).length),[7,7,7,7]);;
