/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : arrêté du 24 novembre 1967 sur la signalisation, et Code de la route R417-10 ;
 * les indications des installations figurent sur les photographies.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d0530-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'station','À côté du grand panneau « Entrée », quel type de véhicule est représenté dans le cercle bordé de rouge ?','Какой вид транспорта изображён на знаке в красном круге рядом с большим указателем «Въезд»?',[
  ['Un véhicule affecté au transport de marchandises','Грузовое транспортное средство'],
  ['Une motocyclette','Мотоцикл'],
  ['Un autocar de transport de voyageurs','Пассажирский автобус'],
  ['Une voiture tractant une caravane','Легковой автомобиль с жилым прицепом']
],0,'Le cercle montre un camion avec un compartiment de chargement. Je vérifie cette signalisation propre aux véhicules de transport de marchandises plutôt que de me fier à la seule flèche « Entrée ».','В круге изображён грузовик с грузовым отсеком. Водителю грузового транспорта нужно учитывать этот знак, а не только стрелку «Въезд».'),
q(9,'prrail','J’envisage de laisser la voiture et de poursuivre en transport collectif. Sur cette photo d’aménagement, où se situe le quai couvert par rapport aux rails visibles depuis la passerelle ?','Я хочу оставить машину и дальше ехать на общественном транспорте. Где на фотографии стройки находится крытая платформа относительно путей, если смотреть с пешеходного моста?',[
  ['À gauche des rails, contre le bâtiment blanc','Слева от путей, у белого здания'],
  ['À droite des rails, sous le long abri clair','Справа от путей, под длинным светлым навесом'],
  ['Entre les deux rails de la même voie','Между двумя рельсами одного пути'],
  ['Sur la passerelle, au-dessus des rails','На пешеходном мосту над путями']
],1,'Le long auvent clair et le quai sont à droite des voies ferrées, du côté de l’espace accessible depuis la rue. La photo montre un aménagement, pas ses horaires ou son état de service actuel.','Длинный светлый навес и платформа находятся справа от железнодорожных путей, со стороны улицы. Фото показывает инфраструктуру, а не актуальное расписание или режим работы.'),
q(9,'bikebox','J’arrive à vélo avant de prendre le train. Parmi les deux ensembles grillagés visibles, dans lequel aperçoit-on déjà au moins un vélo ?','Я приехал к поезду на велосипеде. В каком из двух видимых решётчатых блоков уже заметен хотя бы один велосипед?',[
  ['Dans l’ensemble de gauche','В блоке слева'],
  ['Dans les deux ensembles','В обоих блоках'],
  ['Dans l’ensemble de droite','В блоке справа'],
  ['Dans aucun des deux ensembles','Ни в одном из двух блоков']
],2,'On distingue des roues et un cadre derrière la grille du bloc de droite. Le dispositif permet de laisser le vélo à la gare, mais il faut vérifier les conditions d’usage avant d’occuper un compartiment.','За решёткой правого блока видны колёса и рама. Здесь можно оставить велосипед перед поездкой, но сначала нужно проверить условия использования отделения.'),
q(9,'hydrobus','Quel carburant le petit losange vert près des pictogrammes d’accessibilité indique-t-il pour ce bus ?','Какое топливо обозначено маленьким зелёным ромбом рядом со значками доступности на автобусе?',[
  ['Le gazole B7','Дизель B7'],
  ['L’essence E10','Бензин E10'],
  ['Le GPL','Сжиженный углеводородный газ (GPL)'],
  ['L’hydrogène','Водород']
],3,'Le petit losange affiche « H₂ GAS », où H₂ désigne l’hydrogène. Ni la couleur de la carrosserie ni le logo de marque ne suffiraient pour l’identifier.','На маленьком ромбе написано «H₂ GAS»: H₂ обозначает водород. По цвету кузова или эмблеме производителя топливо определить нельзя.'),
q(9,'pumpcompare','Ma trappe à carburant porte le code B7. Dans la rangée photographiée, quel pistolet dois-je sélectionner ?','На лючке бака моей машины указано B7. Какой из показанных заправочных пистолетов нужно выбрать?',[
  ['Le pistolet de droite','Правый пистолет'],
  ['Le pistolet du milieu','Средний пистолет'],
  ['Le pistolet de gauche','Левый пистолет'],
  ['Aucun : le code B7 n’apparaît pas sur cette pompe','Ни один: кода B7 на колонке нет']
],0,'L’étiquette carrée « B7 » se trouve au-dessus du pistolet de droite. Les deux autres portent « E5 ». Je compare les codes imprimés plutôt que la seule couleur des poignées.','Квадратная маркировка «B7» стоит над правым пистолетом. На двух остальных написано «E5». Сравниваю обозначения, а не только цвет рукояток.'),
q(4,'radarfeedback','L’appareil est marqué « Vous roulez à ». Sur la photo, qu’affiche-t-il réellement dans sa zone lumineuse ?','На устройстве написано «Ваша скорость». Что на фотографии действительно видно в его светящейся части?',[
  ['Une vitesse chiffrée, sans avertissement','Числовое значение скорости без предупреждения'],
  ['Un message qui demande de ralentir, avec un triangle','Предупреждение с треугольником, призывающее снизить скорость'],
  ['Un signal vert qui m’invite à accélérer','Зелёный сигнал, предлагающий ускориться'],
  ['Un montant d’amende à régler sur place','Размер штрафа, который нужно оплатить на месте']
],1,'La zone lumineuse montre un triangle et les mots « PRUDENCE RALENTIR ». Cet affichage avertit le conducteur ; il ne remplace pas un panneau réglementaire de vitesse maximale.','На табло видны треугольник и слова «Осторожно, снизьте скорость». Это предупреждение, а не замена дорожного знака ограничения скорости.'),
q(9,'carpoolnew','L’abri ressemble à un arrêt de bus. Quel usage précis annonce pourtant le panneau jaune au-dessus ?','Навес похож на автобусную остановку. Какое назначение на самом деле указано на жёлтой табличке сверху?',[
  ['Attendre un bus municipal régulier','Ждать обычный городской автобус'],
  ['Louer une voiture pour la conduire seul','Арендовать машину для самостоятельной поездки'],
  ['Retrouver un conducteur ou des passagers pour covoiturer sur une longue distance','Встретиться с водителем или пассажирами для совместной дальней поездки'],
  ['Attendre une navette obligatoire vers un parc-relais','Ждать специальный автобус до перехватывающей парковки']
],2,'Le panneau porte « Covoiturage longue distance ». La forme de l’abri ne suffit pas à définir le service : je lis son indication.','На табличке написано «Covoiturage longue distance» («совместные дальние поездки»). По форме навеса нельзя определить услугу; нужно прочитать указатель.'),
q(4,'motolimit','Ma moto est bien plus basse que la limite de 2,2 m. Puis-je tout de même entrer dans ce parking par l’accès montré ?','Мой мотоцикл намного ниже ограничения 2,2 м. Могу ли я въехать на эту парковку через показанный въезд?',[
  ['Oui, sous réserve de ne pas toucher le portique','Да, если не задеть ограничитель высоты'],
  ['Oui, uniquement si je circule à côté de la voiture photographiée','Да, но только рядом с машиной на фото'],
  ['Non, car la moto est visée par une interdiction distincte du contrôle de hauteur','Нет, для мотоциклов действует отдельный запрет независимо от высоты'],
  ['Non, car le panneau circulaire sur la gauche interdit toutes les voitures et toutes les motos','Нет, левый круглый знак запрещает въезд всех машин и мотоциклов']
],2,'Le cercle de droite limite la hauteur à 2,2 m. À gauche, le cercle avec une silhouette de moto indique séparément que cet accès est interdit aux motos.','Круглый знак справа ограничивает высоту значением 2,2 м. Слева отдельный круглый знак с мотоциклом запрещает въезд мотоциклам.'),
];
