/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : Code de la route R110-2, R417-10 et arrêté du 24 novembre 1967 ;
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F2878 (contrôle technique).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d0130-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'taxi','Je cherche une place avec ma voiture personnelle. L’emplacement marqué est vide. Que m’indique le panonceau près de cette place ?','Я ищу место для личной машины. Размеченное место свободно. Что указывает табличка рядом с ним?',[
  ['Je peux stationner dès que la place est vide, car le marquage blanc l’autorise à tous','Можно парковаться, как только место освободилось: белая разметка разрешает это всем'],
  ['Je peux stationner si j’attends dans la voiture, même si la place est réservée','Можно парковаться, если я остаюсь за рулём, даже на зарезервированном месте'],
  ['Le panneau ne concerne que les véhicules livrant des marchandises','Знак касается только машин доставки'],
  ['Le panonceau réserve l’exception aux taxis : je cherche une place ordinaire','Исключение на табличке сделано только для такси: ищу обычное место']
],3,'Le panonceau « SAUF TAXIS » est placé sous l’interdiction de stationner. Une place vide ou un marquage blanc ne supprime pas cette restriction.','Под знаком «Стоянка запрещена» написано «SAUF TAXIS» («кроме такси»). Свободное место или белая разметка не отменяют ограничение.'),
q(4,'stopdrop','Mon passager est prêt à descendre devant le bâtiment. Quelle action correspond à l’exception écrite sous le panneau ?','Пассажир готов выйти возле здания. Какое действие соответствует исключению, указанному на нижней табличке?',[
  ['M’immobiliser juste le temps qu’il descende, en restant aux commandes','Остановиться только на время его высадки, оставаясь за рулём'],
  ['Laisser la voiture sur place le temps de l’accompagner à l’intérieur','Оставить машину на месте и проводить пассажира внутрь'],
  ['Attendre la personne stationné jusqu’à ce qu’elle sorte du bâtiment','Оставить машину на стоянке и ждать человека, пока он выйдет из здания'],
  ['Utiliser la place comme un stationnement payant pour quinze minutes','Занять место как платную стоянку на пятнадцать минут']
],0,'La plaque dit « DÉPOSE À LA VOLÉE AUTORISÉ ». Je reste en mesure de déplacer la voiture et ne l’immobilise que le temps de la descente.','На табличке разрешена «быстрая высадка». Я остаюсь за рулём и останавливаюсь только на время, необходимое для выхода пассажира.'),
q(4,'schoolcar','Quel détail visible permet d’identifier la fonction de la voiture orange ?','Какая видимая деталь указывает, для чего используется оранжевая машина?',[
  ['Une lettre « A » signalant un permis probatoire','Буква «A», обозначающая водителя на испытательном сроке'],
  ['L’inscription « Auto-école » sur le toit','Надпись «Auto-école» («автошкола») на крыше'],
  ['Un lumineux « Taxi » sur le toit','Световой знак «Taxi» на крыше'],
  ['Un disque « Conduite accompagnée » fixé derrière le pare-brise','Диск «Вождение с сопровождающим» за лобовым стеклом']
],1,'Le dispositif orange au-dessus du pare-brise porte les mots « Auto-école ». Ce marquage identifie l’usage du véhicule, sans dire à lui seul qui conduit à cet instant.','На оранжевой табличке над лобовым стеклом написано «Auto-école» («автошкола»). Она указывает назначение машины, но по ней нельзя судить, кто именно за рулём в этот момент.'),
q(4,'radartruck','Je lis l’avis qui annonce ce contrôle. À quelle caractéristique du véhicule se rapporte le nombre entouré de rouge ?','Я читаю щит, предупреждающий об этом контроле. К какой характеристике транспортного средства относится число в красном круге?',[
  ['À sa hauteur, exprimée en mètres','К его высоте в метрах'],
  ['À sa vitesse, exprimée en kilomètres par heure','К его скорости в километрах в час'],
  ['À sa masse, exprimée en tonnes','К его массе в тоннах'],
  ['À sa largeur, exprimée en mètres','К его ширине в метрах']
],2,'Le cercle contient « 3,5 t », au-dessus du dessin d’un camion. L’unité « t » indique les tonnes, pas les mètres ni les kilomètres par heure.','В круге над изображением грузовика написано «3,5 t». Буква t обозначает тонны, а не метры и не километры в час.'),
q(4,'prohibited','Je tracte une caravane et souhaite stationner vingt-cinq heures sur cette aire. Quel choix suit les deux indications du mât central ?','Я еду с жилым прицепом и хочу оставить его на этой площадке на двадцать пять часов. Какое решение соответствует двум указаниям на центральной стойке?',[
  ['Aller à gauche et rester vingt-cinq heures','Поехать налево и остаться на двадцать пять часов'],
  ['Aller à droite et rester vingt-cinq heures','Поехать направо и остаться на двадцать пять часов'],
  ['Aller à gauche et réduire la durée à vingt-quatre heures au plus','Поехать налево и сократить стоянку до двадцати четырёх часов или меньше'],
  ['Aller à droite et réduire la durée à vingt-quatre heures au plus','Поехать направо и сократить стоянку до двадцати четырёх часов или меньше']
],3,'Le pictogramme de la caravane est sur la flèche vers la droite. Sous l’interdiction, le panonceau indique « INTERDIT PLUS DE 24 h ».','Силуэт жилого прицепа находится на указателе направо. Табличка ниже запрещает стоянку дольше двадцати четырёх часов.'),
q(4,'dropbay','Je distingue plusieurs indications au niveau de la gare. Quel symbole est peint directement sur la chaussée au premier plan à droite ?','Возле вокзала я вижу несколько указаний. Какой символ нанесён прямо на проезжую часть справа на переднем плане?',[
  ['Un disque bleu avec une seule barre oblique rouge','Синий круг с одной красной диагональной чертой'],
  ['Un disque bleu avec une croix rouge','Синий круг с красным крестом'],
  ['Un rectangle bleu avec un « P » blanc','Синий прямоугольник с белой буквой «P»'],
  ['Un triangle blanc avec un passage piéton','Белый треугольник с изображением пешеходного перехода']
],1,'Sur le sol, deux barres rouges se croisent. Je distingue ce symbole, associé à l’interdiction d’arrêt et de stationnement, du disque à une seule barre sur les poteaux plus loin.','На дорожном покрытии две красные черты пересекаются. Этот символ соответствует запрету остановки и стоянки, в отличие от кругов с одной чертой на стойках дальше.'),
q(4,'endpark','Je suis venu en voiture pour partir en randonnée. D’après ce panneau, où se trouve l’emplacement prévu pour les véhicules des randonneurs ?','Я приехал на машине, чтобы отправиться в пеший поход. Где, судя по щиту, предусмотрена стоянка для машин участников походов?',[
  ['Au nord du village, au champ de foire','На севере посёлка, на ярмарочной площадке'],
  ['Au sud du village, au départ du sentier','На юге посёлка, у начала тропы'],
  ['Sur la place centrale, devant la mairie','На центральной площади, перед мэрией'],
  ['Au nord du village, près de la gare','На севере посёлка, у вокзала']
],0,'Le panneau mentionne les « véhicules de randonneurs » puis donne deux repères : « au nord du village » et « au champ de foire ».','На щите упомянуты машины участников походов и даны два ориентира: на севере посёлка, на ярмарочной площадке.'),
q(4,'vignette','Je consulte cette ancienne vignette de contrôle technique et cherche le mois d’échéance qui y est imprimé. Lequel est-ce ?','Я рассматриваю старую наклейку техосмотра и ищу напечатанный на ней месяц окончания действия. Какой месяц указан?',[
  ['Février','Февраль'],
  ['Avril','Апрель'],
  ['Août','Август'],
  ['Décembre','Декабрь']
],1,'Le grand champ de date indique « 04/20 ». Le mois « 04 » correspond à avril ; cette vignette photographiée est ancienne et ne justifie pas un contrôle en cours de validité.','В крупном поле даты видно «04/20»: «04» означает апрель. Это старая наклейка; она не подтверждает, что техосмотр действует сейчас.'),
];
