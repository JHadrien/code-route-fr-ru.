/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0230-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(7,'5401','Quel élément me signale, sur ce véhicule, que je ne dois pas intervenir sur les connexions électriques de traction ?','Какая деталь на этом автомобиле указывает, что нельзя самостоятельно трогать соединения тяговой электрической системы?',[
 ['Les tuyaux orange correspondent au tuyau du lave-glace','Оранжевые линии относятся к шлангу стеклоомывателя'],
 ['Les câbles orange et les triangles d’avertissement près de leurs connexions','Оранжевые кабели и предупреждающие треугольники у их разъёмов'],
 ['Le bord blanc du capot indique le fusible de la radio','Белый край капота указывает на предохранитель радио'],
 ['Les bras noirs d’essuie-glace isolent une batterie sous la vitre','Чёрные рычаги стеклоочистителей изолируют аккумулятор под стеклом']
],1,'Les câbles orange sont visibles au centre, à proximité de symboles de danger électrique. Ces éléments de haute tension sont réservés au personnel habilité.','В центре видны оранжевые кабели рядом со знаками электрической опасности. С такими высоковольтными элементами работают только допущенные специалисты.'),
q(5,'5402','De quel côté du véhicule de secours faut-il laisser libre l’accès au matériel visible sur ce cliché ?','С какой стороны спасательной машины нужно оставить свободный проход к видимому в кадре оборудованию?',[
 ['Le long du flanc dont les rideaux métalliques sont levés','Вдоль борта, где подняты металлические шторки'],
 ['Uniquement devant le pare-brise de la cabine','Только перед лобовым стеклом кабины'],
 ['Seulement au-dessus du toit, près du gyrophare','Только над крышей у проблескового маяка'],
 ['Sous le pare-chocs à l’arrière du châssis','Под задним бампером']
],0,'Les outils sont rangés sur plusieurs étagères accessibles depuis le flanc ouvert. Le cliché montre le côté dont l’équipe doit pouvoir approcher sans obstacle.','Инструменты лежат на нескольких полках, доступных через открытый борт. В кадре видна сторона, к которой спасателям нужен свободный доступ.'),
q(5,'5404','Quel geste est visible chez le participant en tee-shirt blanc au premier plan ?','Что делает участник в белой футболке на переднем плане?',[
 ['Il appuie sur la poitrine avec les bras verticaux','Он нажимает на грудную клетку вертикально выпрямленными руками'],
 ['Il tient une palette de défibrillation au-dessus du thorax','Он держит электрод дефибриллятора над грудной клеткой'],
 ['Il soulève le mannequin en le prenant sous les épaules','Он поднимает манекен, взяв его под плечи'],
 ['Il approche son visage de la tête du mannequin, une main autour de celle-ci','Он наклоняется к голове манекена, придерживая её рукой']
],3,'Le participant est penché près du visage du mannequin et sa main repose sur la tête. Une photo ne permet pas de confirmer si une insufflation est efficace.','Участник наклонился к лицу манекена, положив руку на его голову. По фото нельзя судить об эффективности искусственного вдоха.'),
q(7,'5405','Je cherche la pression recommandée pour ce véhicule, pas son carburant. Où se trouve le tableau à consulter sur cette photo ?','Мне нужно найти рекомендованное давление для этой машины, а не вид топлива. Где на снимке находится нужная таблица?',[
 ['Sur la face du bouchon rouge','На поверхности красной крышки'],
 ['Sur le support de charnière sans inscription au centre','На креплении петли без надписей посередине'],
 ['Sur l’étiquette supérieure à l’intérieur de la trappe','На верхней наклейке с внутренней стороны лючка'],
 ['Sur l’étiquette inférieure portant le mot DIESEL','На нижней наклейке со словом DIESEL']
],2,'Le tableau de pression est l’étiquette noire du haut à droite, avec des colonnes et un schéma de voiture. Le bouchon rouge et l’étiquette du bas indiquent le carburant.','Таблица давления — верхняя чёрная наклейка справа, со столбцами и схемой автомобиля. Красная крышка и нижняя наклейка относятся к топливу.'),
q(5,'5403','Comment le matériel jaune est-il soutenu sur cette photo de formation ?','Как удерживают жёлтое оборудование на этом учебном фото?',[
 ['Par plusieurs participants répartis autour des côtés et des extrémités','Его удерживают несколько участников с разных сторон и концов'],
 ['Par une seule personne debout au milieu sans autre appui','Его удерживает один человек, стоящий посередине, без другой опоры'],
 ['Par des cordes suspendues au plafond','Его держат верёвки, закреплённые на потолке'],
 ['Uniquement par ses deux roues, qui restent au sol','Оно опирается только на свои два колеса, оставленные на полу']
],0,'On voit notamment une personne à gauche et une à droite qui soutiennent le matériel soulevé, avec d’autres participants autour. La photo montre un exercice encadré.','Слева и справа видны люди, поддерживающие поднятое оборудование; вокруг находятся другие участники. Это учебное упражнение под руководством инструктора.'),
q(7,'5406','Quel constat est possible sur cette ouverture photographiée dans le circuit de refroidissement ?','Что можно установить по фото открытой горловины системы охлаждения?',[
 ['Le liquide est garanti froid parce qu’il est vert','Жидкость точно холодная, потому что она зелёная'],
 ['La pression du circuit est indiquée sur un manomètre visible','Давление в системе показано на видимом манометре'],
 ['Un liquide est visible, sans indication fiable de sa température','Жидкость видна, но её температуру надёжно определить нельзя'],
 ['Il n’y a aucun liquide visible au fond de l’ouverture','На дне горловины жидкость не видна']
],2,'Le liquide vert est visible dans l’ouverture. Sa couleur ne renseigne ni sur la température, ni sur la pression. N’ouvrez pas un circuit de refroidissement chaud.','В горловине видна зелёная жидкость. Цвет не говорит ни о температуре, ни о давлении. Не открывайте горячую систему охлаждения.'),
q(5,'5407','Quel élément complète matériellement le balisage derrière ce véhicule d’intervention ?','Какое устройство физически дополняет ограждение за этой служебной машиной?',[
 ['Un tapis souple déroulé sur toute la chaussée','Мягкое полотно, расстеленное поперёк всей проезжей части'],
 ['Un dispositif épais à structure métallique et panneaux jaunes, fixé au véhicule','Массивное устройство с металлической рамой и жёлтыми панелями, закреплённое на машине'],
 ['Une chaîne tendue entre les cônes, invisible au niveau du sol','Цепь, натянутая между конусами у поверхности дороги'],
 ['Un extincteur rouge simplement posé sur la ligne blanche','Красный огнетушитель на белой линии']
],1,'Le gros équipement jaune encadré de tubes est un atténuateur de choc, utilisé pour protéger la zone. Il est distinct des cônes et des barrières blanches visibles plus loin.','Крупное жёлтое устройство в металлическом каркасе — демпфер для защиты зоны. Оно отличается от конусов и белых ограждений, которые видны дальше.'),
q(7,'5409','Quels éléments visibles distinguent ce radiateur d’une simple grille extérieure ?','Какие видимые детали отличают этот радиатор от обычной внешней решётки?',[
 ['Deux attaches pour les essuie-glaces','Два крепления стеклоочистителей'],
 ['Une plaque portant un numéro d’immatriculation','Табличка с регистрационным номером'],
 ['Deux douilles pour recevoir des ampoules','Два гнезда для ламп'],
 ['Des raccords tubulaires sur les côtés, en plus de la surface à ailettes','Трубчатые патрубки по бокам и поверхность с рёбрами']
],3,'Les raccords rigides visibles sur les côtés servent au passage du liquide, tandis que les ailettes facilitent l’échange de chaleur avec l’air.','Видимые по бокам патрубки служат для циркуляции жидкости, а рёбра облегчают теплообмен с воздухом.')
];
