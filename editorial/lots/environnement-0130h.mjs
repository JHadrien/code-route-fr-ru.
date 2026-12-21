/*
 * Environnement : scènes réelles (une photo originale par question).
 * Signalisation : arrêté du 24 novembre 1967, article 2-1 (M6i) :
 * https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049319384/2026-03-06
 * Signal lumineux de fin de voie réservée (p. 7) :
 * https://www.cerema.fr/fr/system/files?file=documents%2F2026%2F12%2Factualites_equipements_de_la_route.pdf#page=7
 * A48, épisode documenté (p. 19) :
 * https://emploi.grenoblealpesmetropole.fr/uploads/ActeurPliePieceJointe/apj_fichier/c7/67_249_Rapport-Activite-GrenobleAlpesMetropole-2020.pdf#page=19
 * Réactif et réservoir : https://www.user-manual.renault.com/fr/content/renault-trafic/getting-know-your-vehicle/reservoir-reactif
 */
const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:9,photo:'env0130-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('fin','Après avoir emprunté une voie soumise à une réservation, quel changement le panneau lumineux au-dessus de la chaussée m’annonce-t-il ici ?','Я еду по полосе, выделенной для некоторых автомобилей. Какое изменение показывает световой знак над дорогой?',[
 ['La réservation commence à cet endroit','Здесь начинается выделенная полоса'],
 ['La réservation se termine à cet endroit','Здесь заканчивается действие режима выделенной полосы'],
 ['La voie est fermée à tous les véhicules','Полоса закрыта для всех транспортных средств'],
 ['La réservation ne concerne plus que la voie de droite','Теперь выделенной становится только правая полоса']
],1,'Le losange blanc est barré par une diagonale rouge. Ce symbole indique la fin de la réservation, pas la fermeture physique de la voie.','Белый ромб перечёркнут красной диагональю. Это конец действия режима выделенной полосы, а не закрытие самой полосы.'),
q('lentilly','Je coorganise un trajet et dois donner un point de rendez-vous à mon passager. Quel usage du lieu l’affiche verte confirme-t-elle ?','Я договариваюсь с пассажиром о месте встречи перед совместной поездкой. Какое назначение площадки подтверждает зелёный щит?',[
 ['Déposer un véhicule hors d’usage','Сдать автомобиль на утилизацию'],
 ['Faire une pause sur une aire de repos','Остановиться на площадке отдыха'],
 ['Rejoindre d’autres occupants pour partager une voiture','Встретиться с попутчиками и ехать на одной машине'],
 ['Laisser des marchandises pour un service de livraison','Оставить груз для службы доставки']
],2,'Le panneau porte « Aire de covoiturage » et représente plusieurs personnes dans une voiture. Il désigne un point où se retrouver pour partager le trajet.','На щите написано «Aire de covoiturage» и изображены несколько человек в одной машине. Здесь можно встретиться перед совместной поездкой.'),
q('adblue','Je veux faire le plein de gazole, mais je suis arrêté juste devant le distributeur installé sur la cuve grise. Que dois-je en conclure avant de décrocher le pistolet ?','Мне нужно заправить машину дизелем, но я остановился у колонки на сером резервуаре. Какой вывод надо сделать, прежде чем снять пистолет?',[
 ['C’est bien du gazole classique, d’après le nom sur la cuve','Судя по надписи на резервуаре, это обычное дизтопливо'],
 ['C’est du gazole uniquement destiné aux moteurs sans SCR','Это дизтопливо только для двигателей без SCR'],
 ['C’est du gazole et le marquage désigne simplement sa gamme commerciale','Это дизтопливо, а надпись указывает лишь его торговую марку'],
 ['Je cherche une autre pompe : ce produit va dans un réservoir distinct','Нужно найти другую колонку: этот состав заливают в отдельный бак']
],3,'Le grand marquage bleu « AdBlue » identifie le réactif du système SCR, qui limite les oxydes d’azote. Ce n’est pas du gazole : il ne va pas dans le réservoir de carburant.','Большая синяя надпись «AdBlue» указывает на реагент системы SCR для снижения выбросов оксидов азота. Это не дизельное топливо; его нельзя заливать в топливный бак.'),
q('a48','Je roule seul dans une voiture essence classique. D’après le grand panneau fixe sur l’accotement, quel signal dois-je vérifier pour savoir si la réservation représentée prend effet ?','Я один в обычной бензиновой машине. Какой сигнал нужно проверить по большому стационарному щиту справа, чтобы понять, действует ли выделение полосы?',[
 ['L’allumage du panneau lumineux de voie réservée','Включён ли световой знак выделенной полосы'],
 ['Le passage de la limitation de vitesse à 50 km/h','Снизилось ли ограничение скорости до 50 км/ч'],
 ['La présence de feux de détresse sur la voiture devant moi','Включила ли машина впереди аварийную сигнализацию'],
 ['Le passage de l’éclairage public en mode nuit','Переключилось ли уличное освещение в ночной режим']
],0,'L’inscription indique que la réservation s’applique lorsque le dispositif lumineux correspondant est allumé. Le grand panneau fixe à lui seul explique le fonctionnement ; il n’indique pas que la réservation est active au moment de la photo.','Надпись указывает, что режим действует при включённом световом знаке. Большой стационарный щит лишь объясняет принцип и сам по себе не подтверждает, что полоса сейчас выделена.'),
q('atelier','J’arrive à vélo avec une roue molle et je n’ai ni outil ni pompe. Quel élément visible de cette colonne est prévu pour remettre de l’air, plutôt que pour serrer une pièce ?','Я приехал на велосипеде с мягкой шиной, без инструмента и насоса. Какая видимая часть стойки предназначена для подкачки, а не для затяжки деталей?',[
 ['Les embouts métalliques suspendus à gauche','Металлические насадки, подвешенные слева'],
 ['La poignée d’un outil sur son câble de retenue','Рукоятка инструмента на страховочном тросике'],
 ['Le tuyau souple en boucle fixé sur le côté droit','Гибкий шланг, свернутый петлёй справа'],
 ['Les boulons qui fixent le pied de la colonne au sol','Болты, крепящие основание стойки к земле']
],2,'Le tuyau noir forme une grande boucle sur le côté droit : c’est celui de la pompe. Les outils de l’atelier sont rangés séparément dans la partie claire.','Справа чёрный шланг образует большую петлю: это шланг насоса. Инструменты хранятся отдельно в светлой части стойки.'),
q('recharge','Ma voiture électrique est chargée et débranchée. Est-ce que le panneau et son panonceau me laissent continuer à stationner sur cet emplacement ?','Мой электромобиль уже заряжен и отключён от колонки. Разрешают ли знак и табличка дальше стоять на этом месте?',[
 ['Oui, parce que la voiture est électrique, même si elle ne charge plus','Да, потому что машина электрическая, даже если зарядка закончилась'],
 ['Non, l’exception de stationnement ne vaut que pendant la recharge','Нет, исключение из запрета стоянки действует только во время зарядки'],
 ['Oui, si je place un disque derrière le pare-brise','Да, если положить парковочный диск за лобовым стеклом'],
 ['Non, le panonceau réserve la place aux voitures thermiques','Нет, табличка выделяет место для машин с ДВС']
],1,'Le disque interdit le stationnement ; le panonceau figure une voiture reliée à une prise. L’exception porte sur la durée de recharge, pas simplement sur la motorisation.','Круглый знак запрещает стоянку; на табличке автомобиль с вилкой. Исключение действует на время зарядки, а не просто из-за типа двигателя.'),
q('consigne','Je suis déjà entré dans ce local à vélo. Les places du bas sont occupées : à quoi vois-je qu’il reste un autre rangement conçu pour les vélos ?','Я уже зашёл в это помещение с велосипедом. Нижние места заняты. По какому видимому признаку понятно, что есть ещё один ярус для велосипедов?',[
 ['Il y a des rails surélevés avec des poignées au-dessus des rangées du bas','Над нижними рядами есть приподнятые направляющие с ручками'],
 ['Une étagère plate est aménagée uniquement pour les casques','Для шлемов отведена отдельная плоская полка'],
 ['La porte du fond indique un deuxième abri à l’étage','Дверь в конце помещения указывает на второй навес этажом выше'],
 ['Il n’y a que des supports au sol, sans aucun second niveau','Есть только напольные крепления, второго яруса нет']
],0,'Les rails à poignées sont superposés aux supports bas, des deux côtés. Le deuxième niveau permet d’utiliser ce local sans poser un vélo dans l’allée.','С обеих сторон над нижними креплениями видны направляющие с ручками. Верхний ярус позволяет оставить велосипед, не загромождая проход.'),
q('redon','Cette gare est mon point de départ. Où l’image montre-t-elle une solution pour laisser mon vélo avant de poursuivre en train ?','Я отправляюсь с этой станции. В каком месте на снимке видна возможность оставить велосипед, чтобы дальше ехать на поезде?',[
 ['À droite de la grille, entre les voitures déjà garées','Справа от ограды, между припаркованными машинами'],
 ['Sur les quais, après la ligne aérienne','На платформе, за контактной линией'],
 ['Dans le passage souterrain indiqué, sans autre équipement visible','В указанном подземном переходе, где не видно отдельных стоек'],
 ['Sous le toit bas à gauche du chemin d’accès, derrière la grille','Под низким навесом слева от прохода, за оградой']
],3,'Sous le toit bas, derrière la grille verte, plusieurs vélos sont déjà rangés côte à côte. Les panneaux en hauteur indiquent l’accès aux trains, pas l’emplacement où attacher le vélo.','Под низким навесом за зелёной оградой уже стоят велосипеды. Указатели наверху показывают путь к поездам, а не место, где закрепить велосипед.'),
q('piles','Après avoir remplacé des consommables de la voiture, quel objet puis-je déposer dans le collecteur montré, d’après son ouverture et son affichage ?','После замены расходников в автомобиле какой предмет можно сдать в показанный контейнер, судя по его отверстию и надписи?',[
 ['La batterie de démarrage de 12 V','Пусковой аккумулятор на 12 В'],
 ['La petite pile bouton de la télécommande','Маленькую батарейку-таблетку от брелока'],
 ['Le filtre à huile usagé','Использованный масляный фильтр'],
 ['Le bidon de liquide de refroidissement entamé','Открытую канистру охлаждающей жидкости']
],1,'Le bac affiche « piles et petites batteries » et montre le pictogramme d’une pile bouton. Son ouverture n’est pas prévue pour un gros accumulateur de démarrage ni pour les fluides.','На баке указаны батарейки и небольшие аккумуляторы, а среди значков есть батарейка-таблетка. Отверстие не предназначено для автомобильного аккумулятора или жидкостей.'),
];
