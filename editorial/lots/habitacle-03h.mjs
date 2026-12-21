const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h03-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'buckle-teen','Lors de cette installation, quelle partie du dispositif la main levée est-elle en train d’ajuster ?','Какую часть устройства человек поправляет поднятой рукой, устраиваясь на месте водителя?',[
 ['L’appuie-tête du siège','Подголовник сиденья'],
 ['Le bouton de déverrouillage de la boucle vers la console','Кнопку расстёгивания замка возле консоли'],
 ['La sangle diagonale au voisinage de l’épaule','Диагональную лямку возле плеча'],
 ['La commande de réglage du volant','Регулятор положения руля']
],2,'La main levée tient la partie noire de la sangle qui rejoint l’épaule. L’autre main est plus bas. Avant de partir, je m’assure que la sangle est à plat et bien positionnée.','Поднятая рука держит чёрную лямку у плеча. Вторая рука находится ниже. Перед выездом нужно убедиться, что лямка лежит ровно и правильно расположена.'),
q(6,'foot-out','Que dois-je modifier dans cette position avant même d’envisager de démarrer ?','Что в этой позе нужно изменить прежде, чем начинать движение?',[
 ['Replacer les pieds devant les pédales et refermer la porte','Поставить ноги перед педалями и закрыть дверь'],
 ['Relever le pare-soleil déjà baissé devant le conducteur','Поднять уже опущенный козырёк перед водителем'],
 ['Retirer l’objet qui couvre entièrement le volant','Убрать предмет, полностью закрывающий руль'],
 ['Lever la barre qui retient les genoux sous la direction','Поднять перекладину, удерживающую колени под рулём']
],0,'Les jambes sont relevées du côté de la porte ouverte. Ce n’est pas une position de conduite : je me rassieds pour atteindre les pédales, puis je vérifie porte et ceinture.','Ноги подняты в сторону открытой двери. В таком положении нельзя управлять машиной: нужно сесть так, чтобы доставать до педалей, затем проверить дверь и ремень.'),
/* Manuel Nissan LEAF 2011 : https://owners.nissanusa.com/content/techpub/ManualsAndGuides/LEAF/2011/2011-LEAF-owner-manual.pdf#page=199 */
q(6,'ev-sound','Sur ce modèle, où est le bouton illustré par un véhicule avec des ondes, à distinguer du bouton antipatinage ?','Где на этой панели находится кнопка со значком автомобиля и звуковых волн, которую нельзя путать с кнопкой противобуксовочной системы?',[
 ['Au milieu de la rangée du haut','Посередине верхнего ряда'],
 ['À gauche de la rangée du haut','Слева в верхнем ряду'],
 ['À gauche de la rangée de dessous, sur la molette','Слева в нижнем ряду, на колёсике'],
 ['Au milieu de la rangée de dessous','Посередине нижнего ряда']
],3,'Le bouton du milieu, dans la deuxième rangée, montre des ondes devant une voiture. C’est la commande de l’avertissement sonore extérieur à basse vitesse sur ce modèle ; OFF ne prouve pas qu’il soit désactivé sur le cliché.','На средней кнопке второго ряда изображены волны перед машиной. На этой модели кнопка управляет внешним звуковым предупреждением на малой скорости; надпись OFF сама по себе не показывает, выключено ли оно.'),
q(1,'leaf-panel','Quelle autonomie estimée est associée au pictogramme de recharge dans la partie droite de ce tableau de bord ?','Какой расчётный запас хода указан рядом со значком зарядки в правой части приборной панели?',[
 ['95,4 km','95,4 км'],['99 km','99 км'],['148 km','148 км'],['Aucune distance n’est affichée','Расстояние не указано']
],1,'Le grand nombre 99 km figure près du symbole de la prise, à droite. Les deux valeurs sous le bloc central sont distinctes : je ne les utilise pas pour planifier la prochaine recharge.','Справа рядом со значком штекера крупно указано 99 км. Два значения под центральным блоком относятся к другим показателям; не нужно ориентироваться на них при планировании зарядки.'),
q(1,'fm-panneau','Sur ce bord de route, quelle information puis-je relever pour écouter les annonces de circulation plutôt que pour localiser la borne SOS ?','Какое обозначение у дороги поможет слушать сообщения о движении, а не искать телефон SOS?',[
 ['FM 107.7','FM 107.7'],['800 m','800 м'],['FM 87.6','FM 87.6'],['FM 101.1','FM 101.1']
],0,'Le grand panneau affiche « FM 107.7 ». L’indication « S.O.S. 800 m », plus petite et décalée, renseigne sur une borne. Je prépare mon réglage sans quitter la route des yeux.','На большом знаке написано «FM 107.7». Меньшая табличка «S.O.S. 800 m» указывает расстояние до телефона. Радио следует настроить так, чтобы не отвлекаться от дороги.'),
q(1,'fm-a62','Pour estimer la distance qu’il reste à parcourir jusqu’à la ville, lequel des repères affichés me sert ?','Какое обозначение на знаке показывает оставшееся расстояние до города?',[
 ['Le numéro A 62 sur fond rouge','Номер A 62 на красном фоне'],
 ['Le numéro E 72 sur fond vert','Номер E 72 на зелёном фоне'],
 ['Le nombre 43 à côté du nom Bordeaux','Число 43 рядом с названием Бордо'],
 ['Aucun : il n’y a que des numéros de route','Никакое: указаны только номера дорог']
],2,'Le nombre 43 figure sur le même panneau bleu que Bordeaux : il donne la distance en kilomètres. Les petits cartouches A 62 et E 72 désignent des itinéraires.','Число 43 указано рядом с Бордо на той же синей табличке: это расстояние в километрах. Небольшие таблички A 62 и E 72 обозначают маршруты.')
];
