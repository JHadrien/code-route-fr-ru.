/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up05-faisceau","À vélo dans cette scène de nuit, quel détail éclairé doit me faire surveiller le bord droit avant de modifier ma trajectoire ?","Какую освещённую деталь нужно учитывать велосипедисту ночью, прежде чем смещаться к правому краю?",[
 ["Une ligne de guidage régulière et sans dénivelé","Ровную направляющую линию без перепада высоты"],
 ["Une arête irrégulière bordée d’une zone noire en contrebas","Неровный край, за которым виден тёмный участок ниже уровня покрытия"],
 ["Un vélo qui arrive en face, lampe éteinte","Встречный велосипед с выключенной фарой"],
 ["Des bandes claires d’un passage pour piétons","Белые полосы пешеходного перехода"]
],1,"La partie claire révèle le bord cassé du revêtement et l’ouverture sombre juste à droite. Adapter l’allure à la portion réellement visible et ne pas serrer ce bord.","Свет выявляет неровный край покрытия и тёмный провал справа. Выбирайте скорость по действительно видимому участку и не прижимайтесь к этому краю."),
q(8,"up05-feuarriere","Si je fixe une sacoche qui descend derrière le porte-bagages, quel dispositif visible risque-t-elle de cacher ?","Если я закреплю сумку, которая свисает позади багажника, какое видимое устройство она может закрыть?",[
 ["Le dispositif rouge au milieu du garde-boue, sous le porte-bagages","Красный блок посередине крыла под багажником"],
 ["La commande noire au bout gauche du guidon","Чёрный рычаг на левом конце руля"],
 ["Le dispositif blanc au-dessus de la selle","Белое устройство над седлом"],
 ["La manivelle de pédale visible à gauche","Шатун педали, видимый слева"]
],0,"Le bloc rouge est juste sous le porte-bagages, sur le garde-boue arrière. Laisser visible ce dispositif de signalisation quand on transporte un objet ou une sacoche.","Красный блок находится на заднем крыле прямо под багажником. При перевозке груза или сумки не закрывайте это устройство для обозначения велосипеда."),
q(3,"up05-trottiplaces","Sur quel repère au sol me fonder pour différencier ces places de simples emplacements de stationnement de vélos ?","По какому обозначению на покрытии можно отличить эти места от обычной велопарковки?",[
 ["De grandes lettres jaunes alignées le long de la bordure","Большие жёлтые буквы вдоль бордюра"],
 ["Un panneau rond avec une roue de vélo, peint au milieu de l’herbe","Круглый знак с велосипедным колесом посередине травы"],
 ["Le contour blanc d’une trottinette avec une plateforme et une colonne de guidon","Белый силуэт самоката с площадкой и рулевой стойкой"],
 ["Deux flèches blanches qui pointent vers le stationnement automobile","Две белые стрелки в сторону автомобильной парковки"]
],2,"Le pictogramme au premier plan montre une plateforme basse entre deux petites roues et une colonne verticale. Il correspond aux engins debout dans les places, pas à un dessin de vélo.","На переднем плане виден силуэт с низкой площадкой между двумя маленькими колёсами и рулевой стойкой. Он соответствует стоящим на местах самокатам, а не велосипеду."),
q(3,"up05-trottitrot","Quelle continuité piétonne est directement gênée par la disposition des engins au premier plan ?","Какой участок пешеходного маршрута непосредственно затруднён из-за расположения самокатов на переднем плане?",[
 ["La sortie d’un tunnel derrière la voiture du fond","Выход из тоннеля за машиной в глубине"],
 ["Une bande piétonne qui traverse l’intérieur du commerce","Пешеходная полоса внутри магазина"],
 ["Un passage surélevé au-dessus de la chaussée","Переход над проезжей частью"],
 ["L’approche depuis le trottoir vers le passage marqué, près de la corbeille","Подход с тротуара к размеченному переходу возле урны"]
],3,"Les plateformes sont éparpillées dans la trajectoire qui mène aux bandes visibles près de la corbeille. En stationnant un engin, ne pas encombrer le cheminement ni le débouché du passage.","Площадки самокатов разбросаны на пути к полосам перехода возле урны. При парковке не загромождайте проход и выход к переходу."),
q(8,"up05-trotticote","Sur l’engin au premier plan, où sont situés les petits éléments latéraux rouges qu’il faut laisser apparents ?","Где на самокате на переднем плане расположены небольшие красные боковые элементы, которые не следует закрывать?",[
 ["Très haut sur les embouts du guidon","Высоко на концах руля"],
 ["Sur le flanc bas de l’engin, près de la plateforme et des roues","Низко сбоку возле площадки и колёс"],
 ["À la place d’une sonnette au-dessus de la potence","Вместо звонка над рулевой стойкой"],
 ["Sur le mur derrière les engins et non sur leurs flancs","На стене за самокатами, а не на их боковинах"]
],1,"Les petits inserts rouges se voient au bas de la tige et le long de la partie basse de l’engin. Garder dégagés les dispositifs de visibilité ; la photo ne prouve pas qu’ils soient tous homologués ou en état.","Небольшие красные вставки видны внизу рулевой стойки и сбоку в нижней части самоката. Не закрывайте элементы видимости; снимок не подтверждает их сертификацию или исправность."),
q(8,"up05-optique","Sur ce gros plan de lampe de vélo, de quel côté se trouve la face qui laisse sortir le faisceau ?","С какой стороны показанного велосипедного фонаря расположена поверхность, выпускающая световой пучок?",[
 ["À droite du boîtier, du côté de la pièce claire et striée","Справа на корпусе, со стороны светлой рифлёной детали"],
 ["À gauche, à la pointe métallique arrondie","Слева, у закруглённого металлического конца"],
 ["En dessous, au niveau de la patte où arrive le fil","Снизу, у кронштейна, к которому подходит провод"],
 ["Tout en haut au niveau du petit élément rond","Сверху у маленькой круглой детали"]
],0,"La pièce claire et striée ferme le boîtier sur la droite : la face lumineuse doit rester dégagée. Les reflets sur le métal du carter ne montrent pas que la lampe soit allumée.","Светлая рифлёная деталь закрывает корпус справа: светящая поверхность должна оставаться открытой. Отражения на металлическом корпусе не означают, что фонарь включён."),
q(3,"up05-motos","Quel type d’usager est nommé par l’inscription au sol, à gauche des deux petites plateformes noires ?","Какая категория участников указана в надписи на покрытии слева от двух небольших чёрных площадок самокатов?",[
 ["Les taxis","Такси"],
 ["Les cycles","Велосипеды"],
 ["Les transports en commun","Общественный транспорт"],
 ["Les motos","Мотоциклы"]
],3,"L’inscription visible au bord de l’emplacement est « MOTOS ». La présence de trottinettes sur la photo ne suffit pas à établir qu’elles sont autorisées à y stationner ; il faut lire la signalisation en place.","У края места видно слово «MOTOS». Наличие самокатов на снимке не доказывает, что им там разрешено стоять: нужно читать установленную разметку и знаки."),
q(8,"up05-rayons","Quels éléments de visibilité distingue-t-on de côté sur les roues des vélos rangés ?","Какие элементы, помогающие заметить велосипеды, видны сбоку на колёсах?",[
 ["De petits éléments orange fixés dans les rayons","Маленькие оранжевые элементы, закреплённые на спицах"],
 ["Des lampes blanches au centre de chaque moyeu","Белые фонари в центре каждой втулки"],
 ["Des bandes rouges autour de chaque pneu","Красные полосы по окружности каждой шины"],
 ["Des bandes jaunes uniquement sur chaque valve","Жёлтые полоски только на каждом ниппеле"]
],0,"Plusieurs roues portent de petits réflecteurs orange parmi les rayons. Ces éléments aident à signaler le vélo par le côté lorsqu’ils reçoivent de la lumière ; le panier jaune a une autre fonction.","На нескольких колёсах среди спиц видны небольшие оранжевые отражатели. Они помогают заметить велосипед сбоку, когда на них попадает свет; жёлтая корзина служит для другого."),
q(8,"up05-halo","L’éclairage bleu photographié suffit-il à montrer que le chemin devant les engins est éclairé par leur feu avant ?","Достаточно ли видимой синей подсветки, чтобы утверждать, что передние фары освещают путь впереди?",[
 ["Oui : la lumière bleue forme un faisceau lointain, droit devant","Да: синий свет образует дальний пучок прямо вперёд"],
 ["Non : la lueur bleue se voit surtout au sol sous les plateformes","Нет: синее свечение видно в основном на покрытии под площадками"],
 ["Oui : elle atteint les fenêtres de l’immeuble en face","Да: она достигает окон противоположного здания"],
 ["Non : l’image ne contient aucune zone lumineuse près des engins","Нет: на фото нет светлых участков рядом с самокатами"]
],1,"La lueur colorée est concentrée tout près des engins, sous les plateformes. Elle ne démontre ni l’allumage ni la portée du feu qui sert à éclairer vers l’avant.","Цветное свечение сосредоточено рядом с самокатами, под площадками. По нему нельзя судить, включена ли передняя фара и как далеко она освещает путь."),
q(8,"up05-mitaine","Dans cette protection de la main, quelle partie resterait découverte une fois la pièce enfilée ?","Какая часть кисти осталась бы открытой после надевания этой защиты?",[
 ["La zone du poignet entièrement, malgré la bande noire","Всё запястье, несмотря на чёрную ленту"],
 ["Toute la paume et le dos de la main","Вся ладонь и тыльная часть кисти"],
 ["Les extrémités des doigts, car les manchons sont coupés court","Кончики пальцев, поскольку отделения для пальцев укорочены"],
 ["Aucune : chaque doigt est fermé sur toute sa longueur","Никакая: каждый палец полностью закрыт"]
],2,"Les manchons sont ouverts et s’arrêtent avant le bout des doigts. Cette photo montre une mitaine de vélo, et non un gant intégral offrant la même couverture.","Отделения открыты и заканчиваются до кончиков пальцев. На фото велоперчатка без пальцев, а не закрытая перчатка с таким же покрытием."),
q(8,"up05-cartons","Que faut-il contrôler en particulier d’après la hauteur des colis dans cette remorque de cycle ?","Что особенно нужно проверить, учитывая высоту коробок на этом велосипедном прицепе?",[
 ["Que les colis les plus hauts restent stables et arrimés, car ils dépassent au-dessus des côtés métalliques","Что высокие коробки устойчивы и закреплены, поскольку выступают над металлическими бортами"],
 ["Que les colis entrent sous un couvercle rigide qui les cache sur le cliché","Что коробки входят под жёсткую крышку, которая скрывает их на снимке"],
 ["Que le chargement est en dessous du niveau des roues sur toute sa hauteur","Что весь груз расположен ниже уровня колёс"],
 ["Que le colis le plus haut ferme complètement le garde-boue du vélo","Что самая высокая коробка полностью закрывает велосипедное крыло"]
],0,"Les cartons, dont le grand carton brun, dépassent nettement le cadre latéral. La présence d’un cadre ne permet pas de déduire qu’ils sont suffisamment retenus ni stables en virage.","Коробки, особенно большая коричневая, заметно выше боковой рамы. Наличие рамы не доказывает, что груз достаточно закреплён и устойчив на повороте."),
];
