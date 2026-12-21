/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up1030-evac","À bord, je cherche une autre possibilité d’évacuation si les portes latérales sont inutilisables. Quel dégagement est indiqué ici ?","В салоне я ищу другой путь эвакуации на случай, если боковыми дверями нельзя воспользоваться. Какой выход обозначен здесь?",[
 ["Une section de vitre latérale à briser","Участок бокового стекла, который нужно разбить"],
 ["Une trappe aménagée au plafond","Люк в потолке"],
 ["Un panneau coulissant dans le plancher","Сдвижная панель в полу"],
 ["Un accès par le poste de conduite","Проход через кабину водителя"]
],1,"Les mots « EMERGENCY EXIT » sont écrits sur un panneau à poignée qui se trouve au-dessus des mains courantes, dans le plafond : c’est une trappe d’évacuation.","Надпись «EMERGENCY EXIT» находится на панели с ручкой выше поручней, в потолке: это эвакуационный люк."),
q(8,"up1030-lentille","Si une projection de boue prive l’aide latérale d’image, quelle petite surface extérieure dois-je examiner en premier ?","Если из-за брызг грязи пропало изображение системы бокового обзора, какую небольшую наружную поверхность проверить первой?",[
 ["La bande transparente horizontale au-dessus","Горизонтальную прозрачную полоску сверху"],
 ["L’élément triangulaire au pied de la vitre","Треугольную деталь у основания окна"],
 ["Le disque noir entouré d’un anneau métallique","Круглый чёрный элемент в металлическом ободке"],
 ["La partie peinte de la portière sous le boîtier","Окрашенную часть двери под корпусом"]
],2,"On distingue un petit objectif derrière le disque sombre sous le rétroviseur. S’il est couvert, l’image latérale peut être masquée. Cette aide ne remplace pas l’observation directe.","В тёмном круглом элементе под зеркалом виден объектив. Грязь на нём может закрыть боковой обзор. Камера не заменяет прямое наблюдение."),
q(3,"up1030-equipe","Je suis dans le bus qui apparaît à gauche. Dans quelle zone les déplacements des agents à pied demandent-ils ici une attention immédiate ?","Я в автобусе, который виден слева. Где в этой сцене нужно прежде всего следить за перемещениями рабочих пешком?",[
 ["Autour de l’engin au centre, sur la partie de chaussée balisée","Вокруг машины в центре, на ограждённом участке дороги"],
 ["Derrière les arbres, loin de l’engin","За деревьями, вдали от рабочей машины"],
 ["Le long d’une voie surélevée à gauche","Вдоль приподнятой дороги слева"],
 ["Sur le trottoir au premier plan, en dehors du balisage","На тротуаре на переднем плане, вне ограждения"]
],0,"Plusieurs agents en orange se déplacent de part et d’autre de l’engin central, derrière les barrières temporaires. Cette zone ne doit pas servir de raccourci au véhicule.","Несколько рабочих в оранжевой одежде перемещаются по обе стороны от центральной машины за временными ограждениями. Не следует объезжать через этот участок."),
q(3,"up1030-visibilite","Au crépuscule, si une personne utilise l’aide à la marche photographiée, à quelle hauteur peuvent apparaître les premiers reflets dans mes phares ?","В сумерках пешеход идёт с изображёнными ходунками. На какой высоте в свете фар могут появиться первые отблески?",[
 ["Au milieu des poignées, à hauteur des mains","Между рукоятками, на уровне рук"],
 ["Très bas, sur les rayons des roues","Очень низко, на спицах колёс"],
 ["Sur le haut du sac, à hauteur du torse","В верхней части сумки, на уровне груди"],
 ["À la hauteur du regard sur une tige verticale","На высоте глаз на вертикальной стойке"]
],1,"Les éléments réfléchissants clairs sont posés sur les rayons, près du sol. Un reflet aussi bas peut signaler une personne accompagnée d’une aide à la marche.","Светлые светоотражатели закреплены на спицах у земли. Такой низкий отблеск может указывать на пешехода с ходунками."),
q(3,"up1030-trajectoire","Je me présente derrière le véhicule en manœuvre. Quel élément visible me fait éviter de me faufiler à sa droite ?","Я подъезжаю сзади к маневрирующей машине. Какая видимая деталь подсказывает, что не стоит протискиваться справа?",[
 ["Un feu vert autorise le passage derrière lui","Зелёный сигнал разрешает проехать за ним"],
 ["Un séparateur continu libère une voie de dépassement","Сплошной разделитель освобождает полосу для обгона"],
 ["La longue remorque est en biais et son arrière occupe déjà l’espace à droite","Длинный прицеп стоит под углом, и его задняя часть уже занимает пространство справа"],
 ["L’accotement est entièrement séparé de la chaussée par une bordure haute","Обочина полностью отделена от проезжей части высоким бордюром"]
],2,"La cabine est décalée vers la gauche alors que l’arrière de la longue remorque est vers la droite. L’ensemble a besoin de largeur et peut encore balayer un espace latéral : j’attends la fin de la manœuvre.","Кабина смещена влево, а задняя часть длинного прицепа находится справа. Сцепке нужно место, и задняя часть ещё может сместиться в сторону: жду окончания манёвра."),
q(8,"up1030-deuxniveaux","Avant le départ de ce véhicule, sur quelles surfaces l’arrimage des éléments transportés doit-il être contrôlé ?","На каких поверхностях перед выездом этой машины нужно проверить крепление перевозимых предметов?",[
 ["Sur les deux niveaux du plateau, l’un au-dessus de l’autre","На двух уровнях платформы, один над другим"],
 ["Seulement dans la cabine","Только в кабине"],
 ["Seulement sur une galerie au-dessus du pare-brise","Только на багажнике над лобовым стеклом"],
 ["Dans la remorque, derrière un rideau opaque","В прицепе за непрозрачным тентом"]
],0,"Des barrières métalliques sont visibles en haut et en bas du plateau ouvert, derrière la cabine. Contrôler le niveau inférieur ne suffit pas.","Металлические ограждения видны на обоих уровнях открытой платформы за кабиной. Проверить только нижний уровень недостаточно."),
q(8,"up1030-benne","Avant de rouler avec cet ensemble, dans quelle zone visible mes vérifications ne doivent-elles pas se limiter à la remorque fermée ?","Перед выездом с этой сцепкой что ещё нужно осмотреть, помимо закрытого прицепа?",[
 ["Le dessus du capot, où un bagage est sanglé","Капот, на котором ремнём закреплён багаж"],
 ["Un coffre fixé sur le toit de la cabine","Бокс на крыше кабины"],
 ["Un panier installé sur le flanc de la remorque","Корзину на боку прицепа"],
 ["La benne ouverte derrière la cabine, où l’on distingue des objets","Открытый кузов за кабиной, где видны предметы"]
],3,"Des objets dépassent ou restent visibles dans la benne du véhicule tracteur. Leur maintien doit aussi être vérifié, séparément de ce qui est transporté dans la remorque.","В открытом кузове тягача видны предметы. Их крепление тоже нужно проверить, отдельно от груза в закрытом прицепе."),
q(8,"up1030-valise","Sur la voiture rouge, où faut-il repérer les points d’arrimage si je veux emporter une valise à l’extérieur ?","Где на красной машине нужно искать точки крепления, если я хочу перевезти чемодан снаружи?",[
 ["Sur un plateau sous le pare-chocs arrière","На площадке под задним бампером"],
 ["Sur les barres métalliques montées au-dessus du coffre arrière","На металлических перекладинах над задним багажником"],
 ["Sur des montants de toit au-dessus des sièges","На стойках крыши над сиденьями"],
 ["Sur la calandre devant le pare-brise","На решётке перед лобовым стеклом"]
],1,"Les barres sont fixées sur le dessus du coffre, derrière l’habitacle. La valise ne doit pas simplement être posée sur cette galerie : son arrimage doit être adapté au support.","Перекладины закреплены над задним багажником, за салоном. Нельзя просто положить на них чемодан: его нужно закрепить способом, подходящим для этой багажной решётки.")
];
