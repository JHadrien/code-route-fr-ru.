const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'pano-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(0,'signaux-empiles','Dans quel ordre, de haut en bas, les deux dangers de droite sont-ils annoncés ?','В каком порядке сверху вниз указаны две опасности на знаках справа?',[
 ['Traversée de piétons, puis virage à gauche','Пешеходный переход, затем поворот налево'],
 ['Carrefour à sens giratoire, puis passage pour piétons','Перекрёсток с круговым движением, затем пешеходный переход'],
 ['Chaussée rétrécie, puis travaux','Сужение дороги, затем дорожные работы'],
 ['Carrefour à sens giratoire, puis passage à niveau','Перекрёсток с круговым движением, затем железнодорожный переезд']
],1,'Le triangle du haut montre les flèches en cercle. Sous lui, le second triangle montre une personne qui marche sur des bandes.','В верхнем треугольнике стрелки образуют круг. Под ним виден человек, идущий по полосам перехода.'),
q(2,'portion-residentielle','Quel élément visible peut réduire la place pour croiser un autre véhicule un peu plus loin dans cette rue ?','Какая видимая деталь может уменьшить место для разъезда чуть дальше по этой улице?',[
 ['Les véhicules occupent de la place sur les deux côtés de la rue','Машины занимают место с обеих сторон улицы'],
 ['La moitié droite de la chaussée est creusée','Правая половина дороги разрыта'],
 ['Une barrière bloque le passage au milieu','Посередине стоит поперечное ограждение'],
 ['Deux rangées de travaux occupent seulement le trottoir','Два ряда ограждений занимают только тротуар']
],0,'Des voitures sont visibles au bord gauche et une voiture blanche se trouve un peu plus loin à droite, du côté du muret. Le passage entre les véhicules est à vérifier.','Слева у края дороги видны машины, а чуть дальше справа, у ограды, стоит белая машина. Нужно оценить ширину проезда между ними.'),
q(6,'objets-planche','Avant de reprendre la route dans cette voiture, où faut-il repérer les affaires à ranger pour qu’elles ne glissent pas au freinage ?','Где в этой машине надо найти вещи, которые следует убрать, чтобы они не соскользнули при торможении?',[
 ['Juste derrière les vitres arrière','Сразу за задними окнами'],
 ['Sous le rétroviseur, suspendues à un cordon','Под зеркалом, на шнурке'],
 ['Sur le dessus de la planche de bord, au premier plan sur la gauche','Сверху на передней панели, слева на переднем плане'],
 ['Sur le rebord de la fenêtre avant droite','На краю правого переднего окна']
],2,'On voit un tissu vert et un objet rectangulaire clair posés sur la planche de bord. Il ne faut pas les confondre avec l’accessoire noir au centre.','Слева на передней панели лежат зелёная ткань и светлый прямоугольный предмет. Их не следует путать с чёрным держателем в центре.'),
q(9,'prises-borne','Sur ce côté de la borne, quel repère faut-il suivre pour retrouver l’emplacement associé à la prise à sept contacts ?','Какой знак на этой стороне станции указывает место для разъёма с семью контактами?',[
 ['La petite plaque rectangulaire, près du logo sur le côté droit','Маленькая прямоугольная табличка рядом с логотипом справа'],
 ['Le petit symbole rond situé près du bas','Маленький круглый знак внизу'],
 ['Le pictogramme de flèche derrière la borne','Стрелка на указателе за станцией'],
 ['Le grand pictogramme rond au-dessus du plus petit','Большой круглый знак над маленьким']
],3,'Le plus grand des deux cercles montre sept petits contacts. Le plus petit montre une autre disposition. L’image permet de lire les pictogrammes, pas de confirmer la compatibilité effective d’un véhicule.','В большом круге изображены семь контактов. В маленьком контакты расположены иначе. По фото можно прочитать символы, но не подтвердить совместимость конкретной машины.'),
q(3,'usager-accotement','Où faut-il surveiller un mouvement vers la chaussée de la part de la personne visible ?','Где нужно следить за возможным выходом видимого человека на дорогу?',[
 ['À droite, sur l’accotement en herbe au-delà du bord de la chaussée','Справа, на травяной обочине за краем проезжей части'],
 ['À gauche, juste devant le bâtiment','Слева, прямо перед зданием'],
 ['Au centre, sur la ligne de séparation','В центре, на разделительной линии'],
 ['Sur la chaussée, à gauche de l’axe','На проезжей части слева от осевой линии']
],0,'La personne se trouve du côté droit, sur l’herbe derrière le bord de la chaussée. On ne voit pas sur cette image fixe qu’elle ait entrepris de traverser.','Человек справа, на траве за краем дороги. По этому неподвижному кадру нельзя определить, начал ли он переходить дорогу.')
]
