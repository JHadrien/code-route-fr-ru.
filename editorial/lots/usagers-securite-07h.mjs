/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up07-trimal","Quelle situation visible rendrait imprudent de remettre cet équipement en mouvement maintenant ?","Какая видимая ситуация делает небезопасным немедленное начало движения с этим оборудованием?",[
 ["Le cheval a la tête engagée à l’extérieur de l’ouverture","Голова лошади находится снаружи проёма"],
 ["Les roues sont déjà entièrement bloquées par des cales visibles","Колёса уже полностью заблокированы видимыми упорами"],
 ["L’équidé est entièrement derrière une paroi fermée","Лошадь полностью находится за закрытой стенкой"],
 ["La personne est déjà hors de portée, derrière une clôture","Человек уже находится вне опасной зоны за ограждением"]
],0,"La tête dépasse de l’ouverture en haut de la remorque, avec une personne juste à côté. Avant le mouvement, sécuriser la situation et vérifier les ouvertures selon la procédure du véhicule.","Голова выступает из верхнего проёма прицепа, и рядом стоит человек. Перед движением обеспечьте безопасность и проверьте проёмы по инструкции к транспортному средству."),
q(3,"up07-attelage","Quel élément de cet ensemble continue à occuper la route après le passage des roues de la voiture noire ?","Какой элемент этой сцепки продолжает занимать дорогу после того, как проедут колёса чёрной машины?",[
 ["Une caisse intégrée seulement dans le coffre de la voiture","Ящик, находящийся только в багажнике автомобиля"],
 ["Le véhicule noir roule seul ; rien ne le prolonge","Чёрная машина едет без прицепа"],
 ["La remorque noire attelée derrière, qui possède ses propres roues","Чёрный прицеп с собственными колёсами, прицепленный сзади"],
 ["Un porte-vélos à l’avant, sans aucune partie à l’arrière","Велобагажник спереди, без дополнительной части сзади"]
],2,"La remorque arrière est reliée par un timon ; ses roues suivent la voiture avec un décalage. Évaluer le mouvement jusqu’au dernier élément de l’ensemble, pas jusqu’à la seule voiture.","Задний прицеп соединён дышлом; его колёса идут следом за машиной. Оценивайте движение всей сцепки до последнего элемента, а не только автомобиля."),
q(8,"up07-collier","Qu’est-ce qui retient directement le cylindre de secours contre le véhicule sur cette vue ?","Что на снимке непосредственно удерживает аварийный баллон на машине?",[
 ["Un collier noir qui serre son milieu, avec un support sous sa base","Чёрный хомут вокруг середины и опора под основанием"],
 ["Un câble libre qui pend depuis l’aile blanche","Свободный трос, свисающий с белого крыла"],
 ["La seule poignée de l’appareil, accrochée en haut à un tuyau","Только ручка баллона, подвешенная к трубе сверху"],
 ["Une sangle posée autour de la roue","Ремень, обёрнутый вокруг колеса"]
],0,"Autour du corps rouge, le collier fermé et la console basse forment un support. Cette fixation limite le risque qu’un équipement de secours se déplace pendant le trajet.","Закрытый хомут вокруг красного корпуса и нижняя опора образуют крепление. Оно снижает риск смещения аварийного оборудования во время поездки."),
q(8,"up07-ecrans","Pour quels occupants ces écrans sont-ils orientés sur cette photo ?","Для каких пассажиров ориентированы экраны на этом снимке?",[
 ["Pour le conducteur, car ils sont devant le volant","Для водителя, поскольку они расположены перед рулём"],
 ["Pour les occupants à l’arrière, car ils sont sur la face arrière des appuie-tête avant","Для задних пассажиров, поскольку экраны встроены в задние стороны передних подголовников"],
 ["Pour le passager avant uniquement, car ils sont au milieu du tableau de bord","Только для переднего пассажира, поскольку они в центре панели"],
 ["Pour les personnes à l’extérieur, car ils font face aux fenêtres latérales","Для людей снаружи, поскольку они обращены к боковым окнам"]
],1,"Les deux écrans regardent vers l’arrière, du côté depuis lequel la photo est prise. Les appareils de divertissement ne doivent pas détourner l’attention de la personne qui conduit.","Оба экрана обращены назад, в сторону точки съёмки. Развлекательные устройства не должны отвлекать водителя."),
q(8,"up07-caisse","Le chien est derrière une grille. Quel élément visible doit quand même être contrôlé pour éviter que la caisse elle-même se déplace ?","Собака находится за решёткой. Какой видимый элемент всё равно нужно проверить, чтобы сама клетка не смещалась?",[
 ["La gamelle violette posée au fond","Фиолетовую миску внизу"],
 ["La garniture beige autour du seuil","Бежевую обивку вокруг порога"],
 ["Les sangles visibles à gauche et leur fixation à la voiture","Ремни слева и их крепление к автомобилю"],
 ["Le collier de l’animal, comme seul point d’arrimage de la caisse","Ошейник животного как единственную точку крепления клетки"]
],2,"Les sangles noires sont visibles du côté gauche de la cage, et une partie est lâche au premier plan. La grille retient le chien ; il faut aussi vérifier l’arrimage de la caisse selon la notice.","Чёрные ремни видны слева от клетки, некоторые участки свободно лежат на переднем плане. Решётка удерживает собаку, но необходимо отдельно проверить крепление самой клетки по инструкции."),
q(3,"up07-convoi","Quel repère visible sur la face du tracteur annonce un transport atypique avant même de voir la machine jaune sur le plateau ?","Какой знак на передней части тягача предупреждает о необычном транспорте ещё до того, как станет видна жёлтая машина на платформе?",[
 ["Le numéro de la plaque en bas de la calandre","Номер на табличке внизу радиаторной решётки"],
 ["Le panneau orange portant l’inscription « UITZONDERLIJK VERVOER »","Оранжевая табличка с надписью «UITZONDERLIJK VERVOER»"],
 ["Le miroir noir au bord de la vitre latérale","Чёрное зеркало у бокового стекла"],
 ["Le seul nom commercial imprimé au-dessus du pare-brise","Только название компании над ветровым стеклом"]
],1,"La plaque orange en néerlandais annonce un transport exceptionnel. Elle se distingue du nom de la société ; sur la route, anticiper l’encombrement de l’ensemble et laisser la marge nécessaire.","Оранжевая надпись на нидерландском обозначает негабаритную перевозку. Это не название компании. Учитывайте габариты всей сцепки и оставляйте достаточно места."),
q(8,"up07-rampes","À l’arrière du plateau vert, dans quelle position voit-on les pièces utilisées pour relier le plateau au sol lors du chargement ?","В каком положении находятся детали на заднем конце зелёной платформы, соединяющие её с дорогой при погрузке?",[
 ["Déployées à plat jusque sur la route","Разложены прямо на дорогу"],
 ["Masquées entièrement sous le centre du plateau","Полностью скрыты под серединой платформы"],
 ["Relevées verticalement à l’extrémité arrière","Подняты вертикально в самом конце платформы"],
 ["Fixées horizontalement devant la cabine blanche","Лежат горизонтально перед белой кабиной"]
],2,"Les deux rampes vertes se dressent à l’arrière. La vue montre une position relevée, mais pas la vérification de leur verrouillage avant le trajet.","Два зелёных трапа стоят вертикально сзади. На снимке видно поднятое положение, но не подтверждение фиксации перед поездкой."),
// Ceinture : https://www.service-public.gouv.fr/particuliers/vosdroits/F628
q(8,"up07-cabriolet","Qu’est-ce qui est ouvert au-dessus des sièges dans cette scène, sans modifier l’obligation de s’attacher en circulation ?","Что открыто над сиденьями на снимке, но не отменяет обязанности пристегнуться в движении?",[
 ["La portière latérale seule, avec le toit fermé au-dessus","Только боковая дверь при закрытой крыше"],
 ["Une petite trappe dans un toit rigide qui couvre encore les deux sièges","Небольшой люк в жёсткой крыше, которая всё ещё закрывает оба кресла"],
 ["Le coffre seul, avec les sièges sous un toit transparent","Только багажник; сиденья находятся под прозрачной крышей"],
 ["Toute la partie au-dessus de l’habitacle, à l’arrière du cadre du pare-brise","Всё пространство над салоном позади рамки ветрового стекла"]
],3,"On peut regarder directement dans l’habitacle au-delà du bord supérieur du pare-brise : la voiture est décapotée. Le toit ouvert ne dispense pas de porter la ceinture aux places qui en sont équipées.","За верхней рамкой ветрового стекла салон виден сверху: крыша сложена. Открытая крыша не отменяет использование ремня на местах, где он предусмотрен."),
];
