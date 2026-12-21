/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(2,"cr0430-portail-croix","Devant les deux ouvertures du tunnel, de quel côté la signalisation lumineuse montre-t-elle une interdiction de passage au moment de la photo ?","У какого из двух въездов в тоннель видимые световые сигналы запрещают проезд в момент съёмки?",[
 ["Sur l’ouverture de gauche seulement","Только у левого въезда"],
 ["Sur l’ouverture de droite seulement","Только у правого въезда"],
 ["De part et d’autre","У обоих въездов"],
 ["Sur aucune des deux ouvertures","Ни у одного въезда"]
],0,"Deux croix rouges lumineuses apparaissent au-dessus de l’ouverture de gauche. Ce sont les indications de fermeture visibles sur cette photo ; il faut suivre le jalonnement et les signaux de sa propre voie.","Два красных светящихся креста видны над левым въездом. На снимке именно они обозначают закрытие; нужно соблюдать знаки и сигналы своей полосы."),
q(2,"cr0430-neutralise-tunnel","Avant le portail, quel espace de gauche est neutralisé et ne doit pas servir de voie supplémentaire ?","Какой участок слева перед въездом закрыт для движения и не должен использоваться как дополнительная полоса?",[
 ["La bande en retrait derrière le garde-corps du pont","Полоса за ограждением моста"],
 ["L’espace à gauche formé par des hachures blanches et des balises","Участок слева с белой штриховкой и столбиками"],
 ["La voie à droite que le véhicule devant moi emprunte","Правая полоса, по которой едет машина впереди"],
 ["L’espace entre la limite droite de chaussée et son parapet seulement","Только пространство между правым краем проезжей части и парапетом"]
],1,"Les hachures et les petites balises matérialisent la surface à gauche de la voie suivie. L’espace hachuré n’est pas une voie de dépassement.","Штриховка и небольшие столбики обозначают участок слева от полосы движения. Заштрихованная часть не является полосой для обгона."),
q(0,"cr0430-deux-cotes-rappel","La route paraît libre. Sur quelle partie la signalisation interdit-elle de laisser ma voiture en stationnement ?","Дорога кажется свободной. На каком участке знак запрещает оставлять машину на стоянке?",[
 ["Sur le côté gauche, mais uniquement après le poteau","Слева и только за опорой знака"],
 ["Sur le côté droit seulement, avant et après le poteau","Только справа перед опорой и после неё"],
 ["Sur les deux côtés de la route, avant et après le poteau sur la section signalée","С обеих сторон дороги, до и после опоры на обозначенном участке"],
 ["À la hauteur du poteau seulement, sur un emplacement unique","Только непосредственно у знака, на одном месте"]
],2,"La plaque « Interdit des 2 côtés » précise les côtés de la route. Les deux pointes de la flèche verticale font du panneau un rappel : la prescription s’étend avant et après lui.","Табличка «Запрещено с обеих сторон» указывает стороны дороги. Двунаправленная вертикальная стрелка означает, что запрет действует и до знака, и после него."),
q(0,"cr0430-dates-et-masse","Il est midi le 23 du mois. Mon véhicule a un PTAC de 5,2 t, sans remorque. D’après ces deux panneaux, puis-je entrer dans la rue et me garer de ce côté ?","Сейчас полдень 23-го числа. Разрешённая максимальная масса машины без прицепа 5,2 т. Судя по двум знакам, можно ли въехать на улицу и припарковаться с этой стороны?",[
 ["L’entrée est interdite par le tonnage, mais le stationnement est autorisé à cette date","Въезд запрещён из-за массы, но стоянка в этот день разрешена"],
 ["L’entrée et le stationnement sont tous deux interdits pour cette situation","В данной ситуации запрещены и въезд, и стоянка"],
 ["Les deux panneaux autorisent l’entrée et le stationnement","Оба знака разрешают въезд и стоянку"],
 ["Le poids ne déclenche pas l’interdiction d’accès, mais le stationnement de ce côté est interdit ce jour-là","По массе запрет въезда не применяется, но стоянка с этой стороны в этот день запрещена"]
],3,"5,2 t est sous le seuil de 5,5 t. Le disque bleu à la diagonale rouge interdit le stationnement sur ce côté du 16 à la fin du mois ; le 23 est compris dans cette période.","5,2 т меньше предела 5,5 т. Синий круг с красной полосой запрещает стоянку с этой стороны с 16-го до конца месяца; 23-е входит в этот период."),
q(0,"cr0430-fin-voie-cycle-prio","Je viens de la partie verte à vélo. D’après les deux panneaux inférieurs, que se passe-t-il lorsque je rejoins la chaussée transversale ?","Я подъезжаю на велосипеде по зелёному участку. Что означают два нижних знака при выезде на пересекающую дорогу?",[
 ["La piste ou bande obligatoire prend fin et je dois céder le passage","Обязательная велосипедная полоса или дорожка заканчивается, и я должен уступить дорогу"],
 ["La piste cyclable continue et je bénéficie de la priorité","Велосипедная дорожка продолжается, и у меня преимущество"],
 ["Je dois toujours m’arrêter, même si la chaussée à rejoindre est libre","Нужно обязательно остановиться, даже если на пересекающей дороге никого нет"],
 ["Je ne peux plus circuler à vélo après le marquage, c’est un sens interdit aux cycles","Дальше разметки нельзя ехать на велосипеде: въезд велосипедистам запрещён"]
],0,"Le disque bleu au vélo barré termine l’aménagement obligatoire. Le triangle inversé et sa plaque m’imposent de céder le passage avant de rejoindre la circulation, pas de m’arrêter systématiquement.","Перечёркнутый синий круг с велосипедом означает конец обязательной дорожки. Перевёрнутый треугольник и табличка требуют уступить дорогу перед выездом, а не обязательно остановиться."),
q(0,"cr0430-portique-aeroport","Je cherche l’aéroport. Combien de voies le panneau lui attribue-t-il sur ce portique ?","Я еду в аэропорт. Сколько полос для этого направления указано на щите над дорогой?",[
 ["Deux voies indiquées par deux flèches sous le mot « Aéroport »","Две полосы, обозначенные двумя стрелками под словом «Aéroport»"],
 ["Une seule voie, sous le panneau « Beaumont »","Только одна полоса под указателем «Beaumont»"],
 ["Une seule voie, sous une flèche de sortie à gauche","Только одна полоса под стрелкой съезда налево"],
 ["Aucune voie : le pictogramme indique uniquement une direction après le portique suivant","Ни одной: символ показывает направление только после следующей рамки"]
],0,"Le panneau blanc « Aéroport » porte deux flèches verticales vers le bas qui désignent les voies sous lui. La flèche oblique de droite appartient à l’autre panneau.","На белом щите «Aéroport» две стрелки вниз указывают на полосы под ним. Наклонная стрелка справа относится к другому указателю."),
q(0,"cr0430-deux-voies-trois","Je suis déjà dans la voie la plus à droite. D’après le schéma, quel mouvement cette voie me réserve-t-elle ?","Я уже на крайней правой полосе. Какое движение предусмотрено для неё на схеме?",[
 ["Continuer tout droit ou tourner à gauche","Продолжить прямо или повернуть налево"],
 ["Tourner à droite seulement","Только повернуть направо"],
 ["Continuer tout droit seulement","Только продолжить прямо"],
 ["Tourner à gauche ou à droite depuis la même voie","Повернуть налево или направо с этой полосы"]
],1,"La flèche de droite est distincte du double mouvement à gauche du panneau et s’écarte seulement vers la droite. Pour aller tout droit, il faut la voie désignée à cet effet.","Правая стрелка отделена от сдвоенного указания слева и уходит только вправо. Для движения прямо нужна полоса, предназначенная для этого."),
q(0,"cr0430-tourne-et-cycles","Je dois tourner à droite avec ma voiture. Quel mouvement opposé faut-il anticiper sur la rue où je vais entrer ?","Мне нужно повернуть направо на автомобиле. Какое встречное движение следует учитывать на улице, куда я поворачиваю?",[
 ["Des voitures circulent normalement de la droite vers la gauche sur toutes les voies","Автомобили обычно могут ехать справа налево по всем полосам"],
 ["Des tramways arrivent de droite sur des rails","Справа по рельсам подъезжает трамвай"],
 ["Des vélos peuvent arriver de ma droite en roulant vers la gauche de l’image","Велосипедисты могут подъезжать справа и двигаться влево по кадру"],
 ["Aucun déplacement opposé n’est indiqué pour les cycles","Для велосипедистов встречное движение не указано"]
],2,"Sur le carré bleu, la flèche au vélo pointe vers la gauche tandis que la flèche générale pointe vers la droite. Avant de tourner, vérifiez l’arrivée possible de cycles depuis la droite.","На синем квадрате стрелка с велосипедом направлена влево, а общая стрелка вправо. Перед поворотом проверьте, не едут ли справа велосипедисты."),
q(2,"cr0430-rails-embranche","Quelle combinaison indique le schéma avant le prochain embranchement ?","Какое сочетание показывает схема перед ближайшим ответвлением?",[
 ["Un passage à niveau avec barrières sur la route tout droit","Железнодорожный переезд со шлагбаумом на дороге прямо"],
 ["Un pont mobile sur la branche de droite","Разводной мост на ответвлении справа"],
 ["Un passage à niveau sans barrières sur la branche de gauche","Железнодорожный переезд без шлагбаума на ответвлении слева"],
 ["Un passage à niveau sans barrières sur la branche de droite","Железнодорожный переезд без шлагбаума на ответвлении справа"]
],3,"Le triangle contenant une locomotive est placé sur la flèche latérale de droite du schéma. Ce pictogramme annonce un passage à niveau sans barrières, non un passage protégé par des lisses.","Треугольник с локомотивом находится на правой боковой стрелке. Этот символ предупреждает о переезде без шлагбаума, а не о переезде с заграждениями."),
];
