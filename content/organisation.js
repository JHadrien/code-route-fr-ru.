/* Catalogue and fixed, non-overlapping practice series. */
(function(glob){
 function normalize(s){return s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
 function build(q,groups,filmIds,opts={}){
  const count=groups.length,allIds=new Set(),fr=new Set(),ru=new Set();
  const valid=i=>{
   const r=q[i];return Number.isInteger(i)&&Array.isArray(r)&&r.length===7&&typeof r[0]==='string'&&typeof r[1]==='string'&&Number.isInteger(r[2])&&r[2]>0&&r[2]<16&&[5,6].every(k=>Array.isArray(r[k])&&r[k].length===4&&new Set(r[k].map(normalize)).size===4);
  };
  const clean=groups.map(ids=>ids.filter(i=>{
   if(allIds.has(i)||!valid(i))return false;
   const a=normalize(q[i][0]),b=normalize(q[i][1]);
   if(!a||!b||fr.has(a)||ru.has(b))return false;
   allIds.add(i);fr.add(a);ru.add(b);return true;
  }));
  const films=new Set(filmIds.filter(i=>allIds.has(i)));
  const practicePerTheme=100, examPerTheme=12;
  const trains=[],examColumns=[],trainUsed=new Set(),filmCounts=[0,0,0],reservedAll=clean.every(ids=>ids.length>=practicePerTheme+examPerTheme);
  for(let g=0;g<count;g++){
   const ids=clean[g],film=ids.filter(i=>films.has(i));
   const reserveN=Math.min(examPerTheme,Math.max(0,ids.length-practicePerTheme));
   // Keep roughly half the real clips available in practice, the rest in exams.
   const filmReserve=film.filter((_,i)=>i%2===1||(film.length===1&&i===0)).slice(0,reserveN);
   const nonVideo=ids.filter(i=>!films.has(i) && (g!==0 || !ids.slice(0,20).includes(i)));
   const standalones=nonVideo.filter(i=>!q[i][0].includes('\n')).slice(0,7);
   const scenarios=nonVideo.filter(i=>q[i][0].includes('\n'));
   const staggered=scenarios.filter((_,k)=>k%9===6);
   const reserveOrder=new Set([...filmReserve,...standalones,...staggered,...nonVideo,...ids.filter(i=>!films.has(i))]);
   const examReserve=[...reserveOrder].slice(0,reserveN);
   const reserve=new Set(examReserve);
   const eligible=ids.filter(i=>!reserve.has(i));
   // Keep the published first series intact where possible, then mix question families.
   const fixed=g===0&&eligible.length>=20?eligible.slice(0,20):[];
   const others=eligible.filter(i=>!fixed.includes(i));
   const merged=[...others.filter(i=>films.has(i)),...others.filter(i=>!films.has(i))];
   const slots=Math.min(5-(fixed.length?1:0),Math.floor(merged.length/20));
   const sets=Array.from({length:slots},()=>[]);
   for(let j=0;j<slots*20;j++)sets[j%slots].push(merged[j]);
   if(fixed.length)sets.unshift(fixed);
   sets.flat().forEach(i=>trainUsed.add(i));
   trains.push(sets);
   const fallback=ids.filter(i=>!reserve.has(i)).slice().reverse();
   const pool=[...examReserve,...fallback].slice(0,examPerTheme), media=pool.filter(i=>films.has(i)), text=pool.filter(i=>!films.has(i));
   const col=Array(examPerTheme);
   for(const id of media){
    const target=[0,1,2].filter(n=>[n,n+3,n+6,n+9].some(x=>col[x]===undefined)).sort((a,b)=>filmCounts[a]-filmCounts[b]||a-b)[0];
    const pos=[target,target+3,target+6,target+9].find(x=>col[x]===undefined);
    col[pos]=id;filmCounts[target]++;
   }
   for(let i=0;i<col.length;i++) if(col[i]===undefined)col[i]=text.shift();
   examColumns.push(col.filter(Number.isInteger));
  }
  // Real videos in separate blocks are rotated between the three papers.
  const exams=Array.from({length:3},(_,n)=>{
   if(examColumns.some(g=>g.length<examPerTheme))return [];
   return Array.from({length:40},(_,i)=>{
    const g=(i*3+n)%count, round=Math.floor(i/count);
    return examColumns[g][n+3*round];
   });
  });
  const assessmentUsed=new Set(exams.flat());
  const rest=[...allIds].filter(i=>!trainUsed.has(i)&&!assessmentUsed.has(i));
  const mixed=[];
  for(let n=0;n+20<=rest.length;n+=20)mixed.push(rest.slice(n,n+20));
  return {train:trains,exams,mixed,allIds:[...allIds],films:[...films],reservedAll};
 }
 glob.PermitOrganisation={build,normalize};
})(typeof window==='undefined'?globalThis:window);
