/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up1130-suite","Je veux suivre puis dépasser ces cyclistes quand ce sera possible. Quel détail m’empêche de me rabattre dès que j’ai dépassé le premier adulte ?","Я еду за этими велосипедистами и собираюсь обогнать их, когда это будет безопасно. Что не позволяет мне вернуться сразу после обгона взрослого впереди?",[
 ["Il pousse un vélo vide devant sa roue avant","Он толкает пустой велосипед перед своим передним колесом"],
 ["Son vélo tire un demi-vélo avec un enfant, puis une remorque couverte","Его велосипед тянет полувелосипед с ребёнком, а за ним — крытый прицеп"],
 ["Un deuxième adulte roule exactement à sa hauteur","Второй взрослый едет вровень с ним"],
 ["Un animal attaché à son guidon marche devant lui","Впереди него идёт животное, привязанное к рулю"]
],1,"Derrière le premier cycliste, on voit l’enfant sur une petite roue reliée au vélo de tête, puis la remorque jaune et bleue : le rabattement doit tenir compte de tout l’ensemble.","За первым велосипедистом виден ребёнок на полувелосипеде, присоединённом к ведущему велосипеду, а затем жёлто-синий прицеп. Возвращаться в полосу можно только с учётом длины всей сцепки."),
q(3,"up1130-volume","Je vois arriver ce transport sur une route étroite. Quel élément visible me fait ne pas me fier à la seule largeur de sa cabine pour juger de la place nécessaire ?","Я вижу эту машину на узкой дороге. Какая видимая деталь подсказывает, что нельзя определять нужное место только по ширине кабины?",[
 ["Une bâche roulée sur le toit, sans dépassement visible","Свёрнутый тент на крыше, не выступающий за края"],
 ["Un petit véhicule qui le suit entièrement caché par la cabine","Легковая машина сзади, полностью скрытая кабиной"],
 ["Une structure de bâtiment dont les côtés s’étendent au-delà du gabarit apparent de l’avant","Часть здания, которая по бокам выходит за видимый габарит передней части"],
 ["Une remorque vide qui se rétrécit vers l’arrière","Пустой прицеп, сужающийся к задней части"]
],2,"Le chargement est une structure de bâtiment volumineuse et la pancarte à l’avant avertit qu’il est hors gabarit. En situation étroite, je n’engage pas le croisement si l’espace n’est pas clairement suffisant.","На платформе — объёмная часть здания, а табличка спереди предупреждает о негабаритном грузе. В тесном месте не начинаю разъезд, пока не уверен, что пространства хватит."),
q(8,"up1130-coussinets","Pendant l’ajustement de ce siège, quelles pièces visibles doivent rester à plat contre le haut du corps de l’enfant, sans torsader la sangle ?","При регулировке этого кресла какие видимые детали должны плотно и ровно прилегать к верхней части тела ребёнка, не перекручивая ремни?",[
 ["Les deux zones rembourrées montées sur les bretelles","Две мягкие накладки на плечевых лямках"],
 ["Les deux bords rigides de la coque près des jambes","Два жёстких края корпуса у ног"],
 ["Le dispositif noir vissé au bas de la coque","Чёрная деталь, закреплённая внизу корпуса"],
 ["La longue lanière libre posée en boucle sur l’assise","Длинный свободный конец ремня, уложенный петлёй на сиденье"]
],0,"Les deux coussinets bleu foncé et gris sont enfilés sur les bretelles, devant les épaules. Ajuster le harnais conformément à la notice du siège ; les coussinets ne remplacent pas le serrage.","Две тёмно-синие и серые накладки надеты на лямки в области плеч. Регулируйте ремни по инструкции к креслу: накладки не заменяют натяжение."),
q(8,"up1130-feuhaut","Lors d’un contrôle avec une autre personne qui appuie sur la pédale de frein, où faut-il également regarder sur cet arrière, en plus des deux blocs latéraux ?","Другой человек нажимает педаль тормоза при проверке. Куда также нужно посмотреть сзади этой машины, помимо двух боковых фонарей?",[
 ["Sur le tube métallique qui dépasse sous le pare-chocs","На металлическую трубу под бампером"],
 ["Sur le sigle chromé du hayon","На хромированную эмблему задней двери"],
 ["Dans la bande rouge au ras du sol, sous les roues","На красную полоску у земли, под колёсами"],
 ["Sous le petit becquet, en haut de la lunette arrière","Под спойлером в верхней части заднего стекла"]
],3,"Un troisième feu de freinage est visible à l’intérieur du becquet au-dessus de la vitre : c’est cette zone haute qu’il faut également contrôler au freinage.","Третий стоп-сигнал виден в спойлере над стеклом: при нажатии на тормоз проверяют и этот верхний фонарь."),
q(8,"up1130-prolongement","Avant de guider la marche arrière de cet autocar, où dois-je regarder pour évaluer son extrémité arrière réelle ?","Перед тем как помочь водителю этого автобуса сдать назад, по какой детали нужно определить его фактическую заднюю границу?",[
 ["À la ligne des portes latérales, devant la roue arrière","По линии боковых дверей перед задним колесом"],
 ["Au bord du vitrage arrière, qui dépasse tout le reste","По краю заднего стекла, выступающему дальше всего"],
 ["Au bord du coffre extérieur qui prolonge l’arrière","По краю наружного багажного короба, удлиняющего заднюю часть"],
 ["Au centre de l’essieu arrière, aligné avec la carrosserie","По центру задней оси, на уровне кузова"]
],2,"Le coffre blanc rapporté dépasse nettement du panneau arrière de l’autocar. En reculant, c’est cette extrémité, et non le vitrage, qui peut arriver en premier sur un obstacle.","Белый наружный багажный короб заметно выступает за заднюю стенку автобуса. При движении назад он может задеть препятствие раньше, чем остальная часть кузова."),
q(8,"up1130-soute","Sur ce véhicule à l’arrêt, de quelle partie dois-je dégager la trajectoire avant de fermer l’ouverture ?","Перед закрыванием проёма у стоящего автобуса нужно освободить зону движения какой детали?",[
 ["D’un grand panneau qui descend au-dessus du compartiment","Большой панели, опускающейся сверху над отсеком"],
 ["D’une grille qui coulisse devant la roue","Решётки, сдвигающейся перед колесом"],
 ["D’une rampe qui remonte depuis le sol","Пандуса, поднимающегося с земли"],
 ["D’un tiroir qui rentre sous le plancher","Выдвижного ящика, уходящего под пол"]
],0,"Le grand panneau ouvert est au-dessus de la soute et maintenu latéralement par deux vérins. Je garde les doigts et les bagages hors de son passage pendant la fermeture.","Большая открытая панель находится над багажным отсеком и держится на двух боковых упорах. При закрывании не оставляю на пути панели пальцы или багаж."),
q(8,"up1130-antibuee","Pour contrôler l’insert antibuée de ce casque, à quel endroit voit-on sa bordure ?","Где на этом шлеме виден край вставки от запотевания?",[
 ["Sur le pourtour inférieur de la mentonnière noire","По нижнему краю чёрной защиты подбородка"],
 ["Entre les deux coussins intérieurs, au niveau des oreilles","Между двумя внутренними подушками у ушей"],
 ["À la jonction des deux pièces jaunes au sommet","На стыке двух жёлтых деталей вверху"],
 ["À l’intérieur de la grande visière transparente relevée, en retrait de son bord extérieur","Внутри большого поднятого прозрачного визора, чуть дальше его наружного края"]
],3,"Un second contour transparent court à l’intérieur de la visière jusqu’au petit plot de fixation. C’est la bordure de l’insert antibuée, distincte du bord de la visière.","Внутри поднятого визора заметен второй прозрачный контур, который подходит к небольшому креплению. Это край вставки от запотевания, а не внешний край визора."),
q(3,"up1130-reflet","À l’intersection de ces cheminements, que me permet de voir ce dispositif sans m’avancer dans le passage ?","Что позволяет увидеть это устройство на пересечении проходов, не выдвигаясь вперёд?",[
 ["La circulation de l’autre côté d’un feu rouge, sans aucun obstacle","Движение за красным светофором при полностью открытом обзоре"],
 ["Une partie du passage éclairé dont l’entrée est masquée par l’angle du mur","Часть освещённого прохода, вход в который скрыт углом стены"],
 ["Le sol à travers une surface transparente, sans reflet","Пол через прозрачную поверхность без отражения"],
 ["Une image enregistrée de l’intérieur du passage","Запись изнутри прохода"]
],1,"Dans le miroir bombé fixé au mur, on voit le passage et sa rangée de lumières. Il aide à repérer une personne avant un angle masqué, mais je ralentis et vérifie aussi en vue directe.","В выпуклом настенном зеркале виден проход с рядом светильников. Оно помогает заметить человека из-за угла, но я всё равно замедляюсь и проверяю проход напрямую."),
q(3,"up1130-silhouette","J’arrive à hauteur du passage. Quel détail devant le commerce justifie de ralentir même si la silhouette rouge immobile n’est pas forcément une personne ?","Я подъезжаю к переходу. Какая деталь возле магазина объясняет, почему стоит снизить скорость, даже если неподвижный красный силуэт может быть не человеком?",[
 ["Des étals et un parasol occupent une partie du trottoir et gênent la vue sur les personnes à côté","Прилавки и зонт занимают часть тротуара и ограничивают обзор людей рядом"],
 ["Un terre-plein protège dans la photo les personnes au milieu de la route","На снимке людей посередине дороги защищает островок"],
 ["Un mur continu sépare les piétons de la traversée","Сплошная стена отделяет пешеходов от перехода"],
 ["Le passage rejoint un trottoir entièrement dégagé dans les deux sens","Переход выходит на тротуар, который полностью открыт для обзора в обе стороны"]
],0,"À droite de la traversée, les étals, les produits et le parasol limitent ce que je peux voir aux abords. Je ralentis assez pour laisser passer une personne qui se présente, sans me fier à la seule silhouette.","Справа от перехода прилавки с товарами и зонт ограничивают обзор. Снижаю скорость, чтобы пропустить человека, который может выйти к переходу, и не ориентируюсь только на красный силуэт.")
];
