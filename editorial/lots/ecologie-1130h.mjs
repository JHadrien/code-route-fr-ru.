const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'eco1130-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(9,'moniteur','Sur cet écran, où puis-je lire le niveau de charge de la batterie de traction, sans le confondre avec la consommation de carburant ?','Где на этом экране показан заряд тяговой батареи, а не расход топлива?',[
['En bas à droite, sur la valeur chiffrée avec une unité','Внизу справа, по числу с единицей измерения'],
['Au-dessus de la roue arrière, sur le nombre suivi de °F','Над задним колесом, по числу со значком °F'],
['Au milieu de l’écran, sur les barres empilées près de la mention BATTERY','В центре экрана, по полоскам рядом с надписью BATTERY'],
['En bas à gauche, sur la commande Consumption','Внизу слева, на кнопке Consumption']
],2,'Les barres sont dessinées à l’intérieur de la batterie. En bas se trouve l’indication de consommation ; en haut à droite, la température extérieure.','Полоски нарисованы внутри значка батареи. Внизу показан расход, а вверху справа — наружная температура.'),
q(6,'camry','Avant de manœuvrer dans le sens souhaité, je vérifie le rapport sélectionné. Quel rapport précis est affiché sur ce tableau de bord ?','Перед манёвром я проверяю, какой режим выбран. Какое положение коробки показывает эта панель?',[
['D, marche avant','D, движение вперёд'],
['P, stationnement','P, парковка'],
['N, point mort','N, нейтраль'],
['R, marche arrière','R, задний ход']
],3,'Le R est visible sur le petit écran à gauche. L’aiguille est à zéro mais cela ne suffit pas pour déduire le rapport engagé.','На маленьком экране слева видна буква R. Стрелка скорости на нуле, но сама по себе не показывает положение коробки.'),
q(9,'vichy','Pour poursuivre à vélo puis en train, je choisis où attacher mon vélo sans réduire le passage. Dans cette scène, quel vélo faut-il contourner plutôt que d’enjamber ?','При пересадке с велосипеда на поезд я ищу место, не сужающее проход. Какой велосипед на снимке лучше обойти, а не переступать через него?',[
['Le vélo clair couché dans l’espace au niveau des arceaux du milieu','Светлый велосипед, лежащий у стоек в центре'],
['Le vélo bleu attaché debout à gauche','Синий велосипед, стоящий у крепления слева'],
['Le vélo sombre au premier plan droit, adossé verticalement à un arceau','Тёмный велосипед справа на переднем плане, прислонённый к стойке'],
['Un vélo fixé en hauteur contre la façade','Велосипед, закреплённый высоко на фасаде']
],0,'Le vélo clair est au sol entre les arceaux et dépasse dans l’espace où l’on marche. Les vélos attachés debout prennent moins de place au sol.','Светлый велосипед лежит у стоек и выступает в проход. Велосипеды, закреплённые вертикально, занимают меньше места на земле.'),
q(9,'tyres','Avant d’emmener au point de collecte la roue au premier plan tout à droite, quel détail dois-je signaler lorsque je demande si elle est acceptée ?','Прежде чем везти колесо на переднем плане справа в пункт сбора, какую деталь нужно уточнить при вопросе о приёме?',[
['Il s’agit d’un pneu neuf encore sous emballage','Это новая шина в упаковке'],
['Le pneu est encore monté sur une jante','Шина всё ещё установлена на колёсный диск'],
['Le pneu est entièrement démonté et dépourvu de jante','Шина полностью снята с колёсного диска'],
['Il s’agit d’une chambre à air, et non d’un pneu','Это камера, а не шина']
],1,'Le disque métallique percé au centre est encore dans le pneu. Avant le déplacement, je précise au point de collecte que j’apporte une roue complète, et pas seulement un pneu démonté.','Внутри шины всё ещё виден металлический диск с отверстиями. Перед поездкой уточните, что сдаёте колесо целиком, а не снятую шину.')
];
