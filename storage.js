import {db} from './config.js';

const empty = () => ({ sessions: {}, drafts: {}, preferences: {} });
const key = id => 'permis-v2-pending:' + id;
const ephemeral = new Map();
function readPending(id) {
  try { return JSON.parse(localStorage.getItem(key(id)) || '{}'); } catch { return ephemeral.get(id) || {}; }
}
function writePending(id, operations) {
  ephemeral.set(id, operations);
  try { localStorage.setItem(key(id), JSON.stringify(operations)); } catch { /* The in-memory queue is retried during this session. */ }
}
function combine(state, ops) {
  const next = structuredClone(state || empty());
  for (const {bucket,id,value,at} of Object.values(ops).sort((a,b)=>a.at-b.at)) {
    next[bucket] ||= {};
    if ((next[bucket][id]?.at || 0) <= at) next[bucket][id] = {...value,at};
  }
  return next;
}
export async function connect(account, onStatus) {
  const uid=account.id;
  const read = async () => {
    const {data,error}=await db.from('progress').select('state').eq('user_id',uid).maybeSingle();
    if(error) throw error;
    return data;
  };
  const initial=await read();
  let active=true, running=null;
  const api={
    legacy:initial?.state || {},
    state:combine(initial?.state?.courseV2,readPending(uid)),
    record(bucket,id,value) {
      if(!active)return;
      const at=Math.max(Date.now(),(api.state[bucket]?.[id]?.at||0)+1);
      const op={bucket,id,value,at}, queue=readPending(uid);
      queue[bucket+'/'+id]=op;
      writePending(uid,queue);
      api.state=combine(api.state,{op});
      api.flush();
    },
    close(){active=false},
    flush(){
      if(!active || running)return running;
      running=(async()=>{
        for(let retry=0;active && retry<8;retry++){
          const pending=readPending(uid);
          if(!Object.keys(pending).length){onStatus('');return}
          const row=await read();
          if(!active)return;
          const original=row?.state || {}, previous=original.courseV2;
          const merged=combine(previous,pending);
          merged.revision=crypto.randomUUID();
          const state={...original,courseV2:merged};
          let result;
          if(row){
            let update=db.from('progress').update({state}).eq('user_id',uid);
            const field='state->courseV2->>revision';
            update=previous?.revision?update.eq(field,previous.revision):update.is(field,null);
            result=await update.select('user_id');
            if(!result.error && !result.data?.length)continue;
          }else{
            result=await db.from('progress').insert({user_id:uid,state}).select('user_id');
            if(result.error?.code==='23505')continue;
          }
          if(result.error)throw result.error;
          const remaining=readPending(uid);
          for(const [k,v] of Object.entries(pending))if(remaining[k]?.at===v.at)delete remaining[k];
          writePending(uid,remaining);
          if(active)api.state=combine(merged,remaining);
        }
        if(active)onStatus(Object.keys(readPending(uid)).length?'pending':'');
      })().catch(()=>{if(active)onStatus('pending')}).finally(()=>{running=null});
      return running;
    }
  };
  api.flush();
  return api;
}
