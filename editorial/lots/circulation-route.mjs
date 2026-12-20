/* Each correction is based on one separately sourced photograph. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(0,"cr-peripherie","Dans quel sens les voitures visibles contournent-elles l’ouvrage en béton, sur la partie de chaussée la plus proche ?","В каком направлении видимые автомобили объезжают бетонное сооружение по ближайшей к нам части проезжей части?",[
 ["Elles vont vers la gauche de la photo","Они движутся влево по кадру"],
 ["Elles vont vers la droite de la photo","Они движутся вправо по кадру"],
 ["Elles entrent toutes dans l’ouverture en béton","Все заезжают в бетонный проём"],
 ["Elles roulent dans les deux sens sur cette partie","На этом участке они едут в обе стороны"]
],1,"L’avant des voitures noire, grise et blanche sont orientés vers la droite dans la courbe au premier plan.","Передние части чёрной, серой и белой машин направлены вправо на изгибе дороги на переднем плане."),
q(2,"cr-plateau","Quel relief de la chaussée faut-il anticiper en arrivant de l’endroit où la photo a été prise ?","Какое изменение профиля дороги нужно учесть, подъезжая со стороны, откуда снято фото?",[
 ["Une courte montée vers une partie surélevée","Короткий подъём на приподнятый участок"],
 ["Une forte descente sous un ouvrage","Крутой спуск под сооружение"],
 ["Une tranchée ouverte sur toute la largeur","Открытая траншея по всей ширине"],
 ["Une rampe d’accès à un parking souterrain","Рампа въезда на подземную парковку"]
],0,"Les triangles blancs sont peints sur le plan incliné qui monte vers le revêtement clair, à hauteur du trottoir.","Белые треугольники нанесены на наклонную поверхность, поднимающуюся к светлому участку примерно на уровне тротуара."),
q(0,"cr-traversees","Où débouche, au niveau de la traversée, le chemin gris encadré par la ligne blanche à gauche et le bord de l’image à droite ?","Куда выходит на переходе серая дорожка между белой линией слева и краем кадра справа?",[
 ["À gauche du potelet du premier plan, sur le fond vert","Слева от ближнего столбика, на зелёном покрытии"],
 ["Au milieu, exactement dans l’axe du potelet","По центру, на одной линии со столбиком"],
 ["À droite du potelet du premier plan, au niveau des bandes sur fond gris","Справа от ближнего столбика, по полосам на сером покрытии"],
 ["Il n’y a de traversée d’aucun côté","Перехода нет ни с одной стороны"]
],2,"Le potelet matérialise la séparation : le marquage sur fond gris et la surface à relief sont à droite ; le marquage à fond vert, à gauche.","Столбик отмечает границу: разметка на сером покрытии и тактильная плитка справа, разметка на зелёном покрытии — слева."),
q(0,"cr-feux-pietons","Que montrent les deux petits feux destinés aux piétons au centre du carrefour, au même instant ?","Что одновременно показывают два небольших пешеходных светофора в центре перекрёстка?",[
 ["Tous les deux un personnage rouge","Оба показывают красного человечка"],
 ["Un personnage rouge à gauche, un vert à droite","Слева красный человечек, справа зелёный"],
 ["Tous les deux un personnage vert","Оба показывают зелёного человечка"],
 ["Un personnage vert à gauche, un rouge à droite","Слева зелёный человечек, справа красный"]
],3,"Le feu près de l’auvent bleu montre un personnage vert. Celui sur le poteau devant la façade rouge montre un personnage rouge. Il faut regarder le signal qui commande sa propre traversée, pas celui de l’autre axe.","У синего навеса виден зелёный человечек. На столбе перед красным фасадом — красный. Следить нужно за сигналом своего перехода, а не перехода в другом направлении."),
q(2,"cr-cones-zebra","J’arrive par la chaussée. Quel détail signale que je peux manquer de place au droit du marquage blanc ?","Я подъезжаю по дороге. Какая деталь показывает, что у белой разметки может не хватить места для проезда?",[
 ["Une rangée de voitures garées","Ряд припаркованных машин"],
 ["Des potelets fixes sur un îlot central","Стационарные столбики на островке"],
 ["Des cônes posés sur la chaussée","Конусы, установленные на проезжей части"],
 ["Une barrière pleine qui coupe la route","Сплошное ограждение поперёк дороги"]
],2,"Les cônes orange bordent le passage et occupent une partie de l’espace normalement circulable. La photo ne montre pas de déviation à suivre.","Оранжевые конусы стоят у перехода и занимают часть обычного пространства для движения. Указателя объезда на снимке не видно."),
q(2,"cr-chaine","Où se trouve l’ouverture dans le bord de trottoir au premier plan pour rejoindre la traversée sans enjamber un obstacle ?","Где на тротуаре перед нами есть свободный проход к переходу, чтобы не переступать через препятствие?",[
 ["Entre les deux potelets qui encadrent la zone des bandes blanches","Между двумя столбиками, между которыми проходят белые полосы"],
 ["Entre les deux potelets de gauche, face à la plante","Между двумя левыми столбиками напротив растения"],
 ["Entre les deux potelets les plus proches à droite","Между двумя ближайшими столбиками справа"],
 ["Tout le bord du trottoir est fermé par une chaîne","Цепь перекрывает весь край тротуара"]
],0,"Les deux ensembles de potelets reliés par une chaîne laissent libre l’espace situé dans le prolongement des bandes blanches.","Между двумя парами столбиков, соединёнными цепями, оставлен свободный проход на продолжении белых полос."),
q(2,"cr-lentille","Quel équipement peut annoncer le danger à cet endroit avant même que l’élément rayé se mette en mouvement ?","Какое устройство может предупредить об опасности здесь ещё до того, как полосатый элемент начнёт двигаться?",[
 ["Une rampe de trois feux comme en ville","Ряд из трёх сигналов, как у городского светофора"],
 ["Un panneau lumineux à messages variables","Световое табло с меняющимися сообщениями"],
 ["Une flèche lumineuse directionnelle","Светящаяся стрелка направления"],
 ["Un feu rond à visière","Круглый сигнальный фонарь с козырьком"]
],3,"Le feu rond à visière est monté devant la lisse rayée. Au passage à niveau, le rouge clignotant commande l’arrêt sans attendre que la barrière s’abaisse.","Круглый сигнальный фонарь с козырьком установлен перед полосатым шлагбаумом. На железнодорожном переезде при красном мигающем сигнале нужно остановиться, не дожидаясь опускания шлагбаума."),
q(2,"cr-sommet","Je voudrais évaluer ce qui vient en sens inverse. Quel élément de la route m’empêche de voir plus loin que la voiture blanche ?","Я хочу оценить встречное движение. Какой элемент дороги мешает увидеть участок за белым автомобилем?",[
 ["Un virage très fermé à gauche","Крутой поворот налево"],
 ["Un sommet de côte","Вершина подъёма"],
 ["Un tunnel non éclairé","Неосвещённый тоннель"],
 ["Un chantier derrière un écran opaque","Стройплощадка за непрозрачным ограждением"]
],1,"La chaussée monte jusqu’à couper la vue sur la portion située au-delà de la crête. Un véhicule venant en face peut être caché derrière le sommet.","Дорога поднимается, и за вершиной следующий участок скрыт. За подъёмом может быть не видна встречная машина."),
q(0,"cr-panonceau-jaune","Si je cherche à suivre la petite indication jaune, à quels usagers et à quelle direction son graphisme renvoie-t-il ?","Если я ориентируюсь по маленькому жёлтому указателю, для кого он и в какую сторону показывает?",[
 ["Les automobilistes, à droite","Для автомобилистов, направо"],
 ["Les piétons, à gauche","Для пешеходов, налево"],
 ["Les cyclistes, à gauche","Для велосипедистов, налево"],
 ["Les cyclistes, à droite","Для велосипедистов, направо"]
],2,"La petite plaque montre une silhouette à vélo et son extrémité jaune en pointe est tournée vers la gauche.","На маленькой табличке изображён велосипедист, а жёлтый острый конец указывает налево."),
q(0,"cr-destination","Depuis ce point précis, quel changement de direction le jalonnement indique-t-il pour poursuivre vers Savennières ?","Какое направление на этом месте нужно выбрать по указателям, чтобы продолжить путь к Savennières?",[
 ["Tout droit","Прямо"],
 ["À gauche","Налево"],
 ["Faire demi-tour","Развернуться"],
 ["À droite","Направо"]
],3,"Le nom de Savennières se trouve sur le panneau du bas, dont la flèche pointe à droite. La flèche vers le haut s’applique aux destinations de l’autre panneau.","Название Savennières находится на нижнем указателе со стрелкой направо. Стрелка вверх относится к пунктам на другом указателе."),
q(0,"cr-tonnage","Pour choisir cette direction avec mon véhicule chargé, quelle limite le symbole sur le panneau m’invite-t-il à vérifier ?","Какое ограничение по этому символу нужно проверить, прежде чем выбрать указанное направление на гружёном автомобиле?",[
 ["Un tonnage autorisé, avec un seuil indiqué de 3,5 t","Разрешённую максимальную массу; указано 3,5 т"],
 ["Une hauteur maximale de 3,5 m","Предельную высоту 3,5 м"],
 ["Une largeur maximale de 3,5 m","Предельную ширину 3,5 м"],
 ["Une limitation de vitesse à 35 km/h","Ограничение скорости 35 км/ч"]
],0,"Le cercle porte « 3,5 t » : l’unité est la tonne. Ce type de signal concerne le poids total autorisé en charge ou le poids total roulant autorisé, pas seulement la masse mesurée à cet instant.","В круге указано «3,5 t»: это тонны. Такой знак относится к разрешённой максимальной массе автомобиля или автопоезда, а не просто к массе в данный момент."),
q(2,"cr-ecole-abords","À quel bord de chaussée faut-il regarder pour repérer le danger annoncé par le panneau le plus proche de la traversée ?","На какой стороне дороги стоит знак, предупреждающий об опасности рядом с переходом?",[
 ["Sur le trottoir bordé par le long mur clair","На тротуаре вдоль длинной светлой стены"],
 ["Sur le trottoir opposé, près des potelets du premier plan","На противоположном тротуаре у ближних столбиков"],
 ["Au centre de la chaussée, sur un îlot","Посередине дороги, на островке"],
 ["Sur une potence, au-dessus du marquage","На консоли над разметкой"]
],0,"Le triangle contenant deux silhouettes d’enfants est au bord du trottoir qui longe le mur clair.","Треугольный знак с силуэтами двух детей стоит на тротуаре вдоль светлой стены."),
q(2,"cr-revetement-incomplet","Quel aspect du marquage au sol peut rendre cet aménagement moins facile à repérer de loin ?","Какая особенность дорожной разметки может сделать переход менее заметным издалека?",[
 ["Des bandes sombres peintes sur un revêtement noir","Тёмные полосы на чёрном покрытии"],
 ["Des bandes blanches très nettes partout, mais masquées par de l’eau","Очень чёткие белые полосы, скрытые водой"],
 ["Des bandes blanches dont la peinture est usée par endroits","Белые полосы, на которых местами стёрлась краска"],
 ["Des bandes orange les unes à côté des autres","Несколько оранжевых полос рядом"]
],2,"Plusieurs bandes blanches sont irrégulières et laissent apparaître l’asphalte. Le contraste entre le marquage et le revêtement n’est pas constant.","На нескольких белых полосах есть потёртости, через которые проступает асфальт. Контраст разметки с покрытием неодинаков."),
q(0,"cr-attente-trottoir","D’où une personne pourrait-elle s’engager sur la traversée visible immédiatement devant le bâtiment ?","Откуда пешеход может выйти на переход непосредственно перед зданием?",[
 ["Du bord droit, depuis la parcelle derrière l’arbre","С правого края, с участка за деревом"],
 ["Du trottoir à gauche de l’image, près du bac à fleurs","С тротуара слева в кадре, у клумбы"],
 ["De l’ouverture sombre, au milieu de la façade","Из тёмного проёма посередине фасада"],
 ["D’un refuge au milieu de la chaussée","С островка безопасности посередине дороги"]
],1,"Les personnes se trouvent sur le trottoir à gauche, près de l’arrivée des bandes blanches. La photo ne permet pas de dire si elles ont l’intention de traverser.","Люди находятся на тротуаре слева, рядом с концом белых полос. По снимку нельзя определить, собираются ли они переходить."),
q(2,"cr-voie-le-long","Je suis à pied au premier plan et je souhaite continuer sur l’itinéraire aménagé en face, sans franchir les rails. Quel trajet correspond à la photo ?","Я стою на переднем плане и хочу продолжить по оборудованной дорожке напротив, не пересекая рельсы. Какой путь виден на фото?",[
 ["Traverser la route puis prendre le chemin le long de la clôture, à gauche des rails","Перейти дорогу и выйти на дорожку вдоль ограды слева от рельсов"],
 ["Traverser les rails puis prendre le chemin à leur droite","Перейти через рельсы и выйти на дорожку справа"],
 ["Longer le rail le plus proche à l’intérieur de la clôture","Идти вдоль ближайшего рельса внутри ограды"],
 ["Passer sous la barrière rayée et poursuivre entre les rails","Пройти под полосатым шлагбаумом и идти между рельсами"]
],0,"Les bandes blanches débouchent sur un chemin asphalté qui longe la voie ferrée de l’autre côté du grillage.","Белые полосы выводят на асфальтированную дорожку, которая идёт вдоль железнодорожных путей по другую сторону сетчатой ограды."),
q(2,"cr-parking-aerien","Dans cette vue du dessus, quel aménagement permet de traverser les allées entre les rangées de stationnement à des endroits repérables ?","На этом снимке сверху что позволяет найти обозначенные места для перехода проездов между рядами парковки?",[
 ["Des tunnels entre chaque rangée","Тоннели между рядами"],
 ["Une bande centrale réservée aux autobus","Центральная полоса для автобусов"],
 ["Des ponts pour piétons au-dessus des allées","Пешеходные мосты над проездами"],
 ["Des passages marqués par des bandes blanches répétées à plusieurs endroits","Переходы с белыми полосами, повторяющиеся в нескольких местах"]
],3,"Des groupes de bandes blanches coupent les allées et relient les cheminements peints en jaune. Les rectangles des places, eux, restent dans les rangées de stationnement.","Группы белых полос пересекают проезды и соединяют пути, выделенные жёлтой разметкой. Прямоугольники парковочных мест находятся внутри рядов."),
q(0,"cr-ligne-apres-traversee","Dans le sens qui s’éloigne de l’appareil, où la ligne d’arrêt du carrefour se trouve-t-elle par rapport à la traversée piétonne ?","Если смотреть в направлении от камеры, где находится стоп-линия перекрёстка относительно пешеходного перехода?",[
 ["Avant les bandes blanches de la traversée","Перед белыми полосами перехода"],
 ["En plein milieu des bandes blanches","Посередине белых полос"],
 ["Après la traversée, à l’entrée du carrefour","За переходом, при въезде на перекрёсток"],
 ["Sur la chaussée perpendiculaire uniquement","Только на пересекающей дороге"]
],2,"La traversée est au premier plan, tandis que le trait d’arrêt se trouve plus loin, près de la bouche du carrefour et du panneau STOP à droite.","Переход находится на переднем плане, а стоп-линия дальше, у выезда на перекрёсток рядом со знаком STOP справа."),
q(0,"cr-fin-zone","Sur le côté droit du pont, qu’indique précisément le panneau du bas ?","Что именно означает нижний знак справа у моста?",[
 ["La fin d’une zone limitée à 30 km/h","Конец зоны с ограничением 30 км/ч"],
 ["Le début d’une zone limitée à 30 km/h","Начало зоны с ограничением 30 км/ч"],
 ["Une vitesse minimale imposée à 30 km/h","Минимально допустимую скорость 30 км/ч"],
 ["L’obligation de s’arrêter à 30 m","Необходимость остановиться через 30 м"]
],0,"Sous les panneaux de direction, le symbole « 30 » est barré et surmonté de la mention « FIN DE ZONE ». Il met fin à la zone particulière sans indiquer à lui seul la nouvelle vitesse applicable.","Под указателями направлений перечёркнуто число «30» и написано «FIN DE ZONE». Знак обозначает конец зоны, но сам по себе не сообщает новое ограничение скорости."),
q(0,"cr-ordre-fleche","En me présentant face aux panneaux au pied du bâtiment de droite, quel mouvement indique le panneau rond ?","Какой манёвр предписывает круглый знак, видимый прямо передо мной у здания справа?",[
 ["Aller tout droit","Проехать прямо"],
 ["Tourner à droite","Повернуть направо"],
 ["Faire demi-tour","Развернуться"],
 ["Tourner à gauche","Повернуть налево"]
],3,"Le panneau rond bleu comporte une flèche blanche horizontale vers la gauche. Les panneaux carrés au-dessus et de l’autre côté signalent une impasse, mais n’indiquent pas le mouvement obligatoire.","На круглом синем знаке белая горизонтальная стрелка направлена налево. Квадратные знаки выше и на другой стороне обозначают тупик, но не предписывают направление движения."),
q(2,"cr-voie-disparait","Quel changement de profil le panneau bleu annonce-t-il dans 200 mètres ?","Какое изменение дороги через 200 метров показывает синий знак?",[
 ["La voie de droite se rabat sur celle de gauche","Правая полоса сливается с левой"],
 ["La voie de gauche rejoint celle de droite","Левая полоса сливается с правой"],
 ["Une troisième voie apparaît par la gauche","Слева появляется третья полоса"],
 ["Les deux voies deviennent des sorties séparées","Обе полосы превращаются в отдельные съезды"]
],1,"Le trait de droite continue tout droit, tandis que le trait de gauche converge vers lui. Le panonceau indique la distance jusqu’au changement annoncé.","Правая линия продолжается прямо, а левая сходится с ней. Табличка указывает расстояние до изменения."),
q(2,"cr-ombre-place","En remontant la rue principale vers l’arche, où le contraste entre soleil et ombre risque-t-il de masquer une personne qui traverse cette rue ?","Если ехать по главной улице к арке, где контраст между солнцем и тенью может скрыть человека, переходящего эту улицу?",[
 ["Au niveau de la traversée qui coupe la grande chaussée avant l’arche","На переходе через широкую проезжую часть перед аркой"],
 ["Uniquement devant les vitrines entièrement ensoleillées à droite","Только у полностью освещённых витрин справа"],
 ["Sur le chemin balisé en vert au-dessus de l’arche","На отмеченной зелёным дорожке над аркой"],
 ["Au milieu de l’emplacement peint en bleu, en dehors de la rue principale","Посреди синей площадки вне главной улицы"]
],0,"La traversée qui coupe la largeur de la rue principale est dans l’ombre. Celle au premier plan à droite est sur une branche latérale et présente un éclairage différent.","Переход поперёк широкой главной улицы находится в тени. Ближний переход справа идёт через боковой проезд и освещён иначе."),
q(0,"cr-portail-rodez","Je veux déposer quelqu’un devant la grille. Distinctement du « P » visible à gauche, quel message donne le symbole rond fixé à la grille ?","Я хочу высадить пассажира перед воротами. Что означает круглый знак на воротах, в отличие от видимого слева символа «P»?",[
 ["Stationnement gratuit, mais de courte durée","Бесплатная кратковременная парковка"],
 ["Seul le stationnement est interdit ; l’arrêt reste autorisé","Запрещена только стоянка; остановка разрешена"],
 ["L’arrêt et le stationnement sont tous deux interdits","Запрещены и остановка, и стоянка"],
 ["L’accès est réservé aux habitants","Въезд разрешён только жильцам"]
],2,"Il faut lire les deux marques rouges qui forment une croix sur le fond bleu : le symbole signifie « arrêt et stationnement interdits ». Une seule diagonale n’aurait pas la même signification.","Две красные линии образуют крест на синем фоне: этот знак означает запрет остановки и стоянки. Одна диагональная линия имела бы другое значение."),
];
