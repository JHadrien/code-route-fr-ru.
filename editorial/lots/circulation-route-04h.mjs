/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(2,"cr04-quand-verglas","En arrivant au futur giratoire, quel risque particulier le petit panonceau associe-t-il à la chaussée, notamment dans la zone ombragée ?","Какая опасность на дороге, в том числе в затенённой части, указана на маленькой табличке перед приближающимся круговым перекрёстком?",[
 ["Des gravillons sur la trajectoire","Мелкие камни на траектории движения"],
 ["Du verglas, même s’il n’est pas clairement visible sur la photo","Гололедица, даже если на фото её отчётливо не видно"],
 ["Une circulation alternée par feux","Поочерёдное движение по светофору"],
 ["Une chute de pierres depuis le talus","Падение камней с откоса"]
],1,"La mention « VERGLAS » précise le risque sous le triangle de chaussée glissante. La photo ne permet pas de confirmer la présence de glace : il faut anticiper une perte d’adhérence possible avant d’entrer.","Табличка «VERGLAS» предупреждает о гололедице под знаком скользкой дороги. Сам снимок не подтверждает наличие льда: нужно учитывать возможность потери сцепления перед въездом."),
q(2,"cr04-rampe-physique","Quelle différence de profil explique que la branche de droite puisse aider un véhicule à perdre de la vitesse, plutôt que prolonger la route à flanc de montagne ?","Какая разница в профиле объясняет, почему правая ветка помогает машине замедлиться, а не просто продолжает дорогу вдоль горы?",[
 ["La branche de droite grimpe brusquement, tandis que la chaussée à gauche suit la vallée","Правая ветка резко поднимается, а дорога слева продолжается вдоль долины"],
 ["La branche de droite plonge sous la route pendant que celle de gauche monte","Правая ветка уходит вниз под дорогу, а левая поднимается"],
 ["Les deux branches descendent avec la même pente","Обе ветки спускаются с одинаковым уклоном"],
 ["La branche de droite suit un ouvrage horizontal au-dessus de la route","Правая ветка идёт по горизонтальному сооружению над дорогой"]
],0,"La rampe est nettement inclinée vers le haut et se termine face à un dispositif d’arrêt. C’est une voie de détresse réelle photographiée à l’étranger ; ce n’est pas une sortie ordinaire.","Полоса резко поднимается и заканчивается перед устройством для остановки. Это реальная аварийная полоса за рубежом, а не обычный съезд."),
q(2,"cr04-deviation-crue","Si je suis admis sur la chaussée de secours, de quel côté la déviation me fait-elle quitter la voie habituelle ?","Если моему автомобилю разрешено пользоваться резервной дорогой, в какую сторону по объезду нужно съехать с обычной проезжей части?",[
 ["À droite du panneau de fermeture, vers la zone d’eau visible au fond","Вправо от знака закрытия, к видимой вдали воде"],
 ["Tout droit dans la partie basse, entre la barrière et le panneau","Прямо по низкому участку между ограждением и знаком"],
 ["À gauche, vers la chaussée surélevée entre les glissières","Влево, на приподнятую дорогу между ограждениями"],
 ["À gauche, mais en empruntant le chemin en terre devant la barrière","Влево, но по грунтовой дорожке перед ограждением"]
],2,"La flèche « Déviation » et les chevrons pointent vers la gauche. La route habituelle, plus basse, est fermée ; le panneau de largeur limite également l’accès à la voie de secours.","Стрелка «Déviation» и шевроны направлены влево. Обычная дорога ниже перекрыта; на резервной дороге также действует ограничение по ширине."),
q(2,"cr04-expression-spray","Devant moi, quel élément brouille ici l’ensemble du champ de vision, au lieu de ne masquer qu’une partie de la route ?","Что здесь размывает всё поле зрения впереди, а не только закрывает отдельный участок дороги?",[
 ["Un véhicule large cache un côté de la chaussée, mais l’autre est net","Широкая машина закрывает одну сторону дороги, но другая видна чётко"],
 ["Un voile de gouttes et de traînées d’eau au tout premier plan","Пелена капель и водяных потёков на переднем плане"],
 ["Une ombre projetée par le pont conserve les contours de la voiture","Тень от моста сохраняет контуры автомобиля"],
 ["Un contre-jour localisé à gauche, avec le centre net","Засветка только слева, при чётком центре"]
],1,"Les gouttes et les traînées d’eau sont nettes tout devant alors que le véhicule et la route deviennent flous derrière. Cette visibilité dégradée exige de ralentir et de garder davantage de distance.","Капли и потёки воды отчётливы на переднем плане, а машина и дорога за ними размыты. При такой видимости нужно снизить скорость и увеличить дистанцию."),
q(2,"cr04-glissiere-rail","En restant sur la chaussée de droite, dois-je traverser les rails visibles pour passer sous le pont ?","Если держаться правой проезжей части, нужно ли пересекать видимые рельсы, чтобы проехать под мостом?",[
 ["Oui : la chaussée rejoint les rails avant le pont","Да: перед мостом проезжая часть соединяется с путями"],
 ["Non : les rails passent au-dessus du pont, pas dans la partie basse","Нет: рельсы идут по мосту, а не под ним"],
 ["Oui : les rails apparaissent de l’autre côté d’une barrière de passage à niveau","Да: рельсы находятся за шлагбаумом переезда"],
 ["Non : les rails longent la route à gauche, de l’autre côté de la glissière","Нет: пути идут слева вдоль дороги, по другую сторону ограждения"]
],3,"La glissière sépare en continu la chaussée et les rails. Les deux passent sous le pont côte à côte, sans se croiser à l’endroit visible.","Ограждение непрерывно отделяет дорогу от путей. И дорога, и рельсы проходят под мостом рядом, не пересекаясь на видимом участке."),
q(2,"cr04-tunnel-balisage","La sortie n’est pas visible. Quel repère aide à distinguer le bord gauche de la chaussée à l’intérieur de l’ouvrage ?","Выезд не виден. Какой ориентир помогает различить левый край проезжей части внутри сооружения?",[
 ["Une file de points lumineux bas le long de la paroi","Ряд низко расположенных огней вдоль стены"],
 ["Une ligne de feux de voitures venant en face","Ряд фар встречных автомобилей"],
 ["Une double bande jaune peinte au plafond","Двойная жёлтая полоса на потолке"],
 ["Le feu rond en haut d’une lisse fermée","Круглый фонарь у опущенного шлагбаума"]
],0,"Des points lumineux longent le bas de la paroi gauche et s’enfoncent dans l’ouvrage à mesure que la route tourne. Les luminaires du plafond fournissent un autre repère, moins proche du bord.","Низко вдоль левой стены идут огни, продолжающиеся вглубь по мере поворота дороги. Потолочные светильники тоже видны, но не отмечают край проезжей части."),
q(2,"cr04-convoi-debord","Si cette remorque est manœuvrée dans un espace public, pourquoi une marge calculée d’après les roues seules serait-elle insuffisante ?","Если этот прицеп маневрирует в общественном месте, почему недостаточно оставить запас только по положению колёс?",[
 ["Parce que des béquilles latérales entièrement déployées sont visibles des deux côtés","Потому что с обеих сторон видны полностью выдвинутые опоры"],
 ["Parce que la structure de droite se prolonge bien au-delà des essieux","Потому что конструкция справа сильно выступает за оси колёс"],
 ["Parce que les roues ne sont pas au sol","Потому что колёса не касаются земли"],
 ["Parce que la remorque devient plus courte dès que l’on tourne","Потому что при повороте прицеп становится короче"]
],1,"La partie à droite dans le cadre, où se trouvent les caissons et les roues de secours, dépasse nettement le dernier essieu. Dans une manœuvre, il faut aussi surveiller l’enveloppe de ce porte-à-faux.","Часть справа в кадре с коробами и запасными колёсами заметно выступает за последнюю ось. При манёвре нужно учитывать и пространство, которое занимает этот вынос."),
q(2,"cr04-equipements-lateraux","Quels équipements sont indiqués ensemble près du bord droit, avant l’entrée de l’ouvrage ?","Какое оборудование обозначено вместе у правого края перед въездом в сооружение?",[
 ["Une pompe à carburant et un poste de paiement","Заправочная колонка и пункт оплаты"],
 ["Une aire de stationnement et une borne de recharge","Стоянка и зарядная станция"],
 ["Un poste d’appel d’urgence et un extincteur","Телефон экстренной связи и огнетушитель"],
 ["Un ascenseur et un arrêt de bus","Лифт и автобусная остановка"]
],2,"Les deux petits cadres bleus montrent un combiné « S.O.S. » et un extincteur rouge. Ils ne désignent pas une aire de services pour une pause ordinaire.","Два маленьких синих знака показывают телефон «S.O.S.» и красный огнетушитель. Это не зона обслуживания для обычной остановки."),
];
