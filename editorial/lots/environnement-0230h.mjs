/*
 * Lectures uniquement d'après les scènes photographiées. Les équipements locaux et anciennes offres ne sont pas un annuaire à jour.
 * Stationnement de recharge (M6i) : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049319384/2026-03-06
 */
const q=(p,fr,ru,a,correct,clue,clueRu)=>({group:9,photo:'env0230-'+p,fr,ru,answers:a,correct,clue,clueRu});
export default [
q('cendre','Deux places sont devant moi. Que montre leur marquage au sol lorsque je compare les zones à gauche et à droite de la borne ?','Передо мной два места. Что видно по разметке слева и справа от колонки?',[
 ['Le symbole de recharge n’est peint que sur la place de gauche','Значок зарядки нанесён только слева'],
 ['Seule la place de droite porte le symbole de recharge','Значок зарядки нанесён только справа'],
 ['Les deux places portent chacune un symbole de recharge','Значок зарядки нанесён на обоих местах'],
 ['Les deux places portent à la place le pictogramme d’un deux-roues','На обоих местах вместо этого изображён двухколёсный транспорт']
],2,'On distingue la silhouette blanche avec prise des deux côtés de la borne. Pour déterminer les conditions exactes d’utilisation, je lis aussi les panneaux.','Белый силуэт с вилкой виден по обе стороны от колонки. Точные условия пользования местами нужно уточнить по знакам.'),
q('abri','Je souhaite utiliser un cadre métallique fixe sans laisser mon vélo directement sous la pluie. Quelle configuration est aménagée ici ?','Я хочу пристегнуть велосипед к неподвижной металлической опоре и не оставить его прямо под дождём. Как здесь устроено место?',[
 ['Les arceaux sont sous un toit et accessibles par le côté ouvert','Дуги находятся под крышей; к ним можно подойти с открытой стороны'],
 ['Des casiers individuels accessibles avec une porte remplacent le toit','Вместо крыши есть отдельные закрытые боксы с дверцами'],
 ['Les arceaux sont tous installés à découvert, à l’extérieur du toit','Все дуги стоят снаружи, под открытым небом'],
 ['Seuls des crochets pour suspendre un vélo au mur sont visibles','Видны только настенные крючки для подвешивания велосипеда']
],0,'Les arceaux sont sous le même toit que les parois ajourées ; le côté au premier plan est ouvert. L’abri protège de la pluie directe mais n’est pas un casier fermé.','Дуги находятся под общей крышей с решётчатыми стенками; сторона на переднем плане открыта. Навес защищает от прямого дождя, но это не закрытый бокс.'),
q('strasbourg','Depuis le premier plan, je veux rejoindre les places du parc relais visibles à droite. Quel indice m’empêche de les rejoindre en coupant tout droit dans ce côté de l’image ?','С переднего плана я хочу попасть к местам перехватывающей парковки справа. По какой детали видно, что нельзя попасть туда напрямую через правую сторону снимка?',[
 ['Une chaîne lâche est tendue seulement entre deux places','Свободная цепь натянута только между двумя местами'],
 ['Une rangée de cônes ferme seulement l’accès aux vélos','Ряд конусов перекрывает только доступ велосипедам'],
 ['Les places sont en contrebas d’une rampe que l’on voit descendre','Места ниже по наклонному съезду, который виден на снимке'],
 ['Un grillage fixe sépare la chaussée de l’aire de stationnement','Проезжую часть отделяет от парковки неподвижная ограда']
],3,'Le grillage vert est visible le long de la chaussée puis devant les voitures à droite. Je poursuis jusqu’à un accès aménagé plutôt que de couper vers le parking.','Зелёная ограда тянется вдоль дороги и перед автомобилями справа. Нужно доехать до предусмотренного въезда, а не срезать путь к парковке.'),
q('ford','Je conserve une photo de cet écran pour comprendre le comportement de la voiture. Quel état de propulsion est affiché dans le bandeau sous le schéma ?','Я сохранил снимок экрана, чтобы разобраться в работе автомобиля. Какой режим тяги указан в строке под схемой?',[
 ['Entraînement par le seul moteur à essence','Движение только на бензиновом двигателе'],
 ['Entraînement électrique','Движение на электротяге'],
 ['Recharge sur une borne avec câble raccordé','Зарядка от подключённой колонки'],
 ['Freinage avec récupération d’énergie','Торможение с рекуперацией энергии']
],1,'Le bandeau porte « Electric Drive ». Il décrit l’état affiché sur cette photo, pas une autonomie électrique garantie.','В строке написано «Electric Drive» («электротяга»). Это режим на снимке, а не обещание определённого запаса хода.'),
q('vichy','Il y a plusieurs services de location dans les environs. Où lire l’identifiant du réseau sur ce vélo précis pour chercher sa consigne de retour ?','В этом районе есть несколько служб проката. Где на этом велосипеде искать название сети, чтобы узнать её правила возврата?',[
 ['Sur la plaque blanche au voisinage de la roue arrière','На белой панели возле заднего колеса'],
 ['Sur un écran au milieu du guidon','На экране в центре руля'],
 ['Sur un boîtier rond accroché à la pédale','На круглой коробке, прикреплённой к педали'],
 ['Sur la face avant du panier noir','На передней части чёрной корзины']
],0,'La plaque blanche près de la roue arrière porte « Vivélo ». Le panier à l’avant ne porte pas l’identifiant visible sur cette photo.','На белой панели возле заднего колеса написано «Vivélo». На передней корзине этого обозначения на снимке нет.'),
];
