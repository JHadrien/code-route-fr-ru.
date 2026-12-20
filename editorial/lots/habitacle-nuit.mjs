const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'hn-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'degivrage','Quel dispositif intégré au vitrage permet ici de dégager la vue vers l’arrière ?','Какое встроенное в стекло устройство помогает здесь восстановить обзор сзади?',[
 ['Des repères d’installation pour changer le balai arrière','Метки для установки новой задней щётки'],
 ['Des filaments électriques qui réchauffent le verre','Электрические нити, нагревающие стекло'],
 ['Des témoins de niveau de liquide de lave-glace','Индикаторы уровня жидкости омывателя'],
 ['Des bandes qui modifient la teinte selon la luminosité','Полосы, меняющие оттенок стекла в зависимости от освещения']
],1,'Une série de fins conducteurs parallèles est intégrée à la lunette arrière. Ils servent au dégivrage électrique ; ils ne changent pas la teinte de la vitre.','На заднем стекле видны тонкие параллельные проводники. Они служат для электрообогрева, а не для изменения оттенка стекла.'),
q(6,'frein-levier','Dans cet habitacle, où se trouve le contacteur dans lequel insérer la clé ?','Где в этом салоне находится замок зажигания, в который вставляют ключ?',[
 ['Près du levier, dans le cylindre de la console au premier plan','Рядом с рычагом, в цилиндре на консоли на переднем плане'],
 ['Dans le petit bouton à l’extrémité du levier gainé','В маленькой кнопке на конце рычага с обивкой'],
 ['Dans le groupe de quatre touches à gauche','В блоке из четырёх клавиш слева'],
 ['Aucun contacteur à clé n’est visible dans le cadre','В кадре не видно замка под ключ']
],0,'La fente est dans le cylindre portant les repères LOCK, OFF et ON. La photo montre son emplacement dans la console, sans supposer que toutes les voitures ont la même disposition.','Прорезь находится в цилиндре с отметками LOCK, OFF и ON. На фото замок расположен на консоли, но в других автомобилях расположение может отличаться.'),
q(6,'glove','À l’arrêt dans cette voiture, quelle pièce est la poignée du compartiment sous la radio ?','Машина стоит. Какая деталь служит ручкой отделения под радиоприёмником?',[
 ['Le petit bouton rond fixé à la partie grise en dessous','Маленькая круглая ручка на серой панели снизу'],
 ['Le bouton argenté coupé par le bord gauche du cadre','Серебристая ручка, частично видимая слева'],
 ['La rangée de touches étroites sous le cadran de la radio','Ряд узких кнопок под шкалой радио'],
 ['La petite pièce chromée sous l’horloge, à droite','Маленькая хромированная деталь под часами справа']
],0,'Le bouton rond appartient au grand couvercle gris. Les boutons voisins sont sur la bande des instruments, pas sur le couvercle. Je referme le rangement avant de repartir.','Круглая ручка находится на большой серой крышке. Соседние кнопки расположены на полосе приборов, а не на крышке. Перед выездом отделение нужно закрыть.'),
q(6,'miroir-sale','Au tour de la voiture avant de partir, quelle partie visible du rétroviseur faut-il notamment nettoyer pour préserver la visibilité du signal extérieur ?','Какую видимую часть зеркала нужно очистить при осмотре перед выездом, чтобы сигнал был хорошо заметен снаружи?',[
 ['La vitre réfléchissante, visible au premier plan','Зеркальное стекло, видимое на переднем плане'],
 ['Le bas de la portière, qui porte ici le feu de direction','Низ двери, на котором здесь установлен указатель поворота'],
 ['La bande translucide intégrée sous la coque','Полупрозрачную полоску в нижней части корпуса'],
 ['La commande de réglage dans l’habitacle','Ручку регулировки в салоне']
],2,'La saleté recouvre notamment la bande translucide sous la coque. C’est le répétiteur du clignotant ; la surface réfléchissante se trouve de l’autre côté et n’est pas montrée.','Грязь покрывает в том числе полупрозрачную полоску под корпусом. Это повторитель указателя поворота. Зеркальное стекло находится с другой стороны и не видно.'),
q(1,'tableau-graphique','Parmi les deux inscriptions lumineuses dans le petit rectangle, laquelle se trouve en bas ?','Какая из двух светящихся надписей находится в нижней части прямоугольного блока?',[
 ['BRAKE','BRAKE'],['ABS','ABS'],['AIRBAG','AIRBAG'],['STOP','STOP']
],1,'ABS est allumé en orange sous BRAKE. Une photo du tableau de bord ne permet pas de savoir si les témoins viennent de s’allumer pendant l’autotest ou s’ils restent allumés.','Оранжевая надпись ABS находится под BRAKE. По фото нельзя узнать, загорелись ли индикаторы только для самопроверки при включении или продолжают гореть.'),
q(6,'balayette','Avant de prendre le volant en hiver, quel côté de l’outil photographié est fait pour retirer une fine couche de glace qui adhère à la vitre ?','Какой стороной показанного инструмента удаляют тонкий слой льда, прилипший к стеклу, перед поездкой зимой?',[
 ['Le manche métallique au milieu','Металлической ручкой посередине'],
 ['L’extrémité qui pointe vers le haut à droite','Концом, направленным вверх и вправо'],
 ['L’extrémité placée en bas à gauche','Концом внизу слева'],
 ['Les deux extrémités sont des brosses','Оба конца представляют собой щётки']
],1,'Le triangle rigide est le grattoir ; l’extrémité souple à poils sert à balayer la neige non collée.','Жёсткий треугольник — это скребок, а мягкая щетина предназначена для удаления рыхлого снега.'),
/* Source officielle pour l’emplacement de la date : https://www.service-public.gouv.fr/particuliers/vosdroits/F2825 */
q(4,'permis-date','D’après ce document, en quelle année le titre arrive-t-il à échéance ?','В каком году, судя по этому документу, истекает срок действия удостоверения?',[
 ['2031','2031'],['2019','2019'],['2034','2034'],['2039','2039']
],2,'La date de fin de validité du titre figure à la rubrique 4b : l’année visible est 2034. L’année 2019 figure à la rubrique 4a, pour la délivrance.','Срок действия удостоверения указан в поле 4b: виден 2034 год. В поле 4a указан 2019 год, когда удостоверение выдали.')
];
