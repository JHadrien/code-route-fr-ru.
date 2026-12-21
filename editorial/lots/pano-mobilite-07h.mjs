const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'p07-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(9,'rails-couloir','Sur la droite de cette vue, le long du mur clair, de quel côté de la bande avec le panneau rond bleu se trouvent les rails visibles ?', 'С какой стороны от полосы с круглым синим знаком справа на снимке видны рельсы?', [
 ['Plus à droite, entre le panneau et le mur','Ещё правее, между знаком и стеной'],
 ['À gauche du panneau, du côté de la chaussée','Слева от знака, со стороны проезжей части'],
 ['Le long du mur tout au bord droit de l’image','Вдоль стены у правого края снимка'],
 ['Aucun rail n’est visible dans cette scène','Рельсов на снимке нет']
],1,'Les rails sont dans la surface revêtue à gauche du panneau. L’espace lisse visible contre le mur est de l’autre côté ; la perspective ne les place pas sur le même tracé.','Рельсы проходят по покрытию слева от знака. Гладкий участок вдоль стены находится с другой стороны; это разные траектории.'),
q(3,'acces-velos','Un fourgon blanc se trouve à gauche. Pourquoi le contour droit de son capot, par rapport aux véhicules voisins, réclame-t-il de la place quand j’avance ?', 'Слева стоит белый фургон. Почему при движении вперёд нужно оставить запас у его передней части, если сравнить её с соседними машинами?', [
 ['Il est aligné avec la bordure du côté des vélos','Она стоит вдоль бордюра со стороны велосипедов'],
 ['Son capot est tout entier masqué par un mur','Капот полностью закрыт стеной'],
 ['Il n’existe plus d’espace carrossable entre le fourgon et le mur de droite','Между фургоном и стеной справа проезда вообще нет'],
 ['Son avant déborde vers la chaussée, plus que les fourgons visibles derrière','Его передняя часть выступает в проезжую часть сильнее, чем фургоны дальше']
],3,'Le premier fourgon blanc est plus en travers ; son avant est avancé vers ma trajectoire. Je garde de la marge sans me rabattre sur le bord où se trouvent les vélos.','Первый белый фургон стоит более поперёк, его передняя часть выступает к моей траектории. Я оставляю запас, не прижимаясь к краю с велосипедами.'),
q(9,'couloir-protege','Je suis le cycliste au milieu de l’image. Quel détail indique qu’il ne circule pas juste le long des portières, dans le même couloir que les voitures ?', 'Я наблюдаю за велосипедистом в центре снимка. По какой детали видно, что он не едет прямо вдоль дверей в той же полосе, что машины?', [
 ['Une bande surélevée s’interpose à gauche entre son chemin et les voitures','Слева между его дорожкой и машинами есть приподнятая полоса'],
 ['Une rangée de cônes mobiles le sépare des voitures','Между ним и автомобилями стоит ряд переносных конусов'],
 ['Il suit une ligne peinte en bordure, sans relief ni autre séparation','Он едет вдоль нарисованной линии без выступа или иного разделения'],
 ['Les portières des voitures donnent directement sur son couloir sans aucun aménagement','Двери машин выходят прямо в его полосу без разделения']
],0,'La bande de béton surélevée est à gauche du cycliste, entre le passage étroit et les véhicules en stationnement. Le couloir reste étroit : une séparation n’en fait pas automatiquement un endroit où dépasser.','Приподнятая бетонная полоса находится слева от велосипедиста, между узким проходом и припаркованными машинами. Полоса остаётся узкой: ограждение само по себе не делает обгон безопасным.'),
];
