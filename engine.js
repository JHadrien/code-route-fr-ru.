export const categories=[
['La circulation routière','Дорожное движение','lights'],['Le conducteur','Водитель','wheel'],['La route','Дорога','road'],['Les autres usagers','Другие участники движения','bike'],['Les notions diverses','Общие правила','document'],['Les premiers secours','Первая помощь','aid'],['Prendre et quitter son véhicule','Посадка в автомобиль и выход из него','door'],['La mécanique et les équipements','Устройство и оборудование автомобиля','tool'],['La sécurité du passager et du véhicule','Безопасность пассажиров и автомобиля','shield'],['L’environnement','Экологичное вождение','leaf']];
export const reviewModes=[
['errors','Révision des erreurs','Работа над ошибками'],['daily','Révision quotidienne','Ежедневное повторение'],['weak','Catégories faibles','Сложные темы'],['spaced','Répétition espacée','Интервальное повторение'],['visual','Questions en images','Вопросы с изображениями'],['video','Questions vidéo','Видеовопросы'],['vocab','Vocabulaire français','Французская лексика'],['advanced','Perfectionnement','Углублённая тренировка']];
export function build(course){
  const groups=categories.map((_,g)=>(course[g]||[]).map(q=>({...q,g,id:String(q.id)})));
  const all=groups.flat(), byId=new Map(all.map(q=>[q.id,q]));
  const complete=groups.map(p=>p.length===20&&p.filter(q=>q.media.type==='video').length===6);
  // Two of the categories contribute two clips each. Across ten categories this gives 12 clips per exam.
  const exams=[0,1,2].map(n=>{
    const columns=groups.map((p,g)=>{
      const video=p.filter(q=>q.media.type==='video'), still=p.filter(q=>q.media.type!=='video');
      const count=(g+2*n)%10<2?2:1;
      return [...Array.from({length:count},(_,j)=>video[(n*2+j)%video.length]),...Array.from({length:4-count},(_,j)=>still[(n*4+j)%still.length])].filter(Boolean);
    });
    return [0,1,2,3].flatMap((j)=>columns.map((col,i)=>columns[(i+n*3+j)%10][j]).filter(Boolean)).map(q=>q.id);
  });
  return {groups,all,byId,complete,exams};
}
export const success=(q,indices)=>indices.length===q.correct.length && q.correct.every(n=>indices.includes(n));
export function metrics(bank,sessions){
  const byId={},finished=new Set(),byGroup=categories.map(()=>({n:0,ok:0})), ordered=Object.values(sessions||{}).sort((a,b)=>a.date-b.date);
  let total=0,ok=0;
  for(const s of ordered){
    if(s.kind==='train'&&s.answers.length===20&&bank.complete[s.group]&&s.ids.every(id=>bank.groups[s.group].some(q=>q.id===id)))finished.add(s.group);
    for(const a of s.answers){
      const q=bank.byId.get(a.id);if(!q)continue;
      const m=byId[a.id]||={seen:0,errors:0,streak:0,translations:0,unaided:0};
      m.seen++;m.errors+=Number(!a.ok);m.streak=a.ok?m.streak+1:0;m.last=s.date;m.translations+=Number(!!a.translated);m.unaided+=Number(a.ok&&!a.translated&&a.frenchOnly);m.lastOk=a.ok;
      m.due=s.date+86400000*[1,2,4,8,16,30][Math.min(5,m.streak)];
      total++;ok+=Number(a.ok);byGroup[q.g].n++;byGroup[q.g].ok+=Number(a.ok);
    }
  }
  return {byId,finished,byGroup,total,ok,ordered};
}
export function review(bank,m,mode,now=Date.now()){
  const rate=g=>{const s=m.byGroup[g];return s.n?s.ok/s.n:1};
  const weak=m.byGroup.map((s,g)=>({s,g})).filter(({s})=>s.n&&s.ok/s.n<.8).sort((a,b)=>rate(a.g)-rate(b.g)).map(x=>x.g);
  const score=q=>{const r=m.byId[q.id];if(!r)return 15;return (r.lastOk?0:80)+(r.due<=now?40:0)+Math.min(8,r.errors)*4+Math.min(6,r.translations)*2-r.streak};
  const today=Math.floor(now/86400000);
  const tie=id=>[...id].reduce((n,c)=>Math.imul(n,33)^c.charCodeAt(0),today)>>>0;
  let p=bank.all.filter(q=>{
    const r=m.byId[q.id];
    if(mode==='errors')return r&&!r.lastOk;
    if(mode==='weak')return weak.includes(q.g);
    if(mode==='spaced')return r&&r.due<=now;
    if(mode==='video')return q.media.type==='video';
    if(mode==='visual')return q.media.type!=='video';
    if(mode==='advanced')return r?.seen;
    return true;
  });
  const order=q=>mode==='vocab'?(m.byId[q.id]?.translations||0)*20-(m.byId[q.id]?.unaided||0)*10+score(q):score(q);
  p.sort((a,b)=>order(b)-order(a)||tie(a.id)-tie(b.id));
  return p.slice(0,20).map(q=>q.id);
}
