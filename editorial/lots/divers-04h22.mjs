function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d04h22-'+photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(7,'gauge','Sur ce manomètre, quelle extrémité de l’aiguille atteint les graduations qui servent à lire la pression ?', 'Какой конец стрелки на этом манометре доходит до делений, по которым читают давление?',[
 ['L’extrémité large en bas à gauche, près de 5','Широкий конец внизу слева, около 5'],['La pointe fine en haut à droite, près de 35','Тонкий конец вверху справа, около 35'],['La vis centrale qui ne touche aucune graduation','Центральный винт, который не касается шкалы'],['Le raccord métallique situé sous le cadran','Металлический штуцер под циферблатом']
],1,'La pointe fine monte vers les graduations près de 35. L’autre extrémité, plus large et plus courte, est le contrepoids : il ne faut pas lire la valeur de ce côté.','Тонкий конец стрелки доходит до делений около 35. Широкий короткий конец — противовес, по нему показание не считывают.'),
];
