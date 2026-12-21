/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm03-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5503','Dans cette formation à la désobstruction, où se trouvent les mains de la personne qui tient le mannequin ?','Где находятся руки участницы, которая держит манекен во время обучения помощи при удушье?',[
 ['Sur le dos, entre les omoplates','На спине между лопатками'],
 ['Au bas de l’avant du torse, sous la cage thoracique','Спереди в нижней части туловища, под грудной клеткой'],
 ['Sur les côtés de la tête','По бокам головы'],
 ['Aux extrémités des épaules','На краях плеч']
],1,'La participante est derrière le mannequin et ses mains se rejoignent devant, sous la cage thoracique. Cette image sert à reconnaître le geste d’exercice, non à diagnostiquer une obstruction réelle.','Участница стоит позади манекена и соединяет руки спереди под грудной клеткой. Кадр показывает учебный приём и не предназначен для диагностики реального удушья.'),
q(5,'5504','Dans cet exercice, quelle particularité de la voiture permet à l’équipe de tenir le matériel orange par-dessus l’habitacle ?','Какая особенность автомобиля позволяет спасателям в учебной ситуации удерживать оранжевое оборудование над салоном?',[
 ['Le toit a été retiré, laissant le haut de l’habitacle ouvert','Крышу сняли, и верх салона открыт'],
 ['Le coffre est ouvert, mais le toit couvre encore les sièges','Багажник открыт, но крыша по-прежнему закрывает сиденья'],
 ['Seul le capot moteur est ouvert','Открыт только капот'],
 ['Le matériel passe sous la voiture entre les roues','Оборудование проходит под машиной между колёсами']
],0,'On voit les sièges et l’intérieur depuis le haut : le toit est retiré par les professionnels pendant l’exercice. La planche orange n’est pas introduite par le coffre.','Сверху видны сиденья и внутренняя часть салона: в ходе упражнения специалисты сняли крышу. Оранжевую доску не заводят через багажник.'),
q(7,'5505','Quel équipement est réellement en place sur la roue visible ?','Какое устройство действительно установлено на видимом колесе?',[
 ['Des chaînes métalliques à maillons qui traversent la bande de roulement','Металлические цепи со звеньями, проходящими через протектор'],
 ['Un pneu à crampons dont chaque pointe dépasse du caoutchouc','Шипованная шина с отдельными шипами, выступающими из резины'],
 ['Un dispositif textile enveloppant la roue, avec des sangles visibles','Тканевое устройство, охватывающее колесо, с видимыми лентами'],
 ['Un enjoliveur rigide sans pièce qui recouvre le pneu','Жёсткий колпак без деталей, закрывающих шину']
],2,'On distingue un tissu sur le pourtour et des sangles sur l’extérieur : c’est un dispositif antidérapant textile, distinct des maillons métalliques. La photo ne confirme pas l’équipement des autres roues.','По краю видна ткань, снаружи — ленты. Это текстильное противоскользящее устройство, а не металлическая цепь. По фото нельзя проверить остальные колёса.'),
q(7,'5501','Que puis-je observer sans supposer que la batterie se charge correctement ?','Что можно увидеть, не делая вывода о том, что аккумулятор правильно заряжается?',[
 ['Une prise de recharge branchée au pare-chocs','Разъём зарядки подключён к бамперу'],
 ['Un écran de charge affiche 100 %','Экран зарядки показывает 100 %'],
 ['Les deux bornes sont entièrement recouvertes par un boîtier opaque','Оба вывода полностью закрыты непрозрачным кожухом'],
 ['Une main tient un fil au-dessus de la batterie, sans mesure lisible dans le cadre','Рука держит провод над аккумулятором, но в кадре нет читаемых показаний']
],3,'Le fil et la main sont visibles sous le capot, pas une mesure de tension ou d’intensité. L’image ne permet pas de confirmer une charge et n’est pas un guide de branchement.','Под капотом видны провод и рука, но не показания напряжения или тока. Снимок не подтверждает зарядку и не служит инструкцией по подключению.'),
q(5,'5509','Si je cherche les fournitures de premiers secours dans cette pièce, quel rangement le marquage désigne-t-il ?','Если в этой комнате нужны средства первой помощи, на какое место указывает знак?',[
 ['Le coffret vert fixé en hauteur à gauche','Зелёный шкафчик, прикреплённый высоко слева'],
 ['La boîte jaune posée sur le meuble à droite','Жёлтая коробка на столике справа'],
 ['Le bocal à couvercle vert sur le meuble','Банка с зелёной крышкой на столике'],
 ['Le placard hors du cadre, sans indication visible','Шкаф за пределами кадра без видимого знака']
],0,'La croix blanche et la mention de premiers secours figurent sur le coffret fixé au mur. La couleur verte du bocal ne signale pas une trousse.','Белый крест и надпись о первой помощи находятся на настенном шкафчике. Зелёная крышка банки не обозначает аптечку.'),
q(7,'5511','Dans ce gros plan du frein, quel contraste observe-t-on sans pouvoir en déduire une mesure d’usure ?','Какой контраст виден на крупном плане тормоза, хотя измерить износ по нему нельзя?',[
 ['Les bords du disque présentent deux zones brunâtres qui encadrent une piste plus sombre','Бурые полосы по краям диска обрамляют более тёмную рабочую дорожку'],
 ['La moitié droite du disque manque complètement','Правая половина диска полностью отсутствует'],
 ['La pluie ruisselle entre la plaquette et le disque','Дождевая вода течёт между колодкой и диском'],
 ['Toute la piste du disque est uniformément orange vif','Вся рабочая дорожка диска равномерно ярко-оранжевая']
],0,'La piste annulaire visible entre deux bords brunâtres n’a pas le même aspect que les bords. Une image ne donne pas l’épaisseur des pièces et ne permet pas de décider de leur état de service à elle seule.','Видимая кольцевая дорожка между двумя бурыми краями отличается от них по виду. По снимку нельзя измерить толщину деталей или решить, пригодны ли они к эксплуатации.'),
q(7,'5502','Sur cette voiture ancienne, où se situe le bouchon métallique visible du radiateur ?','Где у этого старого автомобиля видна металлическая крышка радиатора?',[
 ['Derrière la roue avant, au niveau du pneu','За передним колесом на уровне шины'],
 ['À droite de la plaque, dans le pare-chocs','Справа от номера в бампере'],
 ['Au centre, au-dessus de la face avant portant le logo','По центру над передней частью с эмблемой'],
 ['Sous le logo, tout en bas de l’encadrement','Под эмблемой в самом низу рамки']
],2,'Le bouchon métallique dépasse au-dessus du logo, au centre de la partie supérieure. Ce montage ancien n’indique pas où se trouve le bouchon de refroidissement sur une voiture moderne.','Металлическая крышка выступает над эмблемой посередине верхней части. Такое расположение на старой машине не подсказывает, где находится крышка системы охлаждения на современных автомобилях.')
];
