/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R417-2 et arrêté du 24 novembre 1967 sur la signalisation ; voir les pictogrammes de paiement publiés par VINCI Autoroutes.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d02-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'townew','Je n’ai pas de badge et je lis la signalisation au premier plan. Dois-je m’arrêter au niveau du panneau ou au poste annoncé ?','У меня нет транспондера. Судя по знакам на переднем плане, нужно остановиться у стойки со знаками или на указанном пункте оплаты?',[
  ['Au pied du panneau, avant de rejoindre les cabines','У стойки со знаками, до подъезда к кабинам'],
  ['Au poste de péage annoncé à 300 m','На пункте оплаты, до которого указано 300 м'],
  ['Au poste annoncé à 70 m','На пункте оплаты, до которого указано 70 м'],
  ['Nulle part : il s’agit d’un péage en flux libre','Нигде: это оплата без остановки']
],1,'Le panonceau « 300 m » donne la distance jusqu’au poste de péage. Le panneau circulaire « 70 » fixe une vitesse maximale d’approche ; il ne donne pas une distance.','Табличка «300 m» показывает расстояние до пункта оплаты. Круглый знак «70» указывает ограничение скорости при подъезде, а не расстояние.'),
q(4,'weigh','Je cherche une place au plus près et je lis plusieurs valeurs. Quelle distance est indiquée juste sous le carré bleu avec la lettre « P » ?','Я ищу ближайшую парковку и вижу несколько чисел. Какое расстояние указано прямо под синим квадратом с буквой «P»?',[
  ['150 m','150 м'],
  ['40 m','40 м'],
  ['20 m','20 м'],
  ['3,5 m','3,5 м']
],2,'Le petit cartouche sous le « P » indique « 20 m ». Le « 40 m » est sous le panneau de poids ; « Parking 150 m » appartient à l’autre ensemble de flèches.','На маленькой табличке под буквой «P» указано «20 м». Отметка «40 м» стоит под знаком ограничения массы, а «Parking 150 m» относится к другой группе указателей.'),
q(4,'tollstop','Je souhaite payer par carte. Où se trouve le pictogramme de carte au-dessus des voies sur cette photo ?','Я хочу заплатить картой. Где на фотографии находится значок карты над полосами?',[
  ['Dans le groupe de droite, à gauche du « t » orange','В правой группе, слева от оранжевой буквы «t»'],
  ['Dans le groupe de gauche, à gauche de la flèche verte','В левой группе, слева от зелёной стрелки'],
  ['Au milieu du panneau rond « Halte péage »','Посередине круглого знака «Halte péage»'],
  ['La photo ne montre aucun pictogramme de carte','На фото нет значка карты']
],0,'Le pictogramme blanc représente des cartes superposées, à côté du « t » à droite. Le « t » orange seul indique le télépéage, pas le paiement par carte.','Белый значок в правой группе изображает две карты рядом с буквой «t». Одна оранжевая буква «t» указывает на оплату транспондером, а не картой.'),
q(4,'barlock','Avant de repartir avec cette voiture, je repère la barre rouge encore en place. Quel organe immobilise-t-elle ?','Перед поездкой на этой машине я замечаю установленную красную штангу. Какой орган управления она блокирует?',[
  ['La pédale de frein','Педаль тормоза'],
  ['Le levier du frein de stationnement','Рычаг стояночного тормоза'],
  ['Le levier de vitesses','Рычаг переключения передач'],
  ['Le volant','Рулевое колесо']
],3,'La barre se fixe en travers de la jante du volant : c’est un antivol mécanique. Le conducteur doit retirer son propre antivol avant de rouler.','Штанга закреплена поперёк обода руля: это механический противоугонный блокиратор. Перед поездкой водитель должен снять свой блокиратор.'),
q(4,'meter','Avant l’achat de la voiture, je veux vérifier le kilométrage total au compteur. Est-ce la valeur que montre l’afficheur photographié ?','Перед покупкой машины я хочу проверить общий пробег. Именно ли его показывает дисплей на фотографии?',[
  ['Oui : tout chiffre suivi de « km » est le kilométrage total','Да: любое число с обозначением «км» показывает общий пробег'],
  ['Non : « TRIP » indique le compteur partiel, pas le total','Нет: «TRIP» показывает пробег за отдельную поездку, а не общий'],
  ['Oui : la présence d’une décimale confirme le kilométrage total','Да: наличие десятичного знака подтверждает общий пробег'],
  ['Non : ce chiffre indique la vitesse instantanée','Нет: это текущая скорость']
],1,'Le mot « TRIP » est affiché à gauche du nombre. Il identifie le compteur partiel ; pour vérifier le total, je cherche l’affichage du kilométrage général.','Слева от числа видно слово «TRIP». Это счётчик пробега за отдельную поездку; для проверки общего пробега нужно вывести другой показатель.'),
q(4,'paid','Le panneau carré sous le nom de la commune porte un petit pictogramme dans l’angle droit. Quel régime de stationnement annonce-t-il ?','Под названием города есть квадратный знак с небольшим значком в правом углу. Какой режим стоянки он обозначает?',[
  ['Le stationnement gratuit limité, contrôlé par un disque','Бесплатная стоянка ограниченной длительности с парковочным диском'],
  ['Le stationnement réservé aux résidents, sans paiement','Бесплатная стоянка только для жителей'],
  ['L’entrée dans une zone de stationnement payant','Въезд в зону платной стоянки'],
  ['L’interdiction totale de s’arrêter, quel que soit le motif','Полный запрет остановки независимо от причины']
],2,'Le petit dessin en bas à droite représente un horodateur. Sur ce panneau d’entrée de zone, il annonce le stationnement payant. Je vérifie ensuite les horaires et le tarif applicables.','Небольшой рисунок справа внизу изображает паркомат. На знаке въезда в зону он обозначает платную стоянку. Затем проверяю время действия и тариф.'),
];
