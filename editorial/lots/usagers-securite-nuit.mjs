/* Lot éditorial FR/RU sans réemploi d’original. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(8,"upn-lap","Quel geste agirait sur la pièce qui maintient les deux parties de la sangle réunies sur cette photo ?","Какое действие подействует на деталь, которая на снимке соединяет две части ремня?",[
 ["Tirer sur la sangle de gauche sans toucher la boucle","Потянуть за левую часть ремня, не трогая замок"],
 ["Appuyer sur le bouton rouge situé à droite de la languette insérée","Нажать на красную кнопку справа от вставленного язычка"],
 ["Repousser l’anneau en haut du dossier","Отодвинуть кольцо в верхней части спинки"],
 ["Actionner la commande sous l’assise du siège","Нажать на рычаг под подушкой сиденья"]
],1,"La languette métallique est insérée dans le boîtier de droite, à côté du bouton rouge. Véhicule arrêté en sécurité, ce bouton ouvre la boucle.","Металлический язычок вставлен в правый корпус возле красной кнопки. Когда автомобиль безопасно остановлен, этой кнопкой расстёгивают ремень."),
q(8,"upn-gurt","Sur cette démonstration, à quel élément le coussin allongé est-il directement relié ?","К какой детали в этой демонстрации непосредственно крепится продолговатая подушка?",[
 ["Au brin diagonal de la ceinture","К диагональной лямке ремня"],
 ["À la face avant du dossier","К передней поверхности спинки сиденья"],
 ["Au volant devant le siège","К рулю перед сиденьем"],
 ["À la garniture au-dessus de la vitre","К обивке над боковым стеклом"]
],0,"L’enveloppe jaune prolonge le brin diagonal tendu entre le montant de droite et le bas du siège. Le dispositif est intégré à la ceinture et ne dispense pas de la boucler.","Жёлтая подушка расположена вдоль диагональной лямки между правой опорой и нижней частью сиденья. Она встроена в ремень и не отменяет необходимости пристёгиваться."),
q(8,"upn-curtain","D’après le déploiement visible ici, de quel côté de la tête ce dispositif interpose-t-il une protection ?","С какой стороны от головы это устройство создаёт защитный слой, судя по снимку?",[
 ["Uniquement devant les genoux","Только перед коленями"],
 ["Entre l’arrière du crâne et l’appuie-tête","Между затылком и подголовником"],
 ["Du côté des vitres latérales, derrière la ligne des appuie-tête","Со стороны боковых стёкол, за линией подголовников"],
 ["Face au passager, au-dessus du tableau de bord","Перед пассажиром, над передней панелью"]
],2,"La grande enveloppe blanche descend du bord du toit devant les vitres latérales. Ce rideau remplit un rôle différent de l’airbag frontal.","Большая белая подушка опускается от края крыши перед боковыми стёклами. Эта шторка выполняет другую задачу, чем фронтальная подушка."),
q(8,"upn-coque","Avant d’installer le dispositif photographié dans la voiture, quelle pièce rigide dois-je positionner conformément à sa notice ?","Какую жёсткую деталь показанного устройства перед установкой в автомобиле нужно выставить по инструкции?",[
 ["Une patte d’attelage fixée sous la coque","Кронштейн сцепного устройства под корпусом"],
 ["Un dossier inclinable à l’aide d’une manivelle métallique","Спинку, наклон которой регулируется металлической рукояткой"],
 ["Un pied télescopique déjà visible sous l’assise","Телескопическую ножку, видимую под сиденьем"],
 ["L’arceau de transport qui passe au-dessus de la coque","Ручку-дугу для переноски над корпусом"]
],3,"L’arceau noir enjambe toute la coque. La position dans laquelle il doit rester en voiture dépend de la notice du siège ; elle ne se déduit pas de cette photo prise hors de la voiture.","Чёрная дуга проходит над всем корпусом. Её положение в автомобиле задаёт инструкция к креслу; по снимку вне машины это положение определить нельзя."),
q(8,"upn-harnais","Le siège est vide. En regardant les pièces visibles, à quoi faut-il attacher l’enfant quand on utilise ce dispositif conformément à sa notice ?","Кресло пустое. Каким видимым устройством нужно пристегнуть ребёнка при использовании этого кресла по инструкции?",[
 ["À une sangle de transport qui passe au-dessus du siège","Ремнём для переноски, проходящим над креслом"],
 ["Aux sangles du harnais intégré avec leurs deux brins d’épaule et la boucle centrale","Встроенными ремнями с двумя плечевыми лямками и центральной застёжкой"],
 ["À la ceinture du véhicule seule, passée devant le siège sans utiliser les sangles visibles","Только автомобильным ремнём перед креслом, без видимых лямок"],
 ["À un seul brin latéral, sans employer la boucle noire","Одной боковой лямкой, не используя чёрную застёжку"]
],1,"Les deux sangles grises avec protections d’épaule convergent vers une boucle sur l’assise : le siège dispose de son propre harnais. La fixation du siège au véhicule est un contrôle distinct.","Две серые лямки с мягкими накладками сходятся к застёжке на сиденье: у кресла собственные ремни. Крепление самого кресла к автомобилю проверяется отдельно."),
// Ceinture : distinguer segment diagonal et segment bas. https://www.nhtsa.gov/vehicle-safety/seat-belts
q(8,"upn-teddy","On se sert de cette photo comme d’un exercice d’observation, pas comme d’un modèle d’installation. Quelle zone faut-il examiner pour vérifier que le brin supérieur ne remonte pas sur le cou ?","Это фото — упражнение на наблюдательность, а не пример правильной установки. Где проверить, не поднимается ли верхняя лямка к шее?",[
 ["Sur le tissu rouge derrière la tête de la peluche","На красной обивке за головой игрушки"],
 ["Sous les deux pattes de la peluche","Под обеими лапами игрушки"],
 ["Au-dessus de la zone grise visible dans l’habitacle à gauche","Над серой областью салона слева"],
 ["Là où la sangle noire passe juste sous le masque de la peluche","Там, где чёрная лямка проходит прямо под маской игрушки"]
],3,"Le brin supérieur se voit près du masque, au niveau du cou de la peluche. Pour un enfant, le brin diagonal doit passer sur l’épaule et la poitrine, pas sur le cou ; la photo ne montre pas une installation à reproduire.","Верхняя лямка видна возле маски, в районе шеи игрушки. У ребёнка диагональная лямка должна идти по плечу и груди, а не по шее. Повторять установку со снимка не нужно."),
q(8,"upn-adulte","Les deux parties de la sangle sont visibles pendant ce geste. Où passe celle qui ne monte pas vers l’épaule ?","Во время этого действия видны две части ремня. Где проходит та, которая не поднимается к плечу?",[
 ["Sur le bord du dossier derrière le bras","По краю спинки за рукой"],
 ["En travers du haut de la poitrine","Поперёк верхней части груди"],
 ["En bas, au niveau du bassin et au-dessus des cuisses","Внизу, на уровне таза над бёдрами"],
 ["Sous l’assise, contre le plancher","Под сиденьем у пола"]
],2,"Le brin inférieur arrive à la languette en passant près de la hanche. Le brin diagonal monte vers l’épaule ; ce sont deux trajets différents.","Нижняя лямка проходит у бедра и подходит к язычку ремня. Диагональная лямка идёт вверх к плечу: у них разные траектории."),
q(3,"upn-annemasse","Je veux rejoindre l’accès en pente sur le côté droit. De quelle zone faut-il vérifier l’absence d’usager avant même de monter sur l’accès ?","Я хочу въехать на поднимающийся въезд справа. За какой зоной нужно проследить ещё до заезда на подъём?",[
 ["De la zone hachurée près du terre-plein à gauche","За заштрихованной зоной у островка слева"],
 ["De l’espace entre les tirets blancs et le trottoir, dans le prolongement du rectangle vert","За пространством между белыми штрихами и тротуаром, по направлению от зелёного прямоугольника"],
 ["De l’autre chaussée, à gauche du terre-plein planté","За встречной проезжей частью слева от озеленённого островка"],
 ["Uniquement du sommet de l’accès près de la poubelle","Только за верхней частью въезда у контейнера"]
],1,"Le pictogramme vert de vélo marque la bande à droite des tirets. Pour atteindre l’accès depuis la chaussée, on doit d’abord franchir cette trajectoire : vérifier notamment derrière à droite.","Зелёный символ велосипеда обозначает полосу справа от штрихов. Чтобы попасть на въезд с дороги, сначала придётся пересечь эту траекторию: проверьте, в частности, пространство сзади справа."),
q(3,"upn-balisage","Je suis à vélo, au niveau de la flèche au sol. Quel obstacle visible m’oblige à chercher la suite du cheminement au lieu de poursuivre tout droit ?","Я еду на велосипеде и нахожусь у стрелки на покрытии. Какое видимое препятствие заставляет искать продолжение пути, а не ехать прямо?",[
 ["Un feu rouge placé exactement sur la piste","Красный светофор, установленный прямо на дорожке"],
 ["Un poteau d’éclairage planté dans l’axe de la flèche","Фонарный столб прямо по оси стрелки"],
 ["Une barrière de chantier posée en travers de la partie asphaltée de droite","Строительное ограждение поперёк асфальтированной дорожки справа"],
 ["Un véhicule arrêté sur le trottoir pavé","Машина, остановившаяся на мощёном тротуаре"]
],2,"La barrière rouge et blanche ferme la trajectoire donnée par la flèche au sol. Chercher le jalonnement temporaire sans se rabattre brusquement sur les voitures ni supposer que le trottoir est la déviation.","Бело-красное ограждение перекрывает путь по стрелке. Ищите временные указатели объезда, не выезжая резко к автомобилям и не считая тротуар объездом по умолчанию."),
];
