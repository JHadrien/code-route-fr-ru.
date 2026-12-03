import assert from 'node:assert/strict';

const rows = new Map([['alice',{history:[13],legacyField:{keep:true}}]]);
const disk = new Map();
const failures = new Set();
const calls = [];
let injectConflict = true;
globalThis.localStorage = {
  getItem:key=>disk.get(key)??null,
  setItem:(key,value)=>disk.set(key,value)
};
function query() {
  let operation='read', update, filters={};
  return {
    select(){return this},
    eq(key,value){filters[key]=value;return this},
    is(key,value){filters[key]=value;return this},
    update(value){operation='update';update=value;return this},
    insert(value){operation='insert';update=value;return this},
    maybeSingle(){return this},
    then(resolve,reject){
      try{
        const uid=filters.user_id || update?.user_id;
        assert.ok(uid,'Unscoped account operation');
        calls.push({uid,operation});
        if(failures.has(uid))return resolve({error:{message:'Offline'}});
        const data = rows.get(uid);
        if(operation==='read')return resolve({data:data?{state:structuredClone(data)}:null});
        if(operation==='insert' && data)return resolve({error:{code:'23505'}});
        if(operation==='update'){
          const filter='state->courseV2->>revision';
          assert.ok(Object.hasOwn(filters,filter),'Missing optimistic lock');
          if(injectConflict){
            injectConflict=false;
            data.courseV2={sessions:{other:{score:8}},drafts:{},preferences:{},revision:'other-device'};
          }
          if(filters[filter] !== (data?.courseV2?.revision ?? null))return resolve({data:[]});
        }
        rows.set(uid,structuredClone(update.state));
        resolve({data:[{user_id:uid}]});
      }catch(err){reject(err)}
    }
  };
}
globalThis.window = {supabase:{createClient:()=>({from:name=>{
  assert.equal(name,'progress');return query();
}})}};
const {connect} = await import('../storage.js');
const notices=[];
const alice = await connect({id:'alice'}, status=>notices.push(status));
await alice.flush();
alice.record('sessions','new',{score:7});
await alice.flush();
assert.equal(rows.get('alice').courseV2.sessions.new.score,7);
assert.equal(rows.get('alice').courseV2.sessions.other.score,8);
assert.deepEqual(rows.get('alice').history,[13]);
assert.deepEqual(rows.get('alice').legacyField,{keep:true});

failures.add('alice');
alice.record('preferences','language',{value:'ru'});
await alice.flush();
assert.equal(notices.at(-1),'pending');
assert.ok(JSON.parse(disk.get('permis-v2-pending:alice'))['preferences/language']);
alice.close();
const bob = await connect({id:'bob'}, ()=>{});
await bob.flush();
assert.deepEqual(bob.state.preferences,{});
bob.record('drafts','device',{id:'bob-private-draft'});
await bob.flush();
assert.equal(rows.get('bob').courseV2.drafts.device.id,'bob-private-draft');
assert.ok(!rows.get('alice').courseV2.drafts.device);
bob.close();

failures.clear();
const resumed = await connect({id:'alice'}, ()=>{});
await resumed.flush();
assert.equal(rows.get('alice').courseV2.preferences.language.value,'ru');
assert.deepEqual(JSON.parse(disk.get('permis-v2-pending:alice')),{});
assert.ok(calls.filter(c=>c.operation==='update'&&c.uid==='alice').length>=3);
console.log('Storage: preserved existing records, optimistic conflict retry, account-specific pending changes, offline recovery and first insert passed.');
