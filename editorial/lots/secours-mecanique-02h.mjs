/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm02-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5301','Quelle distance est annoncée pour le téléphone de secours, et non pour la sortie d’autoroute ?','Какое расстояние указано до телефона экстренной связи, а не до съезда с автомагистрали?',[
 ['1 000 m','1 000 м'],['200 m','200 м'],['23 m','23 м'],['Aucune distance n’est indiquée','Расстояние не указано']
],1,'Le panonceau « 200 m » est directement sous le combiné SOS. La valeur de 1 000 m appartient au panneau de sortie, plus à gauche.','Табличка «200 м» находится прямо под трубкой SOS. Значение 1 000 м относится к указателю съезда левее.'),
q(5,'5302','Que soutient la main placée sous la partie gauche du mannequin pendant cette démonstration ?','Что поддерживает рука, которая находится под левой частью манекена на фото?',[
 ['Le bassin et les jambes','Таз и ноги'],
 ['Un coude opposé au thorax','Локоть с противоположной от грудной клетки стороны'],
 ['La tête et la région du cou','Голову и область шеи'],
 ['Un accessoire sans contact avec le mannequin','Принадлежность, не соприкасающуюся с манекеном']
],2,'La tête claire est du côté gauche de l’image, et la main du formateur est placée juste dessous, vers le cou. Le cadrage montre un exercice, pas une évaluation d’un enfant réel.','Светлая голова находится слева на кадре, а рука инструктора расположена прямо под ней у шеи. В кадре учебное упражнение, а не оценка состояния настоящего ребёнка.'),
q(5,'5303','Où se trouve le petit cadran de contrôle de cet extincteur ?','Где находится небольшой контрольный циферблат этого огнетушителя?',[
 ['En haut, fixé près des poignées','Вверху, рядом с рукоятками'],
 ['Au bout du flexible, contre la buse','На конце шланга у насадки'],
 ['Dans l’angle inférieur de l’étiquette','В нижнем углу этикетки'],
 ['Sous le réservoir, au niveau de son pied','Под баллоном, у его основания']
],0,'Le manomètre rond est près des deux leviers en haut. L’étiquette du corps et l’embout du flexible n’affichent pas la pression.','Круглый манометр расположен вверху, рядом с двумя рычагами. Этикетка на корпусе и наконечник шланга давление не показывают.'),
q(5,'5304','Quel matériel les secouristes tiennent-ils de part et d’autre des jambes de la personne ?','Какое оборудование спасатели держат по обе стороны от ног человека?',[
 ['Un brancard souple roulé sur lui-même','Свёрнутые мягкие носилки'],
 ['Un fauteuil roulant aux repose-pieds relevés','Кресло-коляску с поднятыми подножками'],
 ['Une couverture métallisée repliée','Сложенное металлизированное покрывало'],
 ['Les deux parties rigides d’un brancard, visibles en jaune','Две жёлтые жёсткие части носилок']
],3,'Les deux éléments jaunes avec poignées sont écartés sous les pieds. Il s’agit du matériel de transport utilisé par les secours, pas d’une invitation à déplacer soi-même un blessé.','Под ногами видны две разъединённые жёлтые части с ручками. Это оборудование спасателей для транспортировки, а не совет самостоятельно переносить пострадавшего.'),
q(5,'5305','Dans cet exercice de désincarcération, près de quelle partie de la voiture l’équipe du premier plan travaille-t-elle ?','У какой части автомобиля работает команда на переднем плане в этом упражнении по деблокированию?',[
 ['À côté du pare-chocs arrière','У заднего бампера'],
 ['À côté d’une ouverture latérale avant, juste derrière le pare-brise','У переднего бокового проёма сразу за лобовым стеклом'],
 ['Au milieu du capot, au-dessus du moteur','Посередине капота, над двигателем'],
 ['Sous la voiture, près d’une roue arrière','Под машиной у заднего колеса']
],1,'Les sauveteurs du premier plan sont contre le bord supérieur de l’ouverture latérale avant. En situation réelle, ne pas gêner la zone de travail des secours.','Спасатели на переднем плане находятся у верхнего края переднего бокового проёма. В реальной ситуации оставьте спасателям свободное рабочее пространство.'),
q(5,'5306','Où est placée la borne par rapport à la glissière au premier plan ?','Где находится стойка относительно ограждения на переднем плане?',[
 ['Entre les voitures, sur une voie ouverte','На открытой полосе между машинами'],
 ['Sur le terre-plein central entre les deux sens','На разделительной полосе между направлениями'],
 ['Sur le côté extérieur, derrière la glissière par rapport à la circulation','С внешней стороны, за ограждением относительно потока'],
 ['Au-dessus de la route, sur le portique','На раме над дорогой']
],2,'La glissière sépare la borne jaune des voies où circulent les véhicules. Le cliché montre le côté protégé près de la borne, pas un trajet à emprunter depuis un autre point.','Ограждение отделяет жёлтую стойку от полос движения. На фото видна защищённая сторона у стойки, но оно не показывает безопасный путь из другого места.'),
q(7,'5307','Quel indice est visible dans la bande de roulement et mérite un contrôle avant de repartir ?','Какая видимая деталь на протекторе требует проверки перед поездкой?',[
 ['Un marquage peint sur le flanc','Цветная маркировка на боковине'],
 ['Une capsule de valve manquante','Отсутствующий колпачок вентиля'],
 ['Une tête métallique et sa tige prises dans la gomme','Металлическая головка со стержнем, застрявшим в резине'],
 ['Une protection en plastique sur la jante','Пластиковая накладка на колёсном диске']
],2,'On distingue la tête d’un clou et une partie de sa tige. C’est un corps étranger, pas un témoin d’usure. La photo ne permet pas de mesurer une perte de pression éventuelle.','Виден гвоздь: различимы его головка и часть стержня. Это посторонний предмет, а не указатель износа. По фото нельзя измерить возможное падение давления.'),
q(7,'5308','Quel état de la connexion est visible sur cette batterie sans effectuer de mesure ?','Что можно увидеть на соединении аккумулятора, не проводя измерений?',[
 ['Un dépôt blanc et verdâtre recouvre la cosse','Белый и зеленоватый налёт покрывает клемму'],
 ['La cosse est propre et protégée par un capuchon rouge','Клемма чистая и закрыта красным колпачком'],
 ['Le câble est sectionné et écarté de la borne','Кабель разрезан и отведён от вывода'],
 ['Une tension de 12 volts est affichée sur la cosse','На клемме показано напряжение 12 вольт']
],0,'La matière poudreuse autour de la cosse est un dépôt de corrosion visible. Cette observation ne permet pas à elle seule de connaître la tension ni la cause du dépôt.','Порошкообразный налёт вокруг клеммы — видимый след коррозии. По нему одному нельзя определить напряжение или причину появления налёта.'),
q(7,'5309','Avant de manœuvrer dans un véhicule que je ne connais pas, que ne puis-je pas vérifier avec ce seul cadrage du levier ?','Перед манёвром в незнакомой машине что нельзя определить по этому кадру рычага?',[
 ['La présence d’un soufflet en dessous du pommeau','Наличие чехла под рукояткой'],
 ['La présence d’une garniture brillante à la base du pommeau','Наличие блестящей накладки у основания рукоятки'],
 ['La texture de la face visible du pommeau','Фактуру видимой поверхности рукоятки'],
 ['Le chemin exact de sélection de la marche arrière','Точную схему включения задней передачи']
],3,'Le cliché montre le côté du pommeau et le soufflet, mais aucun schéma de vitesses lisible. Vérifier la commande réelle et la notice du véhicule avant de manœuvrer.','В кадре видны бок рукоятки и чехол, но не читается схема передач. Перед манёвром проверьте реальное положение рычага и руководство автомобиля.')
];
