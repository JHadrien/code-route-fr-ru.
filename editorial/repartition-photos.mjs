/*
 * Allocation déterministe, indépendante des identifiants historiques.
 * Les clips restent dans leur propre parcours ; aucune photo n'apparaît
 * dans deux séries, deux examens ou dans un examen et une série.
 */
const N=10, SERIES=5, TRAIN=100, EXAM_PER_THEME=12;
export function repartirPhotos(questions){
 const groups=Array.from({length:N},()=>[]),used=new Set();
 for(const q of questions){
  if(typeof q.photo!=='string'||!q.photo||used.has(q.photo))throw Error('Clé photo absente ou répétée');
  if(!Number.isInteger(q.group)||q.group<0||q.group>=N)throw Error('Thème photo invalide : '+q.photo);
  used.add(q.photo);
  groups[q.group].push(q.photo);
 }
 const left=groups.map(ids=>Math.max(0,TRAIN+EXAM_PER_THEME-ids.length));
 if(left.some(Boolean))throw Error('Répartition impossible : '+left.join(', ')+' photos manquantes par thème');
 const columns=[], remainder=[];
 const train=groups.map((ids,g)=>{
  const series=Array.from({length:SERIES},()=>[]);
  // Distribuer les lots éditoriaux entre les séries pour varier les situations.
  // Une photo sur neuf alimente les réserves d'examen, sans emprunt à une série.
  const exam=new Set();
  for(let k=0;k<EXAM_PER_THEME;k++)exam.add(ids[Math.floor((k+.5)*ids.length/EXAM_PER_THEME)]);
  columns[g]=[...exam];
  const practice=ids.filter(id=>!exam.has(id));
  practice.slice(0,TRAIN).forEach((id,i)=>series[i%SERIES].push(id));
  remainder[g]=practice.slice(TRAIN);
  return series;
 });
 const exams=Array.from({length:3},(_,n)=>Array.from({length:40},(_,i)=>{
  const round=Math.floor(i/N),g=(i*3+n)%N;
  return columns[g][n+3*round];
 }));
 const rest=[];
 for(let i=0;remainder.some(ids=>ids.length>i);i++)
  for(const ids of remainder)if(ids[i])rest.push(ids[i]);
 const mixed=[];
 for(let i=0;i+20<=rest.length;i+=20)mixed.push(rest.slice(i,i+20));
 return {train,exams,mixed,reserve:rest.slice(mixed.length*20)};
}
