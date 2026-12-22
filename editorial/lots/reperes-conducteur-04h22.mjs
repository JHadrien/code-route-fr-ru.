const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'repc04h22-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('terre','Avant d’engager les roues dans ce passage étroit, quelle disposition des dépôts contrastés dois-je repérer dans sa largeur ?','Как перед въездом на узкий участок расположены полосы отложений поперёк проезда?',[
['Deux bandes sombres longent le centre plus clair','Две тёмные полосы идут вдоль более светлой середины'],
['Une seule bande sombre marque exactement le milieu','Одна тёмная полоса проходит ровно посередине'],
['Un grand dépôt traverse la route d’un seul tenant','Один сплошной участок отложений пересекает всю дорогу'],
['Seule la bordure gauche présente un changement de texture','Фактура меняется только у левого края']
],0,'Deux traces foncées s’étirent de part et d’autre de la bande médiane plus claire. Ce contraste aide à lire la surface, pas à calculer son adhérence.','Две тёмные полосы тянутся по обеим сторонам более светлой середины. Этот контраст помогает различить покрытие, но не определить его сцепление.'),
q('rouges','En suivant le chemin visible à droite, où les véhicules visibles sont-ils situés par rapport à mon trajet immédiat ?','Если ехать по видимому справа проезду, где находятся машины относительно моего ближайшего пути?',[
['L’une est de chaque côté du chemin, face à face','Они по разные стороны дороги, напротив друг друга'],
['Elles sont toutes deux au milieu du passage revêtu, l’une derrière l’autre','Обе стоят посередине проезда с покрытием, одна за другой'],
['On les voit au-delà du muret, à gauche du chemin visible','Они видны за каменной стенкой, слева от видимого проезда'],
['Elles sont sur le côté droit du chemin, juste devant le premier arbre','Они справа от проезда, прямо перед первым деревом']
],2,'Le muret et la végétation séparent visuellement les voitures du chemin à droite. Cela ne montre ni les intentions des conducteurs ni ce qui se trouve plus loin.','Каменная стенка и растения визуально отделяют машины от проезда справа. По снимку нельзя судить о намерениях водителей или о том, что находится дальше.')
];
