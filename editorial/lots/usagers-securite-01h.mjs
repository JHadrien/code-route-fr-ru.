/* Lot éditorial FR/RU, une photographie réelle par question. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up01-crash","Dans cet essai de choc, quel occupant visible bénéficie d’un dispositif déployé en plus de la sangle ?","Какой видимый манекен при этом испытании защищён не только ремнём, но и сработавшим устройством?",[
 ["Le mannequin visible à l’arrière, à gauche","Манекен на заднем ряду слева"],
 ["Le mannequin à l’avant, face au tableau de bord","Передний манекен напротив приборной панели"],
 ["Les deux : chacun a un dispositif gonflé devant la tête","Оба: перед головой каждого видна надутая подушка"],
 ["Aucun : on ne voit que des sangles","Ни один: видны только ремни"]
],1,"La partie gonflée claire est visible devant le mannequin de droite, à l’avant. L’airbag frontal complète la protection de la ceinture : il ne la remplace pas.","Светлая надутая подушка видна перед манекеном справа, на переднем месте. Фронтальная подушка дополняет ремень безопасности, а не заменяет его."),
q(3,"up01-tactile","Dans la manœuvre photographiée, quel cheminement doit rester libre pour qu’un piéton qui se guide au sol puisse progresser ?","Какой путь на снимке нужно оставить свободным, чтобы пешеход мог ориентироваться по покрытию?",[
 ["Le bord des vitres du bâtiment, à l’arrière-plan","Край остекления здания на заднем плане"],
 ["L’intérieur de l’îlot planté au milieu","Участок внутри озеленённого островка посередине"],
 ["La bande claire rainurée qui passe au niveau de la roue arrière gauche","Светлую рифлёную полосу у левого заднего колеса"],
 ["L’espace juste devant le poteau d’éclairage","Пространство прямо перед фонарным столбом"]
],2,"La bande claire à fines nervures traverse le premier plan près de la roue. C’est le trajet matérialisé pour le guidage au sol : ne pas le recouvrir ni y laisser d’obstacle.","Светлая полоса с продольными рёбрами проходит на переднем плане у колеса. Эта разметка помогает ориентироваться по покрытию: не перекрывайте её и не оставляйте на ней препятствий."),
q(8,"up01-portiere","La tôle extérieure a été retirée pour cette présentation. Quelle pièce rigide apparaît dans la partie basse de la portière, en plus du mécanisme de vitre ?","Для демонстрации снята наружная панель двери. Какая жёсткая деталь видна в нижней части двери помимо стеклоподъёмника?",[
 ["Une sangle flexible qui passe par le haut","Гибкая лента, проходящая сверху"],
 ["Un coussin gonflable déjà déployé hors de l’habitacle","Уже раскрытая подушка безопасности вне салона"],
 ["Une traverse jaune en diagonale, à l’intérieur de la porte","Жёлтая поперечина по диагонали внутри двери"],
 ["Un câble rose qui remplace une traverse métallique","Розовый провод вместо металлической поперечины"]
],2,"La section met en évidence une traverse jaune dans la portière. La protection des occupants repose aussi sur la structure du véhicule, pas uniquement sur les ceintures et les airbags.","В разрезе видна жёлтая поперечина внутри двери. Защита людей зависит и от конструкции кузова, а не только от ремней и подушек."),
q(3,"up01-plots","Je m’avance à pied depuis le trottoir. Quel repère tactile est placé avant la première bande blanche du passage ?","Я подхожу к переходу с тротуара. Какой тактильный ориентир расположен перед первой белой полосой?",[
 ["Une rangée de dalles claires à petits plots","Ряд светлых плит с небольшими выступами"],
 ["Des chevrons en relief parallèles à la chaussée","Рельефные шевроны вдоль проезжей части"],
 ["Une rigole métallique devant le panneau bleu","Металлический жёлоб перед синим знаком"],
 ["Une ligne discontinue entre les bandes du passage","Прерывистая линия между полосами перехода"]
],0,"Les petits plots sur les dalles du premier plan avertissent à l’approche du bord de la chaussée. Cette surface doit rester dégagée.","Выступы на плитах на переднем плане предупреждают о приближении к краю проезжей части. Эту поверхность нельзя загораживать."),
q(3,"up01-arbre","De quel côté de la traversée au premier plan un piéton peut-il rester masqué jusqu’à ce qu’il se rapproche des bandes blanches ?","С какой стороны перехода на переднем плане пешеход может оставаться скрытым, пока не подойдёт к белым полосам?",[
 ["Derrière un gros tronc immédiatement à droite du passage","За толстым стволом непосредственно справа от перехода"],
 ["Derrière le tronc situé à gauche près du débouché du passage","За стволом слева, рядом с выходом к переходу"],
 ["Derrière un véhicule garé contre le trottoir au premier plan","За автомобилем, припаркованным у тротуара на переднем плане"],
 ["Derrière une palissade qui longe les premières bandes","За ограждением, которое тянется вдоль первых полос"]
],1,"Le gros tronc occupe une partie du débouché visuel à gauche. Un piéton peut en sortir alors que les bandes semblaient libres : adapter l’allure aux limites de visibilité.","Толстый ствол слева частично закрывает подход к переходу. Пешеход может выйти из-за него, хотя переход казался свободным: учитывайте ограниченный обзор."),
q(8,"up01-camera","Quelle partie vitrée dois-je garder dégagée pour que le capteur visible puisse observer la route devant la voiture ?","Какой участок стекла нужно держать свободным, чтобы видимый датчик мог наблюдать за дорогой перед автомобилем?",[
 ["Le bas de la lunette arrière, près de la plage de coffre","Низ заднего стекла у задней полки"],
 ["La vitre de la portière, au niveau de la poignée","Боковое стекло на уровне ручки двери"],
 ["La partie supérieure et centrale du pare-brise, au-dessus du rétroviseur intérieur","Верхнюю центральную часть ветрового стекла над салонным зеркалом"],
 ["Le feu avant de gauche derrière son optique","Левую переднюю фару за рассеивателем"]
],2,"L’objectif se distingue dans le logement sombre, derrière le haut du pare-brise, juste au-dessus du rétroviseur intérieur. Garder la zone propre et dégagée ; l’assistance ne remplace pas l’observation du conducteur.","Объектив виден в тёмном корпусе за верхней частью ветрового стекла, прямо над салонным зеркалом. Эту зону нужно держать чистой и свободной; помощник не заменяет наблюдение водителя."),
q(8,"up01-arrimage","Les bagages sont posés sur un support extérieur. Que peut-on vérifier visuellement au premier plan concernant leur maintien ?","Багаж стоит на внешнем багажнике. Что на переднем плане можно увидеть относительно его крепления?",[
 ["Il n’y a aucun lien visible sur les bagages","На багаже не видно никаких креплений"],
 ["Les liens se terminent tous dans une poignée de valise","Все крепления держатся только за ручку чемодана"],
 ["Des liens passent sur les valises et certains crochets se prennent sur les barres du support","Стяжки проходят поверх чемоданов, и некоторые крючки зацеплены за перекладины"],
 ["Toutes les valises sont enfermées sous un couvercle rigide","Все чемоданы закрыты жёсткой крышкой"]
],2,"Les liens sont visibles sur les valises ; des crochets sont visibles en bas sur le cadre. C’est une observation du montage présenté, pas la preuve qu’il résisterait à la circulation : employer des fixations adaptées et contrôler le chargement.","Стяжки видны поверх чемоданов, а внизу — крючки на раме. Снимок показывает способ крепления, но не доказывает его надёжность в поездке: используйте подходящие крепления и проверяйте груз."),
q(8,"up01-velotoit","En prenant cette voiture chargée, quel point doit me servir de limite haute pour vérifier le passage sous un obstacle ?","У этой загруженной машины какую точку нужно считать верхней границей, чтобы проверить проезд под препятствием?",[
 ["Le point le plus haut du chargement, au-dessus du toit","Самую высокую точку груза над крышей"],
 ["Le bord supérieur de la portière, en dessous des roues","Верхний край двери под колёсами груза"],
 ["La barre transversale, même si les objets la dépassent","Поперечину, даже если груз выше неё"],
 ["Le haut du pare-brise seul","Только верх ветрового стекла"]
],0,"Les vélos sont debout sur le toit : selles ou guidons dépassent largement du véhicule. Vérifier la hauteur totale réelle avec le chargement, pas seulement la hauteur de la voiture vide.","Велосипеды стоят вертикально на крыше: сёдла или рули гораздо выше автомобиля. Нужно проверить фактическую высоту с грузом, а не только высоту пустой машины."),
q(8,"up01-tiroir","Si je charge le coffre, quel accès très bas dois-je repérer pour pouvoir retrouver rapidement le matériel rouge visible ?","Если я загружаю багажник, какой нижний отсек нужно запомнить, чтобы быстро найти видимое красное оборудование?",[
 ["Le petit panneau au milieu du dossier de la banquette","Маленькую панель в середине спинки заднего ряда"],
 ["Le logement fixe situé derrière la garniture latérale gauche","Неподвижный отсек за левой боковой обивкой"],
 ["La barre noire cachée entre les deux appuie-tête","Чёрную перекладину между двумя подголовниками"],
 ["Le tiroir coulissant à droite, sous le plancher du coffre","Выдвижной ящик справа под полом багажника"]
],3,"Les accessoires rouges sont visibles dans le tiroir tiré vers l’extérieur du coffre, sous le plancher à droite. En chargeant, garder l’accès au matériel de sécurité facile.","Красные принадлежности лежат в выдвинутом наружу ящике справа под полом багажника. При загрузке оставьте удобный доступ к средствам безопасности."),
q(8,"up01-position","Quel détail visible indique que le mannequin n’a pas les bras tendus au maximum vers le volant ?","Какая видимая деталь показывает, что руки манекена не вытянуты до конца к рулю?",[
 ["Les mains sont au repos sur les cuisses","Руки лежат на бёдрах"],
 ["Les épaules touchent la jante en même temps que les mains","Плечи касаются обода вместе с кистями"],
 ["Les coudes gardent un angle alors que les mains atteignent la jante","Локти остаются согнутыми, хотя кисти достают до обода"],
 ["Les bras suivent une ligne droite du torse jusqu’au volant","Руки образуют прямую линию от корпуса до руля"]
],2,"On voit un pli aux coudes pendant que les mains touchent la jante. Ce détail donne un indice sur la portée du volant ; il ne suffit pas à valider l’ensemble de la position de conduite.","Когда кисти касаются обода, локти заметно согнуты. Это даёт представление о расстоянии до руля, но не подтверждает правильность всей посадки."),
];
