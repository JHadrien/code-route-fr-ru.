/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm1330-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'7002','L’intervention se déroule près de la séparation centrale. Quel indice montre qu’il faut également surveiller le bord gauche de ma propre chaussée ?','Спасатели работают у разделительной полосы. Какой признак показывает, что нужно следить и за левым краем моей проезжей части?',[
 ['Une personne traverse ma voie depuis la droite','Человек пересекает мою полосу справа'],
 ['Un triangle de signalisation est placé de mon côté, près de la glissière','С моей стороны у ограждения стоит предупреждающий треугольник'],
 ['Un véhicule de secours arrive face à moi dans ma voie','Мне навстречу по моей полосе едет машина спасателей'],
 ['Des cônes forment un barrage sur les deux voies devant moi','Конусы полностью перекрывают обе полосы впереди']
],1,'Le triangle rouge est visible près de la limite gauche de ma chaussée, à droite de la glissière sur l’image. Je reste attentif en passant et je ne m’arrête pas pour regarder.','Красный треугольник виден у левого края моей проезжей части, справа от ограждения на снимке. Я проезжаю внимательно и не останавливаюсь поглазеть.'),
q(5,'7010','J’arrive près de cette intervention à l’étranger. Où dois-je attendre que les agents m’indiquent si je peux passer ?','Я подъезжаю к этому месту происшествия за границей. Где следует дождаться, пока сотрудники скажут, можно ли проехать?',[
 ['Au niveau du véhicule clair à droite, derrière le balisage','У светлой машины справа, за ограждением из конусов'],
 ['Entre les deux agents sur la chaussée','Между двумя сотрудниками на проезжей части'],
 ['Avant la rangée de cônes, sans entrer dans la zone fermée','Перед рядом конусов, не въезжая на закрытый участок'],
 ['Après les cônes, derrière le véhicule en face','За конусами, позади стоящей напротив машины']
],2,'Les cônes sont disposés en travers de la route et les agents se trouvent au niveau de cette limite. Je garde la zone d’intervention libre et suis leurs indications.','Конусы стоят поперёк дороги, а сотрудники находятся у этой границы. Я оставляю место происшествия свободным и следую их указаниям.'),
];
