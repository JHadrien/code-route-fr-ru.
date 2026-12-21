const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h05-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'controle-niveau','Après le contrôle, où doit revenir la pièce ronde tenue dans la main ?','Куда после проверки нужно вернуть круглую деталь, которую держат рукой?',[
 ['Sur l’ouverture filetée visible juste derrière elle','На резьбовое отверстие прямо за ней'],
 ['Sur le petit capuchon noir déjà fermé','На маленькую чёрную крышку, которая уже закрыта'],
 ['Au centre du manche de l’outil','В центре ручки инструмента'],
 ['Sur le bout métallique ouvert en bas à droite','На открытый металлический патрубок внизу справа']
],0,'La pièce tenue est un bouchon : l’ouverture filetée du réservoir à refermer est juste derrière. Le cadrage ne donne pas une identification certaine du fluide et ne suffit pas pour choisir un produit à ajouter.','В руке держат крышку, а прямо за ней видно резьбовое отверстие бачка. Кадр не позволяет определить жидкость и выбрать, что доливать.'),
q(6,'capot-ouvert','Après ce contrôle, quel élément visible n’est pas encore remis en position de circulation ?','Какой видимый элемент после проверки ещё не приведён в положение для движения?',[
 ['La trappe de carburant avec son étiquette','Лючок бака с наклейкой'],
 ['Le capot au-dessus du compartiment moteur','Капот над моторным отсеком'],
 ['La portière arrière côté trottoir','Задняя дверь со стороны тротуара'],
 ['Le hayon du coffre','Крышка багажника']
],1,'Le capot jaune est levé et le compartiment moteur est ouvert. Avant de repartir, je referme et vérifie le verrouillage du capot, sans juger uniquement d’après son apparence.','Жёлтый капот поднят, моторный отсек открыт. Перед выездом нужно закрыть капот и проверить, что замок защёлкнулся, а не судить только по внешнему виду.'),
q(6,'parechoc-zone','En entrant dans une de ces places, quel obstacle bas dois-je repérer en plus du muret ?','Какое низкое препятствие нужно заметить при парковке на одном из этих мест, помимо ограждающей стены?',[
 ['Une grille en métal au milieu des places','Металлическую решётку посередине мест'],
 ['Un rail de portail entre les deux immeubles','Рельс ворот между двумя зданиями'],
 ['Une rangée de butées jaunes au sol','Ряд жёлтых упоров на земле'],
 ['Un potelet suspendu à l’éclairage du plafond','Ограничитель, подвешенный к потолочному светильнику']
],2,'On distingue des butées jaunes au premier plan, devant le muret. Un obstacle bas peut disparaître sous le champ de vision depuis le siège lorsque je m’en approche.','На переднем плане перед стеной видны жёлтые упоры. Когда машина приближается, низкое препятствие может исчезнуть из поля зрения с водительского места.'),
q(1,'nav-interieur','Sur cet écran de trajet, quel nombre correspond à la durée restante annoncée, plutôt qu’à l’heure d’arrivée ?','Какое число на экране поездки показывает оставшееся время, а не время прибытия?',[
 ['27 minutes','27 минут'],['10 minutes','10 минут'],['Aucune durée n’est indiquée','Длительность не указана'],['13 minutes','13 минут']
],3,'Le message en haut sépare « in 13 min » de « at 10:27 PM ». C’est une estimation du trajet, pas une contrainte qui doit pousser à accélérer.','В верхней строке время «через 13 минут» отделено от времени прибытия «в 22:27». Это прогноз длительности поездки, а не причина увеличивать скорость.'),
q(6,'nav-fleche','Avant le départ, quel élément dois-je faire passer sans gêner les commandes, d’après ce montage ?','Какой элемент такого крепления нужно проложить перед поездкой, чтобы он не мешал органам управления?',[
 ['Le câble noir qui descend de l’appareil vers la console','Чёрный провод, идущий от устройства вниз к консоли'],
 ['Le levier d’essuie-glace qui traverse le dessus de l’écran','Переключатель стеклоочистителей, проходящий над экраном'],
 ['La tige du rétroviseur, posée sur la grille d’aération','Стойку зеркала на решётке вентиляции'],
 ['La ceinture qui passe devant le bouton rouge','Ремень перед красной кнопкой']
],0,'Le câble sort sous l’appareil et descend sur le tableau de bord. Son trajet doit laisser les commandes accessibles, sans câble libre près des pédales.','Провод выходит снизу устройства и спускается по панели. Его нужно проложить так, чтобы кнопки оставались доступны, а возле педалей не было свободного провода.'),
q(1,'travaux-position','Au voisinage de ce véhicule de chantier, où une personne est-elle visible à l’extérieur de la cabine ?','Где рядом с дорожной машиной виден человек вне кабины?',[
 ['Derrière les arbres au-delà de la glissière','За деревьями по ту сторону ограждения'],
 ['Sur le côté du camion, près du marchepied','Сбоку от грузовика, у подножки'],
 ['Au premier plan, derrière la glissière proche','На переднем плане за ближайшим ограждением'],
 ['Sur le toit à côté du cadre du panneau','На крыше рядом с рамой знака']
],1,'Un vêtement haute visibilité se voit sur le côté, entre la cabine et la zone des cônes embarqués. Je ralentis et laisse de l’espace aux personnes qui peuvent monter, descendre ou travailler près du véhicule.','Сигнальная одежда видна сбоку между кабиной и местом размещения конусов. Нужно снизить скорость и оставить место людям, которые могут подниматься, спускаться или работать рядом с машиной.'),
q(1,'feux-temporaires','Qu’est-ce qui montre que le feu allumé fait partie d’un dispositif déplaçable ?','Какая деталь показывает, что горящий светофор относится к передвижной установке?',[
 ['La plaque rectangulaire sous les feux','Прямоугольная табличка под сигналами'],
 ['Les câbles aériens au fond de la scène','Провода над дорогой на заднем плане'],
 ['Le châssis sur roues qui supporte le mât','Шасси с колёсами, на котором установлена стойка'],
 ['Un ancrage fixe dans le trottoir','Неподвижное крепление в тротуаре']
],2,'Le mât et son équipement sont montés sur une remorque. Cette photo étrangère montre le caractère temporaire du dispositif ; je ne déduis pas que le signal est éteint parce qu’il est mobile.','Стойка и оборудование закреплены на прицепе. Снимок из другой страны показывает временный характер установки; переносной светофор не следует считать выключенным только потому, что его можно переместить.'),
q(1,'conduite-balises','À l’approche du passage peint, où se situe la rangée de cônes par rapport à la trajectoire directement devant l’objectif ?','Где находится ряд конусов относительно направления прямо перед камерой на подъезде к размеченному переходу?',[
 ['À droite, sur le trottoir de l’angle','Справа на тротуаре у угла'],
 ['Tout le long de la bande blanche de droite','Вдоль всей правой белой линии'],
 ['En travers de toute la largeur du passage','Поперёк перехода по всей ширине'],
 ['Sur la gauche, le long de la séparation centrale','Слева вдоль центрального разделителя']
],3,'Les cônes sont groupés sur la gauche du passage, près du terre-plein. Ils n’occupent pas toute la largeur ; j’observe le balisage complet et les personnes pouvant traverser.','Конусы стоят слева у центрального островка. Они не перекрывают всю ширину: нужно следить за всей временной разметкой и за теми, кто может перейти дорогу.'),
q(6,'marques-place','Quel détail visible indique qu’un véhicule garé à droite pourrait sortir en reculant vers la chaussée ?','Какая деталь показывает, что припаркованная справа машина может начать выезд задним ходом?',[
 ['On voit plusieurs arrières de voitures tournés vers le bord de la chaussée','Видно, что задние части нескольких машин обращены к краю дороги'],
 ['Les faces avant des voitures dépassent toutes sur la chaussée','Передние части всех машин выступают на дорогу'],
 ['Une barrière verrouillée empêche toute sortie','Запертый шлагбаум не даёт выехать'],
 ['Les voitures se suivent dans la voie de circulation','Машины стоят друг за другом в полосе движения']
],0,'Les coffres et les feux arrière des véhicules sont visibles du côté de la chaussée. C’est une possibilité de manœuvre à anticiper, pas la preuve qu’un véhicule bouge déjà.','Багажники и задние фонари видны со стороны дороги. Это возможный манёвр, который нужно предвидеть, но снимок не доказывает, что машина уже движется.'),
q(1,'chicane','Du point de vue photographié, comment les îlots modifient-ils la trajectoire au premier resserrement ?','Как островки меняют траекторию в первом сужении со стороны фотографа?',[
 ['Ils ferment la totalité de la chaussée','Они полностью закрывают проезд'],
 ['Le premier empiète à droite, le suivant empiète à gauche','Первый выступает справа, следующий — слева'],
 ['Les deux premiers empiètent du même côté à gauche','Два первых выступают с одной и той же левой стороны'],
 ['Ils laissent toute la chaussée droite et de largeur constante','Они оставляют проезд прямым и одинаковой ширины']
],1,'Le premier massif avec sa balise rayée est à droite ; le suivant est à gauche. Ce décalage impose d’anticiper la trajectoire et les croisements, sans déduire une priorité de cette seule photo étrangère.','Первый островок с полосатым указателем расположен справа, а следующий — слева. Нужно заранее оценить траекторию и встречное движение; само зарубежное фото не определяет, у кого приоритет.')
];
