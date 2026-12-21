const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'repc1330-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('wet','Dans cette vue, quel indice m’empêche de prendre les petits points lumineux blanchâtres à gauche pour des véhicules à suivre dans mon courant de circulation ?','Какая деталь на этом снимке показывает, что слабые белые огни слева не относятся к машинам, за которыми я еду по своей стороне?',[
['Ils sont visibles au-delà du séparateur en béton','Они видны за бетонным разделительным ограждением'],
['Ils sont alignés sous les portes arrière du camion','Они выстроены под задними дверями грузовика'],
['Ils se reflètent tous dans le rétroviseur du camion','Все они отражаются в боковом зеркале грузовика'],
['Ils suivent le marquage discontinu entre le camion et mon véhicule','Они идут вдоль прерывистой разметки между грузовиком и моей машиной']
],0,'Les lueurs pâles sont de l’autre côté du séparateur ; les feux arrière du camion proche sont à droite, du même côté que le point de vue.','Бледные огни находятся по другую сторону ограждения, а задние фонари ближнего грузовика — справа, с той же стороны, откуда снят кадр.'),
q('oppose','Je regarde par le pare-brise mouillé. Quel détail indique que la voiture blanche proche me fait face, plutôt que de me montrer son arrière ?','Я смотрю через мокрое ветровое стекло. По какой детали видно, что ближняя белая машина обращена ко мне передней, а не задней частью?',[
['On voit la vitre arrière et son essuie-glace','Видны заднее стекло и его щётка'],
['On distingue le capot et le pare-brise de la voiture sous la partie gauche du vitrage','Через левую часть стекла видны капот и ветровое стекло этой машины'],
['Deux petits feux rouges apparaissent sur la droite du pare-brise','Справа на ветровом стекле видны два красных огня'],
['Le camion rouge est devant elle dans la partie droite de l’image','Красный грузовик находится перед ней в правой части кадра']
],1,'Malgré l’eau sur la vitre, on distingue le capot blanc en avant du pare-brise de la voiture. Quand l’eau brouille les formes, je ne me fie pas à la seule couleur d’une lumière.','Несмотря на воду на стекле, перед ветровым стеклом машины виден белый капот. Если вода размывает контуры, я не ориентируюсь только по цвету огней.')
];
