import assert from 'node:assert/strict';
import {repartirPhotos} from './repartition-photos.mjs';
const byGroup=Array.from({length:10},(_,group)=>Array.from({length:group?116:115},(_,i)=>({group,photo:'photo-'+group+'-'+i})));
const all=byGroup.flat(),{train,exams,mixed,reserve}=repartirPhotos(all),used=[...train.flat(2),...exams.flat(),...mixed.flat(),...reserve];
assert.equal(train.length,10);
for(const [g,theme] of train.entries()){
 assert.equal(theme.length,5);
 for(const idx of theme)assert(idx.length===20&&idx.every(id=>id.startsWith('photo-'+g+'-')));
}
assert.equal(exams.length,3);
for(const pack of exams){
 assert.equal(pack.length,40);
 for(let g=0;g<10;g++)assert.equal(pack.filter(id=>id.startsWith('photo-'+g+'-')).length,4);
}
assert.equal(mixed.length,1);
assert.equal(reserve.length,19);
assert.equal(new Set(used).size,all.length);
assert.equal(used.length,all.length);
assert.throws(()=>repartirPhotos([...all,all[0]]),/répétée/);
assert.throws(()=>repartirPhotos(all.slice(5)),/manquantes/);
console.log('50 séries, 3 examens, 1 série mixte et 19 photos en réserve : aucun recoupement.');
