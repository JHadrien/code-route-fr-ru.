/* Authentic, independently inspected road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(0,"crn-peage-carte","J’ai seulement une carte bancaire, sans badge. Quel symbole du groupe de droite représente précisément mon moyen de paiement ?","У меня только банковская карта, без транспондера. Какой из символов справа обозначает именно мой способ оплаты?",[
 ["Le « t » orange seul","Только оранжевую букву «t»"],
 ["Les deux rectangles qui représentent des cartes","Два прямоугольника, изображающие карты"],
 ["Le billet et les pièces, sans autre pictogramme","Только банкноту и монеты"],
 ["Une croix rouge allumée","Горящий красный крест"]
],1,"Les deux cartes sont au milieu, entre le « t » du télépéage et les espèces. Une croix rouge au-dessus d’une voie interdit de s’y engager.","Две карты изображены посередине, между буквой «t» для оплаты транспондером и значком наличных. Красный крест над полосой означает, что въезжать на неё нельзя."),
q(2,"crn-non-deneigee","Le premier tronçon paraît praticable. Quelle information à droite m’incite à vérifier l’état de la route avant de poursuivre par temps hivernal ?","Ближайший участок выглядит проезжим. Какая информация справа подсказывает, что зимой нужно проверить состояние дороги, прежде чем ехать дальше?",[
 ["Cette route n’est pas déneigée","Эту дорогу не очищают от снега"],
 ["La chaussée est fermée à toute circulation","Дорога закрыта для всего транспорта"],
 ["Le salage est garanti en permanence","Дорогу постоянно обрабатывают солью"],
 ["Un poste de contrôle est installé au sommet","На вершине установлен контрольный пункт"]
],0,"Le panneau indique « Route non déneigée ». L’absence de neige visible sur le premier tronçon ne dit pas dans quel état se trouve la suite.","На знаке написано, что дорогу не очищают от снега. Отсутствие снега на ближайшем участке не говорит о состоянии дороги дальше."),
q(2,"crn-vuache-ensemble","Quelles consignes le grand ensemble à droite affiche-t-il pour mon véhicule avant l’entrée de l’ouvrage ?","Какие указания показывает большой щит справа для моего автомобиля перед въездом в сооружение?",[
 ["110 km/h au maximum et aucun éclairage demandé","Максимум 110 км/ч, включать фары не требуется"],
 ["90 km/h minimum et feux à éteindre","Минимум 90 км/ч, фары надо выключить"],
 ["70 km/h au maximum et feux à allumer","Максимум 70 км/ч, фары надо включить"],
 ["90 km/h au maximum et feux à allumer","Максимум 90 км/ч, фары надо включить"]
],3,"Le « 90 » entouré de rouge est la limite affichée. Le disque bleu à côté du pictogramme des véhicules porte « Allumez vos feux » : mettez vos feux de croisement avant d’entrer.","Число «90» в красном круге — указанное ограничение. На синем знаке рядом с изображениями машин написано «Включите фары»: включите ближний свет перед въездом."),
q(2,"crn-descente","À la lecture des deux éléments au premier plan, quel profil faut-il anticiper ?","Какой профиль дороги впереди следует ожидать по двум знакам на переднем плане?",[
 ["Une montée de 20 % qui commence immédiatement","Подъём 20 %, который начинается сразу"],
 ["Une pente de 2 % sur toute la route","Уклон 2 % на всём протяжении дороги"],
 ["Une forte descente de 20 % qui commence à 200 m","Крутой спуск 20 %, который начнётся через 200 м"],
 ["Une descente limitée à une longueur de 200 m","Спуск протяжённостью 200 м"]
],2,"La voiture est dessinée en train de descendre et « 20 % » qualifie la pente. « 200 m » est la distance jusqu’au début du danger, et non la longueur de la descente.","Машина изображена на спуске, а «20 %» — величина уклона. «200 м» — расстояние до начала опасного участка, а не длина спуска."),
q(0,"crn-cercle-blanc","En considérant séparément le panneau du haut, quel type d’accès interdit-il à partir du point annoncé ?","Если рассматривать отдельно верхний знак, какой проезд он запрещает начиная с указанного места?",[
 ["La circulation de tout véhicule dans les deux sens","Движение любых транспортных средств в обоих направлениях"],
 ["Seulement le stationnement, dans le sens de la photo","Только стоянку по направлению кадра"],
 ["L’accès dans un seul sens, comme avec un rectangle blanc au centre","Въезд только с одной стороны, как у знака с белым прямоугольником"],
 ["La circulation des seuls poids lourds","Движение только грузовых автомобилей"]
],0,"Le panneau supérieur a un centre blanc sans pictogramme, entouré de rouge : c’est le B0. Ce n’est ni le disque bleu qui figure en dessous, ni le panneau de sens interdit à barre blanche.","У верхнего знака белый центр без символов и красная кайма: это знак запрета движения. Его не следует путать с синим знаком ниже или знаком запрета въезда с белой полосой."),
q(2,"crn-gravillonnage","Pendant les travaux annoncés, à quel changement du revêtement dois-je me préparer, même si le premier plan paraît régulier ?","Какого изменения дорожного покрытия следует ожидать во время указанных работ, даже если на переднем плане оно выглядит ровным?",[
 ["À des rails de tramway sur toute la rue","К трамвайным рельсам вдоль всей улицы"],
 ["À des gravillons qui peuvent diminuer l’adhérence","К дорожной крошке, из-за которой сцепление может снизиться"],
 ["À une couche de neige compactée","К слою укатанного снега"],
 ["À une chaussée obligatoirement inondée","К обязательно затопленной проезжей части"]
],1,"Le panneau annonce des « travaux de gravillonnage ». Des gravillons peuvent rester libres sur la chaussée : adaptez la vitesse, surtout à l’approche d’un virage.","На щите указаны работы по нанесению гравийного покрытия. Отдельные камешки могут остаться на дороге, поэтому снизьте скорость, особенно перед поворотом."),
q(0,"crn-jalonnement-camions","Quelles destinations sont accompagnées d’un symbole de restriction pour le transport de marchandises ?","Рядом с какими пунктами назначения изображён знак ограничения для грузовых транспортных средств?",[
 ["Vichy et Thiers, sur les deux panneaux blancs de gauche","Виши и Тьер, на двух белых указателях слева"],
 ["Saint-Yorre seulement","Только Сен-Йор"],
 ["Le Vernet et Cusset, sur les deux panneaux de droite","Ле-Верне и Кюссе, на двух правых указателях"],
 ["Toutes les destinations visibles sur les deux groupes de panneaux","Все пункты назначения в обеих группах указателей"]
],2,"Le cercle à bord rouge avec la silhouette d’un camion accompagne « Le Vernet » et « Cusset ». On ne peut pas déduire d’ici les restrictions des autres tronçons du réseau.","Круг с красной каймой и силуэтом грузовика стоит рядом с названиями Ле-Верне и Кюссе. По этому снимку нельзя судить об ограничениях на других участках сети."),
q(2,"crn-marge-sous-arche","Sous l’arche, quel détail réduit la marge disponible près du bord gauche, avant les bandes blanches ?","Какая деталь под аркой уменьшает свободное место у левого края дороги перед белыми полосами?",[
 ["Un panneau incliné qui dépasse du trottoir sur la chaussée","Наклонный щит, выступающий с тротуара на проезжую часть"],
 ["Un terre-plein avec un parterre rond","Разделительный островок с круглой клумбой"],
 ["Une voiture en stationnement perpendiculaire","Автомобиль, припаркованный перпендикулярно"],
 ["Une file de cônes au centre des bandes blanches","Ряд конусов посередине белых полос"]
],0,"Près de la sortie de l’arche, à gauche, un objet rectangulaire incliné dépasse de la bordure et repose en partie sur la chaussée.","Слева у выхода из-под арки наклонный прямоугольный предмет выступает за бордюр и частично находится на проезжей части."),
];
