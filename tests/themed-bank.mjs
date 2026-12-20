import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const file=readFileSync(new URL('../content/entrainement-fr-ru.js',import.meta.url),'utf8');
const sandbox={window:{}};
runInNewContext(file,sandbox);
const extras=sandbox.window.PERMIT_EXTRA_QUESTIONS;
assert.equal(extras.length,1055);
const baseline=execFileSync('git',['show','a08ba4b:index.html'],{cwd:root,encoding:'utf8'}).split(/\r?\n/).slice(1,63).join('\n');
const old=runInNewContext(baseline+'\n;({q,groups});',{localStorage:{getItem:()=>null},document:{getElementById:()=>({})}});
const norm=s=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const usedIds=new Set(),counts=Array.from(old.groups,group=>[...new Set(group)].filter(id=>{
  if(usedIds.has(id))return false;
  usedIds.add(id);
  return true;
}).length);
const fr=new Set(old.q.map(r=>norm(r[0]))),ru=new Set(old.q.map(r=>norm(r[1])));
const casesFr=new Set(),casesRu=new Set(),num=new Array(10).fill(0);
for(const row of extras){
  assert.equal(row.length,8);
  const [g,a,b,key,whyFr,whyRu,choicesFr,choicesRu]=row;
  assert.ok(Number.isInteger(g)&&g>=0&&g<=9);
  counts[g]++;
  assert.ok(Number.isInteger(key)&&key>0&&key<15);
  assert.match(a,/\p{Script=Latin}/u);
  assert.match(b,/\p{Script=Cyrillic}/u);
  assert.ok(whyFr.length>15&&whyRu.length>15);
  for(const [text,seen] of [[a,fr],[b,ru]]){
    const val=norm(text);assert.ok(!seen.has(val),'Duplicate stem: '+text);seen.add(val);
    assert.ok(!/[<>]/.test(text),'No inline markup');
  }
  for(const choices of [choicesFr,choicesRu]){
    assert.equal(choices.length,4);
    assert.ok(choices.every(s=>s.trim()&&!/[<>]/.test(s)));
    assert.equal(new Set(choices.map(norm)).size,4);
  }
  if(a.startsWith('•')){
    num[g]++;
    for(const [statement,seen] of [[a,casesFr],[b,casesRu]]){
      const facts=statement.split('\n').filter(line=>line.startsWith('•'));
      const key=facts.map(norm).sort().join('|'); // Option order and sentence order are not novelty.
      assert.equal(facts.length,4);assert.ok(!seen.has(key),'Repeated fact configuration');seen.add(key);
    }
    const positives=[...Array(4).keys()].filter(j=>key&(1<<j)).length;
    assert.equal(whyFr.split(/\s*;\s*/).length,positives);
    assert.equal(whyRu.split(/\s*;\s*/).length,positives);
  }
}
assert.deepEqual(counts,Array(10).fill(116));
console.log('10 themes, 116 independent questions per theme, 1,160 in total before video; '+num.reduce((a,b)=>a+b,0)+' distinct multi-observation fact configurations.');
