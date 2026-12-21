const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h04-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(1,'brume-a616','Quel indice doit m’empêcher de conclure que la route est vide derrière le premier véhicule visible ?','По какому признаку нельзя считать дорогу пустой за первой видимой машиной?',[
 ['Des points lumineux très faibles apparaissent plus loin','Дальше видны очень слабые световые точки'],
 ['Les lampadaires sont éteints sur toute la chaussée','Вдоль всей дороги не горят фонари'],
 ['Une rangée de cônes ferme la route après le véhicule','За машиной поперёк дороги стоит ряд конусов'],
 ['La route est entièrement dégagée jusqu’à l’horizon','Дорога хорошо просматривается до горизонта']
],0,'De faibles points lumineux sont perceptibles au-delà du véhicule clair malgré le brouillard. Cette photo britannique n’indique pas de distance précise : je ne prends pas l’absence de silhouettes nettes pour une voie libre.','За светлой машиной в тумане заметны слабые световые точки. По этому британскому снимку нельзя определить расстояние; отсутствие чётких силуэтов не означает, что дорога свободна.'),
q(1,'radar-info','Sur cette scène, quel panneau faut-il distinguer de l’afficheur qui mesure la vitesse de passage ?','Какой знак на фото следует отличать от табло, показывающего скорость проезжающей машины?',[
 ['Le numéro de la rue, placé en haut d’un immeuble','Номер улицы, установленный вверху здания'],
 ['Le petit panneau de vitesse « 40 », plus loin à droite','Небольшой знак скорости «40» дальше справа'],
 ['Une flèche verte sous l’écran noir au premier plan','Зелёную стрелку под чёрным табло на переднем плане'],
 ['Le panneau blanc « YOUR SPEED », qui donnerait la limite à respecter','Белую надпись «YOUR SPEED», которая якобы задаёт ограничение']
],1,'Le panneau « 40 » est distinct de l’ensemble « YOUR SPEED » au premier plan. La photo est étrangère : je distingue l’information sur ma propre vitesse de la signalisation de la limite en vigueur localement.','Знак «40» расположен отдельно от табло «YOUR SPEED» на переднем плане. Снимок сделан за пределами Франции: нужно отличать показание собственной скорости от действующего местного ограничения.'),
q(1,'tunnel-bastia','Quels deux équipements puis-je repérer à droite au début de ce tunnel, sans confondre avec l’indication du feu ?','Какие два средства можно опознать справа у начала тоннеля, не путая их с сигналом светофора?',[
 ['Un appel d’urgence et un extincteur','Телефон экстренной связи и огнетушитель'],
 ['Un contrôle de vitesse et une prise de recharge','Камеру контроля скорости и зарядную розетку'],
 ['Un accès piéton et un parking','Пешеходный вход и парковку'],
 ['Une borne de péage et un poste de lavage','Пункт оплаты и автомойку']
],0,'Les deux panneaux à droite présentent un combiné « S.O.S. » et la silhouette d’un extincteur. Le feu tout à droite renseigne sur l’accès, pas sur la présence d’un équipement d’urgence.','На двух табличках справа видны телефонная трубка «S.O.S.» и силуэт огнетушителя. Светофор у правого края относится к въезду, а не к аварийному оборудованию.'),
q(1,'tunnel-grasse','À quel endroit le passage brutal d’une zone claire à une zone sombre risque-t-il de me faire perdre momentanément du détail ?','Где резкий переход от светлого участка к тёмному может на короткое время ухудшить различимость деталей?',[
 ['Sur la chaussée de droite, à hauteur du lampadaire','На дороге справа возле фонаря'],
 ['Sur le trottoir derrière la rambarde','На тротуаре за ограждением'],
 ['Sur le passage de gauche, en entrant sous la voûte','На проезде слева при въезде под свод'],
 ['Dans le ciel, au-dessus des arbres','В небе над деревьями']
],2,'La voie de gauche, éclairée au premier plan, s’enfonce sous la voûte sombre. J’anticipe ce contraste avant l’entrée et ne suppose pas que l’intérieur est libre.','Левый проезд освещён на переднем плане, но под сводом становится темно. Нужно учесть этот контраст до въезда и не считать тоннель свободным без проверки.'),
q(1,'tunnel-vru','Sur cette portion ensoleillée, qu’est-ce qui rend certaines zones de chaussée nettement moins lumineuses au premier plan ?','Почему отдельные участки этой солнечной дороги на переднем плане заметно темнее?',[
 ['Des bandes d’ombre projetées par les arbres en bordure','Полосы тени от деревьев по краям дороги'],
 ['La fumée d’un véhicule arrêté au milieu','Дым от машины, стоящей посередине'],
 ['Des flaques qui recouvrent toutes les voies','Лужи, покрывающие все полосы'],
 ['Un tunnel fermé en travers de la route','Закрытый тоннель поперёк дороги']
],0,'Les bandes sombres prolongent les arbres qui bordent la chaussée. Alterner soleil et ombre peut rendre difficile la perception d’objets moins contrastés.','Тёмные полосы соответствуют теням деревьев вдоль дороги. При чередовании солнца и тени хуже различимы предметы с низким контрастом.'),
q(1,'circulation-acces','Quel type d’usager se trouve dans plusieurs petits espaces entre les voitures au premier plan de ce carrefour chargé ?','Какие участники движения находятся в нескольких узких промежутках между машинами на переднем плане этого загруженного перекрёстка?',[
 ['Des piétons qui traversent uniquement sur des bandes blanches','Пешеходы, идущие только по белой разметке перехода'],
 ['Des véhicules de secours bleus','Синие автомобили экстренных служб'],
 ['Des cyclistes alignés avec un seul autobus','Велосипедисты, выстроившиеся рядом с одним автобусом'],
 ['Des deux-roues motorisés placés entre les files','Мотоциклы и скутеры между рядами']
],3,'Plusieurs scooters ou motos sont visibles dans les interstices, notamment devant et à gauche au premier plan. Cette scène malaisienne illustre un enjeu d’observation, pas une règle française de circulation interfiles.','В промежутках видны несколько скутеров и мотоциклов, особенно перед камерой и слева. Эта сцена из Малайзии показывает задачу наблюдения, а не французские правила движения между рядами.'),
q(6,'checks-avant','Où se trouve l’afficheur ajouté, qui porte la valeur 0.5 plutôt qu’un des messages du combiné d’origine ?','Где размещён дополнительный дисплей со значением 0.5, отдельно от сообщений штатной панели?',[
 ['Entre les aiguilles, au milieu du combiné','Между стрелками, посередине приборов'],
 ['Sur le haut de la planche de bord, près du montant droit','Сверху на панели, возле правой стойки'],
 ['Tout en bas à gauche, sous l’autoradio','В самом низу слева, под магнитолой'],
 ['Au centre du volant, sur le logo','В центре руля, на эмблеме']
],1,'La valeur 0.5 figure sur le petit bloc placé au pied du pare-brise, à droite du volant dans ce cadre. J’installe un équipement ajouté sans masquer la route ni les indications utiles.','Значение 0.5 видно на небольшом блоке у основания лобового стекла справа от руля. Дополнительное устройство не должно закрывать обзор дороги или важные показания.'),
q(1,'tunnel-petite','Que demande le cercle bleu le plus bas dans la colonne de panneaux à droite ?','Что требует самый нижний синий круг в ряду знаков справа?',[
 ['De conserver une distance de 50 mètres','Соблюдать дистанцию 50 метров'],
 ['De s’arrêter à un poste de contrôle','Остановиться у пункта контроля'],
 ['De couper l’éclairage avant l’entrée','Выключить фары перед въездом'],
 ['D’allumer les feux','Включить фары']
],3,'Le plus bas porte « ALLUMEZ VOS FEUX ». Il ne faut pas le confondre avec le cercle bleu chiffré juste au-dessus.','На нижнем знаке написано «ALLUMEZ VOS FEUX» — включите фары. Его нельзя путать с синим кругом с числом прямо над ним.')
];
