/*
 * Questions d’observation FR/RU ; crédits des photographies dans le JSON compagnon.
 * Vérifications : Code de la route R110-2, R417-3, R417-10 ;
 * arrêté du 24 novembre 1967 relatif à la signalisation des routes et autoroutes ;
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F31954 (pneus usagés).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'den-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'disk','Je compte stationner 1 h 45 pendant que cette signalisation s’applique. Que faire avant de quitter ma voiture ?','Я хочу оставить машину на 1 час 45 минут, пока действует этот знак. Что нужно сделать, прежде чем уйти?',[
  ['Payer un ticket, car le panneau indique un stationnement payant','Купить талон: знак указывает на платную парковку'],
  ['Ne mettre aucun justificatif : seule la durée est indiquée','Не оставлять никаких документов: указана только длительность'],
  ['Régler un disque sur mon heure d’arrivée et le placer bien visible à l’avant','Выставить на парковочном диске время прибытия и положить диск на видное место спереди'],
  ['Renoncer : le panneau n’autorise aucun stationnement, quelle que soit la durée','Не парковаться: знак запрещает стоянку любой длительности']
],2,'Le petit symbole en bas à droite figure un disque, et le panonceau indique « 2 H MAXI ». Une durée de 1 h 45 respecte la limite, mais le disque reste nécessaire.','Небольшой значок справа внизу обозначает парковочный диск, а табличка под знаком указывает максимум два часа. 1 час 45 минут укладываются в лимит, но диск всё равно нужен.'),
q(4,'encounter','Je viens de passer ce panneau et veux laisser ma voiture. Quel emplacement dois-je chercher ?','Я проехал мимо этого знака и хочу оставить машину. Какое место мне нужно найти?',[
  ['Une place spécialement aménagée pour le stationnement','Место, специально оборудованное для стоянки'],
  ['Toute portion de chaussée au bord droit, même non aménagée','Любой участок у правого края проезжей части, даже если он не оборудован'],
  ['La partie du trottoir assez large pour laisser passer un piéton','Достаточно широкий участок тротуара, чтобы рядом мог пройти пешеход'],
  ['Toute partie libre de la rue si je mets les feux de détresse','Любое свободное место на улице, если включить аварийную сигнализацию']
],0,'Le panneau annonce une « zone de rencontre ». Dans cette zone, le stationnement en dehors des emplacements aménagés est gênant.','Знак обозначает «зону совместного движения». В такой зоне стоянка вне оборудованных мест считается создающей помехи.'),
q(9,'tirepile','Je reconnais les objets noirs empilés devant le bâtiment. Pour rapporter deux objets du même type provenant de ma voiture, quelle filière dois-je utiliser ?','Я рассматриваю чёрные предметы, сложенные перед зданием. Куда во Франции я могу сдать два таких же предмета со своей машины?',[
  ['La collecte des batteries et accumulateurs','Пункт приёма батарей и аккумуляторов'],
  ['La reprise des pneus usagés par un garagiste','Приём отработанных шин в автосервисе'],
  ['La récupération des huiles de vidange','Пункт приёма отработанных масел'],
  ['Le bac de tri des emballages plastiques','Контейнер для пластиковой упаковки']
],1,'Les anneaux noirs creux ont la forme et les flancs de pneus. Pour des pneus usagés, je m’adresse notamment à un garagiste plutôt que de les abandonner sur place.','Чёрные полые кольца имеют форму шин и характерные боковины. Использованные шины можно сдать в автосервис, а не оставлять на улице.'),
q(9,'buscharge','Ce bus électrique se place près d’un équipement fixe. Sur quelle partie du bus cet équipement est-il conçu pour venir faire contact ?','Этот электробус остановился возле стационарного устройства. С какой частью автобуса должно соприкасаться это устройство?',[
  ['Dans un compartiment sous le pare-chocs avant','С отсеком под передним бампером'],
  ['Près de la roue arrière au niveau du sol','С зоной у заднего колеса на уровне земли'],
  ['Sur le toit, par un dispositif installé au-dessus du bus','С крышей с помощью устройства над автобусом'],
  ['Sur la vitre latérale à hauteur des passagers','С боковым стеклом на уровне пассажиров']
],2,'Le bras articulé orange se trouve sous la traverse blanche et au-dessus du toit. C’est le dispositif de recharge, pas un pistolet ou un câble branché à hauteur de trottoir.','Шарнирный оранжевый механизм расположен под белой перекладиной над крышей. Это зарядное устройство, а не заправочный пистолет и не кабель у тротуара.'),
q(4,'areservice','Je veux m’arrêter sur l’aire annoncée, sans confondre sa distance avec celle des services suivants. À quelle distance est l’aire indiquée par son nom ?','Я хочу остановиться на указанной площадке и не перепутать расстояние до неё с расстоянием до следующих услуг. Как далеко находится зона отдыха, название которой написано на знаке?',[
  ['À 47 km','В 47 км'],
  ['À 4 km','В 4 км'],
  ['À 400 m','В 400 м'],
  ['À 47 m','В 47 м']
],2,'Le cartouche bleu « 400 m » se trouve sous le nom de l’aire. Les « 47 km » sont écrits séparément sous les pictogrammes de services.','На синей табличке под названием написано «400 м». Отметки «47 км» расположены отдельно, под значками услуг.'),
q(4,'coupler','Sur l’attelage photographié, à quoi est reliée la petite roue visible à droite ?','К чему прикреплено небольшое колесо справа на фотографии сцепного устройства?',[
  ['Au timon de la remorque, pour supporter son avant quand la remorque est désattelée','К дышлу прицепа: оно поддерживает переднюю часть прицепа после отсоединения от машины'],
  ['Au pare-chocs arrière de la voiture, pour retenir son poids','К заднему бамперу автомобиля: оно поддерживает вес машины'],
  ['À l’essieu arrière de la remorque, comme deuxième roue de route','К задней оси прицепа: это второе дорожное колесо'],
  ['À une roue de secours amovible de la voiture','К съёмному запасному колесу машины']
],0,'La tige verticale de la petite roue est serrée sur le timon, à droite de la tête d’attelage. Cette roue jockey aide à soutenir et déplacer la remorque désattelée à la main ; elle doit être relevée avant de rouler.','Вертикальная стойка маленького колеса закреплена на дышле справа от сцепной головки. Опорное колесо поддерживает переднюю часть прицепа и помогает перемещать отцепленный прицеп вручную; перед поездкой его нужно поднять.'),
];
