/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(0,"cr0130-traversee-ilot","Entre les deux traversées visibles, quel espace offre un point d’attente hors des deux chaussées ?","Где между двумя видимыми переходами можно подождать, не стоя ни на одной проезжей части?",[
 ["Sur un îlot borduré où sont plantés les poteaux de signalisation","На островке с бордюром, где стоят опоры знаков"],
 ["Au milieu des zébras peints à droite de l’image","Посередине штриховой разметки справа в кадре"],
 ["Sur une bande peinte en vert entre les voies","На зелёной полосе между проездами"],
 ["Dans un refuge placé sous le niveau de la chaussée","В укрытии ниже уровня дороги"]
],0,"Les passages à gauche et à droite jouxtent un îlot surélevé avec bordures, galets et panneaux ; c’est le seul point montré qui sépare physiquement les deux chaussées.","Переходы слева и справа примыкают к приподнятому островку с бордюрами, камнями и знаками. Только этот участок физически разделяет обе проезжие части."),
q(0,"cr0130-bus-oppose","Quelle circulation le panneau bleu annonce-t-il dans le sens opposé à la grande flèche peinte sur la chaussée ?","Какой транспорт допускается в направлении, противоположном большой стрелке, нарисованной на дороге, по синему знаку?",[
 ["Toutes les voitures, quelle que soit la voie","Все автомобили на любой полосе"],
 ["Uniquement les cycles, d’après un pictogramme de vélo","Только велосипедисты, согласно значку велосипеда"],
 ["Les bus, représentés sur la flèche vers le bas","Автобусы, изображённые на стрелке вниз"],
 ["Aucune : les deux flèches du panneau vont dans le même sens","Никакой: обе стрелки на знаке направлены одинаково"]
],2,"La flèche vers le bas porte un bus, alors que la flèche de droite indique le sens qui s’éloigne de nous. Avant de traverser, surveillez ces deux sens.","На стрелке вниз изображён автобус, а стрелка справа указывает направление от нас. Перед переходом посмотрите в обе стороны."),
q(2,"cr0130-chantier-tunnels","Quel élément montre que le corridor au milieu du chantier n’est pas une voie de circulation routière ouverte ?","Какая деталь показывает, что коридор посередине стройплощадки не является открытой автомобильной полосой?",[
 ["Des balises qui délimitent deux voies d’autoroute ouvertes","Столбики, разделяющие две открытые полосы автомагистрали"],
 ["Un marquage de sortie vers un parking","Разметка съезда на парковку"],
 ["Un îlot en peinture au centre d’un giratoire","Нарисованный островок в центре кругового перекрёстка"],
 ["Des rails visibles parmi le matériel et les protections du chantier","Рельсы среди оборудования и ограждений стройплощадки"]
],3,"Dans l’axe du chantier, les rails sont encore visibles et entourés de matériaux et de protections ; on ne peut pas se fier aux ouvertures routières à l’arrière pour emprunter cet espace.","В середине стройплощадки видны рельсы, материалы и ограждения. Проёмы для транспорта на заднем плане не означают, что по этому участку можно проехать."),
q(2,"cr0130-galerie-direction","À l’approche du portail dans la falaise, comment se présente la trajectoire avant de pénétrer dans le passage sombre ?","Как меняется траектория перед въездом в тёмный проход в скале?",[
 ["Elle tourne nettement à droite juste à l’entrée","У самого въезда она резко поворачивает направо"],
 ["Elle s’incurve vers la gauche alors que la suite reste masquée","Она изгибается налево, а дальнейший участок остаётся скрытым"],
 ["Elle continue en ligne droite, avec une sortie visible","Она идёт прямо, и выезд виден"],
 ["Elle monte une rampe qui passe au-dessus du portail","Она поднимается по рампе над проёмом"]
],1,"La ligne de séparation et le bord de chaussée infléchissent la trajectoire vers la gauche à l’entrée. La portion suivante reste dans l’ombre et n’est pas visible sur la photo.","Разметка и край проезжей части изгибаются налево у въезда. Дальнейший участок находится в тени и на снимке не виден."),
q(2,"cr0130-viaduc-double","Quels deux messages la signalisation de droite associe-t-elle sur cet ouvrage ?","Какие два сообщения объединены на знаках справа на этом сооружении?",[
 ["Attention aux travaux et rappel d’une limitation à 90 km/h","Внимание: работы. Напоминание об ограничении 90 км/ч"],
 ["Attention au vent latéral et rappel d’une interdiction de dépasser","Внимание: боковой ветер. Напоминание о запрете обгона"],
 ["Attention aux effondrements et fin d’une interdiction de dépasser","Внимание: обрушения. Конец запрета обгона"],
 ["Attention à une voie en sens inverse et obligation de serrer à droite","Внимание: встречная полоса. Обязанность держаться правее"]
],1,"La manche à air dans le triangle avertit d’un vent latéral. Le rond à bord rouge avec deux voitures côte à côte annonce une interdiction de dépasser ; le panonceau indique qu’elle est rappelée ici.","Ветроуказатель в треугольнике предупреждает о боковом ветре. Круглый знак с красной каймой и двумя автомобилями означает запрет обгона; табличка сообщает, что этот запрет здесь повторяется."),
q(0,"cr0130-frejus-deux","Quels usagers sont visés par les deux symboles de la colonne de droite sur le grand panneau ?","Каких участников движения касаются два символа в правом столбце большого знака?",[
 ["Les cyclistes et les conducteurs de cars","Велосипедистов и водителей автобусов"],
 ["Les cyclistes et les conducteurs de camions","Велосипедистов и водителей грузовиков"],
 ["Les conducteurs de motos et les piétons","Мотоциклистов и пешеходов"],
 ["Les piétons et les conducteurs de camions","Пешеходов и водителей грузовиков"]
],2,"La colonne de droite comporte une moto en haut et une personne à pied en bas, toutes deux dans des cercles d’interdiction. Cette photo d’archive n’indique pas les conditions actuelles du tunnel.","Справа сверху изображён мотоцикл, а снизу — пешеход. Оба символа стоят в запрещающих кругах. Архивное фото не сообщает текущие условия проезда через тоннель."),
q(2,"cr0130-accotement-hachures","Sur laquelle des deux chaussées distingue-t-on les petites marques blanches obliques accolées au bord extérieur ?","На какой из двух проезжих частей видны короткие косые белые штрихи вдоль внешнего края?",[
 ["Seulement sur la chaussée de gauche dans l’image","Только на левой проезжей части в кадре"],
 ["Seulement sur la chaussée de droite dans l’image","Только на правой проезжей части в кадре"],
 ["Sur les deux, au même niveau","На обеих, на одном уровне"],
 ["Uniquement le long de la séparation centrale","Только вдоль центрального разделителя"]
],0,"Les petites marques obliques suivent le bord extérieur de la chaussée de gauche au premier plan. La glissière centrale est bordée de lignes longitudinales, pas de ces petites marques obliques.","Короткие косые штрихи идут вдоль внешнего края левой проезжей части на переднем плане. У центрального ограждения идут продольные линии, а не косые штрихи."),
q(0,"cr0130-gare-derogation","La barrière est relevée. À quels véhicules le panonceau placé sous le disque rouge accorde-t-il néanmoins une exception ?","Шлагбаум поднят. Для каких транспортных средств табличка под красным знаком делает исключение?",[
 ["Aux véhicules individuels et aux deux-roues motorisés","Для личных машин и моторизованных двухколёсных транспортных средств"],
 ["Aux véhicules de livraison et d’entretien","Для машин доставки и обслуживания"],
 ["Aux seuls autocars, sans autre catégorie","Только для междугородних автобусов, без других исключений"],
 ["Aux bus et aux taxis","Для автобусов и такси"]
],3,"La mention « Sauf bus et taxis » précise l’exception au sens interdit. La position de la barrière n’autorise pas à elle seule une voiture particulière à entrer.","Надпись «Кроме автобусов и такси» уточняет исключение из запрета въезда. Поднятый шлагбаум сам по себе не разрешает въезд обычной личной машине."),
q(0,"cr0130-piste-interdite","Je roule à vélo. Puis-je continuer sur le chemin photographié en me fiant au panneau à l’entrée ?","Я еду на велосипеде. Можно ли продолжить по дорожке на фото, если ориентироваться по знаку у входа?",[
 ["Oui, c’est une voie réservée aux cycles","Да, дорожка предназначена для велосипедистов"],
 ["Non, le panneau interdit l’accès aux cycles","Нет, знак запрещает въезд велосипедистам"],
 ["Oui, c’est un itinéraire conseillé aux cycles dans les deux sens","Да, это рекомендованный велосипедный маршрут в обоих направлениях"],
 ["Oui, le panneau interdit seulement l’arrêt des voitures","Да, знак запрещает только остановку автомобилей"]
],1,"Le vélo noir figure dans un cercle blanc bordé de rouge : accès interdit aux cycles. Un disque bleu portant un vélo indiquerait au contraire un aménagement réservé.","Чёрный велосипед изображён в белом круге с красной каймой: въезд велосипедистам запрещён. Синий круг с велосипедом, напротив, обозначал бы выделенную для них дорожку."),
];
