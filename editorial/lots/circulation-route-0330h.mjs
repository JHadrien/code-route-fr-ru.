/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(0,"cr0330-couleur-autoroute","Je compare les deux pictogrammes d’autoroute du grand panneau. Quelle couleur correspond à la signalisation française sur cet exemple ?","Я сравниваю два символа автомагистрали на большом щите. Какой цвет соответствует французской сигнализации на этом примере?",[
 ["Le fond vert, sous le nom de gauche","Зелёный фон под названием слева"],
 ["Le fond bleu, sous le nom de droite","Синий фон под названием справа"],
 ["Le fond rouge, sous le triangle","Красный фон под треугольником"],
 ["Les deux fonds verts, sans distinction","Оба фона зелёные, различий нет"]
],1,"Le pictogramme blanc d’autoroute est sur fond bleu sous « FRANCE ». Sous « SUISSE », le dessin est similaire mais son fond est vert.","Под словом «FRANCE» белый символ автомагистрали находится на синем фоне. Под словом «SUISSE» рисунок похож, но фон зелёный."),
q(0,"cr0330-tunnel-limite","Je conduis un bus autorisé de 3,5 m de haut. Sur cette photo, quel nombre fixe sa vitesse maximale affichée à l’entrée ?","Я за рулём автобуса высотой 3,5 м, которому разрешён въезд. Какое число на фото обозначает максимальную скорость на въезде?",[
 ["3,7 km/h, puisque le chiffre se trouve au-dessus de l’ouverture","3,7 км/ч, поскольку число находится у входа"],
 ["30 km/h, parce que les piétons sont interdits","30 км/ч, потому что пешеходам вход запрещён"],
 ["50 km/h, puisque l’entrée est en agglomération","50 км/ч, поскольку въезд находится в населённом пункте"],
 ["35 km/h, selon le cercle de droite","35 км/ч, согласно круглому знаку справа"]
],3,"Le « 35 » seul dans un cercle bordé de rouge indique la vitesse. « 3,7 m », avec son unité et les pointes, fixe une hauteur et non une vitesse.","Число «35» без единицы в круге с красной каймой обозначает скорость. «3,7 м» вместе с единицей и двумя стрелками обозначает предельную высоту, а не скорость."),
q(0,"cr0330-zone-stop","Je sors du secteur photographié, au volant. Quel enchaînement correspond aux deux signaux sur le même support ?","Я выезжаю с показанного участка на автомобиле. Какую последовательность действий и изменений показывают два знака на одной опоре?",[
 ["Entrée en zone de rencontre et priorité au prochain carrefour","Въезд в зону совместного движения и преимущество на перекрёстке"],
 ["Sortie de zone 30 et simple cédez-le-passage sans arrêt obligatoire","Конец зоны 30 и требование уступить без обязательной остановки"],
 ["Sortie de zone de rencontre et arrêt obligatoire à l’intersection","Выезд из зоны совместного движения и обязательная остановка на перекрёстке"],
 ["Sortie de zone piétonne et simple rappel d’une limitation à 20 km/h","Выезд из пешеходной зоны и напоминание об ограничении 20 км/ч"]
],2,"Le carré bleu avec des usagers et « 20 » est barré : la zone de rencontre prend fin. L’octogone rouge « STOP » impose un arrêt indépendamment de cette sortie de zone.","Синий квадрат с участниками движения и числом «20» перечёркнут: зона совместного движения заканчивается. Красный восьмиугольник STOP требует остановки независимо от конца зоны."),
q(0,"cr0330-stop-deux-points","Quel lien unit le triangle du premier plan et l’octogone rouge visible plus loin ?","Как связаны треугольный знак на переднем плане и красный восьмиугольник дальше?",[
 ["Le premier prévient d’un STOP à 50 m ; l’octogone signale l’endroit de l’arrêt obligatoire","Первый предупреждает о STOP через 50 м; восьмиугольник обозначает место обязательной остановки"],
 ["L’arrêt est obligatoire dès le premier signe ; l’octogone indique sa fin","Остановиться обязательно у первого знака; восьмиугольник отменяет требование"],
 ["Le premier concerne les 50 m qui suivent l’octogone","Первый относится к участку длиной 50 м после восьмиугольника"],
 ["Les deux indiquent des priorités différentes à deux carrefours","Они обозначают разные правила преимущества на двух перекрёстках"]
],0,"Le triangle porte la plaque « STOP 50 m » : il annonce l’arrêt, sans définir son point. L’octogone plus loin correspond au STOP de position.","На табличке под треугольником написано «STOP 50 m»: он предупреждает об остановке, но не отмечает её место. Восьмиугольник дальше — знак STOP на месте остановки."),
q(0,"cr0330-fin-aire","Quel changement de statut signale le panneau carré à gauche de la chaussée ?","Какое изменение режима движения показывает квадратный знак слева от дороги?",[
 ["Un début de voie réservée aux autobus","Начало выделенной полосы для автобусов"],
 ["L’entrée d’une aire piétonne","Начало пешеходной зоны"],
 ["La fin d’une zone de rencontre limitée à 20 km/h","Конец зоны совместного движения с ограничением 20 км/ч"],
 ["La sortie d’une aire piétonne","Конец пешеходной зоны"]
],3,"Le carré bleu porte deux silhouettes de piétons barrées par une diagonale rouge. Il signale la fin de l’aire piétonne : il faut identifier les règles de la voie que l’on rejoint.","На синем квадрате два пешехода перечёркнуты красной полосой. Это конец пешеходной зоны: дальше нужно определить правила следующего участка."),
q(0,"cr0330-prio-terminee","Je viens de franchir le panneau au premier plan. À la prochaine intersection, que puis-je conclure sur la priorité de ma route ?","Я только что проехал знак на переднем плане. Какой вывод о преимуществе моей дороги на следующем перекрёстке можно сделать?",[
 ["Ma route reste prioritaire jusqu’à la fin de l’agglomération","Моя дорога остаётся главной до конца населённого пункта"],
 ["Je suis prioritaire au seul prochain carrefour","У меня преимущество только на ближайшем перекрёстке"],
 ["Le panneau m’impose un arrêt à la prochaine intersection","Знак требует остановиться на ближайшем перекрёстке"],
 ["Le statut prioritaire prend fin ; je dois vérifier la règle du prochain carrefour","Действие знака главной дороги заканчивается; нужно проверить правила на следующем перекрёстке"]
],3,"La diagonale noire barre le losange jaune : fin du caractère prioritaire. Ce panneau n’est ni un STOP ni une indication donnant la règle du prochain carrefour à lui seul.","Чёрная полоса перечёркивает жёлтый ромб: главная дорога заканчивается. Это не STOP и не указание само по себе, кто имеет преимущество на следующем перекрёстке."),
q(0,"cr0330-impasse-ouverte","Je cherche à traverser ce secteur sans demi-tour. Quels modes de déplacement le panneau du haut montre-t-il comme pouvant poursuivre au-delà de l’impasse ?","Я хочу пройти этот участок без разворота. Кому верхний знак показывает возможность продолжить путь за автомобильным тупиком?",[
 ["Les piétons uniquement","Только пешеходам"],
 ["Les cyclistes et les piétons","Велосипедистам и пешеходам"],
 ["Les voitures particulières et les cyclistes","Легковым автомобилям и велосипедистам"],
 ["Tous les véhicules à condition de rouler à 20 km/h","Всем транспортным средствам при скорости 20 км/ч"]
],1,"Les deux petits symboles du carré du haut représentent un vélo et une personne à pied. Le carré du bas indique une zone de rencontre ; il ne rend pas la rue traversante pour les voitures.","Два маленьких символа на верхнем квадрате — велосипед и пешеход. Нижний квадрат обозначает зону совместного движения, но не делает улицу сквозной для автомобилей."),
q(0,"cr0330-m12-gauche-axe","À vélo, si ce feu rouge commande ma traversée du carrefour, dans quelles directions le petit triangle me permet-il de m’engager après avoir cédé le passage ?","Я еду на велосипеде. Если этот красный светофор регулирует мой проезд через перекрёсток, в каких направлениях маленький треугольный знак разрешает ехать после того, как я уступлю дорогу?",[
 ["Seulement à droite","Только направо"],
 ["Seulement à gauche","Только налево"],
 ["Tout droit ou à gauche","Прямо или налево"],
 ["Tout droit ou à droite","Прямо или направо"]
],2,"Sous le vélo, la flèche a une branche vers la gauche et une vers le haut. Ce panonceau assouplit l’arrêt seulement pour les directions indiquées et sous réserve de laisser passer les usagers prioritaires.","Под велосипедом одна ветвь стрелки направлена влево, другая вверх. Знак разрешает проехать на красный только в этих направлениях и при условии, что велосипедист уступит тем, у кого преимущество."),
q(0,"cr0330-bretelle-contresens","J’arrive par le bas de l’image et je voudrais remonter la bretelle courbe. Quels indices visibles montrent que ce serait un contresens ?","Я подъезжаю от нижнего края кадра и хочу подняться по изогнутому съезду. Какие видимые признаки показывают, что я поеду навстречу разрешённому движению?",[
 ["Les panneaux tournés vers moi interdisent l’accès et les flèches au sol viennent dans ma direction","Знаки обращены ко мне и запрещают въезд, а стрелки на покрытии направлены навстречу мне"],
 ["Les panneaux sont de dos et les flèches au sol indiquent une montée dans mon sens","Знаки повёрнуты ко мне тыльной стороной, а стрелки показывают подъём в моём направлении"],
 ["Les panneaux avertissent d’un péage ; aucun sens de circulation n’est peint au sol","Знаки предупреждают о пункте оплаты, а стрелок направления на покрытии нет"],
 ["Les flèches au sol dessinent deux sens opposés de part et d’autre d’une ligne médiane","Стрелки на покрытии показывают два противоположных направления по обе стороны осевой линии"]
],0,"Plusieurs disques à barre blanche font face à quelqu’un qui voudrait remonter la bretelle. Les flèches peintes pointent au contraire vers le bas de l’image, dans le sens autorisé de la sortie.","Несколько знаков «Въезд запрещён» обращены к тому, кто попытался бы подняться по съезду. Нарисованные стрелки направлены к нижнему краю кадра, то есть в разрешённом направлении съезда."),
];
