/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up13-hauteur","Avant de passer sous un portique avec ce véhicule, sur quel élément dois-je mesurer la hauteur réelle du point le plus haut ?","Прежде чем проехать под ограничительной рамой, по какой детали нужно определить фактическую высоту этой машины?",[
 ["Sur le haut du pare-brise, au niveau du toit nu","По верхнему краю лобового стекла на уровне крыши без груза"],
 ["Sur le sommet de la pile transportée, bien au-dessus des ancrages de toit","По верхней части штабеля груза, заметно выше креплений на крыше"],
 ["Sur le haut des portes arrière, sous les barres","По верхнему краю задних дверей под поперечинами"],
 ["Sur le rétroviseur à hauteur de la vitre latérale","По зеркалу на уровне бокового стекла"]
],1,"La pile de treillis monte bien au-dessus du toit et de ses supports. Pour juger de la marge sous un obstacle, c’est le gabarit chargé qu’il faut connaître.","Штабель сеток заметно выше крыши и опор. Чтобы определить запас высоты под препятствием, нужно знать габарит машины с грузом."),
q(8,"up13-extincteur","Si je circule avec cet habitacle, quelle partie dois-je éviter d’encombrer de manière à garder l’extincteur visible accessible ?","Какой участок салона этой машины не следует загромождать, чтобы сохранить доступ к изображённому огнетушителю?",[
 ["Le dessus de la plage arrière sous la lunette","Заднюю полку под стеклом"],
 ["Le vide-poche de la portière qui porte le rétroviseur","Карман двери, на которой находится зеркало"],
 ["L’avant du siège passager, le long de la console centrale","Пространство перед пассажирским сиденьем рядом с центральной консолью"],
 ["L’espace juste derrière le volant et les compteurs","Пространство прямо за рулём и приборами"]
],2,"Le cylindre rouge est rangé à l’avant du siège opposé au volant, au bord de la console. Laisser cet espace et la commande de son support dégagés évite d’avoir à déplacer des objets pour l’atteindre.","Красный баллон находится перед сиденьем напротив водительского, у края консоли. Если держать это пространство и застёжку крепления свободными, не придётся убирать вещи, чтобы достать огнетушитель."),
q(8,"up13-repli","Avant de remettre la voiture en mouvement, quel élément visible sur son flanc droit dois-je retirer ou replier en priorité avec l’équipement du toit ?","Какой видимый предмет сбоку справа нужно убрать или сложить вместе с оборудованием на крыше, прежде чем начать движение?",[
 ["La petite roue jockey sous un timon de remorque","Маленькое опорное колесо под дышлом прицепа"],
 ["Le câble de recharge branché derrière la roue","Зарядный кабель, подключённый за колесом"],
 ["Un porte-vélos attaché à l’arrière","Велосипедное крепление сзади"],
 ["L’échelle oblique qui relie l’équipement du toit au sol","Наклонную лестницу, которая соединяет оборудование на крыше с землёй"]
],3,"L’échelle s’appuie au sol à droite et rejoint la tente déployée. Elle ne doit pas rester dans cette position lors du déplacement ; replier et sécuriser l’ensemble selon la notice.","Лестница опирается на землю справа и ведёт к раскрытой палатке. Нельзя ехать с лестницей в этом положении: всё оборудование нужно сложить и закрепить по инструкции."),
q(8,"up13-grille","Quels deux aménagements distincts peut-on réellement voir dans ce véhicule, sans conclure que tous les animaux sont individuellement attachés ?","Какие два разных средства действительно видны в машине, если не делать вывода, что каждое животное пристёгнуто отдельно?",[
 ["Une cloison grillagée derrière les sièges et un harnais sur le chien blanc","Сетчатая перегородка за сиденьями и шлейка на белой собаке"],
 ["Quatre caisses séparées et fermées","Четыре отдельные закрытые клетки"],
 ["Quatre attaches ancrées au plafond, sans cloison","Четыре крепления к потолку без перегородки"],
 ["Une banquette repliée servant seule de séparation","Сложенный задний диван, служащий единственной перегородкой"]
],0,"On distingue le filet entre le coffre et les sièges ainsi que les sangles portées par le chien blanc. Une séparation visible ne prouve pas l’arrimage de chaque animal.","Видна сетка между багажником и сиденьями, а также ремни на белой собаке. Наличие перегородки не доказывает, что каждое животное пристёгнуто."),
q(8,"up13-transporteur","Lors du contrôle du véhicule gris tout en haut, à quels endroits visibles s’appliquent ses sangles par rapport à la plateforme ?","При проверке верхнего серого автомобиля где относительно платформы видны его крепёжные ремни?",[
 ["Ils entourent les rétroviseurs au-dessus des portières","Они обхватывают боковые зеркала над дверями"],
 ["Ils maintiennent le véhicule au niveau des roues arrière, vers le plateau","Они удерживают автомобиль у задних колёс, в направлении платформы"],
 ["Ils passent uniquement par les poignées de portières","Они проходят только через дверные ручки"],
 ["Ils se rejoignent sur le toit entre les rails de galerie","Они соединяются на крыше между рейлингами"]
],1,"Les sangles descendent de chaque côté des roues arrière de la voiture haute vers la plateforme. L’arrêt du véhicule sur le plateau ne remplace pas son arrimage.","Ремни спускаются по обе стороны от задних колёс верхней машины к платформе. Остановить машину на платформе недостаточно: её надо закрепить."),
q(8,"up13-rangementtoit","Sur cette voiture à l’arrêt, où se situe le rangement ouvert dont le couvercle doit être refermé avant de rouler ?","Где на этой стоящей машине находится открытый отсек, крышку которого нужно закрыть перед выездом?",[
 ["Dans un compartiment extérieur situé près de la partie avant du toit","Во внешнем отсеке у передней части крыши"],
 ["Dans la portière, juste derrière la poignée intérieure","В двери сразу за внутренней ручкой"],
 ["Dans le plancher, sous le tapis de coffre","В полу под ковриком багажника"],
 ["Dans un tiroir qui coulisse sous le pare-chocs arrière","В выдвижном ящике под задним бампером"]
],0,"On voit la carrosserie bleue du toit à côté du bac et deux vérins sous le couvercle. Cet équipement extérieur se ferme avant de repartir, même s’il est vide.","Рядом с отсеком видна синяя крыша, а под крышкой — два упора. Этот наружный отсек закрывают перед поездкой, даже если он пуст."),
q(8,"up13-prise","Qu’est-ce qui, sur le raccord électrique photographié, doit me faire reporter le départ jusqu’au contrôle du dispositif et des feux de la remorque ?","Какая видимая деталь электрического разъёма требует отложить поездку до проверки устройства и фонарей прицепа?",[
 ["Une gaine fermée et intacte de chaque côté du support","Целая закрытая оболочка кабеля по обе стороны крепления"],
 ["Des réflecteurs orange placés sous le pare-chocs","Оранжевые светоотражатели под бампером"],
 ["Un boîtier ouvert qui laisse apparaître les fils et les bornes métalliques","Открытый корпус, внутри которого видны провода и металлические контакты"],
 ["Un simple cache de carrosserie au-dessus de la boule","Обычная кузовная накладка над шаром сцепки"]
],2,"Les fils de couleur et les bornes de la prise de remorque sont à découvert. Il faut faire contrôler la prise avant usage et ensuite vérifier le fonctionnement des feux avec la remorque branchée.","Цветные провода и контакты разъёма прицепа открыты. Перед использованием разъём нужно проверить, а после подключения убедиться, что фонари прицепа работают."),
q(8,"up13-reperes","Si je cherche les indications dessinées pour le passage des sangles de fixation sur ce siège enfant, quelle partie est à examiner en premier ?","Если нужно найти рисунки, показывающие, как провести крепёжные ремни этого детского кресла, какую деталь следует осмотреть в первую очередь?",[
 ["Le-dessous de la base noire dans l’ombre","Нижнюю часть чёрного основания в тени"],
 ["Le petit groupe de pictogrammes sur le flanc, sous le motif rond gris","Группу пиктограмм сбоку под круглым серым рисунком"],
 ["La partie unie du coussin rouge de l’assise","Однотонную красную часть подушки сиденья"],
 ["La bordure extérieure de l’appuie-tête du côté opposé","Внешний край подголовника с другой стороны"]
],1,"Les petits schémas sont sur le flanc près des repères colorés. Ils aident à retrouver le bon chemin sur ce modèle ; la notice précise l’installation et la configuration autorisées.","Маленькие схемы находятся сбоку рядом с цветными метками. Они помогают найти путь ремня на этой модели; правильную конфигурацию и способ установки определяют по инструкции."),
];
