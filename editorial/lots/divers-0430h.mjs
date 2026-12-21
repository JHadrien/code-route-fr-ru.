/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : arrêté du 24 novembre 1967 sur la signalisation, art. 2-1 ;
 * Code de la route, notamment R312-2 (masse autorisée).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d0430-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'endban','J’arrive à hauteur de ce panneau sur le côté droit. Cette interdiction de stationner s’applique-t-elle encore après le mât ?','Я подъезжаю к этому знаку на правой стороне улицы. Продолжается ли этот запрет стоянки после стойки?',[
  ['Oui, elle commence au niveau du mât','Да, запрет начинается у стойки'],
  ['Non, le panonceau indique que cette interdiction prend fin au niveau du mât','Нет, табличка показывает, что этот запрет заканчивается у стойки'],
  ['Oui, et la flèche l’étend aux deux côtés de la rue','Да, и стрелка распространяет запрет на обе стороны улицы'],
  ['Non, car une interdiction de stationner ne concerne jamais la chaussée','Нет, потому что запрет стоянки никогда не относится к проезжей части']
],1,'La flèche noire vers le bas indique la fin de cette prescription. Cela ne permet pas de se garer sur un passage piéton, sur le trottoir ou à un autre endroit réservé.','Чёрная стрелка вниз обозначает конец действия этого запрета. Это не разрешение парковаться на переходе, тротуаре или в другом месте с ограничениями.'),
q(4,'weighbridge','Le personnel du site me demande d’avancer sur la plateforme de pesée. Quel emplacement de la photo désigne-t-il ?','Сотрудник площадки просит заехать на весовую платформу. Какое место на фото он имеет в виду?',[
  ['La voie de circulation à gauche, après la bordure','Проезжую часть слева за бордюром'],
  ['Le stationnement sous l’auvent près des voitures','Место под навесом рядом с машинами'],
  ['Le grand rectangle encadré par du métal, au premier plan','Большой прямоугольник в металлической рамке на переднем плане'],
  ['L’espace au pied des fenêtres, hors du rectangle','Участок под окнами за пределами прямоугольника']
],2,'Le plateau du pont-bascule est intégré au sol : la bordure métallique dessine tout son pourtour. Une mesure de masse réelle ne se fait pas en laissant une partie du véhicule hors de ce plateau.','Платформа автомобильных весов встроена в покрытие, а её границы образует металлическая рама. Для взвешивания часть машины не должна оставаться вне этой платформы.'),
q(4,'motobay','Je suis à moto et je lis le panonceau inférieur. Dans quelle partie de la rangée l’indication de stationnement s’applique-t-elle, par rapport au poteau ?','Я на мотоцикле и смотрю на нижнюю табличку. На какую часть ряда распространяется указание о стоянке относительно стойки?',[
  ['Uniquement vers la droite','Только направо от стойки'],
  ['Uniquement vers la gauche','Только налево от стойки'],
  ['Uniquement à la place directement sous le poteau','Только на место непосредственно под стойкой'],
  ['Dans les deux directions le long de la rangée','В обе стороны вдоль ряда']
],3,'Le panonceau du bas porte une flèche à deux pointes, vers la droite et vers la gauche. Le dessin de moto sur le panonceau au-dessus indique la catégorie concernée.','На нижней табличке стрелка направлена и вправо, и влево. Мотоцикл выше обозначает категорию транспортных средств.'),
q(4,'floodpark','Je tracte une remorque porte-bateau. Entre les messages sur la route et ceux sur le stationnement, quelle indication du mât concerne mon ensemble à l’arrêt prolongé ?','Я тяну прицеп с лодкой. Какие указания на стойке относятся к длительной стоянке моего состава, а не к проезду по дороге?',[
  ['Le stationnement des bateaux et remorques est interdit dans les deux directions indiquées','Стоянка лодок и прицепов запрещена в обоих указанных направлениях'],
  ['Les remorques doivent stationner à droite seulement','Прицепы должны парковаться только справа'],
  ['Le stationnement des remorques est libre lorsque la chaussée est sèche','Когда дорога сухая, прицепы можно парковать без ограничений'],
  ['Les deux flèches indiquent un stationnement réservé aux remorques','Две стрелки обозначают парковку, зарезервированную для прицепов']
],0,'Sous le disque d’interdiction se lisent « BATEAUX ET REMORQUES » puis deux flèches opposées. L’avertissement « ROUTE SUBMERSIBLE » concerne une autre question : la possibilité de circuler selon la marée.','Под круглым запрещающим знаком написано «лодки и прицепы», ниже — стрелки в обе стороны. Предупреждение о затапливаемой дороге относится к проезду в зависимости от прилива.'),
q(4,'haul','Quel détail visible identifie spécialement le régime de ce transport chargé ?','Какая видимая деталь указывает на особый режим перевозки этого груза?',[
  ['Une plaque à l’avant marquée « transport scolaire »','Табличка спереди с надписью «школьная перевозка»'],
  ['Une plaque à l’avant marquée « convoi exceptionnel »','Табличка спереди с надписью «негабаритная перевозка»'],
  ['Un disque à l’avant marquant la vitesse maximum « 30 »','Круглый знак спереди с максимальной скоростью «30»'],
  ['Un disque « A » à l’avant pour un conducteur novice','Диск «A» спереди для водителя-новичка']
],1,'L’inscription « CONVOI EXCEPTIONNEL » est visible à l’avant du camion. Le seul aspect du bateau ne permet pas de déduire la largeur exacte de l’ensemble.','Спереди на грузовике видна надпись «CONVOI EXCEPTIONNEL» («негабаритная перевозка»). Только по виду лодки нельзя точно определить ширину всей машины с грузом.'),
q(4,'carcarrier','Avant d’évaluer la hauteur de cet ensemble, je regarde la disposition des voitures chargées. Où se trouve le véhicule le plus haut du chargement visible ?','Прежде чем оценить высоту этого состава, я смотрю на расположение машин. Где находится самая высокая из показанных погруженных машин?',[
  ['Sur le niveau inférieur, derrière la cabine','На нижнем уровне позади кабины'],
  ['Sur la chaussée, à côté du porte-voitures','На дороге рядом с автовозом'],
  ['Sur un niveau supérieur au-dessus d’autres véhicules','На верхнем уровне над другими машинами'],
  ['Il n’y a qu’un seul plan de chargement, au niveau des roues du camion','Есть только одна грузовая площадка на уровне колёс грузовика']
],2,'On distingue des voitures sur des plateformes superposées. Pour le gabarit, il faut tenir compte du point haut du véhicule chargé et pas seulement de la hauteur du camion à vide.','Машины стоят на площадках одна над другой. При оценке габарита нужно учитывать верхнюю точку гружёного состава, а не только высоту пустого автовоза.'),
q(4,'grocery','Devant le commerce, le panneau central porte une seule barre oblique. Quel autre panneau dans la scène porte au contraire deux barres croisées ?','Перед магазином на центральном знаке одна диагональная черта. На каком другом знаке на фото, наоборот, две пересекающиеся черты?',[
  ['La plaque rectangulaire près de l’entrée gauche','На прямоугольной табличке у левого входа'],
  ['L’affiche posée au sol près des cagettes','На объявлении у ящиков'],
  ['Aucun : il n’y a pas de deuxième panneau circulaire','Ни на каком: второго круглого знака нет'],
  ['Le disque au-dessus du marquage de la place à droite','На круглом знаке над разметкой места справа']
],3,'Le disque de droite porte une croix rouge et est accompagné d’un panonceau. La croix et la diagonale simple du panneau central ne désignent pas la même interdiction.','На круглом знаке справа красный крест; под ним есть дополнительная табличка. Крест и одна диагональная черта на центральном знаке обозначают разные запреты.'),
];
