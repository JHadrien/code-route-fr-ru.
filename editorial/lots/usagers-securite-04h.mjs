/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up04-livraison","En longeant cette scène, où faut-il éviter de passer parce qu’un engin peut manœuvrer avec sa charge ?","Где не следует проезжать рядом с этой сценой, потому что машина может маневрировать с грузом?",[
 ["Dans l’espace entre l’engin orange et l’arrière ouvert du camion","Между оранжевой машиной и открытой задней частью грузовика"],
 ["Derrière les vitrines de l’immeuble, à hauteur des fenêtres","За витринами здания на уровне окон"],
 ["Seulement le long de la cabine du camion à l’extrémité gauche, loin du chargement visible","Только у кабины грузовика слева, вдали от видимого груза"],
 ["Dans la zone à gauche de l’image, derrière le véhicule en sens opposé","Слева за транспортом на встречной стороне"]
],0,"L’engin orange porte une palette près du camion ouvert et d’autres palettes occupent le bord. Éviter la zone de manutention ; évaluer le passage et laisser une marge avant de la contourner.","Оранжевая машина держит палету возле открытого кузова, а другие палеты стоят у края. Не заезжайте в зону погрузки; прежде чем объехать её, убедитесь в достаточном пространстве."),
q(3,"up04-toupie","De quel côté de la grande cuve la visibilité sur le reste de l’engin est-elle interrompue par une séparation fixe ?","С какой стороны от большой ёмкости неподвижное ограждение закрывает обзор остальной части машины?",[
 ["À gauche de l’image, derrière le pare-brise de la cabine","Слева за ветровым стеклом кабины"],
 ["Sous la chaussée, à travers un muret blanc","Под дорогой, за белой стенкой"],
 ["À droite de l’image, derrière la palissade verte et grise","Справа за зелёно-серым забором"],
 ["Au-dessus de la cuve, derrière le bras de la grue","Над ёмкостью за стрелой крана"]
],2,"La palissade de droite cache la partie arrière du camion à l’entrée du chantier. Je ne suppose ni que l’arrière est dégagé ni que le véhicule a terminé sa manœuvre.","Правое ограждение у въезда на стройку скрывает заднюю часть грузовика. Нельзя считать, что сзади свободно или что машина закончила манёвр."),
q(3,"up04-kayak","En restant derrière cet usager dans un virage, quel élément faut-il surveiller parce qu’il ne suit pas exactement la trace des roues du vélo ?","Следуя за этим участником на повороте, за каким элементом нужно следить, потому что он движется не точно по следу велосипедных колёс?",[
 ["Le long objet jaune porté par un train roulant séparé","За длинным жёлтым грузом на отдельной колёсной опоре"],
 ["Le guidon, placé à la même hauteur que la roue avant","За рулём, расположенным на высоте переднего колеса"],
 ["La gourde fixée à l’intérieur du cadre","За бутылкой, закреплённой внутри рамы"],
 ["La selle seule, située tout en haut du cadre","Только за седлом в верхней части рамы"]
],0,"Le chargement jaune se prolonge bien derrière le vélo, sur des roues séparées. Dans un changement de direction, surveiller sa trajectoire propre et garder une marge.","Жёлтый груз тянется далеко за велосипед и опирается на отдельные колёса. На повороте учитывайте его собственную траекторию и оставляйте запас."),
q(8,"up04-liaison","Sur cet attelage de cycle, quelle liaison distincte du bras métallique est visible au niveau du vélo ?","Какой отдельный от металлического дышла элемент крепления виден возле велосипеда?",[
 ["Un deuxième tube droit qui monte jusqu’à la selle","Вторая прямая труба, поднимающаяся к седлу"],
 ["Une sangle noire munie d’un crochet, sous l’extrémité du bras","Чёрная лента с крюком под концом дышла"],
 ["Un câble électrique partant du guidon","Электрический провод, идущий от руля"],
 ["Un support vertical reposant sur le sol","Вертикальная опора, стоящая на земле"]
],1,"La sangle et son crochet se distinguent près de l’axe de la roue arrière. Ils constituent un lien supplémentaire, dont le cheminement et la fixation doivent être vérifiés selon la notice de l’attelage.","Лента и её крюк видны возле оси заднего колеса. Это дополнительное крепление: его прокладку и фиксацию нужно сверить с инструкцией к сцепке."),
q(8,"up04-velib","Quel aménagement visible du plateau maintient les vélos debout et séparés ?","Какое видимое устройство на платформе удерживает велосипеды вертикально и раздельно?",[
 ["Un filet vertical tendu au-dessus de tous les paniers","Вертикальная сетка, натянутая над всеми корзинами"],
 ["Une bâche fixée par-dessus les pneus","Брезент, закреплённый поверх шин"],
 ["Des supports individuels au niveau des roues, sur le plateau","Отдельные держатели колёс, установленные на платформе"],
 ["Une rangée de bornes de trottoir qui traverse directement le plateau","Ряд тротуарных тумб, проходящий прямо через платформу"]
],2,"Les roues sont rangées côte à côte dans des supports bas sur le plateau. Cela indique comment les vélos sont disposés, mais la photo ne suffit pas à valider leur fixation complète pour la route.","Колёса стоят рядом в низких держателях на платформе. Снимок показывает размещение велосипедов, но не подтверждает, что они полностью закреплены для поездки."),
q(3,"up04-cyclistes","Où voit-on les deux cyclistes par rapport au camion rouge ?","Где на снимке видны оба велосипедиста относительно красного грузовика?",[
 ["Derrière le camion rouge, sur le trottoir de l’autre côté","За красным грузовиком на противоположном тротуаре"],
 ["Du côté de la prise de vue, près des marquages et des rails","Со стороны съёмки, возле разметки и рельсов"],
 ["Au-dessus du camion, sur une passerelle","Над грузовиком на пешеходном мосту"],
 ["Dans la rue au-delà de sa cabine, à gauche","В дальней части улицы за кабиной слева"]
],1,"Les deux cyclistes se trouvent sur le côté proche, entre l’objectif et le camion ; l’un a déjà atteint la zone des rails. Quand plusieurs modes se croisent, ne se fier ni au seul véhicule imposant ni au premier cycliste aperçu.","Оба велосипедиста находятся с ближней стороны, между камерой и грузовиком; один уже доехал до зоны рельсов. Когда пути разных участников пересекаются, следите не только за крупной машиной или первым замеченным велосипедистом."),
q(8,"up04-seuil","D’après ce que montre le seuil, quelle est la position de la plateforme d’aide à l’accès à l’instant photographié ?","В каком положении находится вспомогательная платформа посадки в момент съёмки, судя по порогу?",[
 ["Déployée jusqu’au sol extérieur","Разложена до поверхности снаружи"],
 ["Suspendue verticalement entre la porte et l’extérieur","Подвешена вертикально между дверью и улицей"],
 ["Soulevée au-dessus du seuil à hauteur des sièges","Поднята над порогом на высоту сидений"],
 ["À plat dans le plancher, sans rejoindre le sol en contrebas","Лежит вровень с полом и не доходит до более низкой поверхности снаружи"]
],3,"Le rectangle métallique reste dans le plancher du véhicule et ne franchit pas le dénivelé visible entre le seuil et l’extérieur. L’ouverture de la porte ne prouve donc pas que l’aide est déployée.","Металлическая панель остаётся в полу и не перекрывает заметный перепад высоты между порогом и улицей. Открытая дверь не означает, что платформа разложена."),
q(3,"up04-obstaclebas","Quel obstacle bas faut-il repérer au premier plan si je marche le long de la rue du côté de la prise de vue ?","Какое низкое препятствие нужно заметить на переднем плане, если я иду вдоль улицы со стороны съёмки?",[
 ["Un vélo couché au sol, à côté du sac noir","Лежащий на земле велосипед рядом с чёрной сумкой"],
 ["Deux vélos suspendus contre la vitrine d’en face","Два велосипеда, подвешенных у витрины напротив"],
 ["Une marche qui coupe la route d’un bord à l’autre","Ступень, пересекающая дорогу от края до края"],
 ["Un panneau surélevé au-dessus du passage","Приподнятый знак над проходом"]
],0,"Près du sac noir, un vélo est posé à plat, roues visibles. Le risque de trébucher se trouve au premier plan ; prendre de la marge sans se déporter brusquement sur la chaussée.","Рядом с чёрной сумкой лежит велосипед, видны его колёса. Препятствие находится прямо на переднем плане: обходите его с запасом, не выходя резко на дорогу."),
q(3,"up04-quailivraison","Si le conducteur termine un recul, où le risque de rester coincé apparaît-il sur la photo ?","Где на снимке можно оказаться зажатым, если водитель завершает движение задним ходом?",[
 ["Devant la cabine blanche, à l’extrémité gauche du véhicule","Перед белой кабиной у левого края машины"],
 ["Derrière les barrières du premier plan, loin de l’ensemble","За передним ограждением, вдали от сцепки"],
 ["Au contact de l’arrière de la remorque rouge avec le quai du bâtiment, à droite","Между задней частью красного прицепа и погрузочной платформой здания справа"],
 ["Sur le toit en tôle, au-dessus des portes du bâtiment","На металлической крыше над воротами здания"]
],2,"La remorque rouge est orientée vers le quai, qui se trouve à droite et sans dégagement derrière elle. Ne pas se placer entre le quai et le véhicule pendant une manœuvre.","Красный прицеп обращён задней частью к платформе справа, где позади почти нет пространства. Не стойте между машиной и платформой во время манёвра."),
q(8,"up04-drapeaux","Sur ce chargement volumineux, à quel endroit les fanions augmentent-ils le repérage de la partie qui se trouve le plus loin du cycliste ?","Где флажки помогают заметить наиболее удалённую от велосипедиста часть громоздкого груза?",[
 ["Sur le guidon à côté des mains du cycliste","На руле рядом с руками велосипедиста"],
 ["Derrière le chargement, à l’extrémité arrière de la remorque","За грузом, у заднего края прицепа"],
 ["Au milieu des sangles bleues, face au cycliste","Посередине синих стяжек со стороны велосипедиста"],
 ["Sur le sac porté à dos, juste sous le casque","На рюкзаке велосипедиста под шлемом"]
],1,"Les deux fanions orange sont sur des tiges partant de l’arrière du plateau, derrière le chargement. Ils aident à repérer cet ensemble atypique, sans que la photo permette de juger sa conformité à une réglementation.","Два оранжевых флажка стоят на стойках у задней части платформы, позади груза. Они делают необычную сцепку заметнее; по снимку нельзя судить о соответствии правилам."),
];
