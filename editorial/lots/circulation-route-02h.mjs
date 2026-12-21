/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(2,"cr02-fin-separation","J’arrive par la chaussée de droite. Quel changement de configuration le triangle de droite annonce-t-il ?","Я подъезжаю по правой проезжей части. Какое изменение организации движения показывает треугольный знак справа?",[
 ["La circulation devient alternée avec des feux","Движение станет поочерёдным, со светофором"],
 ["La chaussée à venir reçoit des véhicules dans les deux sens","На следующей проезжей части движение будет двусторонним"],
 ["La route va être fermée dans les deux sens","Дорогу закроют в обоих направлениях"],
 ["Deux voies supplémentaires apparaissent dans mon sens","В моём направлении появятся ещё две полосы"]
],1,"Les deux flèches noires pointent en sens opposés : il faut anticiper des véhicules en sens inverse sur la chaussée annoncée, au-delà de l’aménagement actuel.","Чёрные стрелки направлены в противоположные стороны. На следующем участке нужно ожидать встречный транспорт."),
q(2,"cr02-eclairage-village","Je repasse ici de nuit. Quelle information donnée sous le nom du village doit changer mon anticipation de la visibilité ?","Я снова еду здесь ночью. Какая информация под названием деревни влияет на то, какой видимости ожидать?",[
 ["Les lampadaires passent en plein éclairage à partir de la tombée de la nuit","С наступлением темноты фонари включают на полную мощность"],
 ["Un tunnel éclairé commence au panneau","Сразу за знаком начинается освещённый тоннель"],
 ["Un chantier est éclairé sur toute la chaussée la nuit","Ночью стройплощадка освещена по всей ширине дороги"],
 ["L’éclairage public peut être éteint une partie de la nuit","Часть ночи уличное освещение может быть выключено"]
],3,"La plaque annonce une extinction de l’éclairage public en milieu de nuit. Ne comptez pas sur les lampadaires pour repérer les piétons ou les obstacles.","На табличке сказано, что в середине ночи уличное освещение выключают. Не рассчитывайте на фонари, чтобы заметить пешеходов и препятствия."),
q(0,"cr02-ab1-droite","Si aucune autre consigne ne s’applique, que signifie le grand triangle pour la prochaine intersection ?","Если других указаний нет, что означает большой треугольный знак для следующего перекрёстка?",[
 ["Je dois céder le passage aux usagers arrivant par la droite","Нужно уступить дорогу тем, кто подъезжает справа"],
 ["Je suis prioritaire sur les deux routes latérales","У меня преимущество перед транспортом с обеих боковых дорог"],
 ["Je dois marquer l’arrêt même si personne n’arrive","Нужно полностью остановиться, даже если никто не едет"],
 ["Les feux donnent une priorité au tramway","Светофоры дают преимущество трамваю"]
],0,"La croix noire en X signale une intersection où il faut appliquer la priorité à droite. Ce n’est ni le losange d’une route prioritaire, ni un panneau STOP.","Чёрный косой крест предупреждает о перекрёстке, на котором надо уступить тем, кто справа. Это не ромб главной дороги и не знак STOP."),
q(0,"cr02-choix-double","Au prochain carrefour, quelles directions restent possibles d’après le panneau bleu ?","Какие направления разрешены на следующем перекрёстке по синему знаку?",[
 ["À droite seulement","Только направо"],
 ["Tout droit ou à gauche","Прямо или налево"],
 ["Tout droit ou à droite","Прямо или направо"],
 ["À droite ou à gauche, sans pouvoir continuer tout droit","Направо или налево, но не прямо"]
],2,"La flèche blanche se partage entre une branche verticale et une branche vers la droite. Le disque bleu impose de choisir l’une de ces directions.","Белая стрелка разветвляется на направление прямо и направо. Синий круг предписывает выбрать одно из них."),
q(0,"cr02-voie-cycle-chantier","En arrivant à vélo, quel type d’aménagement le carré bleu me signale-t-il, indépendamment du panneau de travaux ?","Я подъезжаю на велосипеде. Какое обозначение показывает синий квадрат, независимо от знака дорожных работ?",[
 ["Un aménagement cyclable conseillé","Рекомендованную велосипедную полосу или дорожку"],
 ["Une interdiction générale de circuler à vélo","Запрет движения на велосипеде"],
 ["La fin de l’aménagement cyclable","Конец велосипедной полосы или дорожки"],
 ["Un aménagement cyclable obligatoire signalé par un disque bleu","Обязательную велосипедную полосу или дорожку, обозначенную синим кругом"]
],0,"Le vélo blanc figure dans un carré bleu non barré : il signale un aménagement conseillé. Un panneau bleu rond portant le vélo donnerait une obligation.","Белый велосипед изображён на неперечёркнутом синем квадрате: это рекомендуемая полоса или дорожка. Синий круг с велосипедом обозначал бы обязанность её использовать."),
q(2,"cr02-jaune-corridor","Sur cette portion en travaux, de quel côté la trajectoire aménagée se décale-t-elle pour éviter le balisage à chevrons ?","В какую сторону смещается временная траектория на участке работ, чтобы объехать ограждение со стрелками?",[
 ["Vers la droite, sur le trottoir derrière les panneaux","Вправо, на тротуар за знаками"],
 ["Tout droit, entre les deux panneaux à chevrons","Прямо, между двумя щитами со стрелками"],
 ["À gauche des chevrons, le long du marquage jaune","Влево от щитов, вдоль жёлтой разметки"],
 ["Vers la droite, derrière le grillage de chantier","Вправо, за строительное ограждение"]
],2,"La ligne jaune de droite forme un coude vers la gauche avant les chevrons, qui pointent aussi vers la gauche. Ne suivez pas l’ancienne trajectoire comme si le chantier n’existait pas.","Правая жёлтая линия изгибается влево перед щитами, стрелки на них тоже направлены влево. Не продолжайте по прежней траектории, как будто работ нет."),
q(2,"cr02-pont-mobile","À quel type d’ouvrage le triangle du haut fait-il référence ?","О каком сооружении предупреждает верхний треугольный знак?",[
 ["Un pont mobile, dont une partie peut se relever","Разводной мост, часть которого может подниматься"],
 ["Un pont fixe avec une limitation de hauteur","Неподвижный мост с ограничением высоты проезда"],
 ["Un passage à niveau avec des rails et un train","Железнодорожный переезд с рельсами и поездом"],
 ["Un tunnel où il faut allumer les phares","Тоннель, где нужно включить фары"]
],0,"L’image du haut représente un tablier relevé au-dessus de l’eau. La croix du panneau inférieur concerne une intersection, pas le pont.","На верхнем знаке показана поднятая часть моста над водой. Нижний знак с крестом относится к перекрёстку, а не к мосту."),
q(0,"cr02-bretelle-fermee","Je cherche Mâcon. Quel est l’état de l’accès indiqué par la flèche de gauche sur la photo ?","Я еду в Макон. Каково состояние въезда, на который направляет указатель слева на фото?",[
 ["L’accès est ouvert dans les deux sens, sans obstacle","Въезд открыт в обоих направлениях, препятствий нет"],
 ["L’accès est ouvert avec un passage alterné par feux","Проезд открыт, движение поочерёдно регулируется светофором"],
 ["Seule la sortie de Mâcon est barrée ; l’accès vers Mâcon est libre","Закрыт только выезд из Макона; въезд в сторону Макона свободен"],
 ["Cette bretelle est barrée dans le sens où j’arrive","Этот съезд перекрыт в направлении, в котором я подъезжаю"]
],3,"Les blocs et le panneau « sens interdit » coupent l’accès, même si les panneaux bleus indiquent encore cette direction. Il faut suivre l’itinéraire disponible, sans contourner le barrage.","Блоки и знак «Въезд запрещён» перекрывают въезд, хотя синие указатели всё ещё показывают это направление. Нужно искать действующий маршрут, не объезжая ограждение."),
q(2,"cr02-borne-mobile","Quel obstacle susceptible de se déplacer le triangle annonce-t-il dans cet accès ?","О каком препятствии, которое может менять положение, предупреждает треугольный знак у этого въезда?",[
 ["Une lisse qui pivote à l’horizontale vers le trottoir","Планка, поворачивающаяся горизонтально к тротуару"],
 ["Une borne qui monte et descend dans le sol","Столбик, который поднимается из земли и опускается обратно"],
 ["Une porte de garage qui coulisse latéralement","Ворота, которые сдвигаются вбок"],
 ["Une chaussée qui se déplace avec le tablier d’un pont","Дорога, которая поднимается вместе с разводным мостом"]
],1,"Les deux petites flèches verticales encadrent une borne, et le texte précise qu’elle est escamotable. Il faut tenir compte de cette borne même si elle n’est pas levée au moment où on arrive.","Две вертикальные стрелки показаны по сторонам столбика; надпись указывает, что он выдвижной. Его нужно учитывать, даже если на момент подъезда он опущен."),
q(2,"cr02-debris-apres-orage","Au-delà de la barrière, quel indice visible montre une dégradation récente plutôt qu’un simple revêtement de terre ?","Какая видимая деталь за шлагбаумом указывает на недавнее повреждение, а не просто на грунтовое покрытие?",[
 ["Un tronc brisé et des branches répandues aux abords du passage","Сломанный ствол и разбросанные у проезда ветки"],
 ["Une série régulière de pavés alignés comme un marquage","Ровный ряд камней, напоминающий разметку"],
 ["Un affaissement du pont dans un cours d’eau","Провал моста в реку"],
 ["Des pierres taillées alignées en bordure, sans aucun débris","Ровный ряд обработанных камней без мусора"]
],0,"Le tronc à droite est cassé et des branches et feuilles sont visibles au sol. Le panneau d’usage de l’espace partagé ne garantit pas qu’il soit praticable à cet instant.","Справа виден сломанный ствол, а на земле — ветки и листья. Знак общего пространства не гарантирует, что по нему сейчас можно пройти."),
];
