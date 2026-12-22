import { repartirPhotos } from './repartition-photos.mjs';

// Keep the old numeric IDs intact; new IDs derive from editorial keys, never
// from order. Mastery and errors continue to use whatever ID was recorded.
export function adapterPhotos({questions,media}, filmIds=[]){
 const byId={},illustrations={},groups=Array.from({length:10},()=>[]);
 const convert=key=>'photo:'+(/^[a-zA-Z0-9_-]+$/.test(key)?key:'utf8-'+Buffer.from(key,'utf8').toString('hex'));
 for(const question of questions){
  const key=question.photo,id=convert(key),p=media[key];
  if(!p)throw Error('Illustration absente : '+key);
  if(Object.hasOwn(byId,id))throw Error('Question en double : '+key);
  if(!/^media\/(?:photos|editorial)\/[a-zA-Z0-9/_-]+\.jpe?g$/i.test(p.src)||!p.author||!p.source||!p.licenceUrl)throw Error('Crédit ou fichier incomplet : '+key);
  if(!Array.isArray(question.answers)||question.answers.length!==4||!Number.isInteger(question.correct)||question.correct<0||question.correct>3)throw Error('Format de question invalide : '+key);
  byId[id]=[question.fr,question.ru,1<<question.correct,question.clue,question.clueRu,question.answers.map(a=>a[0]),question.answers.map(a=>a[1])];
  illustrations[id]=p;
  groups[question.group].push(id);
 }
 const series=repartirPhotos(questions);
 const train=series.train.map(group=>group.map(set=>set.map(convert)));
 const exams=series.exams.map(set=>set.map(convert));
 const mixed=series.mixed.map(set=>set.map(convert));
 const films=[...new Set(filmIds)];
 if(films.some(id=>!Number.isInteger(id)||id<0))throw Error('Identifiant historique vidéo invalide');
 const allIds=[...train.flat(2),...exams.flat(),...mixed.flat(),...films];
 const visible=new Set(allIds);
 return {byId,illustrations,groups:groups.map(group=>group.filter(id=>visible.has(id))),standardSets:{train,exams,mixed,allIds,films,reservedAll:true},reserveIds:series.reserve.map(convert)};
}
