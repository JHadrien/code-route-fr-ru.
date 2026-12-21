/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm05-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(7,'5902','Quel état du filtre à air déposé est visible sur cette photo ?','Какое состояние снятого воздушного фильтра видно на фотографии?',[
 ['Les plis ont une surface claire uniforme','У складок равномерно светлая поверхность'],
 ['Plusieurs zones des plis et du bord sont fortement noircies','На складках и краю видны сильно потемневшие участки'],
 ['La grille a été entièrement retirée et les plis sont absents','Решётка полностью снята, складок нет'],
 ['Le bord orange est propre sur tout le tour','Оранжевый край чистый по всей окружности']
],1,'Des dépôts sombres se distinguent derrière la grille et sur le joint du filtre. La photo ne permet pas de déduire depuis quand le filtre est en service.','За сеткой и на уплотнении фильтра видны тёмные отложения. По снимку нельзя определить, сколько времени фильтр использовался.'),
q(7,'5903','Quelle partie des bougies montre le contraste le plus net entre une zone sombre et l’isolant clair ?','Где на свечах зажигания лучше всего виден контраст между тёмной частью и светлым изолятором?',[
 ['À gauche, près des électrodes et des filetages sombres ; l’isolant clair est de l’autre côté','Слева у тёмных электродов и резьбы, а светлый изолятор — с противоположной стороны'],
 ['Sur les seuls embouts de connexion à droite, où les électrodes forment un crochet','Только на наконечниках справа, где электроды образуют крючок'],
 ['Au centre du métal hexagonal : aucun isolant clair n’est visible','В центре металлического шестигранника, светлого изолятора не видно'],
 ['Le long de filetages uniformément blancs, sans zone plus sombre','Вдоль равномерно белой резьбы без тёмных участков']
],0,'Les extrémités à crochet sont à gauche et paraissent foncées ; les parties claires et nervurées visibles à droite sont les isolants. Le cliché seul ne permet pas de diagnostiquer le moteur.','Концы с загнутыми электродами слева выглядят тёмными. Светлые детали с рёбрами справа — изоляторы. По этому фото нельзя диагностировать двигатель.'),
q(7,'5904','Comment le filtre à huile visible est-il présenté sur ce moteur ?','Как расположен видимый масляный фильтр на этом двигателе?',[
 ['En élément plat et plissé sous un couvercle ouvert','В виде плоской складчатой вставки под открытой крышкой'],
 ['En réservoir blanc transparent avec une graduation','В виде прозрачного белого бачка со шкалой'],
 ['En cartouche cylindrique noire fixée sur un carter métallique','В виде чёрного цилиндрического корпуса, установленного на металлическом картере'],
 ['En tige fine à poignée située au-dessus du moteur','В виде тонкого стержня с рукояткой над двигателем']
],2,'On distingue un corps noir cylindrique posé sur une embase métallique. Il s’agit du filtre de ce moteur, et non de la jauge de niveau.','Виден чёрный цилиндрический корпус на металлическом основании. Это фильтр данного двигателя, а не щуп для проверки уровня.'),
q(7,'5905','Quels feux se distinguent dans cette partie basse de l’arrière, lorsque la marche arrière est sélectionnée sur ce modèle ?','Какие огни видны в нижней части кузова сзади, когда на этой модели включена задняя передача?',[
 ['Deux feux rouges uniquement, aux extrémités du bandeau','Только два красных фонаря по краям полосы'],
 ['Un long feu orange continu au centre','Один длинный оранжевый фонарь посередине'],
 ['Un seul point lumineux blanc, au milieu du bandeau','Только одна белая светящаяся точка в центре'],
 ['Deux points lumineux blancs, séparés par un espace sombre','Два белых огня, разделённые тёмным участком']
],3,'Les deux plages blanches allumées sont visibles dans le bandeau arrière, de part et d’autre de sa zone centrale. Sur d’autres véhicules, leur nombre ou leur emplacement peut différer.','Два белых огня находятся в задней полосе с разных сторон от её середины. У других автомобилей их количество и расположение могут отличаться.'),
q(7,'5906','Où sont les deux repères de niveau du liquide de frein sur ce réservoir ?','Где находятся две отметки уровня тормозной жидкости на этом бачке?',[
 ['Sur la paroi du réservoir, de part et d’autre du raccord horizontal de la coque','На стенке бачка по обе стороны горизонтального шва корпуса'],
 ['Au centre du bouchon jaune, autour de l’inscription noire','В центре жёлтой крышки вокруг чёрной надписи'],
 ['Sur le câble électrique et sa gaine noire','На электрическом кабеле и его чёрной оболочке'],
 ['Sur la pièce métallique juste sous le réservoir','На металлической детали прямо под бачком']
],0,'Les marques MAX et MIN sont imprimées sur la paroi, au-dessus et au-dessous du raccord horizontal. Ce cliché montre les repères sans permettre une lecture fiable du niveau réel.','Отметки MAX и MIN нанесены на стенке выше и ниже горизонтального шва. На снимке видны отметки, но реальный уровень нельзя определить надёжно.'),
q(7,'5907','Quel calibre est lisible sur le fusible jaune au milieu de ce boîtier ?','Какой номинал указан на жёлтом предохранителе в центре блока?',[
 ['10 A','10 А'],['15 A','15 А'],['20 A','20 А'],['30 A','30 А']
],2,'Le fusible jaune au centre porte le nombre 20. Sur un véhicule, il faut vérifier le calibre et l’emplacement prévus par la notice plutôt que de choisir à la couleur seule.','На жёлтом предохранителе в центре указано число 20. Для конкретного автомобиля проверяйте номинал и положение по руководству, а не только по цвету.'),
q(7,'5911','Sur ce matériel professionnel de contrôle, où le flexible visible est-il raccordé ?','Куда подключён видимый шланг на этом профессиональном контрольном оборудовании?',[
 ['Au-dessus du levier noir','Над чёрным рычагом'],
 ['Au raccord métallique de l’un des adaptateurs rouges, au premier plan','К металлическому штуцеру одного из красных адаптеров на переднем плане'],
 ['À un bouchon noir situé à l’extrême droite','К чёрной крышке у крайнего правого края'],
 ['À la poignée prolongée tenue par la main','К длинной рукоятке, за которую держится человек']
],1,'Le flexible verdâtre est raccordé à l’embout d’un adaptateur rouge. Le branchement est visible, pas un résultat de contrôle d’étanchéité.','Зеленоватый шланг подключён к штуцеру красного адаптера. На снимке видно соединение, но не результат проверки герметичности.'),
q(7,'5915','Quel détail voit-on sur la tranche de la pièce de frein que l’intervenant tient ?','Какая деталь видна на торце тормозной детали, которую держит механик?',[
 ['Une inscription lumineuse donnant une température','Светящаяся надпись с температурой'],
 ['Une lèvre souple en caoutchouc qui couvre tout le bord','Мягкая резиновая кромка по всему краю'],
 ['Un repère de pression identique à celui d’un pneu','Отметка давления, как на шине'],
 ['Des passages répétés entre deux pistes métalliques','Повторяющиеся каналы между двумя металлическими рабочими поверхностями']
],3,'Le bord du disque montre des ouvertures répétées entre ses deux faces. Elles caractérisent ce disque ventilé, mais ne permettent pas de mesurer son usure.','На торце диска видны отверстия между двумя рабочими поверхностями. Это признак вентилируемого диска, но по нему нельзя измерить износ.')
];
