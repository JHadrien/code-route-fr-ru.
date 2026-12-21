/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up0630-mobdog","Une fois l’usager en fauteuil motorisé repéré, quel espace supplémentaire faut-il laisser libre dans cette scène ?","Какое дополнительное пространство нужно оставить свободным, заметив человека на моторизованном кресле?",[
 ["L’espace à sa droite, où le chien relié par la laisse est déjà sur la chaussée","Пространство справа от него, где собака на поводке уже находится на проезжей части"],
 ["Le pied du grand mur uniquement, sans lien avec sa trajectoire","Только пространство у стены, не связанное с его траекторией"],
 ["La partie au-dessus du fauteuil, car il transporte une échelle","Пространство над креслом, поскольку оно перевозит лестницу"],
 ["Le côté opposé de la rue, où le chien est encore derrière une barrière","Противоположную сторону улицы, где собака ещё за ограждением"]
],0,"La laisse rouge relie les deux à droite de l’appareil. Il faut prendre en compte toute la largeur du déplacement, sans s’engager entre la personne et l’animal.","Красный поводок соединяет собаку с человеком справа от устройства. Нужно учитывать всю ширину их траектории и не пытаться проехать между человеком и собакой."),
q(3,"up0630-cheval","Sur cette vue, quel indice montre que le cavalier ne suit pas simplement le bord de la route devant moi ?","Какая деталь на фото показывает, что всадник не просто едет вдоль края дороги передо мной?",[
 ["Le cheval se déplace dans l’herbe derrière la maison","Лошадь движется по траве за домом"],
 ["Le cheval est vu presque de face et ses pieds sont sur la chaussée transversale","Лошадь видна почти спереди, а её копыта находятся на поперечной дороге"],
 ["Le cavalier est immobile derrière la glissière au fond à droite","Всадник неподвижен за ограждением справа вдалеке"],
 ["Le cheval est déjà entièrement passé et se trouve hors de la chaussée","Лошадь уже полностью пересекла дорогу и находится вне её"]
],1,"Le cheval est orienté vers le point de vue alors que la chaussée qu’il franchit s’étend de gauche à droite. Il faut attendre qu’il ait terminé de traverser et éviter de le surprendre.","Лошадь направлена к точке съёмки, а дорога, которую она пересекает, идёт слева направо. Дождитесь окончания перехода и не пугайте животное."),
q(3,"up0630-moutons","Le premier animal est au bord de la chaussée. Quel détail de la vue indique que je ne dois pas seulement anticiper son déplacement à lui ?","Первое животное находится у края дороги. Какая деталь на снимке показывает, что нужно учитывать движение и других животных?",[
 ["Il y a plusieurs moutons dispersés sur le talus sans clôture visible entre eux et le bord","На склоне видны несколько овец, и между ними и краем дороги не видно ограды"],
 ["Tous les autres animaux sont dans une remorque fermée","Все остальные животные находятся в закрытом прицепе"],
 ["Derrière le premier animal se trouve une chaussée sans accotement ni végétation","За первым животным видна дорога без обочины и растительности"],
 ["Le talus est fermé sur toute sa largeur par un mur de pierre continu","Весь склон закрыт сплошной каменной стеной"]
],0,"D’autres moutons sont visibles à différentes hauteurs dans l’herbe, sans séparation nette avec le revêtement. Ils peuvent rejoindre le bord : adapter l’allure et rester prêt à s’arrêter.","Другие овцы видны в траве на разных уровнях склона, без заметного ограждения у покрытия. Они могут выйти к краю: снизьте скорость и будьте готовы остановиться."),
q(3,"up0630-troupeau","Pourquoi le passage juste devant le troupeau n’est-il pas libre même si je ne vois aucun mouton à cet endroit précis ?","Почему путь прямо перед стадом нельзя считать свободным, даже если в этом месте нет овец?",[
 ["Une voiture est immobilisée à cheval sur le bas-côté","Автомобиль остановился поперёк обочины"],
 ["Des potelets fixes se trouvent entre le troupeau et le mur","Между стадом и стеной стоят неподвижные столбики"],
 ["Deux chiens se déplacent plus près de l’objectif, sur ce même espace","Две собаки движутся ближе к камере в том же пространстве"],
 ["Une clôture mobile ferme le passage au premier plan","Переносное ограждение закрывает проход на переднем плане"]
],2,"Les chiens noirs et blancs sont au premier plan, en dehors du groupe de moutons. Ne pas s’insérer entre les animaux, et attendre de retrouver un espace clairement libre.","Чёрно-белые собаки на переднем плане находятся вне группы овец. Не проезжайте между животными и ждите, пока путь станет явно свободным."),
q(3,"up0630-refuge","Depuis l’espace engazonné photographié, que montre la disposition des routes à gauche et à droite à propos du franchissement complet ?","Что расположение дорог слева и справа от показанного участка с травой говорит о полном переходе?",[
 ["Il n’y a qu’une chaussée : le revêtement de droite appartient à la même voie","Есть только одна проезжая часть: покрытие справа относится к той же полосе"],
 ["Il y a deux chaussées séparées ; depuis le milieu, il reste encore un flux à vérifier","Две проезжие части разделены; с середины нужно ещё проверить другой поток"],
 ["Les deux chaussées sont fermées par les clôtures en bois","Обе дороги перекрыты деревянными ограждениями"],
 ["Un pont permet de passer au-dessus de tout le trafic sans le voir","Можно перейти над всем движением по мосту"]
],1,"Les glissières et le terre-plein engazonné séparent deux chaussées où des véhicules sont visibles. Atteindre le terre-plein n’équivaut pas à avoir franchi les deux flux.","Ограждения и газон разделяют две проезжие части, на которых видны машины. При переходе достижение разделительной полосы не означает, что пройдены оба потока."),
q(3,"up0630-bovins","Qu’indique la position des animaux les plus proches sur la disponibilité d’un passage immédiat ?","Что расположение ближайших животных говорит о возможности проехать прямо сейчас?",[
 ["Les animaux sont tous sur un talus, loin du revêtement","Все животные стоят на склоне вдали от дороги"],
 ["Un corridor à droite de chacune des vaches est clairement libre","Справа от каждой коровы хорошо виден свободный проезд"],
 ["Les animaux se trouvent de part et d’autre d’une clôture et ne peuvent pas se rejoindre","Животные разделены оградой и не могут соединиться"],
 ["Des animaux se suivent latéralement sur la chaussée ; il n’y a pas de trou clairement libre","Животные идут друг за другом поперёк дороги; свободного проезда явно не видно"]
],3,"Les bovins sont de profil et leurs silhouettes occupent plusieurs zones à travers la chaussée. Attendre la fin du déplacement du groupe au lieu d’essayer de passer entre deux animaux.","Коровы видны сбоку и занимают несколько участков поперёк дороги. Дождитесь, пока пройдёт вся группа, и не пытайтесь проехать между животными."),
q(8,"up0630-marquage","Quels éléments de signalisation passive distingue-t-on sur le véhicule orange, sans pouvoir en déduire qu’il intervient à cet instant ?","Какие пассивные обозначения видны на оранжевой машине, не доказывая, что сейчас она выполняет экстренные работы?",[
 ["Des bandes rouges et blanches sur le capot et les côtés","Красно-белые полосы на капоте и по бокам"],
 ["Des feux bleus allumés à l’intérieur derrière chaque vitre","Включённые синие огни за каждым стеклом"],
 ["Une flèche lumineuse verte orientée vers la droite","Светящаяся зелёная стрелка вправо"],
 ["Des panneaux de limitation fixés sur la lunette arrière","Знаки ограничения скорости на заднем стекле"]
],0,"Les chevrons rouges et blancs contrastent sur plusieurs parties de la carrosserie. Ils aident à repérer le véhicule ; ils ne renseignent pas à eux seuls sur le fonctionnement de ses signaux lumineux.","Красно-белые полосы выделяются на нескольких частях кузова. Они помогают заметить машину, но сами по себе не показывают, включены ли её сигнальные огни."),
q(3,"up0630-signalcheval","Sur cette traversée aménagée au Royaume-Uni, que représente précisément la silhouette verte allumée ?","Что именно изображено на горящем зелёном сигнале этого перехода в Великобритании?",[
 ["Un piéton qui pousse un fauteuil","Пешеход, толкающий кресло"],
 ["Un vélo avec une remorque basse","Велосипед с низким прицепом"],
 ["Un véhicule de service vu de face","Служебная машина спереди"],
 ["Un cavalier sur son cheval","Всадник на лошади"]
],3,"La silhouette lumineuse montre un cheval et son cavalier. Ici, c’est un signal destiné à cette traversée, et non le feu destiné aux automobilistes ; ne pas transposer ce modèle de feu étranger au code français.","Светящийся силуэт изображает лошадь со всадником. Здесь сигнал относится к этому переходу, а не к автомобилям; не переносите такой иностранный сигнал в правила Франции."),
q(8,"up0630-module","Quelle pièce du véhicule en coupe est explicitement identifiée comme faisant partie du système d’airbag ?","Какая деталь на разрезе автомобиля прямо обозначена как часть системы подушки безопасности?",[
 ["Le boîtier blanc marqué « SRS AIRBAG » au-dessus de la traverse jaune","Белый блок с надписью «SRS AIRBAG» над жёлтой перекладиной"],
 ["La grille de ventilation noire au premier plan gauche","Чёрная вентиляционная решётка слева на переднем плане"],
 ["Le faisceau de fils noir qui longe la traverse par-dessous","Чёрный жгут проводов под перекладиной"],
 ["La pièce à ailettes grises à droite, sans cette inscription visible","Серая ребристая деталь справа без такой надписи"]
],0,"L’inscription se lit sur le boîtier blanc, dans une zone normalement masquée par la finition. Le système est un équipement de sécurité : son état ne se déduit pas de l’apparence de ce boîtier.","Надпись читается на белом блоке, обычно скрытом отделкой. Это элемент системы безопасности; по внешнему виду блока нельзя судить о её исправности."),
];
