/* Lot éditorial FR/RU : usage exclusif de chaque original photographique. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
// Cerema, Carrefours cyclables en milieu urbain : https://www.cerema.fr/fr/actualites/carrefours-cyclables-milieu-urbain-regles-conception
q(3,"ups-sas","Le feu à droite passe au rouge. En voiture, quel repère de la photo me donne la limite où m’arrêter pour laisser de la place aux cycles ?","Правый светофор загорается красным. Какой ориентир на снимке показывает, где остановиться на автомобиле, чтобы оставить место велосипедистам?",[
 ["La première des deux rangées transversales de pointillés, avant le vélo peint au sol","Первый поперечный ряд штрихов, перед нарисованным велосипедом"],
 ["La seconde rangée après le pictogramme de vélo","Второй поперечный ряд сразу за знаком велосипеда"],
 ["La première bande du passage piéton","Первая полоса пешеходного перехода"],
 ["La bande longitudinale qui accompagne le trottoir de droite","Продольная линия вдоль правого тротуара"]
],0,"Le sas peint est délimité par deux rangées transversales autour du vélo. En voiture, il faut rester derrière la première rangée quand on arrive au feu rouge.","Велосипедную зону ограничивают два поперечных ряда штрихов по обе стороны велосимвола. На автомобиле при красном сигнале нужно остановиться перед первым рядом."),
q(3,"ups-contra","Je souhaite tourner à gauche à l’endroit du passage piéton. De quel côté du marquage longitudinal dois-je notamment surveiller un vélo qui peut arriver de face ?","Я хочу повернуть налево у пешеходного перехода. С какой стороны продольной разметки нужно особенно следить за велосипедистом, который может ехать навстречу?",[
 ["Sur le trottoir de droite derrière les vélos garés","На правом тротуаре за припаркованными велосипедами"],
 ["À droite du marquage, dans la direction des chevrons blancs","Справа от разметки, в направлении белых шевронов"],
 ["À gauche du marquage, où l’on voit le cycliste au-delà du passage","Слева от разметки, где за переходом виден велосипедист"],
 ["Seulement après avoir tourné, dans la rue débouchant à gauche","Только после поворота, на улице слева"]
],2,"Le vélo au-delà du passage piéton se trouve à gauche de la ligne discontinue. Le marquage cyclable signale des trajectoires dans les deux sens : vérifier avant de couper la trajectoire à gauche.","Велосипед за переходом находится слева от прерывистой линии. Велосипедная разметка указывает на движение в обоих направлениях: прежде чем пересечь левую траекторию, убедитесь в безопасности."),
q(3,"ups-chaussee","Quelle lecture des lignes blanches au premier plan est correcte pour anticiper un croisement ?","Как правильно прочитать белую разметку на переднем плане, чтобы подготовиться к встречному разъезду?",[
 ["Il y a une ligne de séparation au milieu et une seule bande latérale à gauche","Посередине проходит разделительная линия, а боковая полоса есть только слева"],
 ["Deux rangées de pointillés délimitent l’espace central, sans ligne de séparation à l’intérieur","Два ряда штрихов ограничивают центральное пространство, а линии внутри него нет"],
 ["Une ligne continue sépare deux voies et interdit de s’en écarter","Сплошная линия разделяет две полосы и запрещает съезжать с них"],
 ["Les pointillés dessinent deux places de stationnement à droite","Прерывистая разметка обозначает два парковочных места справа"]
],1,"Les pointillés encadrent une seule voie centrale à double sens. À l’approche d’un véhicule, ralentir et ne se déporter sur une rive que si elle est libre.","Штрихи ограничивают одну центральную полосу для встречного движения. При приближении встречной машины снизьте скорость и смещайтесь к краю только при свободной боковой полосе."),
// Signal C114 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052232421
q(3,"ups-fin","Quel changement annoncé près de l’accotement doit me faire surveiller l’arrivée possible d’un vélo dans ma voie ?","Какое изменение у обочины подсказывает, что в мою полосу может выехать велосипедист?",[
 ["La création d’une zone piétonne qui traverse ma voie","Начало пешеходной зоны поперёк моей полосы"],
 ["Le passage d’une bande cyclable conseillée à une piste obligatoire","Переход с рекомендуемой велополосы на обязательную велодорожку"],
 ["La fin de la bande cyclable conseillée sur le côté droit","Конец рекомендуемой велосипедной полосы справа"],
 ["La fin d’une interdiction générale de circuler à vélo","Конец общего запрета на движение велосипедов"]
],2,"Le carré bleu représente un cycle et est barré de rouge : il annonce la fin de la piste ou bande cyclable conseillée. Un cycliste peut ensuite occuper la chaussée générale.","На синем квадрате изображён велосипед, перечёркнутый красной полосой: это конец рекомендуемой велодорожки или велополосы. Дальше велосипедист может продолжить движение по общей проезжей части."),
q(8,"ups-guide","À quel endroit de la retenue le gros plan correspond-il ?","Какую часть удерживающей системы показывает крупный план?",[
 ["À la boucle où l’on enfonce la languette avant de partir","Замок, в который вставляют язычок ремня перед поездкой"],
 ["Au point bas de fixation d’une sangle de siège enfant","Нижнюю точку крепления ремня детского кресла"],
 ["Au levier qui verrouille le dossier après l’avoir incliné","Рычаг фиксации наклона спинки"],
 ["Au renvoi supérieur de ceinture, près de la vitre latérale","Верхнюю направляющую ремня у бокового стекла"]
],3,"La sangle passe dans l’anneau fixé sur le montant près de la vitre. C’est le renvoi qui guide le brin diagonal vers l’épaule, et non la boucle de fermeture.","Лента проходит через кольцо на стойке у стекла. Эта направляющая подводит диагональную лямку к плечу, а не застёгивает ремень."),
q(8,"ups-reel","Quel rôle joue la pièce photographiée dans une ceinture de sécurité à trois points ?","Какую роль в трёхточечном ремне безопасности играет деталь на снимке?",[
 ["Elle constitue le bouton rouge qui libère la languette","Это красная кнопка, освобождающая язычок ремня"],
 ["Elle permet l’enroulement de la sangle et se bloque dans les conditions prévues par le système","Она сматывает ленту и блокируется в предусмотренных системой условиях"],
 ["Elle règle la position de l’appuie-tête du siège","Она регулирует положение подголовника"],
 ["Elle répartit la pression sur le bassin par un patin placé sous la sangle","Она распределяет нагрузку на таз с помощью подкладки под лямкой"]
],1,"La toile est enroulée sur un axe dans le boîtier : c’est l’enrouleur, non le guide supérieur. Son mécanisme est conçu pour bloquer la sangle notamment en cas de sollicitation brutale.","Лента намотана на ось в корпусе. Это втягивающий механизм, а не верхняя направляющая. Он рассчитан, в частности, на блокировку ленты при резком рывке."),
q(3,"ups-boulevard","Je pars à pied du côté où la photo est prise pour rejoindre le côté du tramway, au niveau du passage. Quel espace dois-je observer avant même d’atteindre les bandes blanches sur la chaussée ?","Я собираюсь перейти на сторону трамвая, начиная переход с той стороны, откуда снято фото. За какой зоной нужно проследить ещё до выхода на белые полосы проезжей части?",[
 ["La plateforme du tramway, qui se trouve du côté opposé","За трамвайными путями с противоположной стороны"],
 ["Le terre-plein au centre du boulevard","За островком посередине бульвара"],
 ["La piste où roule le cycliste, entre le trottoir et la chaussée","За велодорожкой между тротуаром и проезжей частью"],
 ["La file des voitures à gauche du tramway","За полосой автомобилей слева от трамвая"]
],2,"Le vélo circule sur un aménagement à droite de la chaussée. Depuis le trottoir droit, on traverse cette trajectoire avant les bandes peintes sur la voie des voitures.","Велосипед движется по дорожке справа от проезжей части. Если идти с правого тротуара, эту траекторию приходится пересечь раньше белых полос на автомобильной дороге."),
q(3,"ups-limits","Je poursuis à pied depuis le premier plan. De quel côté de la ligne blanche dois-je suivre le cheminement prévu pour moi ?","Я иду пешком с переднего плана. С какой стороны белой линии нужно идти по предназначенной для меня дорожке?",[
 ["À droite, près des arbres et de la chaussée","Справа, ближе к деревьям и проезжей части"],
 ["N’importe où : les deux parties ont le même marquage","С любой стороны: с обеих сторон одинаковая разметка"],
 ["Sur la ligne blanche au milieu","По белой линии посередине"],
 ["À gauche, près de la rambarde du premier plan","Слева, рядом с ограждением на переднем плане"]
],3,"Le symbole du piéton est peint à gauche de la ligne. Le pictogramme de vélo est à droite : marcher du côté gauche évite d’occuper la trajectoire cyclable.","Знак пешехода нанесён слева от линии. Справа обозначен велосипед: держась левой стороны, пешеход не занимает путь велосипедистов."),
q(3,"ups-conflit","Je suis derrière la personne au manteau orange. À quel endroit faut-il anticiper que les usagers qui me précèdent peuvent freiner ?","Я нахожусь позади человека в оранжевой куртке. Где нужно ожидать, что участники движения передо мной могут затормозить?",[
 ["Au passage rayé devant les deux cyclistes, où des piétons sont déjà engagés","На размеченном переходе перед обоими велосипедистами, где уже идут пешеходы"],
 ["Au pied du poteau de stationnement à l’arrière-plan, sans traversée visible","У знака парковки на заднем плане, где перехода не видно"],
 ["Seulement après l’endroit où les cyclistes auront rejoint la voiture blanche","Только после того, как велосипедисты поравняются с белой машиной"],
 ["À l’entrée d’une piste physiquement séparée qui quitte le carrefour sur la droite","На въезде на отделённую велодорожку, уходящую вправо от перекрёстка"]
],0,"Les vélos roulent vers le passage blanc, tandis que des personnes le traversent déjà. Il faut relâcher l’allure dès l’approche et garder une marge pour le freinage.","Велосипедисты приближаются к белым полосам, по которым уже идут люди. Снизьте скорость заранее и оставьте запас для торможения."),
];
