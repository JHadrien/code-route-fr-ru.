/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up0430-plateforme","Quelle différence de niveau observe-t-on entre la plateforme et le trottoir sur cette image ?","Какой перепад высоты между платформой и тротуаром виден на снимке?",[
 ["La plateforme est déjà à plat sur le sol du trottoir","Платформа уже лежит на уровне тротуара"],
 ["La plateforme est relevée près du plancher du bus et reste au-dessus du trottoir","Платформа поднята почти до пола автобуса и остаётся выше тротуара"],
 ["Le plancher du bus a été descendu sous le niveau du trottoir","Пол автобуса опущен ниже уровня тротуара"],
 ["Le trottoir forme une pente qui rejoint directement le plancher du bus","Тротуар образует пандус прямо до пола автобуса"]
],1,"Les garde-corps sont de chaque côté d’une plateforme horizontale encore au niveau de la porte, avec un vide sous son bord. À cet instant, ce n’est pas une rampe qui descend jusqu’au trottoir.","Поручни стоят по бокам горизонтальной платформы у дверного проёма, и под её краем виден просвет. В этот момент она не образует пандус до тротуара."),
q(8,"up0430-support","Après mise en place de cet équipement, quel élément arrière en partie caché dois-je notamment contrôler avant de circuler ?","После установки этого оборудования какой частично закрытый элемент сзади нужно проверить перед поездкой?",[
 ["La barre de toit, derrière la conduite bleue","Перекладину на крыше за синей стойкой"],
 ["La poignée de la portière latérale droite","Ручку правой боковой двери"],
 ["La plaque située au milieu du hayon, derrière le montant de l’appareil","Номерной знак в центре задней двери, за стойкой устройства"],
 ["Le feu rouge haut, entièrement caché par la plateforme","Верхний красный фонарь, полностью закрытый платформой"]
],2,"Le montant bleu passe devant la zone de la plaque au milieu du hayon. Avant le départ, contrôler que la plaque et les feux restent visibles malgré le porte-charge.","Синяя стойка проходит перед зоной номерного знака в центре задней двери. Перед выездом убедитесь, что крепление не закрывает номер и фонари."),
q(3,"up0430-arc","Devant le monument, entre quels véhicules dois-je chercher l’usager à deux roues le plus visible dans le bas de l’image ?","Между какими машинами перед памятником виден наиболее заметный велосипедист в нижней части снимка?",[
 ["Entre la petite voiture sombre et l’utilitaire clair","Между маленькой тёмной машиной и светлым фургоном"],
 ["Entre les deux voitures tout à gauche, loin du monument","Между двумя машинами далеко слева, вдали от памятника"],
 ["Derrière les potelets, entre deux véhicules garés sur le trottoir","За столбиками между двумя машинами на тротуаре"],
 ["À droite du véhicule clair, dans la zone invisible hors du cadre","Справа от светлой машины в невидимой зоне за кадром"]
],0,"Le vélo est visible à proximité immédiate des deux véhicules, dans l’intervalle entre leur silhouette. Chercher aussi les usagers plus étroits entre les véhicules plus imposants.","Велосипед виден совсем рядом с двумя машинами, между их силуэтами. Следите и за менее заметными участниками между крупными транспортными средствами."),
q(3,"up0430-elysee","En regardant la zone de traversée au-delà des pavés du premier plan, de quel côté de l’autocar blanc faut-il repérer des vélos ?","Глядя на зону перехода за брусчаткой на переднем плане, по какую сторону белого автобуса нужно искать велосипедистов?",[
 ["Seulement à gauche, près de la zone éclairée du trottoir","Только слева у освещённого участка тротуара"],
 ["Seulement à droite, près de la grande statue","Только справа у большой статуи"],
 ["Des deux côtés de l’autocar blanc","С обеих сторон белого автобуса"],
 ["Nulle part : on ne distingue que les voitures","Нигде: видны только автомобили"]
],2,"On distingue un vélo à gauche, sous les arbres, et d’autres usagers à vélo du côté de la statue de droite. Le contraste entre ombre et lumière rend la recherche des petits éléments importante.","Велосипед виден слева под деревьями, а другие велосипедисты — справа со стороны статуи. При переходе между яркими и теневыми участками особенно важно искать менее заметных участников."),
q(3,"up0430-rivoli","Depuis le trottoir au pied de la grille, quel flux dois-je regarder avant même d’atteindre la voie où se trouve l’utilitaire noir ?","Какой поток нужно проверить с тротуара у ограды ещё до выхода на полосу, где виден чёрный фургон?",[
 ["Les voitures qui circulent juste au bord de la grille","Автомобили, которые едут прямо у ограды"],
 ["Les cyclistes qui circulent le long du trottoir, de ce côté du séparateur bas","Велосипедистов вдоль тротуара с этой стороны низкого разделителя"],
 ["Le tramway qui suit les rails près de l’immeuble","Трамвай, идущий по рельсам у здания"],
 ["Les véhicules garés derrière la grille du parc","Машины, припаркованные за оградой парка"]
],1,"Les cyclistes au premier plan circulent immédiatement à côté du trottoir de droite. Le séparateur bas et l’utilitaire sont plus loin : ne pas se concentrer uniquement sur les voitures.","Велосипедисты на переднем плане движутся прямо у правого тротуара. Низкий разделитель и фургон находятся дальше: не обращайте внимание только на машины."),
q(3,"up0430-mobilite","Quel mouvement possible faut-il anticiper au fond du passage, distinct des aides à la mobilité garées contre le mur ?","Какое возможное движение нужно предвидеть в конце прохода, помимо стоящих у стены средств передвижения?",[
 ["Un engin de mobilité occupé débouchant de l’ouverture au fond","Выезд из проёма человека на устройстве для передвижения"],
 ["Une voiture en marche arrière derrière les sièges au premier plan","Движение автомобиля задним ходом за сиденьями на переднем плане"],
 ["Un vélo suspendu qui descend du plafond","Спуск велосипеда, подвешенного к потолку"],
 ["Un fauteuil vide qui arrive par le haut d’un escalier","Появление пустого кресла сверху лестницы"]
],0,"Au fond, une personne est déjà assise sur un engin de mobilité engagé à l’ouverture. Garder libre la place nécessaire pour qu’elle passe, au lieu de traiter tout le matériel comme immobile.","В глубине человек уже сидит на устройстве для передвижения у выхода в проход. Оставьте место для проезда и не считайте всё оборудование неподвижным."),
q(8,"up0430-signalbas","Où est fixé le repère rouge le plus visible sur l’appareil vu de l’arrière ?","Где на устройстве закреплён самый заметный красный знак, если смотреть сзади?",[
 ["Sur le dossier, au-dessus du bloc qui porte la plaque","На спинке над блоком с номером"],
 ["Sur la roulette la plus basse, au ras du sol","На самом нижнем колёсике у покрытия"],
 ["Dans la partie blanche du phare gauche","В белой части левого фонаря"],
 ["Au milieu du guidon, derrière le compteur","Посередине руля за прибором"]
],0,"Le grand repère rouge est fixé haut sur le dossier et se distingue des blocs optiques et de la plaque situés en dessous. C’est le montage de l’appareil en photo, pas une prescription pour tous les véhicules.","Большой красный знак расположен высоко на спинке отдельно от фонарей и номера ниже. Снимок показывает оборудование этой машины, а не требования для всех транспортных средств."),
q(8,"up0430-cycles","Sur les deux cycles vus de dos, où peut-on repérer les petites pièces rouges qui aident à signaler leur arrière ?","Где на обоих велосипедах, показанных сзади, видны небольшие красные детали, помогающие обозначить заднюю часть?",[
 ["Sur la jante avant, à hauteur des pédales","На переднем ободе на высоте педалей"],
 ["Tout en haut au milieu du guidon","Вверху посередине руля"],
 ["Sur la partie arrière, vers le haut de chaque roue arrière","Сзади около верхней части каждого заднего колеса"],
 ["Sur la capuche des cyclistes, au-dessus du col","На капюшонах велосипедистов над воротниками"]
],2,"On distingue des éléments rouges à l’arrière des deux vélos, près du haut des roues arrière. La photo ne permet pas de confirmer si un feu est allumé.","Красные детали заметны сзади, около верхней части обоих задних колёс. По фотографии нельзя подтвердить, что фонарь включён."),
q(3,"up0430-ouvriers","Depuis le premier plan, sur quel côté vois-je plusieurs personnes travailler juste à côté d’un grand véhicule de chantier ?","С какой стороны от переднего плана видны несколько работников прямо рядом с большой строительной машиной?",[
 ["Tout en haut à gauche, derrière les façades et hors de la zone creusée","Вверху слева за фасадами, вне котлована"],
 ["À droite du chantier, près de la partie surélevée à côté du véhicule jaune et blanc","Справа на стройплощадке, на приподнятой части возле жёлто-белой машины"],
 ["Dans la cabine de la petite machine verte à gauche, toutes ensemble","Все вместе в кабине маленькой зелёной машины слева"],
 ["Sous le pont au fond, sur une chaussée ouverte à la circulation","Под сооружением вдали, на дороге, открытой движению"]
],1,"Plusieurs travailleurs équipés sont visibles sur la partie de droite au pied du véhicule. Les personnes et les engins partagent une zone active : rester à l’écart du chantier plutôt que d’y chercher un raccourci.","Несколько работников видны справа у машины. Люди и техника находятся в одной рабочей зоне: держитесь подальше от стройплощадки и не ищите через неё короткий путь."),
];
