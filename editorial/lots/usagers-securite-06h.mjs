/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"up06-lunette","Après l’essai de choc, par quelle ouverture endommagée voit-on directement les deux appuie-tête du rang arrière ?","Через какой повреждённый проём после испытания видны два подголовника заднего ряда?",[
 ["Par une portière avant ouverte sur le côté","Через открытую переднюю боковую дверь"],
 ["Par la lunette arrière brisée dans le hayon","Через разбитое заднее стекло в двери багажника"],
 ["Par une trappe au milieu du toit","Через люк посередине крыши"],
 ["Par le pare-brise avant, au-dessus du capot","Через переднее ветровое стекло над капотом"]
],1,"Les débris du vitrage restent sur le pourtour du hayon, autour de l’ouverture. On voit les appuie-tête au-delà. Une photo permet de constater les dégâts visibles, pas de déclarer les protections intactes.","Осколки остались по краям проёма задней двери, а за ним видны подголовники. По снимку можно заметить повреждения, но нельзя подтвердить исправность систем защиты."),
q(8,"up06-frontal","Sur cette prise de vue d’un habitacle après déclenchement, où se trouvent les deux enveloppes de protection visibles ?","Где на этом фото салона после срабатывания видны две защитные подушки?",[
 ["Le long des deux vitres latérales, sous le bord du toit","Вдоль обоих боковых стёкол под краем крыши"],
 ["Derrière les deux appuie-tête avant","Позади обоих передних подголовников"],
 ["Au centre du volant et sur la planche de bord côté passager","В центре руля и на передней панели со стороны пассажира"],
 ["Sous les deux sièges avant, au niveau des rails","Под обоими передними сиденьями на направляющих"]
],2,"Une enveloppe claire sort du centre du volant, l’autre du dessus de la planche de bord côté passager. Ces airbags frontaux sont distincts des rideaux qui se déploient le long des vitres.","Одна светлая подушка выходит из центра руля, другая — из верхней части панели со стороны пассажира. Это фронтальные подушки, а не боковые шторки вдоль стёкол."),
q(8,"up06-bouton","À quelle fonction est réservé le bouton rouge situé au centre de cette plaque ?","Для какой функции предназначена красная кнопка в центре этой таблички?",[
 ["Demander l’arrêt normal au prochain arrêt","Запросить обычную остановку на следующей остановке"],
 ["Valider un titre de transport à la montée","Проверить билет при посадке"],
 ["Actionner l’éclairage du couloir intérieur","Включить освещение салона"],
 ["Permettre une ouverture de secours","Обеспечить аварийное открытие"]
],3,"La mention « Ouverture de secours » figure au-dessus du bouton. Ce dispositif n’a pas le même rôle qu’un bouton d’appel ou de demande d’arrêt.","Над кнопкой написано «Ouverture de secours» — аварийное открытие. Это устройство не выполняет функции вызова или запроса остановки."),
q(3,"up06-montee","Pour entrer normalement dans ce véhicule, que me demande la consigne écrite sur les deux battants vitrés devant moi ?","Что предписывает надпись на створках передо мной при обычной посадке в этот транспорт?",[
 ["Me diriger vers l’avant du bus, dans le sens des chevrons","Пройти к передней части автобуса по направлению стрелок"],
 ["Monter ici par cette porte centrale, en suivant les chevrons vers le milieu","Сесть через эту среднюю дверь, следуя стрелкам к центру"],
 ["Attendre une ouverture à l’arrière, dans le sens contraire aux chevrons","Подождать открытия задней двери в направлении, противоположном стрелкам"],
 ["Passer par n’importe quelle porte, sans indication de sens","Войти через любую дверь: направление не указано"]
],0,"« Montée par l’avant » et les chevrons orientent les personnes vers l’avant. Suivre cette consigne allège le croisement entre montée et descente.","Надпись «Montée par l’avant» и стрелки направляют к передней двери. Соблюдение указания уменьшает пересечение потоков при посадке и выходе."),
q(8,"up06-genoux","Quelle partie du corps fait face à l’airbag présenté en position basse, devant l’assise visible ?","Какая часть тела находится напротив подушки, показанной низко перед видимым сиденьем?",[
 ["Les genoux","Колени"],
 ["Le sommet du crâne","Макушка"],
 ["Le côté extérieur de l’épaule","Наружная сторона плеча"],
 ["La région située derrière le dos","Область за спиной"]
],0,"L’enveloppe se déploie sous le tableau de bord, devant la partie basse du siège. Cette position l’identifie comme un airbag de genoux ; ce n’est ni le rideau latéral ni l’airbag logé dans le volant.","Подушка раскрывается под приборной панелью, перед нижней частью кресла. Такое расположение соответствует коленной подушке, а не боковой шторке или подушке в руле."),
q(8,"up06-toit","Où est située l’issue supplémentaire repérable à la fois par l’étiquette verte et la poignée rouge ?","Где находится дополнительный выход, отмеченный зелёной наклейкой и красной ручкой?",[
 ["Dans la vitre latérale basse, près des sièges","В низком боковом стекле возле сидений"],
 ["Au plafond, dans le panneau rectangulaire entre les barres orange","В потолке, в прямоугольной панели между оранжевыми поручнями"],
 ["Au plancher, entre les deux rangées de places","В полу между двумя рядами мест"],
 ["Sur une boucle suspendue à la barre droite","На подвесной петле правого поручня"]
],1,"La poignée rouge et l’étiquette sont en hauteur sur le panneau de plafond. Les boucles grises suspendues près des fenêtres sont des prises de maintien, pas cette issue.","Красная ручка и наклейка находятся высоко, на панели в потолке. Серые петли у окон предназначены для удержания стоящих пассажиров, а не являются этим выходом."),
q(3,"up06-busligne","Au premier plan, sur quelle bande latérale la photographie permet-elle de lire sans ambiguïté le mot qui signale un espace pour les autobus ?","На какой боковой полосе на переднем плане чётко видно слово, обозначающее пространство для автобусов?",[
 ["Sur la bande proche de la grille de gauche, hors des voies centrales","На полосе у ограждения слева, вне центральных полос"],
 ["Sur la ligne blanche centrale elle-même","На самой центральной белой линии"],
 ["Sur le trottoir au droit du panneau publicitaire à droite","На тротуаре у рекламного щита справа"],
 ["Sur la bande située sous le fourgon orange dans le renfoncement à droite","На полосе под оранжевым фургоном в кармане справа"]
],0,"« BUS » se lit dans la bande latérale gauche au premier plan ; l’inscription est orientée pour les usagers qui viennent en sens inverse du point de prise de vue. Ne pas prendre cette bande pour une voie générale.","Надпись «BUS» видна слева на переднем плане, на боковой полосе. Она ориентирована к тем, кто движется навстречу точке съёмки. Не принимайте эту полосу за обычную полосу движения."),
q(3,"up06-sidecar","Avant de longer cet ensemble noir, quelle partie faut-il inclure dans sa largeur réelle ?","Какую часть нужно учитывать в общей ширине этого чёрного транспортного средства, прежде чем проехать рядом?",[
 ["Seulement le guidon et les deux roues alignées de la moto","Только руль и два колеса мотоцикла, расположенные друг за другом"],
 ["Les bagages à l’arrière, à l’exclusion du siège au premier plan","Багаж сзади, но не сиденье на переднем плане"],
 ["Uniquement le coffre sous la selle de la moto","Только багажник под седлом мотоцикла"],
 ["Le siège latéral au premier plan avec sa propre roue","Боковую коляску на переднем плане вместе с её колесом"]
],3,"Le side-car est le siège monté à côté de la moto, avec une roue extérieure bien visible au premier plan. La marge de passage se mesure autour de l’ensemble et non autour de la moto seule.","Коляска установлена сбоку от мотоцикла; её наружное колесо хорошо видно на переднем плане. Боковой интервал нужно оценивать для всей конструкции, а не для одного мотоцикла."),
q(8,"up06-extincteur","Où voit-on le cylindre rouge de sécurité dans cet habitacle, par rapport au premier grand dossier bleu ?","Где в салоне виден красный баллон средства безопасности по отношению к первой большой синей спинке?",[
 ["Au plafond, entre les barres et juste au-dessus du dossier","На потолке между поручнями прямо над спинкой"],
 ["Derrière le dossier, vers l’avant et tout en bas près du passage","За спинкой, ближе к передней части, внизу у прохода"],
 ["Sur le siège situé tout à droite au premier plan","На сиденье справа на самом переднем плане"],
 ["Accroché à la fenêtre au niveau du feu extérieur","На стекле на уровне наружного светофора"]
],1,"L’extincteur rouge apparaît au ras du sol vers l’avant, juste au-delà du premier grand dossier. Son repérage se fait à l’intérieur ; le panneau de signalisation visible est à l’extérieur.","Красный огнетушитель виден у пола ближе к передней части, сразу за первой большой спинкой. Он расположен в салоне; дорожный знак на снимке находится снаружи."),
q(3,"up06-ivry","Pour lire la destination du bus qui arrive réellement devant la place, quel affichage dois-je privilégier dans cette scène ?","Где нужно смотреть направление автобуса, который действительно подъезжает к площади на снимке?",[
 ["Le numéro 182 de l’affiche de substitution au premier plan","На номер 182 на объявлении о замене маршрута на переднем плане"],
 ["Les panneaux vus de dos en haut à gauche","На оборотные стороны знаков вверху слева"],
 ["L’afficheur lumineux « 323 Ivry – Gambetta » au-dessus du pare-brise","На световое табло «323 Ivry – Gambetta» над ветровым стеклом"],
 ["Le panneau publicitaire à hauteur du pare-chocs","На рекламу на уровне бампера"]
],2,"L’affiche au sol annonce un autre service, tandis que le véhicule visible affiche son propre numéro et sa destination en hauteur. Vérifier le véhicule réel avant de se préparer à embarquer.","Объявление у дороги относится к другому маршруту, а на самом автобусе номер и направление видны вверху. Сверяйте табло подъезжающего автобуса перед посадкой."),
];
