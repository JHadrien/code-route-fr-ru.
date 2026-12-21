/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : arrêté du 24 novembre 1967 sur la signalisation ;
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F20319 (immatriculation) ;
 * https://www.service-public.gouv.fr/particuliers/actualites/A14389 (équipement hivernal).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d0330-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'street','Je repère où sont les places avant de manœuvrer. Quelle partie de la photo est divisée en emplacements par de courts traits blancs ?','Перед манёвром я ищу парковочные места. Какая часть покрытия на фотографии разделена короткими белыми линиями на отдельные места?',[
  ['La bande de pavés située entre la haie et le revêtement rouge','Полоса брусчатки между живой изгородью и красным покрытием'],
  ['La bande rouge elle-même','Сама красная полоса'],
  ['Le trottoir gris à droite du revêtement rouge','Серый тротуар справа от красного покрытия'],
  ['La chaussée qui se trouve de l’autre côté de la haie','Проезжая часть по другую сторону изгороди']
],0,'Les traits blancs traversent les pavés à gauche du revêtement rouge. Je repère cette délimitation et garde libres les autres espaces de circulation.','Короткие белые линии нанесены поперёк брусчатки слева от красного покрытия. Ориентируюсь по этой разметке и оставляю остальные пути свободными.'),
q(4,'plate','Le numéro d’immatriculation est masqué. Quel identifiant territorial reste visible à droite et que me permet-il de conclure sur l’adresse du titulaire ?','Регистрационный номер скрыт. Какой территориальный код виден справа и что по нему можно сказать об адресе владельца?',[
  ['78 : le titulaire doit habiter dans le département correspondant','78: владелец обязан жить в соответствующем департаменте'],
  ['75 : rien de certain sur son adresse, car cet identifiant se choisit librement','75: адрес точно определить нельзя, потому что территориальный код выбирают свободно'],
  ['75 : le titulaire doit habiter dans le département correspondant','75: владелец обязан жить в соответствующем департаменте'],
  ['92 : rien de certain sur son adresse, car cet identifiant se choisit librement','92: адрес точно определить нельзя, потому что территориальный код выбирают свободно']
],1,'La bande bleue de droite porte « 75 ». Cet identifiant territorial et son logo régional ne prouvent pas où habite le titulaire du certificat.','На синей полосе справа указан код «75». Территориальный код и региональный логотип не доказывают, где живёт владелец регистрационного свидетельства.'),
q(4,'private','Cette plaque est ancienne et usée. Quel message concernant le stationnement reste lisible ?','Табличка старая и потёртая. Какое указание о стоянке всё ещё можно прочитать?',[
  ['Remettre un ticket de stationnement à la sortie','Сдать парковочный талон на выезде'],
  ['Se garer uniquement en marche arrière','Парковаться только задним ходом'],
  ['Ne pas stationner dans l’espace signalé comme privé','Не парковаться в месте, обозначенном как частное'],
  ['Laisser la voiture au maximum dix minutes','Оставлять машину не более чем на десять минут']
],2,'On distingue encore « VOIE PRIVÉE » et « DÉFENSE DE STATIONNER ». Je ne l’interprète pas comme un panneau de stationnement public ou un panneau de durée.','На табличке ещё читаются «частный проезд» и «стоянка запрещена». Это не указатель общественной парковки и не ограничение длительности.'),
q(4,'bollards','Depuis la chaussée, quel aménagement physique borde l’espace rose près du passage piéton et gêne l’accès en voiture ?','Что физически отделяет розовую зону у пешеходного перехода от проезжей части, затрудняя въезд автомобиля?',[
  ['Une glissière métallique continue','Сплошное металлическое ограждение'],
  ['Une barrière levante unique','Один подъёмный шлагбаум'],
  ['Un cordon souple entre deux panneaux','Гибкий трос между двумя знаками'],
  ['Une rangée de potelets fixés au sol','Ряд столбиков, закреплённых в покрытии']
],3,'Le long du bord visible, les potelets sombres à bande blanche se succèdent. Ils forment une séparation physique, et pas seulement un marquage peint.','Вдоль края виден ряд тёмных столбиков с белыми полосами. Это физическое ограждение, а не просто нанесённая краской разметка.'),
q(4,'parkbar','Je me présente devant cette place. Que m’indique l’état de l’équipement visible ?','Я подъехал к этому месту. Что можно понять по положению показанного устройства?',[
  ['Le passage est dégagé : la barrière est rabattue au ras du sol','Проезд свободен: ограничитель сложен у земли'],
  ['L’équipement est suspendu assez haut pour que je passe dessous','Устройство подвешено достаточно высоко, чтобы проехать под ним'],
  ['L’arceau est relevé et occupe le passage : je ne m’engage pas','Барьер поднят и перекрывает проезд: не въезжаю'],
  ['L’accès est matérialisé seulement par une ligne peinte au sol','Въезд обозначен только линией краски на покрытии']
],2,'Le tube et son support central se dressent au-dessus du sol. L’obstacle occupe le passage ; je choisis un autre emplacement si je n’ai pas l’autorisation d’utiliser celui-ci.','Труба и центральная опора поднимаются над покрытием. Барьер закрывает проезд; без разрешения на это место ищу другое.'),
q(4,'arrow','Je cherche une place de ce côté de la rue. Que précise la flèche noire sous le panneau circulaire ?','Я ищу место на этой стороне улицы. Что уточняет чёрная стрелка под круглым знаком?',[
  ['L’interdiction de stationner commence à hauteur du panneau','Запрет стоянки начинается от места установки знака'],
  ['L’interdiction prend fin à hauteur du panneau','Запрет заканчивается у знака'],
  ['L’interdiction vaut seulement de l’autre côté de la chaussée','Запрет действует только на противоположной стороне дороги'],
  ['La flèche concerne uniquement un carrefour au bout de l’impasse','Стрелка относится только к перекрёстку в конце тупика']
],0,'La flèche noire vers le haut marque le début de l’interdiction sur le côté concerné. Le panneau bleu d’impasse au-dessus donne une information différente.','Чёрная стрелка вверх обозначает начало запрета на той стороне, где установлен знак. Синий знак тупика вверху сообщает другое.'),
q(4,'whitepark','Je veux me ranger comme le montre ce panneau. Où le dessin place-t-il le véhicule par rapport à la marche du trottoir ?','Я хочу припарковаться так, как показано на знаке. Где машина на рисунке расположена по отношению к ступеньке бордюра?',[
  ['Avec les deux roues d’un côté sur la partie haute du trottoir','Двумя колёсами одной стороны на приподнятой части тротуара'],
  ['Sur la partie basse, à côté du trottoir','На нижней поверхности, рядом с тротуаром'],
  ['Entièrement sur la partie haute, là où se trouve le piéton','Целиком на приподнятой части, где находится пешеход'],
  ['En travers du cheminement représenté devant le piéton','Поперёк пути перед изображённым пешеходом']
],1,'La silhouette de la voiture est à gauche de la marche, sur la partie basse. Le piéton se trouve plus haut : le dessin ne montre pas de roues sur le trottoir.','Силуэт машины слева от ступеньки, на более низкой поверхности. Пешеход стоит выше; колёса на тротуаре не изображены.'),
q(4,'chainroad','J’ai des pneus été et je lis le panneau rond à droite. Puis-je continuer si mes chaînes restent dans le coffre ?','У меня летние шины. Можно ли продолжить движение, оставив цепи в багажнике, если учитывать круглый знак справа?',[
  ['Oui, ce panneau signale seulement une possibilité de verglas','Да, этот знак лишь предупреждает о возможной гололедице'],
  ['Oui, le fait d’avoir des chaînes à bord suffit pour cette prescription','Да, по этому знаку достаточно возить цепи с собой'],
  ['Oui, les chaînes sont interdites sur cette route','Да, на этой дороге запрещено использовать цепи'],
  ['Non, ce panneau indique des chaînes montées sur au moins deux roues motrices','Нет, знак требует установить цепи как минимум на два ведущих колеса']
],3,'Le panneau triangulaire annonce le risque de verglas. Le rond bleu avec la roue équipée indique une obligation distincte : les chaînes doivent être montées, pas simplement transportées.','Треугольный знак предупреждает о гололедице. Синий круг с колесом обозначает отдельное требование: цепи нужно установить, а не просто везти с собой.'),
q(4,'busstop','Pour quel véhicule les places visibles sont-elles réservées d’après le panonceau le plus haut placé sous le disque rouge et bleu ?','Для каких транспортных средств предназначены места, если читать верхнюю табличку под красно-синим круглым знаком?',[
  ['Pour les autocars de tourisme','Для туристических автобусов'],
  ['Pour les taxis','Для такси'],
  ['Pour tous les véhicules venus déposer un passager','Для любых машин, высаживающих пассажиров'],
  ['Pour les véhicules de livraison','Для машин доставки']
],0,'Le panonceau indique « places réservées aux bus de tourisme ». Le dessin du véhicule emporté et le panneau de ralentisseur sont des indications distinctes.','На верхней табличке написано «места для туристических автобусов». Изображение эвакуатора и знак искусственной неровности сообщают другое.'),
];
