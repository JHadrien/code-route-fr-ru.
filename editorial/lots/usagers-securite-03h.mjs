/* Lot éditorial FR/RU ; sources des photographies dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up03-capteur","Quel élément de carrosserie photographié doit rester propre et dégagé pour que l’aide de proximité puisse fonctionner ?","Какой видимый элемент кузова должен оставаться чистым и открытым, чтобы помощь при маневрировании могла работать?",[
 ["La baguette chromée le long du bas","Хромированная планка вдоль нижнего края"],
 ["Le petit disque noir encastré dans le pare-chocs","Небольшой чёрный круг, встроенный в бампер"],
 ["Une poignée extérieure au niveau du feu arrière","Наружная ручка на уровне заднего фонаря"],
 ["La partie bleue tout en haut du cadre, loin de la pièce ronde","Синий участок вверху кадра, вдали от круглой детали"]
],1,"Le petit disque en relief au-dessus de la baguette est le capteur de proximité. Un dépôt peut gêner son fonctionnement ; même avec cette aide, on contrôle visuellement autour du véhicule.","Небольшой выступающий круг над планкой — датчик приближения. Грязь может мешать его работе; даже с системой помощи нужно осмотреть пространство вокруг машины."),
q(8,"up03-parkpilot","Sur cet écran, de quel côté de la voiture schématisée apparaît l’arc blanc au milieu du pare-chocs, distinct des arcs d’angle ?","С какой стороны машины на схеме видна белая дуга посередине бампера, отдельно от угловых дуг?",[
 ["À l’avant, côté du capot et du pare-brise","Спереди, со стороны капота и ветрового стекла"],
 ["Le long de la portière la plus proche du haut de l’écran","Вдоль двери, ближайшей к верхней части экрана"],
 ["À l’arrière, à droite du dessin de la voiture","Сзади, справа от изображения машины"],
 ["Le long de la portière la plus proche du bas de l’écran","Вдоль двери, ближайшей к нижней части экрана"]
],2,"Le capot est orienté vers la gauche sur le dessin. Le grand arc blanc du milieu est à droite, du côté arrière. Cet affichage ne suffit pas à vérifier que la zone est libre.","Капот на схеме обращён влево. Большая центральная белая дуга находится справа, со стороны задней части машины. По одному экрану нельзя судить, что зона свободна."),
q(8,"up03-anglecommande","Sur ce modèle, où est placé le bloc identifiable qui correspond au système d’aide à la surveillance latérale ?","Где на этой машине находится видимый блок системы контроля боковой зоны?",[
 ["Au pied de la vitre latérale, sur la garniture intérieure au-dessus du haut-parleur","У основания бокового стекла на внутренней обивке над динамиком"],
 ["Dans la moitié gauche du miroir extérieur lui-même","В левой половине самого наружного зеркала"],
 ["Sur le bouton de la poignée centrale sous le tableau de bord","На кнопке центральной ручки под приборной панелью"],
 ["Sur le cadre extérieur de la vitre, au niveau de la route","На наружной рамке стекла на уровне дороги"]
],0,"Le petit boîtier à pictogramme rouge et blanc est dans l’angle intérieur de la porte, au-dessus de la grille ronde. C’est un équipement propre à ce modèle ; continuer à contrôler l’angle mort avant de se déporter.","Небольшой блок с красно-белым значком виден во внутреннем углу двери над круглой решёткой. Так оснащена эта модель; перед перестроением всё равно проверяйте слепую зону."),
q(8,"up03-angleallume","Quel signal sur cette glace doit me faire différer un déplacement latéral le temps de refaire mes contrôles ?","Какой сигнал на этом зеркале подсказывает, что надо отложить перестроение и повторно осмотреться?",[
 ["Le trait vertical noir qui sépare deux parties du miroir","Чёрная вертикальная линия, разделяющая две части зеркала"],
 ["Le reflet clair de la glissière au bord inférieur","Светлое отражение ограждения у нижнего края"],
 ["Le point jaune allumé près du pictogramme de deux véhicules","Горящая жёлтая точка рядом со значком двух автомобилей"],
 ["La partie bleue du ciel tout en haut","Синий участок неба вверху"]
],2,"Le voyant jaune est allumé à côté du pictogramme. C’est une alerte de surveillance latérale de ce modèle. Je ne me déporte pas sans revoir ma trajectoire et contrôler directement l’angle mort.","Рядом со значком горит жёлтая лампочка. На этой модели это предупреждение контроля боковой зоны. Не перестраивайтесь, пока не оцените траекторию и не проверите слепую зону напрямую."),
q(8,"up03-optique","Sur ce modèle, où est fixée l’optique extérieure de l’aide de surveillance photographiée ?","Где на этой модели закреплён наружный объектив показанной системы наблюдения?",[
 ["Sur la vitre du rétroviseur, dans un angle du miroir","На отражающем стекле, в углу зеркала"],
 ["Sous le boîtier du rétroviseur, près du point de fixation à la portière","Под корпусом зеркала, рядом с креплением к двери"],
 ["Dans la poignée de la portière, en dessous du panneau métallique","В дверной ручке, ниже металлической панели"],
 ["Au-dessus du pare-brise, au milieu du toit","Над ветровым стеклом посередине крыши"]
],1,"La lentille circulaire est intégrée à la partie basse du boîtier extérieur. Seule la photo montre cet emplacement précis ; les autres modèles peuvent employer d’autres dispositifs.","Круглый объектив встроен в нижнюю часть наружного корпуса. Именно фото показывает его точное место: у других моделей устройство может отличаться."),
q(8,"up03-distance","Dans la partie basse de cette glace, quel avertissement concerne les distances et non le voyant à pictogramme ?","Какое предупреждение в нижней части зеркала касается расстояния, а не светового значка?",[
 ["Les objets du reflet sont toujours à la distance apparente","Предметы в отражении всегда находятся на видимом расстоянии"],
 ["Les objets du reflet se déplacent plus vite que le véhicule","Предметы в отражении движутся быстрее автомобиля"],
 ["Les objets du reflet sont plus éloignés qu’ils ne paraissent","Предметы в зеркале дальше, чем кажутся"],
 ["Les objets du reflet sont plus proches qu’ils ne paraissent","Предметы в зеркале ближе, чем кажутся"]
],3,"L’inscription anglaise au bas de la glace dit « objects in mirror are closer than they appear ». Le pictogramme sur le côté est un autre repère ; la distance réelle ne s’évalue pas avec le reflet seul.","Английская надпись внизу говорит: «Предметы в зеркале ближе, чем кажутся». Боковой значок означает другое; реальное расстояние нельзя оценивать только по отражению."),
q(3,"up03-vue","Sur cette prise de vue depuis l’habitacle, où comprend-on qu’il y a aussi des véhicules vers l’arrière, en plus de ceux vus directement devant la vitre ?","Где на этом снимке из салона видно, что автомобили есть и сзади, помимо тех, которые видны прямо через стекло?",[
 ["Dans le rétroviseur intérieur, qui serait au-dessus des feux","В салонном зеркале, которое находилось бы над светофорами"],
 ["Dans la petite glace latérale en bas du cadre","В небольшом боковом зеркале внизу кадра"],
 ["Dans un écran de caméra de recul, en haut du cadre","На экране камеры заднего вида в верхней части кадра"],
 ["En vision directe à travers une lunette arrière","При прямом взгляде через заднее стекло"]
],1,"La file et les phares de véhicules derrière sont visibles dans le miroir encadré de noir, tandis que d’autres se voient directement par la vitre. Les deux champs visuels se complètent.","Ряд машин и их фары сзади видны в зеркале с чёрной рамкой. Другие машины видны прямо через стекло. Эти два поля зрения дополняют друг друга."),
q(3,"up03-depot","Je dois déposer un vélo dans l’emplacement photographié. Où le placer pour que le bord gauche du passage reste libre ?","Я оставляю велосипед на показанной площадке. Где его поставить, чтобы левая часть прохода осталась свободной?",[
 ["Entre les lignes en pointillés, dans une des places marquées au sol","Между прерывистыми линиями, на одном из размеченных мест"],
 ["De l’autre côté du mot « VÉLO », en travers de la partie sans marquage","За словом «VÉLO», поперёк неразмеченной части"],
 ["Sous le panneau publicitaire, au niveau des piétons au fond","Под рекламным щитом, там, где вдалеке идут пешеходы"],
 ["À droite du dernier arbre, sur la partie de chaussée où circulent les voitures","Справа от последнего дерева на проезжей части, где едут машины"]
],0,"Les petites places transversales sont dessinées entre les deux séries de pointillés. En se tenant dans cette zone, le vélo ne dépasse pas dans l’espace de marche non marqué.","Небольшие поперечные места нанесены между двумя рядами штрихов. Если велосипед остаётся внутри этой зоны, он не выступает на неразмеченную часть для прохода."),
];
