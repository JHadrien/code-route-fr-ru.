const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'h07-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(6,'plateau','Quel aménagement visible permet ici de réorienter la voiture avant de l’engager face à l’une des portes ?','Какое видимое устройство позволяет развернуть автомобиль перед въездом в одни из ворот?',[
['Le plateau circulaire affleurant','Круглая платформа вровень с покрытием'],
['Un élévateur sous la grille rectangulaire','Подъёмник под прямоугольной решёткой'],
['Une rampe entre les deux portes','Пандус между двумя воротами'],
['Des rails de guidage parallèles','Параллельные направляющие рельсы']],0,
'Le grand disque gris devant les portes est un plateau tournant : il change l’orientation du véhicule sur place.','Большой серый диск перед воротами — поворотная платформа: она меняет направление автомобиля на месте.'),
q(6,'pick-up','Avant de manœuvrer dans un passage étroit, de quel débordement à l’arrière dois-je tenir compte dans cette configuration ?','Какой выступ сзади нужно учитывать при манёвре в узком проезде в этой ситуации?',[
['D’une rallonge sous le pare-chocs','Выдвижной секции под бампером'],
['De battants ouverts sur les côtés','Створок, открытых в стороны'],
['D’une galerie coulissée en arrière','Багажника на крыше, сдвинутого назад'],
['D’un tiroir qui dépasse au centre','Выдвижного ящика, выступающего по центру']],1,
'Les deux battants de la benne sont ouverts latéralement. Refermer le chargement avant la manœuvre évite qu’ils dépassent.','Обе створки грузового отсека открыты в стороны. Перед манёвром их нужно закрыть, чтобы они не выступали.'),
q(6,'banquette','Avant de faire glisser un carton volumineux au centre de cet espace, quel élément souple visible est à écarter pour ne pas l’accrocher ?','Что из видимых гибких элементов надо убрать в сторону, чтобы не зацепить его, задвигая большую коробку по центру?',[
['Un filet horizontal au plafond','Горизонтальную сетку у потолка'],
['Un rideau le long de la vitre droite','Шторку вдоль правого стекла'],
['Une sangle qui descend en travers de l’espace','Ремень, спускающийся наискосок через отсек'],
['Un tendeur au ras du seuil','Эластичный трос у порога']],2,
'Une sangle claire descend depuis le haut à gauche et coupe l’espace au-dessus du plancher.','Светлый ремень спускается сверху слева и пересекает пространство над полом.'),
q(6,'cables','Quel obstacle visible est le plus proche de la trajectoire de ma main vers le levier de vitesses ?','Какой видимый предмет находится ближе всего к движению руки в сторону рычага коробки передач?',[
['Un support rigide accroché au volant','Жёсткий держатель на руле'],
['Une boîte posée entre les sièges','Коробка между сиденьями'],
['Une sangle attachée à la poignée de porte','Ремень на дверной ручке'],
['Des connecteurs qui pendent devant la console','Разъёмы, свисающие перед центральной консолью']],3,
'Les connecteurs pendent juste au-dessus du levier. Avant de partir, il faut dégager l’accès aux commandes.','Разъёмы свисают прямо над рычагом. Перед поездкой нужно освободить доступ к органам управления.')
];
