/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up12-anticipation","Si les usagers au bord du trottoir se mettent à traverser, quels mouvements dois-je surveiller ensemble ?","Если участники движения у края тротуара начнут переходить улицу, за какими движениями нужно следить одновременно?",[
 ["Deux enfants qui se tiennent par la main","Двое детей, которые держатся за руки"],
 ["Un cycliste qui conduit un second vélo à côté du sien","Велосипедист, который ведёт рядом второй велосипед"],
 ["Un chien devant et la personne qui le tient tout en avançant avec une aide à la marche","Собака впереди и человек, который держит поводок и пользуется ходунками"],
 ["Deux passagers qui descendent par l’arrière d’un autobus","Двое пассажиров, выходящих из задней двери автобуса"]
],2,"Le chien et la personne qui utilise des roues d’aide à la marche sont reliés par une laisse. Ils peuvent ne pas arriver sur la chaussée au même instant : j’anticipe l’ensemble, pas seulement la personne.","Собака и человек, который пользуется ходунками на колёсах, связаны поводком. Они могут выйти на дорогу не одновременно, поэтому нужно следить за обоими."),
q(3,"up12-aide","À bord de ce véhicule, pour quelle demande ce bouton bleu permet-il d’attirer l’attention du conducteur ?","О чём эта синяя кнопка в салоне позволяет сообщить водителю?",[
 ["Une demande liée à la descente depuis l’emplacement fauteuil","О необходимости выйти с места, предназначенного для инвалидного кресла"],
 ["Le paiement d’un billet sans contact","Об оплате проезда без контакта"],
 ["L’activation de l’air conditionné à l’arrière","О включении кондиционера сзади"],
 ["L’indication d’un bagage oublié à la soute","О забытом багаже в багажном отсеке"]
],0,"Le pictogramme blanc d’une personne en fauteuil distingue la demande depuis l’emplacement accessible. Le conducteur peut ainsi préparer un arrêt adapté.","Белый символ человека в инвалидном кресле обозначает запрос с доступного места. Так водитель может подготовить остановку для безопасного выхода."),
q(8,"up12-orientation","Sans déduire qu’il peut être utilisé pour n’importe quel enfant, quelle orientation a le dernier rang équipé de harnais, par rapport aux sièges que l’on voit plus loin ?","Не делая вывода, что эти места подходят любому ребёнку, как ориентирован ближайший ряд с ремнями по отношению к сиденьям, видимым дальше?",[
 ["Il fait face à l’arrière, dans le sens opposé aux sièges plus loin","Он обращён назад, в сторону, противоположную более дальним сиденьям"],
 ["Il est tourné à 90 degrés, face à la porte latérale droite","Он повернут на 90 градусов к правой боковой двери"],
 ["Il est parallèle à la paroi gauche, tourné vers celle de droite","Он расположен вдоль левой стенки и обращён к правой"],
 ["Il est tourné vers le pare-brise comme le siège du conducteur","Он обращён к лобовому стеклу, как водительское сиденье"]
],0,"Depuis le hayon ouvert, on voit le devant des petits sièges à harnais mais le dos des autres sièges. Les deux rangs n’ont pas la même orientation ; il faut consulter la notice pour les conditions d’utilisation.","Через открытый багажник видна передняя сторона маленьких сидений с ремнями, а у остальных — спинки. Ряды направлены по-разному; условия использования указаны в руководстве."),
q(8,"up12-poignet","Sur cet équipement photographié, quelle partie puis-je régler pour qu’il reste mieux en place sur la main ?","Какую деталь показанного снаряжения можно отрегулировать, чтобы оно лучше удерживалось на руке?",[
 ["Le panneau noir cousu au milieu de la paume","Чёрную нашивку, пришитую в середине ладони"],
 ["La pièce décorative triangulaire au bout du doigt","Треугольную декоративную деталь на конце пальца"],
 ["Les coutures claires sur les doigts","Светлые швы на пальцах"],
 ["La languette noire à scratch qui serre le poignet","Чёрный ремешок на липучке, который затягивается вокруг запястья"]
],3,"La languette au bord du gant s’ouvre et se referme sur le poignet. Les pièces cousues dans la paume sont des renforts, pas le système de serrage.","Ремешок у края перчатки расстёгивается и снова застёгивается на запястье. Нашивки на ладони служат усилением, а не для затягивания."),
q(8,"up12-sol","Quand cette voiture quitte l’exposition, quel détail de l’habitacle faut-il corriger pour prévenir une gêne des pédales ?","Когда машина уезжает с выставки, какую видимую деталь салона нужно убрать, чтобы ничто не мешало педалям?",[
 ["Le dépliant posé du côté passager près de l’assise","Листовку у пассажирского сиденья"],
 ["Le morceau de papier non fixé dans l’espace des pieds du conducteur","Незакреплённый лист бумаги в ногах водителя"],
 ["Le papier placé sur le pare-brise du côté passager","Лист на ветровом стекле со стороны пассажира"],
 ["La garniture beige de la contre-porte passager","Бежевую облицовку двери пассажира"]
],1,"Un morceau de papier libre est posé sous les pédales du conducteur. Il peut se déplacer vers elles : il faut libérer cet espace avant le départ.","Под педалями водителя лежит незакреплённый лист бумаги. Он может сдвинуться к педалям, поэтому перед поездкой это место нужно освободить."),
q(3,"up12-station","J’approche du passage visible au premier plan. Où dois-je anticiper le mouvement d’une personne qui prend l’un des engins en stationnement ?","Я подъезжаю к переходу на переднем плане. Где мне ожидать движения человека, который берёт одно из припаркованных средств передвижения?",[
 ["Sur un îlot central qui sépare deux voies","На центральном островке, разделяющем две полосы"],
 ["Derrière les voitures, le long d’une contre-allée séparée","За автомобилями, вдоль отдельного бокового проезда"],
 ["Sur le trottoir opposé, très loin de la traversée","На противоположном тротуаре, в стороне от перехода"],
 ["Le long du bord droit, à proximité immédiate des premières bandes blanches","У правого края дороги, непосредственно рядом с первыми белыми полосами"]
],3,"Les trottinettes sont en rang au bord droit, jusqu’à proximité du marquage de traversée. Une personne peut se déplacer vers la chaussée en manœuvrant l’un de ces engins.","Самокаты стоят вдоль правого края рядом с разметкой перехода. Человек, который берёт самокат, может при этом выйти на проезжую часть."),
q(3,"up12-ligneguide","Dans cette rue au même niveau, sur quoi une personne malvoyante peut-elle s’appuyer pour suivre le cheminement longeant le côté droit ?","На какой элемент этой улицы без перепада высоты может ориентироваться слабовидящий пешеход, идущий вдоль правой стороны?",[
 ["Sur une bordure haute qui sépare le trottoir de la rue","На высокий бордюр между тротуаром и дорогой"],
 ["Sur une chaîne tendue entre les mâts au milieu de l’espace","На цепь между столбами посередине улицы"],
 ["Sur une bande de sol texturée et continue qui se distingue du dallage","На непрерывную рельефную полосу, отличающуюся от остального покрытия"],
 ["Sur une rangée de barrières en bois au pied des façades","На ряд деревянных ограждений у зданий"]
],2,"La bande longitudinale nervurée, visible à droite, se distingue des grands motifs du dallage. Un véhicule ou un objet posé dessus interromprait ce repère tactile.","Справа вдоль улицы видна рельефная полоса, отличающаяся от крупных узоров покрытия. Машина или предмет на ней прервали бы этот тактильный ориентир."),
q(3,"up12-acces","Si je reprends ma voiture garée comme celles visibles au premier plan, où sont exposés les piétons lorsque je manœuvre ?","Если я выезжаю на машине, припаркованной так же, как автомобили на переднем плане, где пешеходы рискуют оказаться на пути машины?",[
 ["Sur un balcon au-dessus du stationnement","На балконе над парковкой"],
 ["Entre les deux rangées de voitures, dans le cheminement que l’on voit au centre","Между двумя рядами машин, на проходе в центре кадра"],
 ["Dans un passage souterrain à l’opposé des commerces","В подземном переходе напротив магазинов"],
 ["Uniquement devant le capot des premières voitures à gauche","Только перед капотами первых машин слева"]
],1,"Les piétons marchent dans l’espace au milieu des rangées. L’arrière des voitures au premier plan donne directement sur cet espace ; avant de reculer, je vérifie qu’il est libre.","Пешеходы идут посередине между рядами. Задние части ближайших машин выходят прямо в этот проход: перед движением назад нужно убедиться, что он свободен."),
q(8,"up12-appuis","En observant seulement le passage de la sangle sombre sur le mannequin, quels points du corps sont effectivement couverts par ses deux brins ?","Если судить только по тому, как тёмный ремень проходит по манекену, какие части тела действительно охватывают две его ветви?",[
 ["Le cou et les deux avant-bras","Шею и оба предплечья"],
 ["Les deux épaules sans passage devant le bassin","Оба плеча, без прохождения перед тазом"],
 ["Une épaule avec une traversée du buste, puis le bas du bassin en travers","Одно плечо с диагональю по груди и нижняя часть таза поперёк"],
 ["Le ventre seulement, par deux brins qui se superposent","Только живот, поверх которого лежат две ветви одна на другой"]
],2,"Le brin oblique traverse le buste en partant d’une épaule. Le second brin, horizontal, est bas devant le bassin. Sans la photo, on ne pourrait pas confirmer ce cheminement sur ce mannequin.","Диагональная ветвь идёт от одного плеча через грудь. Вторая ветвь проходит горизонтально низко перед тазом. Это фактическое положение ремня на снимке."),
];
