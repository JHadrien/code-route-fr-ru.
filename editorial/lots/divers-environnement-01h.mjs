/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R110-2, R417-10 et arrêté du 24 novembre 1967 ;
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F2878 (contrôle technique).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'de01-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'tow','Je stationne malgré le panneau photographié. Quel risque supplémentaire la plaque sous le disque annonce-t-elle expressément ?','Я оставляю машину вопреки знаку на фото. О каком дополнительном последствии прямо предупреждает табличка под круглым знаком?',[
  ['Un tarif de stationnement plus élevé après une heure','Повышенная плата за стоянку через час'],
  ['L’enlèvement possible de la voiture vers la fourrière','Возможная эвакуация машины на штрафстоянку'],
  ['La nécessité d’acheter un disque de stationnement','Необходимость купить парковочный диск'],
  ['La fermeture de la rue à certaines heures','Закрытие улицы в определённые часы']
],1,'La plaque porte « Mise en fourrière immédiate » : le message ne concerne ni un paiement ni la durée du stationnement.','На табличке написано «Mise en fourrière immédiate» («немедленная эвакуация на штрафстоянку»). Речь не о плате и не о длительности стоянки.'),
q(4,'lightcar','Sur cette aire, je cherche le stationnement prévu pour mon type de véhicule. Quel véhicule le panonceau sous le « P » représente-t-il ?','На этой площадке я ищу стоянку для своего типа транспортного средства. Какое транспортное средство изображено на табличке под буквой «P»?',[
  ['Un poids lourd avec remorque','Грузовик с прицепом'],
  ['Un autocar','Междугородний автобус'],
  ['Une motocyclette','Мотоцикл'],
  ['Une voiture particulière','Легковой автомобиль']
],3,'Le profil noir sous le « P » est celui d’une voiture particulière. J’utilise ce pictogramme plutôt que de me fier uniquement aux véhicules déjà garés.','Чёрный силуэт под буквой «P» изображает легковой автомобиль. Ориентироваться нужно по табличке, а не только по машинам, которые уже стоят рядом.'),
q(4,'roadcontrol','Quel service automobile l’enseigne rouge sur la façade verte annonce-t-elle ?','Какая услуга для автомобилистов указана красными буквами на зелёном фасаде?',[
  ['La vente de véhicules d’occasion','Продажа подержанных машин'],
  ['L’établissement de contrats d’assurance','Оформление страховых договоров'],
  ['Le contrôle technique automobile','Технический осмотр автомобилей'],
  ['L’immatriculation et le retrait des plaques','Регистрация автомобилей и выдача номерных знаков']
],2,'On lit « Centre de contrôle technique automobile » sur la façade. En France, pour le contrôle réglementaire, je cherche un centre agréé.','На фасаде написано «Центр технического осмотра автомобилей». Во Франции обязательный техосмотр проходят в аккредитованном центре.'),
q(4,'type2','Je conduis une voiture à essence non rechargeable et je voudrais simplement m’arrêter pour déposer un passager. Que m’indique le panneau de gauche avec son panonceau ?','Я еду на бензиновой машине без возможности зарядки и хочу лишь высадить пассажира. Что означает знак слева вместе с табличкой под ним?',[
  ['Ma voiture n’est pas concernée, car seul le stationnement est interdit','Ограничение на меня не распространяется: запрещена только стоянка'],
  ['Je ne peux pas m’arrêter : l’exception indiquée concerne la recharge électrique','Мне нельзя останавливаться: указанное исключение относится к зарядке электротранспорта'],
  ['Toutes les voitures peuvent s’arrêter à condition de mettre les feux de détresse','Любая машина может остановиться, если включить аварийную сигнализацию'],
  ['Seules les motos sont soumises à l’interdiction','Запрет относится только к мотоциклам']
],1,'La croix rouge interdit à la fois l’arrêt et le stationnement. Le panonceau « SAUF » représente une voiture avec une prise ; l’installation de recharge confirme à quoi sert cet emplacement.','Красный крест запрещает и остановку, и стоянку. На табличке «кроме» изображён автомобиль с вилкой, а зарядная колонка показывает назначение места.'),
q(9,'greenway','Je veux poursuivre à vélo sur l’itinéraire fléché. Comment lire les deux panneaux sur le même poteau ?','Я хочу продолжить путь на велосипеде по обозначенному маршруту. Как понять два знака на одной стойке?',[
  ['La voie verte commence tout droit et le vélo doit continuer en face','Зелёный маршрут начинается прямо впереди, велосипедист должен ехать прямо'],
  ['La voie verte se termine ici et l’itinéraire vélo est fléché à gauche','Зелёная дорога здесь заканчивается, а велосипедный маршрут уходит налево'],
  ['La barre rouge interdit de continuer à vélo, même en suivant la flèche','Красная черта запрещает ехать на велосипеде даже по стрелке'],
  ['La voie verte se termine ici et l’itinéraire vélo est fléché à droite','Зелёная дорога здесь заканчивается, а велосипедный маршрут уходит направо']
],1,'Le panneau bleu du bas est barré : il marque la fin de la voie verte, pas une interdiction générale du vélo. La flèche du jalon cyclable pointe à gauche.','Синий знак внизу перечёркнут: это конец зелёной дороги, а не общий запрет на велосипеды. Указатель велосипедного маршрута направлен налево.'),
q(9,'fastcharge','Je vérifie la compatibilité avec mon véhicule avant de brancher un câble. Quel type de connecteur est écrit près du support de la borne n° 3 ?','Перед подключением я проверяю, подходит ли разъём моей машине. Какой тип разъёма указан возле держателя на зарядной колонке № 3?',[
  ['CHAdeMO','CHAdeMO'],
  ['Type 1','Type 1'],
  ['CCS','CCS'],
  ['Type 2','Type 2']
],2,'Le petit marquage blanc « CCS » est juste à gauche du support du câble sur la borne n° 3. Je compare cette indication au type de prise accepté par mon véhicule.','Мелкая белая надпись «CCS» видна слева от держателя кабеля на колонке № 3. Я сверяю её с типом разъёма, который поддерживает моя машина.'),
];
