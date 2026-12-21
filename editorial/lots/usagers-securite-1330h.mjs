/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up1330-cote","En avançant vers le fond de cette rue, où la personne à pied se trouve-t-elle par rapport aux véhicules stationnés les plus proches ?","Если ехать в глубину этой улицы, где находится пешеход относительно ближайших припаркованных машин?",[
 ["Il suit une passerelle surélevée à droite","Он идёт по приподнятому проходу справа"],
 ["Il longe la façade gauche au même niveau que la voie, en face de la zone de stationnement de droite","Он идёт вдоль левого фасада на одном уровне с дорогой, напротив парковочной зоны справа"],
 ["Il est dans un couloir protégé entre les véhicules stationnés à droite","Он в защищённом проходе между припаркованными машинами справа"],
 ["Il s’est arrêté sur un îlot bordé de barrières au milieu","Он остановился на островке с ограждениями посередине"]
],1,"La personne porte des sacs et longe le mur gauche, sans trottoir surélevé visible. En passant à côté du véhicule bleu, je dois conserver une marge pour ce piéton plutôt que me déporter vers lui.","Пешеход с сумками идёт вдоль левой стены, приподнятого тротуара не видно. Проезжая мимо синей машины, оставляю запас места для пешехода и не смещаюсь к нему."),
q(8,"up1330-chaines","Quels éléments visibles faut-il contrôler en plus de la tête d’attelage sur cet ensemble ?","Какие видимые детали этой сцепки нужно проверить помимо самой сцепной головки?",[
 ["Deux crochets situés au-dessus de la vitre arrière","Два крючка над задним стеклом"],
 ["Les tendeurs visibles sur le toit du véhicule tracteur","Стяжки, видимые на крыше тягача"],
 ["Les maillons qui relient le timon et le véhicule sous la tête d’attelage","Цепи, соединяющие дышло и машину под сцепной головкой"],
 ["Deux colliers montés côte à côte sur le pied d’appui","Два хомута рядом на опорной стойке"]
],2,"Les chaînes sont suspendues sous la jonction principale. Ce sont des liaisons secondaires visibles ; il faut vérifier le dispositif prévu pour sa propre remorque, pas supposer que cette photo décrit tous les modèles.","Цепи висят под главным соединением. Это видимые дополнительные связи. Проверять нужно устройство, предусмотренное для своего прицепа: одна фотография не описывает все модели."),
q(8,"up1330-marque","Dans l’autobus, en cas d’évacuation nécessitant l’usage de cette vitre de secours, où l’indication sur le verre désigne-t-elle le point d’impact ?","Если при эвакуации из автобуса нужно воспользоваться этим аварийным окном, где обозначено место удара по стеклу?",[
 ["Sur le cadre noir inférieur, loin de l’inscription","На нижней чёрной раме, в стороне от надписи"],
 ["Au milieu du pictogramme vert du panneau de porte","В центре зелёного символа на дверной табличке"],
 ["Sur la rangée de petits points noirs tout en haut","На ряду мелких чёрных точек у верхнего края"],
 ["Dans la zone indiquée par le rond rouge sur l’autocollant","В области, отмеченной красным кругом на наклейке"]
],3,"Le rond rouge porte l’inscription « BREAK POINT » et le dessin indique une frappe avec un outil de secours. Ce point dépend du marquage de cette vitre et n’est à utiliser qu’en cas d’urgence.","В красном круге написано «BREAK POINT», а рисунок показывает удар аварийным инструментом. Место определяется маркировкой этого стекла и используется только при аварии."),
q(8,"up1330-portebus","Lors d’une évacuation de ce bus à l’arrêt, quelle issue est signalée par le pictogramme vert et se dégage sans briser de vitre ?","Какой выход на этом стоящем автобусе отмечен зелёной пиктограммой и позволяет выйти без разбивания стекла?",[
 ["Un panneau coulissant situé vers l’avant et encore fermé","Сдвижная панель ближе к передней части, пока закрытая"],
 ["Le battant latéral déjà ouvert au-dessus du marchepied","Уже открытая боковая дверь над ступенькой"],
 ["La vitre de gauche, qui ne s’ouvre pas par une porte","Левое стекло, не открывающееся как дверь"],
 ["La trappe inférieure située au niveau de la roue","Нижний люк на уровне колеса"]
],1,"Le symbole vert est sur le vitrage du battant déjà ouvert vers l’extérieur. Le marchepied visible sous l’ouverture distingue ce passage d’une vitre à briser.","Зелёный знак нанесён на стекло створки, уже открытой наружу. Видимая под проёмом ступенька отличает этот выход от окна, которое нужно разбить."),
q(3,"up1330-chariots","Dans cette zone commerciale, je longe la façade en roulant. À quel endroit faut-il surveiller particulièrement le groupe au premier plan ?","Я еду вдоль фасада в этой торговой зоне. Где нужно особенно внимательно следить за группой людей на переднем плане?",[
 ["À la sortie d’un tunnel souterrain derrière les magasins","У выхода из подземного туннеля за магазинами"],
 ["Sur le haut du bâtiment, derrière la rambarde","На крыше здания за ограждением"],
 ["Dans la zone entre le rangement des chariots, les potelets et l’extrémité du passage piéton","Между стоянкой тележек, столбиками и концом пешеходного перехода"],
 ["Directement au milieu du passage, entre les deux camionnettes","Прямо посередине перехода между двумя фургонами"]
],2,"L’enfant et l’adulte se tiennent entre les potelets, près des chariots et de l’extrémité de la traversée. Leur prochain déplacement peut les amener près de la voie ; les potelets ne ferment pas tout le passage.","Ребёнок и взрослый находятся между столбиками, рядом с тележками и концом перехода. Следующий шаг может вывести их к дороге: столбики не перекрывают весь проход."),
q(3,"up1330-couloir","À la lecture du marquage de cette rue, quels deux types d’usagers puis-je effectivement m’attendre à rencontrer dans le même couloir coloré ?","Каких участников движения, судя по разметке на фото, можно ожидать на одной и той же цветной полосе?",[
 ["Uniquement les taxis et les véhicules de livraison","Только такси и машины доставки"],
 ["Les piétons et les véhicules de chantier","Пешеходов и дорожные машины"],
 ["Les voitures particulières et les trams","Легковые автомобили и трамваи"],
 ["Les autobus et les cyclistes","Автобусы и велосипедистов"]
],3,"Le marquage associe le mot « BUS » et le dessin d’un vélo sur le même revêtement rouge. Un cycliste peut donc y circuler à côté ou devant un autobus : il ne faut pas lire le mot isolément.","На одном красном покрытии видны слово «BUS» и символ велосипеда. Рядом с автобусом или перед ним может ехать велосипедист: одной надписи для понимания всей разметки недостаточно."),
q(8,"up1330-arrimext","Sur cette remorque, quel élément à contrôler peut rester visible à l’extérieur même quand la toile claire est déjà entièrement repliée ?","Какая деталь остаётся снаружи этого прицепа даже после полного складывания светлого тента и требует отдельной проверки?",[
 ["Un bidon maintenu sur le côté par une sangle bleue, derrière la roue","Канистра за колесом, удерживаемая сбоку синим ремнём"],
 ["Un porte-vélos au-dessus de la toile","Велосипедное крепление над тентом"],
 ["Un coffre en bois au sommet d’un mât","Деревянный ящик на верхушке стойки"],
 ["Un deuxième attelage posé sur le dessus de la roue","Второе сцепное устройство над колесом"]
],0,"Derrière la roue, le bidon argenté est retenu par une sangle bleue distincte de celle de la toile. La fermeture de la toile ne remplace pas le contrôle des accessoires et de leur retenue.","За колесом серебристую канистру удерживает отдельный синий ремень. Закрытый тент не отменяет проверку других наружных предметов и их креплений."),
q(3,"up1330-ombrage","En arrivant comme sur la photo, à quel endroit faut-il surveiller particulièrement les premiers pas d’un piéton qui sort de la mairie ?","Если подъезжать как на фото, где особенно важно заметить первые шаги пешехода, выходящего из мэрии?",[
 ["À droite au soleil, derrière le mur blanc du premier plan","Справа на солнце, за белой стеной на переднем плане"],
 ["Derrière la maison au fond, après le passage","За домом в конце улицы, после перехода"],
 ["À gauche près de la façade, au débouché du passage situé dans l’ombre","Слева у фасада, у края пешеходного перехода в тени"],
 ["Directement au centre des grands triangles blancs du premier plan","В центре больших белых треугольников на переднем плане"]
],2,"La porte de la mairie donne sur le cheminement de gauche ; les bandes du passage sont juste au-delà du marquage triangulaire, dans la zone ombragée. Les deux marquages ne se confondent pas.","Дверь мэрии выходит к проходу слева; полосы перехода находятся в тени сразу за треугольной разметкой. Это два разных обозначения."),
];
