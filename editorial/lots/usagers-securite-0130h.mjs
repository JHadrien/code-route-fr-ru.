/* Lot éditorial FR/RU sans réemploi d’original. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up0130-abri","Je suis à pied, du côté où la photo est prise. Quel élément de l’arrêt m’oblige à changer de point de vue pour observer le côté du bus ?","Я стою со стороны съёмки. Какая деталь остановки заставляет сменить точку обзора, чтобы увидеть боковую часть автобуса?",[
 ["Le panneau noir au centre de la paroi vitrée","Чёрная панель посередине стеклянной стенки"],
 ["Un tas de neige devant la roue de l’autobus","Куча снега перед колесом автобуса"],
 ["Un mur en brique derrière l’abri","Кирпичная стена за павильоном"],
 ["Une publicité posée sur le toit du véhicule","Реклама на крыше машины"]
],0,"Au centre, le panneau noir opaque interrompt la vue à travers la vitre de l’abri. Se déplacer pour retrouver un champ de vision avant de contourner le mobilier et de s’approcher du bord.","Чёрная непрозрачная панель посередине закрывает обзор через стекло павильона. Прежде чем обойти павильон и подойти к краю, сместитесь туда, где обзор лучше."),
q(3,"up0130-flocon","Je circule dans une voiture autorisée à desservir les lieux. Une fois la barrière ouverte, quelle allure le panneau en hauteur me demande-t-il d’adopter dans cette rue ?","Я еду на машине, которой разрешён местный въезд. Когда ограждение открыто, какую скорость предписывает табличка наверху?",[
 ["Rouler à 30 km/h en l’absence de piétons","Ехать со скоростью 30 км/ч, если нет пешеходов"],
 ["Rouler à l’allure du pas","Двигаться со скоростью пешехода"],
 ["Rouler à 20 km/h jusqu’au fond de la rue","Ехать со скоростью 20 км/ч до конца улицы"],
 ["Maintenir la vitesse autorisée dans la rue précédente","Сохранять скорость, разрешённую на предыдущей улице"]
],1,"La dernière ligne du panneau blanc sous le pictogramme indique « ROULEZ AU PAS ». L’autorisation d’accéder à la rue n’enlève pas cette consigne liée aux piétons.","Последняя строка белой таблички под знаком гласит «ROULEZ AU PAS» — двигайтесь со скоростью пешехода. Разрешение на въезд не отменяет это указание."),
q(3,"up0130-arret","En arrivant par la route au niveau de cet arrêt, où dois-je m’attendre en premier à ce qu’un voyageur quitte le bord pour traverser ?","Я подъезжаю к этой остановке. Где в первую очередь ожидать, что пассажир шагнёт с края на проезжую часть?",[
 ["Au droit du chemin qui remonte à gauche, loin du mobilier","Напротив поднимающейся дорожки слева, вдали от павильона"],
 ["Au pied du petit panneau dans l’herbe derrière le talus","У маленького знака в траве за насыпью"],
 ["Au débouché du passage peint juste devant l’abri","У выхода на размеченный переход прямо перед павильоном"],
 ["Uniquement une fois passé le dernier panneau à droite","Только за последним знаком справа"]
],2,"Les bandes blanches atteignent le bord de chaussée au pied de l’abri. En voiture, observer cette zone dès l’approche et adapter son allure si quelqu’un se prépare à traverser.","Белые полосы доходят до края дороги прямо у павильона. За рулём следите за этим местом заранее и снижайте скорость, если кто-то собирается переходить."),
q(3,"up0130-pontivy","En voiture, d’où peuvent arriver des piétons vers le passage, même en l’absence de porte donnant directement sur la rue ?","Откуда к переходу могут подойти пешеходы, даже если на улицу не выходит дверь?",[
 ["Depuis la bouche d’un tunnel à droite du mur","Из тоннеля справа от стены"],
 ["Depuis la voie de circulation, derrière un abribus","С полосы движения из-за остановочного павильона"],
 ["Depuis l’allée arborée entre les deux murs, derrière les potelets","Из аллеи между двумя стенами, за столбиками"],
 ["Depuis un escalier qui débouche entre les bandes blanches","С лестницы, выходящей прямо между белыми полосами"]
],2,"Les bandes sont dans l’alignement de l’allée, derrière trois potelets. En approchant, surveiller aussi l’intérieur du débouché, pas seulement la bande de trottoir au bord de la route.","Переход расположен напротив аллеи за тремя столбиками. При подъезде следите не только за тротуаром у дороги, но и за выходом из аллеи."),
q(3,"up0130-cosne","Je roule devant les commerces. Quel aménagement au premier plan indique une continuité possible à pied d’un bord de rue à l’autre ?","Я еду мимо магазинов. Какой элемент на переднем плане указывает на возможный пешеходный путь с одной стороны улицы на другую?",[
 ["Une bande pavée transversale, entre deux zones claires sur les trottoirs","Поперечная полоса брусчатки между двумя светлыми участками тротуара"],
 ["La ligne discontinue qui remonte au milieu de la chaussée","Прерывистая линия, идущая дальше по середине дороги"],
 ["Le droit du parasol qui occupe toute la rue","Место под зонтом, который перекрывает всю улицу"],
 ["Un pont surélevé au-dessus du panneau blanc","Возвышающийся мост над белым щитом"]
],0,"La bande pavée coupe la rue et rejoint les zones claires de part et d’autre. C’est un endroit à surveiller pour une traversée éventuelle ; la photo ne montre pas de zébra réglementaire.","Полоса брусчатки пересекает улицу и соединяет светлые участки по обе стороны. Здесь возможен переход людей, хотя на снимке не видно официальной разметки «зебра»."),
q(8,"up0130-cache","Quel élément visible sert à masquer le contenu du coffre, sans constituer à lui seul un arrimage ?","Какая видимая деталь скрывает содержимое багажника, но сама по себе не закрепляет груз?",[
 ["Les ceintures obliques le long des parois","Диагональные ремни вдоль стенок"],
 ["Les anneaux près des deux bords du plancher","Кольца у обоих краёв пола"],
 ["L’appuie-tête du milieu au-dessus du dossier","Средний подголовник над спинкой"],
 ["La pièce transversale munie d’une poignée, juste derrière la banquette","Поперечная деталь с ручкой сразу за задним рядом"]
],3,"La pièce large à poignée est un cache-bagages. Elle masque la vue ; on ne doit pas compter sur elle pour retenir un objet lourd lors d’un freinage.","Широкая деталь с ручкой — шторка багажника. Она скрывает содержимое, но на неё нельзя рассчитывать для удержания тяжёлого предмета при торможении."),
q(3,"up0130-lyon","À pied, quel défaut au sol doit me faire adapter mon pas en approchant de cette bande ?","Какой дефект покрытия заставляет смотреть под ноги при подходе к этой полосе?",[
 ["Des plaques soulevées et plissées par endroits","Местами вздувшиеся и смятые плиты"],
 ["Une marche droite et continue sur toute la largeur","Ровная сплошная ступень по всей ширине"],
 ["Une grille ouverte au milieu de la bande","Открытая решётка посередине полосы"],
 ["Une flaque qui recouvre entièrement les reliefs","Лужа, полностью покрывающая выступы"]
],0,"Plusieurs dalles à plots se soulèvent et laissent des replis. Outre leur rôle d’avertissement tactile, ces dalles déformées peuvent faire trébucher ; progresser avec précaution.","Несколько плит с выступами вздулись и образовали складки. Деформированные плиты не только служат тактильным предупреждением: о них можно споткнуться, поэтому проходите осторожно."),
q(3,"up0130-scooters","Je marche du côté de la prise de vue. Qu’est-ce qui réduit visiblement la place disponible devant la barrière métallique ?","Я иду со стороны съёмки. Что заметно сужает свободное пространство перед металлическим ограждением?",[
 ["Deux vélos posés à plat sur le sol","Два велосипеда, лежащих на покрытии"],
 ["Deux scooters, dont l’un porte une protection noire","Два мотороллера; на одном виден чёрный чехол"],
 ["Une voiture en travers de la barrière","Автомобиль поперёк ограждения"],
 ["Une rangée de bacs alignés sur toute la largeur","Ряд контейнеров по всей ширине"]
],1,"Les deux scooters dépassent devant la barrière et encadrent la personne visible. Ce mobilier et ces véhicules réduisent la marge pour passer, notamment avec une poussette ou un fauteuil.","Два мотороллера выступают перед ограждением по обе стороны от стоящего человека. Ограждение и машины сужают проход, особенно для детской или инвалидной коляски."),
q(8,"up0130-paires","Avant de fixer un siège auto compatible, combien d’anneaux d’ancrage bas l’image montre-t-elle pour la place ouverte au premier plan ?","Сколько нижних крепёжных петель видно на открытом переднем месте для установки совместимого детского кресла?",[
 ["Un, au milieu de la ceinture","Одна, посередине ремня"],
 ["Trois, entre les trois boucles rouges","Три, между тремя красными замками"],
 ["Deux, un à chaque extrémité de la barre noire","Две, по одной у каждого конца чёрной перекладины"],
 ["Aucun, les encadrés ne montrent que la garniture","Ни одной: во вставках показана только обивка"]
],2,"Les deux petits cadres bleus montrent deux anneaux fixés près de la jonction assise-dossier. Ils forment la paire d’ancrages bas ; les ancrages supplémentaires éventuels dépendent des notices du siège et du véhicule.","В двух маленьких синих рамках видны два кольца на стыке подушки и спинки. Это пара нижних креплений; дополнительные точки, если они нужны, указаны в инструкциях к креслу и автомобилю."),
];
