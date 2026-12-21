/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up14-reflechissant","Sur cet attelage, quel détail aide à rendre le côté visible dans les phares d’un autre véhicule, sans clignoter ni produire de lumière lui-même ?","Какая деталь на этой сцепке помогает заметить её сбоку в свете фар, хотя сама не мигает и не светится?",[
 ["La petite goupille métallique à gauche de la jonction","Небольшой металлический шплинт слева от соединения"],
 ["Le rectangle orange à relief sur le flanc rouge","Рельефный оранжевый прямоугольник на красной боковине"],
 ["Le câble noir sous le timon","Чёрный кабель под дышлом"],
 ["La plaque de montage claire à l’extrémité","Светлая монтажная пластина на конце"]
],1,"La pièce orange à facettes est le catadioptre latéral. Son emplacement doit rester visible et propre pour qu’il puisse renvoyer la lumière incidente.","Рельефная оранжевая деталь — боковой светоотражатель. Его нужно содержать в чистоте и не закрывать, чтобы он отражал падающий свет."),
q(3,"up14-chantier","Une personne commence à traverser sur les bandes en direction du terrain visible. Quel détail peut l’amener à changer son parcours une fois de l’autre côté ?","Пешеход начинает переходить дорогу по полосам в сторону видимого участка. Какая деталь может вынудить его изменить путь на противоположной стороне?",[
 ["Un feu réservé uniquement aux vélos est allumé au milieu du passage","В середине перехода включён светофор только для велосипедистов"],
 ["Un escalier descend sous la chaussée devant lui","Перед ним лестница уходит под дорогу"],
 ["Une grille provisoire longe le bord opposé et ferme l’accès direct au terrain","Временная решётка тянется вдоль противоположного края и закрывает прямой доступ на участок"],
 ["Un portillon reste ouvert exactement dans l’axe des bandes","Калитка открыта точно напротив полос перехода"]
],2,"Les grilles de chantier obturent l’accès au terrain devant la traversée. Une personne peut longer le bord ou hésiter après avoir traversé : j’anticipe son déplacement au lieu de supposer qu’elle disparaîtra dans le parc.","Временное ограждение закрывает доступ на участок напротив перехода. После перехода пешеход может идти вдоль края или замешкаться; учитываю это, а не предполагаю, что он сразу уйдёт в парк."),
q(3,"up14-stationvelo","Une personne vient de décrocher un vélo. Quel espace peut-elle rejoindre presque aussitôt en quittant les supports par leur extrémité droite ?","Человек только что отстегнул велосипед. На какой участок он может почти сразу выйти с правого конца стоек?",[
 ["Le cheminement de couleur qui passe près du bout des supports","На дорожку другого цвета, проходящую рядом с концом стоек"],
 ["Une chaussée séparée de la zone par un mur de pierre continu","На дорогу, отделённую от стоек сплошной каменной стеной"],
 ["La galerie intérieure derrière le hall vitré","Во внутреннюю галерею за остеклённым вестибюлем"],
 ["Un parking souterrain situé sous les vélos","На подземную парковку под велосипедами"]
],0,"Derrière les vélos, le cheminement coloré rejoint presque l’extrémité des supports à droite. En arrivant par ce cheminement, j’anticipe une entrée de vélo et je laisse de la place.","За велосипедами дорожка другого цвета подходит почти к правому концу стоек. Подъезжая по ней, учитываю, что велосипед могут вывести на дорожку, и оставляю место."),
q(8,"up14-benouverte","La sangle visible ne règle pas à elle seule tous les risques de cette charge. Qu’est-ce qui, sur le dessus, reste à contrôler avant de partir ?","Видимый ремень не устраняет все риски этого груза. Что нужно дополнительно проверить сверху перед выездом?",[
 ["Des gravats et des éléments visibles au-dessus d’une benne qui n’est pas fermée","Обломки и предметы, видимые сверху в открытом контейнере"],
 ["Le verrou d’un conteneur entièrement fermé par un toit métallique","Замок контейнера, полностью закрытого металлической крышкой"],
 ["La fermeture d’une bâche déjà tendue bord à bord","Крепление тента, уже натянутого от края до края"],
 ["Le serrage de la vis d’un vélo fixé la roue vers le haut","Затяжку винта велосипеда, закреплённого колёсами вверх"]
],0,"La benne reste ouverte et son contenu est apparent. Contrôler l’arrimage du contenant et empêcher les éléments de s’échapper sont deux vérifications différentes.","Контейнер открыт и его содержимое видно. Крепление самого контейнера и предотвращение выпадения содержимого — две разные проверки."),
q(3,"up14-escaliers","Je circule sur le platelage en bois. À quel endroit faut-il surveiller particulièrement l’arrivée de piétons qui remontent depuis les niveaux inférieurs ?","Я еду по деревянному настилу. Где прежде всего нужно следить за пешеходами, поднимающимися с нижних уровней?",[
 ["Au ras de la rivière, où la voie disparaît dans l’eau","У самой реки, где дорожка уходит в воду"],
 ["Derrière les fenêtres des bâtiments de l’autre rive","За окнами зданий на другом берегу"],
 ["Dans la voie motorisée, par un portillon en bas du garde-corps","На автомобильной полосе, у калитки внизу ограждения"],
 ["À la jonction des marches et du platelage, sur le côté droit visible de près","На стыке ступеней и настила справа на переднем плане"]
],3,"À droite, des marches montent vers le platelage en bois ; des personnes peuvent arriver à ce débouché, en plus de celles déjà visibles sur l’escalier plus bas. J’aborde la jonction lentement.","Справа ступени выходят к деревянному настилу. Оттуда могут появиться пешеходы, помимо тех, кто уже виден на нижней лестнице. Приближаюсь к стыку медленно."),
q(8,"up14-roueappui","Cette remorque est dételée. Une fois la liaison au véhicule effectuée, quel petit élément devra quitter le sol avant de circuler ?","Этот прицеп отсоединён. Какой небольшой элемент после сцепки с машиной нужно поднять над землёй перед поездкой?",[
 ["La petite roue d’appui située sous le timon","Маленькое опорное колесо под дышлом"],
 ["La roue routière arrière, la plus éloignée du timon","Заднее ходовое колесо, самое дальнее от дышла"],
 ["Le réflecteur orange sur la paroi blanche","Оранжевый светоотражатель на белой стенке"],
 ["Le garde-boue qui recouvre les deux pneus","Крыло над двумя шинами"]
],0,"La petite roue distincte des deux roues routières soutient l’avant sous le timon. Une fois la remorque attelée, elle est relevée et verrouillée comme prévu par son système.","Маленькое отдельное колесо поддерживает переднюю часть прицепа под дышлом. После сцепки его поднимают и фиксируют согласно конструкции."),
q(3,"up14-agentsrail","En longeant cette zone par la voie encore visible à gauche, quel indice m’indique que des personnes travaillent tout près, derrière la séparation temporaire ?","Я еду вдоль участка по полосе, видимой слева. Что показывает, что сразу за временным ограждением работают люди?",[
 ["Des passagers assis derrière les fenêtres d’un tram à l’arrêt","Пассажиры, сидящие за окнами стоящего трамвая"],
 ["Des agents en orange se penchent sur les rails découverts du côté droit","Рабочие в оранжевой одежде наклонились над открытыми рельсами справа"],
 ["Un groupe attend derrière un abri fermé à gauche","Группа ждёт за закрытым павильоном слева"],
 ["Des piétons franchissent la chaussée au premier plan sur des bandes blanches","Пешеходы идут по размеченному переходу на переднем плане"]
],1,"Les agents en orange se trouvent sur le chantier ferroviaire, de l’autre côté d’un grillage provisoire qui longe directement la voie ouverte. En circulant à gauche, je garde une marge et je ne longe pas le grillage au plus près.","Рабочие в оранжевой одежде находятся на железнодорожных работах за временной сеткой вдоль открытой полосы. Проезжая слева, оставляю запас и не прижимаюсь к ограждению."),
q(8,"up14-accoudoir","Avant d’installer un passager au milieu de cette banquette, quel élément visible empêche d’utiliser l’assise dans son état actuel ?","Какая видимая деталь мешает занять среднее место на этом заднем диване в его нынешнем положении?",[
 ["La petite boucle visible au fond à gauche","Небольшой замок в глубине слева"],
 ["Le bord cousu de la place latérale","Прошитый край бокового сиденья"],
 ["Le dossier latéral, qui est entièrement rabattu sur la banquette","Боковая спинка, полностью сложенная на сиденье"],
 ["L’accoudoir avec deux logements ronds, rabattu sur le milieu","Подлокотник с двумя круглыми углублениями, опущенный на среднее место"]
],3,"L’accoudoir abaissé occupe le milieu. Le relever dégage l’assise, sans dispenser de vérifier que la place existe bien et que la ceinture adaptée est disponible et accessible.","Опущенный подлокотник занимает середину. Его нужно поднять, но это не заменяет проверку, что среднее место предусмотрено и его ремень доступен."),
q(3,"up14-livraison","Je longe ce cycle arrêté. Quelle partie élargit l’espace à laisser autour de la personne qui manipule le chargement ?","Я проезжаю мимо стоящего грузового велосипеда. Какая его деталь увеличивает зону, которую нужно оставить свободной вокруг человека у груза?",[
 ["Le guidon, posé au sol et détaché du cycle","Руль, снятый с велосипеда и лежащий на земле"],
 ["La béquille, qui rejoint le poteau de l’autre côté du trottoir","Подножка, которая достаёт до столба на другой стороне тротуара"],
 ["Le battant arrière déjà ouvert en dehors du volume fermé du caisson","Задняя створка, открытая и выступающая за пределы закрытого короба"],
 ["La roue avant tournée, seule pièce qui dépasse derrière la personne","Повернутое переднее колесо, единственная деталь, выступающая позади человека"]
],2,"Le livreur intervient à l’arrière et le battant ouvert dépasse du caisson. Le contour du vélo fermé ne suffit pas pour estimer une distance sûre pendant la livraison.","Грузчик работает сзади, а открытая створка выступает за короб. По габаритам закрытого велосипеда нельзя судить о безопасном расстоянии во время разгрузки."),
];
