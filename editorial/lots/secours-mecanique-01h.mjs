/* Observations bilingues sur photos originales, distinctes entre les lots. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm01-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(7,'5101','Quel pictogramme indique une protection individuelle sur le dessus de cette batterie ?','Какая пиктограмма на верхней стороне этого аккумулятора указывает на средство индивидуальной защиты?',[
 ['Un disque bleu avec des lunettes de protection','Синий круг с защитными очками'],
 ['Un carré bleu avec des chaussures de sécurité','Синий квадрат с защитной обувью'],
 ['Un triangle jaune avec un casque de chantier','Жёлтый треугольник со строительной каской'],
 ['Un cercle rouge avec des gants obligatoires','Красный круг с обязательным обозначением перчаток']
],0,'Le rond bleu montre une tête portant des lunettes. Les triangles jaunes voisins signalent des risques, notamment un produit corrosif ; ils n’indiquent pas la protection à porter.','В синем круге изображено лицо в очках. Жёлтые треугольники рядом предупреждают об опасности, в том числе о едком веществе, а не указывают, что надеть.'),
q(7,'5102','Quel état de la glace de rétroviseur faut-il prendre en compte avant de repartir ?','Какое состояние зеркального элемента нужно учесть, прежде чем ехать дальше?',[
 ['La glace est simplement embuée, sans fissure visible','Зеркало просто запотело, видимых трещин нет'],
 ['La glace présente de nombreuses fissures qui morcellent le reflet','На зеркале много трещин, и отражение разбито на отдельные фрагменты'],
 ['Seul le bord du boîtier est éraflé ; la glace est intacte','Поцарапан только край корпуса, а стекло цело'],
 ['La glace est seulement mal orientée, sans dégât apparent','Зеркало только неправильно направлено, видимых повреждений нет']
],1,'Les fissures traversent la surface et séparent le reflet en petits fragments. Ce défaut ne se corrige ni par un simple réglage ni par un essuyage.','Трещины проходят через зеркальную поверхность и дробят отражение. Простой регулировкой или протиранием это не исправить.'),
q(7,'5103','Quel dommage peut-on confirmer à l’œil près du bord de la bande de roulement ?','Какое повреждение можно заметить невооружённым глазом у края протектора?',[
 ['Une boursouflure localisée lisse sans usure','Местная гладкая выпуклость без износа'],
 ['Une valve entière arrachée près de la jante','Целиком оторванный вентиль возле диска'],
 ['Un témoin du fabricant portant une flèche imprimée','Метка производителя с напечатанной стрелкой'],
 ['Des fils de la carcasse sont apparents sur une bande usée','На полосе износа видны нити каркаса шины']
],3,'Le long trait clair est formé de fils apparents : le caoutchouc est usé jusqu’à la carcasse. Ce pneu ne doit pas être réutilisé ; le cliché seul ne prouve pas la cause du dommage.','Длинная светлая полоса состоит из оголённых нитей: резина изношена до каркаса. Такую шину нельзя использовать дальше, а по снимку нельзя установить причину повреждения.'),
q(5,'5104','Depuis un emplacement sûr, je veux donner un repère de position aux secours. Quel numéro identifie la borne sur cette photo ?','Из безопасного места я хочу дать спасателям ориентир. Какой номер этой стойки указан на фото?',[
 ['18','18'],['112','112'],['28','28'],['82','82']
],2,'Le nombre 28 est imprimé sur deux faces en haut de la borne. C’est le numéro de ce repère, pas le numéro d’urgence à composer.','Число 28 напечатано на двух сторонах верхней части стойки. Это номер ориентира, а не номер для вызова экстренных служб.'),
q(5,'5105','Quel équipement est signalé juste sous le pictogramme du téléphone, à droite sur la paroi ?','Какое оборудование обозначено непосредственно под значком телефона на правой стене?',[
 ['Un défibrillateur','Дефибриллятор'],
 ['Un extincteur','Огнетушитель'],
 ['Un jet d’eau de lavage','Струя воды для мойки'],
 ['Une issue piétonne','Пешеходный выход']
],1,'Le pictogramme inférieur représente un extincteur rouge. Le combiné au-dessus indique un téléphone de secours : ces deux indications signalent le matériel à cet emplacement.','На нижнем знаке изображён красный огнетушитель. Телефонная трубка выше обозначает аварийный телефон: оба знака указывают на оборудование в этом месте.'),
q(5,'5006','À ce passage à niveau, quel élément permet de lancer l’appel d’urgence sur ce modèle de borne ?','Какой элемент этой стойки позволяет вызвать экстренную помощь на железнодорожном переезде?',[
 ['Le bouton rond métallique sur le boîtier gris','Круглая металлическая кнопка на сером корпусе'],
 ['Le grand symbole de combiné en haut de la borne','Большой значок телефонной трубки в верхней части стойки'],
 ['La flèche d’itinéraire sur le plan noir à droite','Стрелка маршрута на чёрной схеме справа'],
 ['Le carré blanc du panneau SOS en bas','Белый квадрат знака SOS внизу']
],0,'La mention « POUR APPELER » et le poussoir métallique se trouvent sur le boîtier gris. Le pictogramme bleu permet de repérer l’équipement, sans déclencher d’appel.','Надпись POUR APPELER и металлическая кнопка находятся на сером корпусе. Синий символ помогает найти стойку, но сам вызов не включает.'),
q(7,'5007','Sur ce gros plan du pare-brise, quelle observation est justifiée, sans mesurer ni connaître la position depuis le siège ?','Что можно уверенно сказать по крупному плану лобового стекла, не измеряя повреждение и не глядя с водительского места?',[
 ['Une couche de givre couvre uniformément toute la vitre','Равномерный слой инея покрывает всё стекло'],
 ['La fissure traverse le pare-brise d’un bord à l’autre','Трещина проходит от края до края стекла'],
 ['L’impact est localisé et entouré de fines fissures','Повреждение локальное, вокруг него видны тонкие трещины'],
 ['Le dégât est à coup sûr hors du champ de vision du conducteur','Повреждение точно находится вне поля зрения водителя']
],2,'On distingue un point d’impact entouré de fissures courtes. Le cadrage serré ne suffit pas pour situer l’impact dans le champ du conducteur ni pour estimer sa taille réelle.','Виден участок удара с короткими трещинами вокруг. Крупный план не позволяет определить его положение в поле зрения водителя или реальный размер.'),
q(5,'5008','Dans ce matériel de secours, où sont les protections à enfiler pour éviter le contact direct des mains avec le sang ?','Где среди этого снаряжения лежит то, что нужно надеть, чтобы защитить руки от прямого контакта с кровью?',[
 ['Dans le rouleau blanc imprimé de bleu, derrière les flacons','В белом рулоне с синей надписью за флаконами'],
 ['Au premier plan à droite, devant les flacons','На переднем плане справа, перед флаконами'],
 ['Au fond à gauche, dans le grand flacon blanc','В большом белом флаконе сзади слева'],
 ['Dans le paquet transparent contenant les pièces rigides à gauche','В прозрачной упаковке с жёсткими деталями слева']
],1,'Les gants sont reconnaissables à leurs doigts, au premier plan à droite. La photo ne montre pas leur emballage : elle ne permet pas de confirmer leur stérilité.','Справа на переднем плане видны перчатки: их можно узнать по пальцам. Упаковка не показана, поэтому стерильность по фото не подтвердить.'),
q(7,'5009','Dans ce cadrage, quelle différence constate-t-on entre les deux blocs d’éclairage à l’avant du véhicule ?','Какая разница между двумя передними блоками освещения видна в кадре?',[
 ['Les deux blocs sont montés, mais allumés à intensité différente','Оба блока на месте, но горят с разной яркостью'],
 ['Le bloc à droite de l’image manque, celui de gauche est monté','Блок справа на снимке отсутствует, блок слева установлен'],
 ['Il n’y a qu’une rayure sur la lentille à gauche de l’image','На левой стороне кадра видна только царапина на фаре'],
 ['Le bloc manque à gauche de l’image ; l’autre est encore en place','Блок слева на снимке отсутствует, а другой на месте']
],3,'À gauche de l’image, on voit un logement vide, alors qu’en face une optique et sa partie orange sont encore en place. Il ne s’agit pas seulement d’une ampoule éteinte.','Слева на снимке видно пустое гнездо, а с другой стороны фара и её оранжевая часть остаются на месте. Это не просто погасшая лампа.')
];
