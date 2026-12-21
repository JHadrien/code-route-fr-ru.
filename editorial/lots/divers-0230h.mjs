/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R110-2, R417-2 et R417-10 ; https://www.service-public.gouv.fr/particuliers/vosdroits/F31133.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d0230-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'altern2','Le 18 du mois en journée, sur quel côté d’une rue concernée par ce panneau dois-je chercher une place ?','Сегодня 18-е число, дневное время. С какой стороны улицы, где действует этот знак, нужно искать место?',[
  ['Du côté des numéros impairs','Со стороны нечётных номеров домов'],
  ['Du côté des numéros pairs','Со стороны чётных номеров домов'],
  ['Indifféremment des deux côtés','С любой стороны'],
  ['Nulle part : le stationnement est toujours interdit','Нигде: стоянка всегда запрещена']
],1,'Le panneau indique « du 16 au 31 côté pair ». Le 18 appartient à cette période : je cherche du côté des numéros pairs, sous réserve d’une restriction locale sur la place.','На щите указано: «с 16-го по 31-е — на чётной стороне». 18-е входит в этот период: ищу место со стороны чётных номеров, учитывая дополнительные ограничения.'),
q(4,'arraspayment','J’ai quitté ma voiture et je cherche où régler le parking avant de la reprendre. Quel élément visible indique l’emplacement de la caisse ?','Я вышел из машины и ищу, где оплатить стоянку перед выездом. По какой видимой детали можно найти кассу?',[
  ['La mention « CAISSE » en haut de l’abri vitré','По надписи «CAISSE» («касса») вверху застеклённого навеса'],
  ['L’affiche bleue fixée sur le grillage à gauche','По синей табличке на ограде слева'],
  ['Les supports pour vélos derrière les vitres','По стойкам для велосипедов за стеклом'],
  ['Aucun élément : ce parc indique seulement le chemin vers les quais','Ни по чему: здесь указано лишь направление к платформам']
],0,'Le mot « CAISSE » est écrit au-dessus de l’appareil sous l’abri. Les supports à vélos et les affiches du fond ne désignent pas le point de paiement.','Над аппаратом под навесом написано «CAISSE». Велостойки и объявления на заднем плане не указывают место оплаты.'),
q(4,'livraison','Il est 14 h. Je veux déposer quelqu’un sans m’absenter. Que prévoit la ligne du panonceau applicable à cette heure ?','Сейчас 14:00. Я хочу высадить пассажира, не оставляя машину. Что указано в строке таблички, действующей в это время?',[
  ['Un arrêt limité à dix minutes','Остановка не более чем на десять минут'],
  ['Un arrêt réservé aux livraisons à cette heure','В это время остановка только для доставки'],
  ['Un stationnement payant d’une heure','Платная стоянка на один час'],
  ['Un stationnement libre sans limite de temps','Свободная стоянка без ограничения времени']
],0,'La première ligne concerne les livraisons jusqu’à 13 h. En dessous, « arrêt 10 minutes à partir de 13 h » correspond à la situation donnée.','Первая строка относится к доставке до 13:00. Ниже указана «остановка 10 минут с 13:00» — это правило подходит для описанной ситуации.'),
q(4,'millautoll3','Avant de choisir cette voie, j’observe le symbole installé à gauche du passage. Quel moyen de paiement ce symbole signale-t-il ?','Прежде чем выбрать эту полосу, я смотрю на значок слева от проезда. Какой способ оплаты обозначает этот значок?',[
  ['Le paiement en pièces de monnaie','Оплата монетами'],
  ['Le paiement direct par carte bancaire','Оплата банковской картой'],
  ['Le paiement au moyen d’un badge de télépéage','Оплата с помощью транспондера'],
  ['Le paiement auprès d’un agent avec rendu de monnaie','Оплата наличными сотруднику со сдачей']
],2,'Le petit panneau de gauche affiche le « t » seul, symbole du télépéage. Il ne faut pas confondre cette voie équipée avec un péage en flux libre ou une file pour paiement en espèces.','На маленьком знаке слева видна только буква «t» — обозначение оплаты транспондером. Это не свободный проезд без остановки и не полоса для оплаты наличными.'),
];
