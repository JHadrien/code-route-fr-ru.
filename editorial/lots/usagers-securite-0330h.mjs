/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up0330-tt","Sur l’image de manœuvre, qu’est-ce qui appartient à l’affichage du véhicule plutôt qu’au sol réel ?","Какая деталь на изображении при маневрировании добавлена системой и не нанесена на дорожное покрытие?",[
 ["Le muret en briques qui longe la droite","Кирпичная стенка вдоль правой стороны"],
 ["Le rectangle coloré et ses lignes de guidage dans l’allée","Цветной прямоугольник и направляющие линии на изображении проезда"],
 ["Le mur à gauche avec une différence de teinte à sa base","Стена слева, у основания которой меняется цвет"],
 ["Le feuillage visible au fond de l’allée","Листва в глубине проезда"]
],1,"Les lignes colorées se superposent à l’image des deux murs et de l’allée ; elles représentent un repère de manœuvre, pas des limites peintes ni une garantie d’absence d’obstacle.","Цветные линии наложены на изображение стен и проезда. Они помогают ориентироваться, но не являются реальной разметкой и не гарантируют отсутствие препятствий."),
q(8,"up0330-vw","Sur ce hayon, où la petite lentille d’aide à la marche arrière apparaît-elle lorsque le support est ouvert ?","Где на этой двери багажника виден небольшой объектив системы заднего хода, когда держатель открыт?",[
 ["Dans le cercle, sous la partie relevée qui porte le logo","В круглом гнезде под поднятой частью с логотипом"],
 ["À la place d’une lettre chromée au centre du logo","Вместо хромированной буквы в центре логотипа"],
 ["Sur la tôle à droite, loin de l’ouverture","На панели справа, вдали от отверстия"],
 ["Au-dessus du cercle, dans la zone qui ne bouge pas","Над кругом на неподвижной части"]
],0,"On distingue un petit objectif rond dans la partie basse de l’ouverture, sous le logo basculé. Son emplacement dépend du modèle ; la photo ne montre pas l’ensemble de la zone surveillée.","Круглый объектив виден снизу внутри отверстия под откинутым логотипом. Его расположение зависит от модели; весь участок обзора на фото не показан."),
q(8,"up0330-audi","Dans cette portière équipée d’un rétroviseur numérique, quelle surface affiche l’image du côté du véhicule ?","Где в этой двери с цифровым зеркалом отображается изображение сбоку от машины?",[
 ["La face brillante du bras situé dehors, à la place du miroir","На блестящей поверхности наружного кронштейна вместо зеркала"],
 ["Le montant vertical près du pare-brise, au-dessus de l’aérateur","На вертикальной стойке у ветрового стекла над дефлектором"],
 ["Le petit écran dans la garniture intérieure sous la vitre latérale","На небольшом экране во внутренней обивке под боковым стеклом"],
 ["Le vitrage latéral lui-même sur toute sa largeur","На всём боковом стекле"]
],2,"L’image latérale est sur l’écran incliné à l’intérieur de la porte, sous la vitre. À l’extérieur, le petit boîtier porte la caméra et ne présente pas une grande glace de miroir.","Изображение сбоку видно на наклонном экране внутри двери под стеклом. Наружный небольшой корпус содержит камеру, а не большое отражающее стекло."),
q(3,"up0330-arrierebus","À pied tout près de l’arrière, dans quelle zone je risque de rester sous le champ de vision à travers la grande vitre ?","Если я стою вплотную сзади, где я могу оставаться ниже поля обзора через большое заднее стекло?",[
 ["Dans la zone très basse près du pare-chocs, sous la partie noire opaque","В низкой зоне у бампера, под непрозрачной чёрной частью"],
 ["En hauteur, exactement en face du centre de la vitre transparente","На высоте середины прозрачного стекла, прямо напротив него"],
 ["En hauteur, du côté du petit feu au-dessus du hayon","Высоко, со стороны маленького фонаря над задней дверью"],
 ["Dans la zone transparente entre les appuie-tête visibles","В прозрачной зоне между видимыми подголовниками"]
],0,"La partie opaque du hayon se prolonge largement sous la vitre, jusqu’au pare-chocs. Une personne très près, notamment de petite taille, peut être masquée à la vue directe par la structure arrière ; ne pas rester dans la zone de recul.","Непрозрачная часть задней двери тянется от стекла до бампера. Человека вплотную сзади, особенно невысокого, может закрыть кузов: не оставайтесь в зоне заднего хода."),
q(8,"up0330-rideaux","Avant de repartir, quel côté est le plus masqué depuis l’habitacle par l’aménagement visible ?","Какая сторона хуже видна из салона из-за установленного оборудования?",[
 ["À gauche de l’image, où le tissu est entièrement déployé","Слева на снимке, где ткань полностью расправлена"],
 ["À droite de l’image, où le rideau couvre une grande partie de la surface vitrée","Справа на снимке, где занавеска закрывает большую часть бокового стекла"],
 ["Des deux côtés de façon identique ; aucun tissu n’est attaché","С обеих сторон одинаково; ни одна занавеска не подвязана"],
 ["Uniquement vers l’avant, où le tissu recouvre tout le pare-brise","Только спереди, где ткань закрывает всё ветровое стекло"]
],1,"À droite, le rideau clair est déployé ; à gauche, il est attaché et laisse davantage de vitre libre. Vérifier la visibilité autour du véhicule avant de partir, notamment pour les manœuvres.","Справа светлая занавеска расправлена, а слева подвязана и закрывает меньшую часть стекла. Перед выездом проверьте обзор вокруг машины, особенно для манёвров."),
q(8,"up0330-levier","Avant de bouger ce siège, je cherche sa commande latérale, pas la boucle rouge. Où est placé le levier gris visible ?","Перед регулировкой сиденья я ищу боковой рычаг, а не красный замок. Где находится видимый серый рычаг?",[
 ["Sur la console au milieu, à côté du logement de la boucle rouge","На центральной консоли рядом с красным замком"],
 ["Tout en haut du dossier, sous l’appuie-tête","В самом верху спинки, под подголовником"],
 ["Sur le montant rouge de la portière, près de la gâche","На красной дверной стойке рядом со скобой замка"],
 ["Sur le flanc bas de l’assise, du côté de la porte ouverte","На нижней боковой части подушки сиденья со стороны открытой двери"]
],3,"La poignée grise allongée se voit au bas du siège, près du seuil rouge. La boucle à poussoir rouge se trouve au contraire du côté de la console. Régler et vérifier le siège à l’arrêt.","Продолговатый серый рычаг виден у основания сиденья возле красного порога. Замок с красной кнопкой находится с другой стороны, у консоли. Регулируйте и проверяйте сиденье на стоянке."),
q(8,"up0330-appui","Quel détail visible prouve que le coussin supérieur est séparé du dossier par un espace, sans prouver qu’il soit bien réglé pour un occupant ?","Какая видимая деталь доказывает, что между верхней подушкой и спинкой есть зазор, но не подтверждает правильность регулировки для пассажира?",[
 ["La tige métallique apparente entre les deux coussins","Видимый металлический стержень между двумя подушками"],
 ["Le relief de la poignée de maintien au plafond","Выступ потолочной ручки"],
 ["La partie sombre de la vitre derrière le siège","Тёмный участок стекла за сиденьем"],
 ["Le passage de la sangle le long du montant latéral","Ремень, проходящий вдоль боковой стойки"]
],0,"La tige claire est visible dans l’espace entre le haut du dossier et l’appuie-tête. Pour vérifier le réglage, il faut que l’occupant soit assis ; la hauteur absolue de la tige ne suffit pas.","Светлый стержень виден в зазоре между верхом спинки и подголовником. Для проверки регулировки пассажир должен сесть; одной длины видимой части стержня недостаточно."),
];
