/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm17-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'7502','Le véhicule de balisage est lui-même endommagé. Quelle partie visiblement touchée puis-je signaler aux secours sans supposer comment l’accident s’est produit ?','Машина дорожной службы сама повреждена. О какой видимой повреждённой части можно сообщить спасателям, не строя догадок о причине аварии?',[
 ['Les portes arrière rayées de rouge et de blanc sont enfoncées','Задние двери с красно-белыми полосами вмяты'],
 ['Seul le pare-brise avant est fendu','Треснуло только переднее стекло'],
 ['La carrosserie est intacte, seul le rétroviseur gauche est cassé','Кузов цел, разбито лишь левое зеркало'],
 ['Seules les roues avant sont endommagées','Повреждены только передние колёса']
],0,'Les panneaux arrière rayés sont nettement pliés. La photo montre les dégâts visibles, mais ne permet pas de reconstituer le choc.','Задние панели с полосами заметно деформированы. На фото видны повреждения, но по нему нельзя восстановить обстоятельства столкновения.'),
q(5,'7503','Je ne vois plus de grandes flammes. Quel détail montre que l’intervention près de la voiture continue néanmoins ?','Большого пламени уже не видно. Какая деталь показывает, что работа спасателей возле автомобиля ещё продолжается?',[
 ['Le toit est intact et les vitres toutes fermées','Крыша цела, все окна закрыты'],
 ['L’intervenant tient encore une lance qui projette un jet','Спасатель всё ещё держит пожарный ствол, из которого идёт струя'],
 ['Une dépanneuse a déjà soulevé la voiture','Эвакуатор уже поднял автомобиль'],
 ['Des piétons traversent devant l’épave sans être arrêtés','Пешеходы беспрепятственно проходят перед сгоревшей машиной']
],1,'Le jet blanc sort de la lance tenue par le pompier. Même sans grandes flammes visibles, je ne considère pas l’intervention comme terminée et je laisse la zone dégagée.','Из пожарного ствола в руках пожарного идёт белая струя. Даже без большого пламени я не считаю работу завершённой и не загромождаю участок.'),
q(5,'7506','Dans ce coffre préparé pour l’hiver, quel emplacement est indiqué pour la trousse de premiers secours ?','Где в этом багажнике, подготовленном к зиме, указано место аптечки первой помощи?',[
 ['Dans le coffret noir des chaînes, à gauche','В чёрном футляре для цепей слева'],
 ['Sous les vêtements pliés au premier plan','Под сложенными вещами на переднем плане'],
 ['Dans le bac transparent avec l’eau et le matériel','В прозрачном контейнере с водой и снаряжением'],
 ['Dans le sac rouge posé à droite','В красной сумке справа']
],2,'La mention « First aid kit » est placée sur le bac transparent au fond. Les chaînes et les vêtements portent d’autres indications.','Надпись «First aid kit» находится на прозрачном контейнере в глубине. Цепи и одежда обозначены другими надписями.'),
q(5,'7507','J’attends les secours à ce carrefour. Quels deux repères visibles puis-je donner si je suis du côté du poteau qui indique Modane ?','Я жду спасателей на этом перекрёстке. Какие два ориентира можно назвать, если я нахожусь у столба с указателем на Модан?',[
 ['La D215B avec MODANE inscrit sous ORELLE','Дорога D215B, надпись MODANE ниже ORELLE'],
 ['La D1006 avec MODANE inscrit sous ORELLE','Дорога D1006, надпись MODANE ниже ORELLE'],
 ['La D215B avec MODANE inscrit au-dessus d’ORELLE','Дорога D215B, надпись MODANE выше ORELLE'],
 ['La D1006 avec MODANE inscrit au-dessus d’ORELLE','Дорога D1006, надпись MODANE выше ORELLE']
],3,'Le cartouche jaune « D1006 » se trouve sur le poteau de droite. Sur le même poteau, « MODANE » se lit au-dessus d’« ORELLE ». Ces indications permettent de décrire le carrefour sans supposer quel itinéraire emprunter.','На правом столбе есть жёлтая табличка «D1006». На этом же столбе надпись «MODANE» находится выше «ORELLE». Это помогает описать перекрёсток, не гадая, по какому пути ехать.'),
];
