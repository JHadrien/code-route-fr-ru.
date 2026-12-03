import assert from 'node:assert/strict';
import { build, metrics, review, success } from '../engine.js';

const course = Array.from({length:10}, (_,g) => Array.from({length:20},(_,i) => ({
  id: `test-${g}-${i}`, media:{type:i<6?'video':'illustration'}, correct:[0,2]
})));
const bank = build(course);
assert.equal(bank.groups.length,10);
assert.ok(bank.complete.every(Boolean));
assert.equal(bank.exams.length,3);
for (const ids of bank.exams) {
  assert.equal(ids.length,40);
  assert.equal(new Set(ids).size,40);
  const items = ids.map(id=>bank.byId.get(id));
  assert.equal(items.filter(q=>q.media.type==='video').length,12);
  for (let g=0;g<10;g++) assert.equal(items.filter(q=>q.g===g).length,4);
}
assert.equal(new Set(bank.exams.map(ids=>[...ids].sort().join(','))).size,3);
assert.deepEqual(build(course.map((row,i)=>i===1?row.slice(0,19):row)).complete,
  [true,false,true,true,true,true,true,true,true,true]);
assert.ok(success(course[0][0],[2,0]));
assert.ok(!success(course[0][0],[2]));
assert.ok(!success(course[0][0],[0,2,1]));

const now = Date.UTC(2026,1,1);
const sessions = {};
for (let g=0;g<10;g++) {
  const ids = course[g].map(q=>q.id);
  sessions[g] = {date:now,kind:'train',group:g,ids,answers:ids.map((id,i)=>({
    id,ok:g>0 || i>=5,translated:g===0 && i===0, frenchOnly:i!==0
  }))};
}
const m = metrics(bank, sessions);
assert.equal(m.total,200);
assert.equal(m.ok,195);
assert.equal(m.finished.size,10);
assert.equal(m.byGroup[0].ok,15);
assert.equal(m.byId[course[0][0].id].translations,1);
const mistakes = review(bank,m,'errors',now);
assert.equal(mistakes.length,5);
assert.ok(mistakes.every(id=>!m.byId[id].lastOk));
assert.deepEqual(review(bank,m,'spaced',now),[]);
assert.equal(review(bank,m,'spaced',now+86400000).length,5);
for (const mode of ['video','visual','weak','daily','vocab','advanced']) {
  const ids = review(bank,m,mode,now);
  assert.equal(ids.length,20);
  assert.equal(new Set(ids).size,20);
  for (const id of ids) {
    if(mode==='weak') assert.equal(bank.byId.get(id).g,0);
    if(mode==='video') assert.equal(bank.byId.get(id).media.type,'video');
    if(mode==='visual') assert.notEqual(bank.byId.get(id).media.type,'video');
  }
}
const id=course[0][0].id;
const updated=metrics(bank,{...sessions,retry:{date:now+1,kind:'errors',group:0,ids:[id],answers:[{id,ok:true}]}});
assert.equal(review(bank,updated,'errors',now).length,4);
assert.ok(!review(bank,updated,'errors',now).includes(id));
console.log('Engine: exam balance, scoring, unlock, learning statistics, all review modes and error recovery passed.');
