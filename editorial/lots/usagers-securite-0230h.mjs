/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
// Signaux de tramway : https://www.cerema.fr/system/files/documents/2017/12/Rapport-giratoires-tramways.pdf
q(3,"up0230-feu","Dans le grand bloc vertical en haut du poteau, quelle indication est visible, et commande-t-elle ma voiture ?","Какой сигнал виден в большом вертикальном блоке наверху опоры и относится ли он к моему автомобилю?",[
 ["Une barre blanche horizontale ; elle commande le tramway et non ma voiture","Белая горизонтальная полоса: сигнал для трамвая, а не для автомобиля"],
 ["Un disque vert ; je peux avancer en voiture","Зелёный круг: на автомобиле можно ехать"],
 ["Une flèche verte ; je dois tourner à droite en voiture","Зелёная стрелка: на автомобиле нужно повернуть направо"],
 ["Une barre blanche verticale ; elle commande ma voiture sur une voie partagée","Белая вертикальная полоса: сигнал для моей машины на общей полосе"]
],0,"Dans la partie haute du grand bloc, on voit une barre blanche horizontale. Elle s’adresse ici au tramway : un conducteur de voiture doit suivre les signaux propres à sa voie.","В верхней части большого блока видна белая горизонтальная полоса. Здесь это сигнал для трамвая: водитель автомобиля должен соблюдать сигналы для своей полосы."),
q(3,"up0230-peyrilles","Si cet ensemble s’engage devant moi sur la route, quel élément visible allonge la distance qu’il faudrait parcourir pour le dépasser entièrement ?","Если эта сцепка выедет на дорогу передо мной, какой видимый элемент увеличит путь, который понадобится для полного обгона?",[
 ["Un contrepoids placé devant le moteur","Противовес перед двигателем"],
 ["Le long plateau attelé, couvert d’une bâche bleue","Длинная прицепленная платформа под синим навесом"],
 ["Une lame portée seule entre les deux essieux","Отвал, установленный между двумя осями"],
 ["Un porte-vélos fixé directement à la cabine","Велобагажник, закреплённый прямо на кабине"]
],1,"Derrière le tracteur, le plateau repose sur sa propre roue et prolonge beaucoup l’ensemble. Pour dépasser, il faut tenir compte de toute cette longueur et attendre une visibilité suffisante.","За трактором тянется платформа на собственных колёсах, значительно удлиняя сцепку. При обгоне учитывайте её полную длину и ждите достаточной видимости."),
q(3,"up0230-nantes","À pied dans cette rue, quel espace voit-on partagé par des personnes à pied et la trajectoire du véhicule figurant sur le panneau ?","Какое пространство на снимке используют и пешеходы, и транспорт, изображённый на знаке?",[
 ["Uniquement le trottoir derrière la rangée d’arbres","Только тротуар за рядом деревьев"],
 ["Le dessous du grand panneau, à l’exclusion de toute la chaussée","Только участок под большим знаком, не затрагивающий дорогу"],
 ["La partie pavée dans laquelle les rails sont intégrés, entre les piétons","Мощёную часть со встроенными рельсами среди пешеходов"],
 ["Une voie surélevée que les piétons ne peuvent pas atteindre","Возвышенную полосу, недоступную пешеходам"]
],2,"Les rails traversent le même revêtement sur lequel marchent des personnes, sans barrière visible à cet endroit. Surveiller l’arrivée du tram dans les deux sens et ne pas rester sur son trajet.","Рельсы проходят по тому же покрытию, по которому идут люди; ограждения в этом месте не видно. Следите за трамваем с обеих сторон и не задерживайтесь на его пути."),
q(3,"up0230-gyrophare","Quel petit équipement visible sur la partie haute de l’engin peut aider à le repérer si je le rencontre ensuite sur la route ?","Какое небольшое устройство в верхней части машины поможет заметить её, если она затем встретится на дороге?",[
 ["Un feu rouge fixé au rétroviseur gauche","Красный фонарь на левом зеркале"],
 ["Un réflecteur blanc entre les roues avant","Белый отражатель между передними колёсами"],
 ["Une antenne lumineuse au-dessus du bâtiment","Светящаяся антенна над зданием"],
 ["Un feu orange au sommet de l’arceau de l’engin","Оранжевый маячок на верхней части дуги машины"]
],3,"Le petit feu orange est au sommet de l’arceau, au-dessus du conducteur du tracteur. Ce signal améliore le repérage de l’engin ; il ne signifie pas que je peux le dépasser immédiatement.","Небольшой оранжевый маячок находится на вершине дуги над водителем трактора. Он помогает заметить машину, но сам по себе не означает, что её можно сразу обгонять."),
q(3,"up0230-corresp","Depuis le parking à vélos, par quel repère puis-je localiser la limite à ne pas franchir sans vérifier l’arrivée d’un tramway ?","По какому ориентиру со стороны велопарковки можно заметить границу, за которую не следует выходить, не проверив, нет ли трамвая?",[
 ["L’alignement de petits potelets qui suit la courbe au voisinage des rails","Ряд невысоких столбиков, повторяющий закругление рядом с рельсами"],
 ["La file de vélos qui suit le mur du bâtiment","Ряд велосипедов вдоль стены здания"],
 ["L’arête du toit blanc qui recouvre tous les rails","Край белой крыши, которая перекрывает все рельсы"],
 ["Les vitrines au fond de la place, à la lisière de l’ombre","Витрины в глубине площади у границы тени"]
],0,"Une file de potelets suit le tracé courbe du tramway et le sépare de la zone de stationnement des deux-roues. Près de la courbe, vérifier les deux sens et ne pas franchir au hasard.","Ряд столбиков повторяет закругление трамвайного пути и отделяет его от стоянки двухколёсного транспорта. Возле поворота проверьте оба направления и не пересекайте путь где попало."),
q(3,"up0230-quai","Où puis-je attendre le tram sans rester près de la partie où il circule ?","Где можно подождать трамвай, не оставаясь рядом с той частью, по которой он движется?",[
 ["Sur les rails au premier plan, en regardant vers l’abri","На рельсах на переднем плане, лицом к павильону"],
 ["Dans la zone du banc sous l’abri, en retrait du bord du quai","В зоне скамейки под навесом, в стороне от края платформы"],
 ["Entre le bord sombre du quai et le premier rail","Между тёмным краем платформы и первым рельсом"],
 ["Sur la rive de la chaussée, à la hauteur du premier rail","У края проезжей части на уровне первого рельса"]
],1,"Les rails se trouvent en contrebas au premier plan. Le banc de l’abri est en retrait sur la partie surélevée : attendre sur le quai sans s’avancer vers le bord.","Рельсы находятся ниже, на переднем плане. Скамейка под навесом расположена в глубине приподнятой площадки: ждите на платформе, не приближаясь к краю."),
q(3,"up0230-cabine","Je suis à vélo près de l’avant de cet ensemble. Quel détail visible permet de comprendre pourquoi sa visibilité directe et celle d’une petite voiture ne se comparent pas ?","Я на велосипеде возле передней части этой машины. Какая видимая деталь показывает, почему прямой обзор здесь отличается от обзора из легкового автомобиля?",[
 ["Le pare-brise de la cabine est nettement plus haut que celui de la voiture à gauche","Ветровое стекло кабины заметно выше стекла легковой машины слева"],
 ["Le siège est visible à la hauteur du pare-chocs","Сиденье видно на уровне бампера"],
 ["Il n’y a aucun vitrage au-dessus de la calandre","Над радиаторной решёткой вообще нет остекления"],
 ["Les deux véhicules ont des pare-brise à la même hauteur","Ветровые стёкла обеих машин находятся на одной высоте"]
],0,"La voiture blanche à gauche donne un repère : son toit est inférieur au bord bas du grand pare-brise. Près d’une cabine haute, ne pas déduire qu’on est visible au seul motif qu’on voit le camion.","Белая машина слева служит ориентиром: её крыша ниже нижнего края большого ветрового стекла. Если вы видите высокую кабину, это ещё не значит, что водитель видит вас рядом с ней."),
// Panneaux C1a et panonceau de catégorie : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052232421
q(3,"up0230-stationvelo","Quelle catégorie d’usagers est indiquée pour le stationnement désigné par le grand carré bleu ?","Для какой категории участников предназначена стоянка, обозначенная большим синим квадратом?",[
 ["Les livraisons en véhicules utilitaires","Для доставки на грузовых фургонах"],
 ["Les cycles","Для велосипедов"],
 ["Les voitures de tourisme","Для легковых автомобилей"],
 ["Les taxis en attente","Для ожидающих такси"]
],1,"Le petit panneau sous le « P » porte une silhouette de vélo. Les arceaux juste en dessous confirment l’aménagement : ne pas se fier au carré bleu seul.","Под буквой «P» на маленькой табличке изображён велосипед. Стойки прямо под знаком подтверждают назначение площадки: одного синего квадрата для ответа недостаточно."),
q(3,"up0230-visibilite","En manœuvrant à proximité de cette entrée, quel contraste aide à repérer l’une des deux personnes, sans dispenser de chercher l’autre ?","При манёвре возле входа какой контраст помогает заметить одного из двух людей, не освобождая от необходимости увидеть второго?",[
 ["Deux vestes sombres de même teinte, qui se détachent pareillement","Две тёмные куртки одинакового цвета, которые выделяются одинаково"],
 ["Le sac noir de la personne de gauche se fond dans l’arrière-plan sombre, alors qu’aucune couleur vive n’est visible","Чёрный рюкзак человека слева сливается с тёмным фоном, и ярких цветов нет"],
 ["La veste rouge de la personne de gauche tranche sur le véhicule gris","Красная куртка человека слева контрастирует с серой машиной"],
 ["Le gilet jaune de la personne de droite se détache alors que l’autre porte des vêtements gris foncé","Жёлтый жилет человека справа выделяется, а другой человек одет в тёмно-серое"]
],3,"Le vêtement jaune ressort devant les structures grises ; l’autre personne se distingue moins par la couleur. Une personne plus visible ne doit pas capter toute l’attention pendant une manœuvre.","Жёлтая одежда выделяется на фоне серых конструкций, а одежда другого человека менее заметна. При манёвре не сосредотачивайтесь только на том, кого проще увидеть."),
];
