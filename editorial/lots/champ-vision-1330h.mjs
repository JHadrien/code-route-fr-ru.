const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'champ1330-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(6,'affiche','Avant de prendre le volant de ce véhicule, quel élément amovible visible faudrait-il retirer du champ de vision ?','Перед поездкой на этой машине какой видимый съёмный предмет нужно убрать из поля зрения?',[
['Une affiche posée sur une grande partie du pare-brise','Объявление, закрывающее значительную часть ветрового стекла'],
['Une bâche opaque qui entoure le rétroviseur extérieur','Непрозрачный чехол на наружном зеркале'],
['Un journal étalé contre la vitre latérale avant','Газета на переднем боковом стекле'],
['Un porte-bagages fixé au toit, au-dessus des portes','Багажник на крыше над дверями']
],0,'La grande affiche est placée dans le pare-brise, devant la place du conducteur. La retirer avant de rouler pour retrouver un champ de vision dégagé.','Большое объявление находится на ветровом стекле перед водителем. Перед поездкой его нужно убрать, чтобы оно не закрывало обзор.'),
q(1,'orage','Dans cette vue du rétroviseur, quel élément limite la portion de route que je peux contrôler vers l’arrière ?','Что в отражении зеркала ограничивает участок дороги, который водитель может просмотреть позади машины?',[
['Un véhicule à l’arrêt occupe tout le reflet','Стоящая машина занимает всё отражение'],
['Un mur de brouillard cache entièrement la chaussée','Стена тумана полностью скрывает дорогу'],
['La route réfléchie tourne et disparaît derrière le relief et la végétation','В отражении дорога поворачивает и скрывается за рельефом и растениями'],
['Un coffre ouvert ou une remorque cache l’horizon','Открытый багажник или прицеп закрывает горизонт']
],2,'Le miroir montre une partie de la route, puis le tracé n’est plus visible au-delà de la courbe. Même sans voiture dans la partie visible, je n’en déduis pas que toute la route derrière est libre.','В зеркале виден только отрезок дороги, дальше за поворотом она скрывается. Отсутствие машин на видимом отрезке не означает, что вся дорога позади свободна.'),
q(6,'retro','Au moment de contrôler les alentours, où est visible la petite voiture aux feux blancs, par rapport au cadre noir ?','При проверке обстановки где видна маленькая машина с белыми фарами относительно чёрной рамки?',[
['Au-dessus du cadre, dans la vue directe à travers la vitre','Над рамкой, непосредственно через стекло'],
['Dans le reflet, vers le coin inférieur gauche','В отражении, ближе к нижнему левому углу'],
['À droite du cadre, sur la route directement visible','Справа от рамки, на дороге, видимой напрямую'],
['Elle n’est visible que dans le reflet de la vitre sur la carrosserie','Её видно только в отблеске стекла на кузове']
],1,'La petite voiture est à l’intérieur du miroir, vers son bord inférieur gauche. La chaussée visible à droite du boîtier correspond à un autre champ de vision.','Маленькая машина видна внутри зеркала, ближе к нижнему левому краю. Дорога справа от корпуса зеркала относится к другому полю зрения.'),
q(1,'sunset','Dans cette scène, où est la source de l’éblouissement à distinguer des feux rouges qui règlent le carrefour ?','Где находится источник ослепляющего света, который не нужно путать с красными сигналами на перекрёстке?',[
['Côté gauche, au niveau des feux arrière des véhicules','Слева, на уровне задних фонарей машин'],
['Au milieu et en haut, sur le plus haut fil','Вверху по центру, на самом высоком проводе'],
['Tout en bas, dans le reflet flou sur le revêtement','В самом низу, в размытом отражении на дороге'],
['À droite, très bas sur l’horizon, tandis que les feux rouges sont plus au centre','Справа, низко над горизонтом, а красные сигналы ближе к центру']
],3,'Le disque solaire est bas à droite. Les deux points rouges suspendus au centre, plus difficiles à discerner à travers les gouttes, sont les signaux à surveiller.','Солнечный диск низко справа. Два красных сигнала висят ближе к центру, и из-за капель их труднее различить.')
];
