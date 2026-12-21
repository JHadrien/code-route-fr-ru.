const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'repc17-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('bord','En abordant la courbe, comment distinguer la grande zone d’eau de la chaussée mouillée ?','Как перед поворотом отличить большой залитый участок от мокрой проезжей части?',[
['La grande zone d’eau est dans le champ à gauche, avec une bande d’herbe entre elle et la chaussée','Большой залитый участок находится в поле слева; от дороги его отделяет полоса травы'],
['La grande zone d’eau est entièrement sur la chaussée avant le virage','Большой залитый участок целиком находится на дороге перед поворотом'],
['L’eau traverse la route au niveau du premier poteau et rejoint le champ de droite','Вода пересекает дорогу у первого столба и уходит в поле справа'],
['Le miroir d’eau est sur la partie droite de la chaussée, à l’intérieur du virage','Широкая водная поверхность видна справа на проезжей части, с внутренней стороны поворота']
],0,'La bande d’herbe sépare l’eau accumulée dans les sillons du champ et le bord de la route. Le revêtement est tout de même brillant : ne pas confondre chaussée mouillée et eau recouvrant la route.','Полоса травы отделяет воду в бороздах поля от края дороги. Покрытие всё равно блестит: мокрая дорога и залитая водой дорога — не одно и то же.'),
q('panne','Sur cette portion inondée, quel repère visible montre que l’eau ne se limite pas à une fine pellicule sur la chaussée ?','Какая видимая деталь на этом затопленном участке показывает, что вода не просто тонким слоем покрывает дорогу?',[
['Les pneus et le bas des portières restent visibles au-dessus de l’eau','Шины и низ дверей видны над водой'],
['La ligne centrale peinte reste visible devant les roues','Перед колёсами видна осевая разметка'],
['L’eau atteint presque le niveau du bas du pare-brise de la voiture','Вода доходит почти до нижнего края ветрового стекла машины'],
['L’eau s’arrête le long du garde-corps et la voiture est entièrement sur le sec','Вода не выходит за ограждение, машина целиком на сухом месте']
],2,'On ne voit pas les roues : le niveau de l’eau monte sur le capot et approche du bas du pare-brise. La photo montre un véhicule déjà pris dans l’eau, pas un exemple de passage possible.','Колёс не видно: вода поднялась до капота и подходит к нижнему краю стекла. На снимке автомобиль уже оказался в воде — это не пример проезда.'),
q('nuit','De nuit dans cette courbe, de quel côté la bordure de chaussée longe-t-elle une glissière plutôt que des arbres au premier plan ?','С какой стороны этой ночной кривой вдоль края дороги на переднем плане проходит барьер, а не деревья?',[
['À gauche uniquement, du côté le plus sombre de l’image','Только слева, на самой тёмной стороне кадра'],
['Des deux côtés, à la même hauteur','С обеих сторон, на одинаковой высоте'],
['Au milieu, sur la partie claire entre les bords peints','Посередине, на светлом участке между нарисованными краями'],
['À droite, en contrebas des lampadaires','Справа, ниже фонарей']
],3,'Le rail métallique suit la partie droite à hauteur du revêtement, sous les éclairages. À gauche, le bord visible longe la végétation sombre.','Металлический барьер идёт справа вдоль покрытия под фонарями. Слева видимый край дороги проходит вдоль тёмной растительности.')
];
