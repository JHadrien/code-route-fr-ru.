/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R317-8 ; arrêté du 24 novembre 1967 sur la signalisation ;
 * https://www.service-public.gouv.fr/particuliers/actualites/A14389.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d05-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'chain','J’examine seulement le côté visible de cette voiture. Sur quelles roues distingue-t-on un équipement antidérapant installé ?','Я рассматриваю только видимую сторону машины. На каких колёсах заметно установленное противоскользящее оборудование?',[
  ['Sur la roue avant seulement','Только на переднем колесе'],
  ['Sur les deux roues visibles, à l’avant et à l’arrière','На обоих видимых колёсах, спереди и сзади'],
  ['Sur la roue arrière seulement','Только на заднем колесе'],
  ['Sur aucune roue : l’équipement est seulement posé au sol','Ни на одном: оборудование просто лежит на земле']
],1,'On voit les éléments métalliques et les attaches sur chacun des deux pneus du même côté. La photo ne permet pas de vérifier les roues du côté opposé.','На каждой из двух шин с видимой стороны заметны металлические элементы и крепления. По снимку нельзя проверить колёса на противоположной стороне.'),
q(9,'bikepark','Je veux laisser mon vélo près de la gare et poursuivre en train. Comment le vélo photographié est-il placé sur l’équipement ?','Я хочу оставить велосипед у вокзала и дальше ехать на поезде. Как велосипед на фото размещён на этом оборудовании?',[
  ['Les deux roues sont au sol, contre un arceau classique','Оба колеса стоят на земле рядом с обычной дугой'],
  ['Le vélo est suspendu verticalement par un crochet au plafond','Велосипед висит вертикально на потолочном крюке'],
  ['Les roues reposent sur un rail au-dessus du sol','Колёса стоят на направляющей над землёй'],
  ['Le vélo est rangé à l’intérieur d’un casier fermé','Велосипед находится внутри закрытого шкафа']
],2,'On distingue un rail métallique bleu qui porte les roues au-dessus du sol, près de la clôture. C’est un équipement pour stationner un vélo avant de poursuivre le trajet.','Виден синий металлический рельс у ограды: он удерживает колёса над землёй. Это оборудование для стоянки велосипеда перед продолжением поездки.'),
q(4,'snowaid','Je dois préparer mon équipement pour la neige. Sur la photo, où les véhicules et les personnes se sont-ils regroupés pour cette opération, par rapport au flot de circulation ?','Мне нужно подготовить зимнее оснащение. Где на фотографии машины и люди собрались для этого по отношению к движущемуся потоку?',[
  ['Sur le côté droit visible, en retrait du flot de circulation','Справа на фотографии, в стороне от движущегося потока'],
  ['Sur le côté gauche, derrière le camion rouge','Слева за красным грузовиком'],
  ['Au milieu du flot entre les deux sens de circulation','Посередине потока между встречными направлениями'],
  ['Sur une aire couverte au fond de la photo','На крытой площадке в глубине кадра']
],0,'Les véhicules immobilisés et les personnes sont regroupés sur le bord droit. La circulation passe à côté ; je ne m’installe pas dans une voie qui reste ouverte à la circulation.','Остановившиеся машины и люди находятся у правого края. Поток движется рядом; нельзя устанавливать оснащение на полосе, открытой для движения.'),
q(4,'roofwidth','Je cherche un parking pour ma visite. Quel lieu est associé au « P » sur le cartouche du milieu ?','Я ищу парковку для посещения. Какое место указано на средней табличке под буквой «P»?',[
  ['La gare routière','Автовокзал'],
  ['L’aéroport','Аэропорт'],
  ['Le centre commercial','Торговый центр'],
  ['Le Musée de la Bresse, Domaine des Planons','Музей Бресса, усадьба Планон']
],3,'Le cartouche du milieu porte « Musée de la Bresse / Domaine des Planons ». Le cartouche inférieur donne une indication distincte de distance.','На средней табличке написано «Musée de la Bresse / Domaine des Planons». Нижняя табличка отдельно показывает расстояние.'),
q(4,'weightlimit','Sur ce panneau ancien, une valeur est entourée de rouge et l’autre se trouve sur la plaque rectangulaire. Quelle lecture respecte ces deux indications ?','На старом знаке одно число в красном круге, другое — на прямоугольной табличке. Как правильно прочитать оба указания?',[
  ['La valeur de 1,5 t concerne la masse ; la restriction est annoncée à 70 m','1,5 т — значение массы; до места действия ограничения указано 70 м'],
  ['La valeur de 1,5 m concerne la hauteur ; la limitation vaut pendant 70 m','1,5 м — ограничение высоты; оно действует на протяжении 70 м'],
  ['La valeur de 70 t concerne la masse ; il reste 1,5 m jusqu’à l’interdiction','70 т — значение массы; до начала ограничения осталось 1,5 м'],
  ['Les deux valeurs indiquent une vitesse, l’une en ville et l’autre après le virage','Оба числа указывают скорость: одно в населённом пункте, другое после поворота']
],0,'Le cercle porte une ancienne écriture de « 1,5 t » et la plaque inférieure indique « À 70 m ». Le « m » situe l’endroit annoncé, pas une masse ni une longueur de restriction.','В круге старое написание «1,5 т», внизу — «À 70 m» («через 70 м»). Метры указывают расстояние до места, а не массу или протяжённость ограничения.'),
];
