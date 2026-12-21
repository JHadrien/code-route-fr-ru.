const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h0430-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'pente-roues','Sur le véhicule photographié, vers quoi la roue avant visible est-elle braquée ?','Куда повёрнуто видимое переднее колесо автомобиля?',[
 ['Vers la bordure qui longe la bande herbeuse','К бордюру вдоль полосы травы'],
 ['Vers le milieu de la chaussée','К середине проезжей части'],
 ['Elle est exactement dans l’axe de la carrosserie','Колесо стоит точно вдоль кузова'],
 ['La roue avant n’est pas montrée','Переднее колесо не видно']
],0,'La roue avant est tournée vers la bordure, le flanc du pneu n’est pas aligné avec la carrosserie. Cette image ne montre pas si le frein de stationnement est serré.','Переднее колесо повёрнуто к бордюру: боковина шины не стоит вдоль кузова. На фото нельзя проверить, включён ли стояночный тормоз.'),
q(1,'parking-virage','Quel élément près du virage a pour effet de cacher une partie de la rue au-delà de la personne visible ?','Что возле поворота скрывает часть улицы за видимым человеком?',[
 ['Le tracé en courbe et l’écran formé par les haies','Поворот дороги и изгороди, закрывающие обзор'],
 ['La présence d’une grande remorque au milieu de la rue','Большой прицеп посередине улицы'],
 ['Une rangée de voitures alignées dans la voie opposée','Ряд машин на встречной полосе'],
 ['Un mur de brouillard directement derrière la voiture','Стена тумана сразу за машиной']
],0,'Le virage et les haies bornent le champ de vision derrière la voiture bleue. La personne et sa portière sont déjà proches de la circulation : je garde une marge.','Поворот и изгороди ограничивают обзор за синей машиной. Человек и открытая дверь уже близко к проезду, поэтому нужен запас расстояния.'),
q(1,'route-vallon','Quel relief visible impose de ne pas croire que toute cette ligne droite est dégagée ?','Какая особенность рельефа не позволяет считать весь прямой участок свободным?',[
 ['Une côte continue et régulière','Непрерывный равномерный подъём'],
 ['Des creux et des bosses successifs','Чередование впадин и подъёмов'],
 ['Une rampe en spirale autour d’un bâtiment','Спиральная рампа вокруг здания'],
 ['Une chaussée parfaitement plane','Совершенно ровная дорога']
],1,'Le profil descend puis remonte à plusieurs reprises. Des parties de la route peuvent être cachées entre ses crêtes, même sans virage serré.','Дорога несколько раз опускается и поднимается. Между вершинами подъёмов участки дороги могут быть скрыты даже без крутого поворота.'),
q(1,'verglas-avis','Qu’est-ce que le texte sous ce triangle permet d’anticiper, sans confirmer l’état de la route à cet instant ?','Что позволяет предвидеть надпись под треугольником, не подтверждая состояние дороги прямо сейчас?',[
 ['Des projections de gravillons frais','Вылет свежей щебёнки'],
 ['Des bourrasques latérales','Боковые порывы ветра'],
 ['Du verglas possible','Возможный гололёд'],
 ['Une inondation certaine','Неизбежное затопление']
],2,'Le panonceau indique « RISQUE DE VERGLAS ». Il précise la cause possible de perte d’adhérence ; il n’affirme pas que la chaussée est toujours gelée.','На табличке написано «RISQUE DE VERGLAS» — возможен гололёд. Это предупреждение о возможной потере сцепления, а не утверждение, что дорога всегда покрыта льдом.'),
q(1,'route-neige','Quel indice repérable rend prioritaire l’observation de la zone sombre du côté droit de la chaussée ?','Какой признак заставляет особенно внимательно смотреть на тёмный участок справа на дороге?',[
 ['Un éclairage rouge suspendu au-dessus de la zone','Красный сигнал висит над участком'],
 ['Une flèche blanche peinte dans la tache','Белая стрелка нарисована внутри пятна'],
 ['Deux véhicules se font face derrière la tache','За пятном две машины стоят друг напротив друга'],
 ['Un cône orange est posé juste à côté, sur l’accotement','На обочине рядом стоит оранжевый конус']
],3,'Le cône est visible à droite, près de la zone sombre et brillante. La photo ne permet pas de mesurer un éventuel creux : je réduis l’allure et évite une correction brusque.','Конус виден справа рядом с тёмным блестящим участком. По фото нельзя измерить возможную глубину неровности: нужно снизить скорость и избегать резких манёвров.'),
q(1,'vue-fog','Quels deux indices visuels se combinent avant cette courbe ?','Какие два зрительных признака одновременно видны перед этим поворотом?',[
 ['Une chaussée brillante et un voile qui masque une partie du fond','Блестящее покрытие и дымка, скрывающая часть дороги вдали'],
 ['Des congères sur les deux voies et des feux de chantier','Сугробы на обеих полосах и огни дорожных работ'],
 ['Une chaussée mate et une vue dégagée au loin','Матовое покрытие и хороший обзор вдали'],
 ['Un soleil de face et des feuilles sèches au milieu de la chaussée','Солнце прямо перед глазами и сухие листья посередине дороги']
],0,'Le revêtement reflète la lumière au premier plan, tandis qu’un voile masque les arbres et la route au-delà du virage. Je prévois moins d’adhérence et une visibilité limitée.','Покрытие отражает свет на переднем плане, а дымка скрывает деревья и дорогу за поворотом. Нужно учитывать ухудшение сцепления и ограниченный обзор.'),
q(6,'park-bergame','Je suis au volant de la voiture blanche. De quel côté de la photo l’entrée est-elle visible dans la direction du capot ?','Я за рулём белой машины. С какой стороны кадра в направлении капота виден въезд?',[
 ['À droite, derrière le véhicule','Справа за машиной'],
 ['À gauche, vers l’ouverture de la façade devant le capot','Слева, у проёма в фасаде перед капотом'],
 ['Au bout de la rue, dans l’axe longitudinal','В конце улицы по её продольной оси'],
 ['On ne voit aucune ouverture','Не видно ни одного проёма']
],1,'Le capot de la voiture est tourné à gauche, face à la porte ouverte de la façade. La rue est étroite ; j’observe aussi ce qui se trouve près des deux extrémités du véhicule.','Капот обращён влево к открытому проёму в фасаде. Улица узкая, поэтому нужно проверить пространство и перед машиной, и позади неё.'),
q(6,'cycle-median','En sortant de la voiture bleue du côté du trottoir, quel espace se trouve au-delà de la petite séparation surélevée ?','При выходе из синей машины со стороны тротуара какая зона находится за невысоким разделителем?',[
 ['Une seconde rangée de places de stationnement','Второй ряд парковочных мест'],
 ['Une voie réservée aux autobus','Автобусная полоса'],
 ['Une piste repérable à son marquage de vélo','Дорожка, обозначенная изображением велосипеда'],
 ['Un passage bordé de rails de tramway','Проезд с трамвайными рельсами']
],2,'Un symbole de vélo est peint de l’autre côté du séparateur. Je vérifie d’abord la zone avant d’ouvrir, puis je contrôle les arrivées avant de traverser la piste.','За разделителем нарисован велосипед. Прежде чем открыть дверь, нужно проверить пространство рядом, а перед пересечением велодорожки — убедиться, что никто не приближается.'),
q(6,'stationnement-ete','Comment les places matérialisées devant l’immeuble sont-elles orientées par rapport au bord de la chaussée ?','Как парковочные места перед зданием расположены относительно края дороги?',[
 ['À angle droit, comme un stationnement en bataille','Под прямым углом, перпендикулярно дороге'],
 ['Dans l’axe du trottoir, en créneau','Вдоль тротуара, параллельно дороге'],
 ['En deux rangées superposées sur la chaussée','В два ряда на проезжей части'],
 ['En oblique, comme un stationnement en épi','По диагонали, ёлочкой']
],3,'Les lignes au sol et le pictogramme bleu représentent des places obliques. Je ne déduis pas les modalités locales ou le sens de manœuvre des seules bordures.','Разметка и синий значок показывают места под углом. По одним краям разметки нельзя определить местные условия парковки или разрешённое направление манёвра.')
];
