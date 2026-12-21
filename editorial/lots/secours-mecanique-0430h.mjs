/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0430-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5801','Dans cet exercice, quelle pièce est appliquée sur le bas du visage du mannequin ?','Какая деталь в этом упражнении находится на нижней части лица манекена?',[
 ['Une compresse opaque tenue à plat','Непрозрачная салфетка, которую держат расправленной'],
 ['Une coque transparente avec un raccord qui dépasse','Прозрачная маска с выступающим клапаном'],
 ['Une électrode plate collée sur la joue','Плоский электрод, приклеенный к щеке'],
 ['Un bandeau textile passé autour des yeux','Тканевая повязка вокруг глаз']
],1,'La pièce transparente est un masque de poche pour l’exercice de ventilation ; on distingue son raccord au-dessus du visage. Une protection manquante ne doit pas retarder l’alerte et les compressions.','Прозрачная деталь — карманная маска для отработки искусственного дыхания. Над лицом виден её клапан. Отсутствие такой защиты не должно задерживать вызов помощи и компрессии.'),
q(5,'5804','Quel matériel le formateur manipule-t-il sur le support cylindrique pendant la formation ?','Какой материал инструктор использует на цилиндрической модели во время обучения?',[
 ['Une bande de tissu clair que l’on voit aussi déployée sur la table','Светлая тканевая лента, которая также видна развёрнутой на столе'],
 ['Un filet noir qui recouvre tout le support','Чёрная сетка, закрывающая всю модель'],
 ['Deux électrodes avec des fils électriques','Два электрода с проводами'],
 ['Une attelle métallique longue déjà fixée sous le support','Длинная металлическая шина, уже закреплённая снизу']
],0,'Les mains tiennent une bande claire qui passe autour de la forme pédagogique ; un autre morceau est déroulé sur la table. Le montage visible est celui d’un exercice.','Инструктор держит светлую ленту, проходящую вокруг учебной модели; ещё один кусок развёрнут на столе. На фото показано именно обучение.'),
q(5,'5807','Comment distingue-t-on les consignes écrites de l’appareil qui commande le matériel d’exercice ?','По каким деталям можно отличить письменную инструкцию от пульта учебного оборудования?',[
 ['Tout est indiqué sur le manomètre d’un extincteur au premier plan','Всё указано на манометре огнетушителя на переднем плане'],
 ['Il n’y a qu’une feuille : aucun appareil de commande n’est visible','Видна только бумага, пульта нет'],
 ['Les consignes sont sur une fiche séparée ; le boîtier orange comporte un écran et des commandes','Инструкция находится на отдельной карточке, а у оранжевого блока есть экран и кнопки'],
 ['Le bouton de commande est imprimé sur la fiche et n’est pas relié à un appareil','Кнопка напечатана на карточке и не относится к прибору']
],2,'On voit une fiche dans une main et un boîtier orange à écran dans l’autre : c’est une installation de formation encadrée, distincte d’une intervention spontanée sur un feu.','В одной руке карточка, в другой — оранжевый блок с экраном. Это учебная установка под контролем инструктора, а не самостоятельные действия при пожаре.'),
q(5,'5808','Quel indice indique que la lueur au sol appartient à un dispositif de simulation ?','Какая деталь показывает, что свет у пола исходит от учебного имитатора?',[
 ['La lueur apparaît au milieu du capot ouvert d’un véhicule','Свет виден посреди открытого капота автомобиля'],
 ['Elle est contenue dans le panneau rectangulaire rouge posé devant les chaises','Свет находится внутри прямоугольного красного экрана перед стульями'],
 ['Elle éclaire uniquement une signalisation murale avec une flèche','Свет освещает только настенный знак со стрелкой'],
 ['Elle provient d’un triangle réfléchissant placé à l’extérieur','Свет исходит от светоотражающего треугольника, установленного снаружи']
],1,'La lueur reste dans le cadre du panneau d’exercice. Elle n’indique pas ici la présence d’un foyer sur la chaussée ou dans un véhicule.','Свечение находится в рамке учебного экрана. Оно не означает, что горит автомобиль или что на дороге есть очаг пожара.'),
q(5,'5811','Où s’appuient les mains pendant cet instant de la démonstration ?','Куда опираются руки в этот момент демонстрации?',[
 ['Sur la tête du mannequin, des deux côtés','По обе стороны головы манекена'],
 ['Sous les épaules, comme pour le soulever','Под плечи, как при подъёме'],
 ['Sur le rebord du tapis en dehors du mannequin','На край коврика вне манекена'],
 ['L’une sur l’autre, au milieu de la poitrine du mannequin','Одна на другую в средней части грудной клетки манекена']
],3,'Le participant a les mains superposées sur la poitrine du mannequin posé au sol. Une photographie fixe ne permet pas de vérifier la cadence des compressions.','Участник положил одну руку на другую на грудной клетке манекена, лежащего на полу. По неподвижному снимку нельзя определить частоту компрессий.'),
q(5,'5812','Dans cette formation au transport, quelle sangle est placée le plus près des chaussures ?','Какой ремень расположен ближе всего к обуви в этом упражнении по транспортировке?',[
 ['La sangle jaune','Жёлтый ремень'],
 ['La sangle orange','Оранжевый ремень'],
 ['La sangle verte','Зелёный ремень'],
 ['La sangle grise','Серый ремень']
],0,'La sangle jaune passe autour du bas des jambes, juste au-dessus des chaussures. Il faut relever sa position sur cette photo : les couleurs ne sont pas un code universel de fixation.','Жёлтый ремень проходит вокруг нижней части ног, чуть выше обуви. Это расположение видно на фото: цвета не являются универсальным обозначением мест крепления.'),
q(5,'5815','Dans cet exercice, où se trouve la source des flammes visibles ?','Где находится источник видимого пламени во время этого упражнения?',[
 ['Sous la roue du camion rouge, à gauche','Под колесом красного грузовика слева'],
 ['Dans le jet blanc qui sort du flexible','В белой струе из шланга'],
 ['Dans le bac métallique au sol à droite','В металлической ёмкости на земле справа'],
 ['À l’intérieur du bâtiment ouvert derrière la personne','Внутри открытого здания за участницей']
],2,'On distingue les flammes au-dessus du bac, à droite. Le jet blanc vient de l’extincteur. Cette scène est un exercice encadré : elle ne demande pas de s’approcher d’un véhicule en feu.','Справа над металлической ёмкостью видны языки пламени, а белая струя выходит из огнетушителя. Это организованное упражнение, а не указание приближаться к горящему автомобилю.')
];
