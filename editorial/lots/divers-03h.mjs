/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R417-10 et R417-11 ; arrêté du 24 novembre 1967 ;
 * https://www.antai.gouv.fr/particulier/vous-avez-recu-une-amende/ ;
 * https://www.service-public.gouv.fr/particuliers/actualites/A14389.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d03-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'sidepark','Si je me gare à l’endroit signalé et qu’aucune indication locale complémentaire ne l’empêche, comment le pictogramme montre-t-il la position de la voiture ?','Если я припаркуюсь в обозначенном месте и нет дополнительных местных ограничений, как по знаку должна располагаться машина?',[
  ['Entièrement sur le trottoir, avec les quatre roues au-dessus de la bordure','Целиком на тротуаре, всеми четырьмя колёсами за бордюром'],
  ['En partie sur le trottoir, de part et d’autre de la bordure','Частично на тротуаре, с колёсами по обе стороны бордюра'],
  ['Entièrement sur la chaussée, à distance de la bordure','Целиком на проезжей части, на расстоянии от бордюра'],
  ['Avec l’avant du véhicule perpendiculaire au trottoir','Передней частью перпендикулярно тротуару']
],1,'La voiture dessinée chevauche la ligne coudée de la bordure : un côté du véhicule est plus haut que l’autre. Ce panneau décrit un emplacement aménagé, pas une autorisation générale de se garer sur un trottoir.','Значок машины пересекает ступенчатую линию бордюра: одна сторона машины выше другой. Это указание для оборудованного места, а не общее разрешение парковаться на тротуаре.'),
q(4,'ticket','D’après la phrase sur cet extrait anonymisé d’un avis de contravention, quelles sont la vitesse mesurée par le radar et la vitesse maximale autorisée, dans cet ordre ?','Прочитайте строку из анонимизированного уведомления о нарушении. Каковы скорость, измеренная радаром, и максимально разрешённая скорость — в этом порядке?',[
  ['50 km/h puis 64 km/h','50 км/ч, затем 64 км/ч'],
  ['64 km/h puis 60 km/h','64 км/ч, затем 60 км/ч'],
  ['64 km/h puis 50 km/h','64 км/ч, затем 50 км/ч'],
  ['50 km/h puis 50 km/h','50 км/ч, затем 50 км/ч']
],2,'Le texte distingue « contrôlé par un radar à la vitesse de 64 km/h » et « vitesse limite autorisée de 50 km/h ». La question ne porte pas sur la vitesse retenue après la marge technique.','В строке различаются скорость, измеренная радаром (64 км/ч), и ограничение (50 км/ч). Речь не о зачтённой скорости после вычета технической погрешности.'),
q(4,'valuables','Avant de quitter la voiture, je veux appliquer le conseil donné par les panneaux bleus au-dessus du muret. Que me demandent-ils ?','Перед уходом от машины я хочу выполнить совет с синих табличек над стенкой. Что там рекомендуют?',[
  ['Éviter de laisser des objets de valeur dans la voiture','Не оставлять ценные вещи в машине'],
  ['Garder le ticket de stationnement bien en vue','Оставить парковочный талон на видном месте'],
  ['Laisser les clés du véhicule au gardien','Оставить ключи машины у охраны'],
  ['Laisser le rétroviseur côté rue replié','Сложить зеркало со стороны улицы']
],0,'Les panneaux répètent en trois langues de ne pas laisser d’objets de valeur dans la voiture. Ils ne donnent pas une condition de paiement du parking.','На трёх языках повторяется совет не оставлять в машине ценные вещи. Это не условие оплаты стоянки.'),
q(4,'stopover','Je veux me ranger dans une place libre au premier plan, comme la voiture jaune. Quelle disposition montrent les lignes blanches par rapport à l’allée ?','Я хочу занять свободное место на переднем плане, как жёлтая машина. Как белые линии расположены по отношению к проезду?',[
  ['En créneau, avec la voiture parallèle à l’allée','Параллельная парковка: машина вдоль проезда'],
  ['En épi, avec la voiture en diagonale par rapport à l’allée','Парковка под углом: машина по диагонали к проезду'],
  ['En double file, avec la voiture dans l’allée','Стоянка вторым рядом: машина в проезде'],
  ['En bataille, avec la voiture perpendiculaire à l’allée','Перпендикулярная парковка: машина поперёк направления проезда']
],3,'Les séparations blanches dessinent des rectangles qui s’ouvrent à angle droit sur l’allée le long de la rangée. La voiture jaune est orientée dans le sens de ces places.','Белые линии образуют прямоугольники, открытые под прямым углом к проезду вдоль ряда. Жёлтая машина стоит в направлении этих мест.'),
q(4,'sidewalk','Sur cette photo, qu’est-ce qui réduit immédiatement le passage à pied le long du mur de droite ?','Что именно на этой фотографии сужает проход для пешеходов вдоль стены справа?',[
  ['Des travaux et des barrières de chantier','Дорожные работы и строительные ограждения'],
  ['Une voiture qui occupe l’espace entre la bordure et le mur','Машина, занявшая место между бордюром и стеной'],
  ['Une rangée de poubelles posées contre le mur','Ряд мусорных контейнеров вдоль стены'],
  ['Les potelets noirs visibles du côté opposé','Чёрные столбики с противоположной стороны']
],1,'La voiture bleue se trouve entre le mur et la bordure, dans l’espace de circulation des piétons. Une immobilisation brève ne libérerait pas le trottoir.','Синяя машина занимает пешеходное пространство между стеной и бордюром. Даже если остановиться ненадолго, тротуар останется загороженным.'),
q(4,'parkplaces','Les emplacements de gauche sont vides et délimités. Quel détail de la photo me conduit à vérifier avant d’y stationner ?','Места слева пусты и размечены. Какая деталь на фото подсказывает, что перед парковкой нужно проверить ограничения?',[
  ['La présence de panneaux d’interdiction sur des supports mobiles au bord des places','Запрещающие знаки на переносных стойках у мест'],
  ['L’absence de tout panneau sur la rangée de gauche','Полное отсутствие знаков у левого ряда'],
  ['Une borne de recharge électrique devant chaque place','Зарядная колонка перед каждым местом'],
  ['Un emplacement réservé aux taxis signalé par le mot « TAXIS »','Выделенное место для такси с надписью «TAXIS»']
],0,'Des panneaux circulaires barrés sont posés sur des pieds au bord des places. Un marquage ordinaire et des places vides ne dispensent pas de lire une restriction temporaire.','Перечёркнутые круглые знаки стоят на переносных опорах у парковочных мест. Пустое место с обычной разметкой не отменяет временное ограничение.'),
q(4,'snowrule','Le panonceau inférieur précise la période de l’obligation annoncée. Quelle période indique-t-il ?','Нижняя табличка уточняет период действия требования знака. Какой период на ней указан?',[
  ['Du 1er octobre au 31 mars','С 1 октября по 31 марта'],
  ['Du 1er novembre au 31 mars','С 1 ноября по 31 марта'],
  ['Du 1er novembre au 30 avril','С 1 ноября по 30 апреля'],
  ['Du 1er décembre au 31 mars','С 1 декабря по 31 марта']
],1,'Sous le panneau de zone, on lit « DU 01/11 AU 31/03 ». Les pictogrammes renvoient à l’équipement hivernal ; le panonceau donne sa période d’application.','Под знаком зоны указано «DU 01/11 AU 31/03» («с 1 ноября по 31 марта»). Пиктограммы указывают на зимнее оснащение, а табличка — на период действия требования.'),
q(4,'apiair','Je lis le petit panneau bleu près du grand arbre, au centre droit. Quel aménagement peut-on effectivement utiliser au premier plan ?','Я смотрю на маленький синий знак рядом с большим деревом, правее центра. Каким оборудованием на переднем плане действительно можно воспользоваться?',[
  ['Une borne de paiement du parking','Автоматом оплаты парковки'],
  ['Une borne de gonflage des pneus','Компрессором для подкачки шин'],
  ['Une table et des bancs pour un pique-nique','Столом и скамейками для пикника'],
  ['Une aire de vidange pour les camping-cars','Пунктом слива для автодомов']
],2,'Le petit panneau bleu indique un emplacement pour pique-nique. La table et les bancs en bois sont visibles devant les rangées de voitures.','Маленький синий знак обозначает площадку для пикника. Деревянные стол и скамейки видны перед рядами машин.'),
];
