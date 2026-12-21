/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(0,"cr0230-priorite-proche","Dans le sens de la photo, pour quelle étendue le grand panneau annonce-t-il une priorité par rapport aux routes latérales ?","В направлении съёмки для какого участка большой знак указывает преимущество перед боковыми дорогами?",[
 ["Pour toutes les intersections de cette route jusqu’à un panneau de fin","Для всех перекрёстков этой дороги до знака окончания преимущества"],
 ["Pour la prochaine intersection annoncée, pas pour l’ensemble de la route","Для ближайшего указанного перекрёстка, а не для всей дороги"],
 ["Pour la route située uniquement à droite de la photo","Только для дороги, расположенной справа в кадре"],
 ["Pour aucune intersection : il annonce l’obligation de s’arrêter à la prochaine","Ни для какого перекрёстка: знак требует остановиться на ближайшем"]
],1,"La grosse branche verticale et les fines branches latérales symbolisent l’intersection prioritaire annoncée par le panneau AB2. Le caractère prioritaire d’une route entière serait signalé par un losange jaune.","Толстая вертикальная линия и тонкие боковые ответвления на знаке AB2 обозначают преимущество на указанном перекрёстке. Главная дорога на протяжении участка обозначалась бы жёлтым ромбом."),
q(0,"cr0230-priorite-hauteur","Mon véhicule mesure 3 m et l’autre côté est libre. D’après le carré bleu, qui bénéficie de la priorité si un véhicule approche du passage en sens inverse ?","Высота моего автомобиля 3 м, под мостом свободно. Кому синий квадрат даёт преимущество, если с другой стороны к проезду приближается встречная машина?",[
 ["Le véhicule venant en face, quelle que soit sa distance","Встречной машине независимо от расстояния до неё"],
 ["Le véhicule le plus haut","Более высокому транспортному средству"],
 ["Le véhicule dans mon sens de circulation","Автомобилю в моём направлении движения"],
 ["Aucun des deux : le panneau annonce un passage alterné par feu","Никому: знак обозначает поочерёдный проезд по светофору"]
],2,"La grande flèche blanche monte dans mon sens et la flèche rouge descend dans le sens opposé. Cette priorité ne permet pas de forcer le passage si un véhicule s’y trouve déjà.","Большая белая стрелка направлена вверх по моему направлению, а красная вниз показывает встречное. Преимущество не даёт права въезжать, если проезд уже занят."),
q(0,"cr0230-velo-pietonne","Je suis à vélo. En l’absence d’une règle locale différente, à quelle allure le panneau visible m’autorise-t-il à entrer dans cette rue ?","Я еду на велосипеде. Если местные правила не устанавливают иного, с какой скоростью видимый знак позволяет мне въехать на эту улицу?",[
 ["À l’allure du pas, sans gêner les piétons","Со скоростью пешехода и не мешая людям"],
 ["À 20 km/h, comme dans toute zone de rencontre","Со скоростью 20 км/ч, как в любой зоне совместного движения"],
 ["À 30 km/h si personne ne se tient devant l’arche","Со скоростью 30 км/ч, если перед аркой никого нет"],
 ["Jamais à vélo : le panneau montre un vélo barré","На велосипеде нельзя: на знаке изображён перечёркнутый велосипед"]
],0,"Le carré bleu montre un adulte et un enfant : c’est l’entrée d’une aire piétonne. En principe, un vélo y circule à l’allure du pas sans gêner les piétons, sauf disposition locale différente.","На синем квадрате изображены взрослый и ребёнок: это въезд в пешеходную зону. Как правило, велосипедист едет со скоростью пешехода и не мешает людям, если местные правила не предусматривают иного."),
q(2,"cr0230-stationnement-guide","Dans cette rue, sur quel côté les véhicules rangés en épi risquent-ils de devoir commencer à reculer pour sortir de leur emplacement ?","С какой стороны этой улицы автомобили, стоящие под углом, могут начать выезжать задним ходом со своих мест?",[
 ["À droite du véhicule noir, derrière le trottoir","Справа от чёрного автомобиля, за тротуаром"],
 ["À gauche de l’image, du côté où l’on voit les flancs des voitures orientés en biais","Слева в кадре, где видно, что машины стоят под углом"],
 ["Du milieu de la chaussée, à partir de places entre les deux files","Из середины проезжей части, с мест между рядами"],
 ["À droite de l’image seulement : les véhicules y sont rangés perpendiculairement","Только справа в кадре: там машины стоят поперёк улицы"]
],1,"Les véhicules à gauche se présentent de biais, tandis que la file de droite suit plutôt l’axe de la rue. Avant de passer, surveillez une manœuvre de sortie sur les deux côtés.","Машины слева стоят под углом, а справа преимущественно вдоль улицы. Проезжая мимо, следите за выездом с обеих сторон."),
q(2,"cr0230-rabattement-ouvrage","Que m’indique la flèche blanche peinte sur le sol avant l’ouvrage ?","Что означает белая стрелка на покрытии перед сооружением?",[
 ["Me reporter vers la droite en préparant mon passage","Сместиться вправо, готовясь проехать дальше"],
 ["Me déporter vers la gauche","Сместиться влево"],
 ["Quitter la route en prenant la branche qui monte à gauche au-dessus de la vallée","Съехать с дороги на ветку, поднимающуюся слева над долиной"],
 ["Faire demi-tour avant le portail","Развернуться перед въездом"]
],0,"La flèche au sol se recourbe vers la droite, près de la portion qui mène à l’entrée. Elle ne pointe ni vers l’autre route le long du versant, ni vers l’arrière.","Стрелка на покрытии изгибается вправо на участке перед въездом. Она не указывает ни на другую дорогу вдоль склона, ни назад."),
q(2,"cr0230-plusieurs-cassis","Après avoir franchi la première irrégularité annoncée sur cette route, puis-je supposer que le danger est terminé ?","Можно ли считать опасность позади, проехав первую неровность, о которой предупреждают на этой дороге?",[
 ["Oui : la plaque indique qu’il n’y a qu’une seule irrégularité","Да: табличка показывает, что неровность одна"],
 ["Non : la plaque avertit que la circulation est fermée sur quatre kilomètres","Нет: табличка сообщает, что движение закрыто на четыре километра"],
 ["Oui : le chiffre indique seulement la référence de la route","Да: цифра обозначает только номер дороги"],
 ["Non : la plaque signale quatre cassis","Нет: табличка предупреждает о четырёх неровностях"]
],3,"Le triangle prévient d’irrégularités du revêtement et la plaque indique « 4 cassis ». Une fois le premier franchi, il faut encore anticiper les suivants.","Треугольник предупреждает о неровностях покрытия, а табличка сообщает, что их четыре. После первой всё ещё нужно ожидать следующие."),
q(2,"cr0230-garde-sol","Je conduis un véhicule surbaissé. Quelle vérification particulière appelle le panneau le plus proche à droite, avant ce passage ?","Я еду на автомобиле с заниженной подвеской. Что нужно особо проверить перед этим проездом по ближайшему правому знаку?",[
 ["Si ma largeur dépasse un seuil en mètres affiché sur la plaque","Превышает ли ширина машины указанный на табличке предел в метрах"],
 ["Si le dessous du véhicule risque de toucher en franchissant le relief de la chaussée","Не заденет ли днище неровность дороги при проезде"],
 ["Si la hauteur de mon chargement dépasse la hauteur limite d’un portique","Превышает ли высота груза ограничение по высоте на рамке"],
 ["Si la chaussée est interdite à mon véhicule à cause de sa masse maximale","Закрыт ли проезд для машины из-за её максимальной массы"]
],1,"Les irrégularités dessinées et la mention « Véhicules surbaissés attention » signalent un risque lié à la faible garde au sol. La barrière visible n’apporte aucune réponse à cette question de gabarit.","Рисунок неровностей и надпись о заниженных автомобилях предупреждают о риске из-за малого дорожного просвета. Положение шлагбаума не говорит, проедет ли машина по этому рельефу."),
q(2,"cr0230-sequence-pente","Sans tenir compte du pourcentage, quels deux autres changements les panneaux du milieu et du bas annoncent-ils ?","Не учитывая процент уклона, о каких двух изменениях предупреждают средний и нижний знаки?",[
 ["Un virage isolé à gauche et une voie supplémentaire","Один поворот налево и дополнительная полоса"],
 ["Un risque d’aquaplanage et une chaussée à sens unique","Риск аквапланирования и одностороннее движение"],
 ["Une succession de virages et un rétrécissement des deux côtés","Несколько поворотов и сужение дороги с двух сторон"],
 ["Un tunnel et un rétrécissement uniquement à droite","Тоннель и сужение только справа"]
],2,"Le symbole noir du milieu comporte plusieurs changements de direction. En bas, les deux bords du dessin se rapprochent vers le centre : c’est un rétrécissement des deux côtés.","На среднем знаке чёрная линия несколько раз меняет направление. На нижнем оба края рисунка сходятся к центру: сужение происходит с двух сторон."),
q(2,"cr0230-faune-etendue","Les flèches du petit panneau encadrent une distance. Quelle portée donnent-elles au risque annoncé ?","Стрелки на маленькой табличке стоят по сторонам расстояния. На какой участок они распространяют указанную опасность?",[
 ["Des animaux domestiques peuvent traverser sur les 700 prochains mètres","Домашние животные могут выходить на дорогу на протяжении ближайших 700 метров"],
 ["Le risque lié aux animaux sauvages commence seulement dans 7 km","Риск выхода диких животных начинается только через 7 км"],
 ["Le risque de traversée d’animaux sauvages concerne un tronçon de 7 km","Риск выхода диких животных относится к участку длиной 7 км"],
 ["Des cavaliers peuvent traverser uniquement au niveau du panneau","Всадники могут пересекать дорогу только у самого знака"]
],2,"La silhouette est celle d’un animal sauvage. Les deux flèches autour de « 7 km » signalent la longueur du tronçon concerné et non la distance jusqu’au début du danger.","На силуэте изображено дикое животное. Две стрелки по сторонам «7 км» указывают длину опасного участка, а не расстояние до его начала."),
q(2,"cr0230-retrecissement-unilateral","Dans le sens de la photo, quel bord de chaussée le triangle annonce-t-il comme se rapprochant de l’axe ?","В направлении съёмки какой край дороги, по треугольному знаку, приближается к оси проезжей части?",[
 ["Le bord gauche uniquement","Только левый край"],
 ["Les deux bords de façon symétrique","Оба края симметрично"],
 ["Aucun bord : le dessin annonce deux voies qui restent de largeur constante","Ни один: знак показывает две полосы постоянной ширины"],
 ["Le bord droit uniquement","Только правый край"]
],3,"Dans le triangle, le trait de gauche reste vertical, tandis que le trait de droite revient vers le centre. Cela signale un rétrécissement par la droite.","На треугольном знаке левая линия остаётся вертикальной, а правая смещается к центру. Это означает сужение справа."),
];
