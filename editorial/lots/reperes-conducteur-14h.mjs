const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'repc14-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(1,'park','Avant de redémarrer, que m’indique la position de la roue avant la plus proche sur cette photo ?','Что перед началом движения видно по положению ближайшего переднего колеса на снимке?',[
['La roue est braquée : je dois en tenir compte pour prévoir la trajectoire au démarrage','Колесо повёрнуто: это нужно учесть, оценивая траекторию при начале движения'],
['La roue est alignée avec le côté de la voiture : le capot et la roue suivent le même axe','Колесо стоит прямо, параллельно борту машины'],
['La roue est cachée et sa position ne peut pas être contrôlée visuellement','Колесо скрыто, его положение не видно'],
['La roue visible au premier plan est une roue de secours posée au sol','Ближайшее колесо — запаска, лежащая на земле']
],0,'La roue avant visible est orientée de biais par rapport à la carrosserie. Ce n’est pas une indication sur l’espace disponible autour de la voiture : je le contrôle séparément.','Видимое переднее колесо стоит под углом к кузову. Это ничего не говорит о свободном пространстве вокруг машины: его проверяют отдельно.'),
q(6,'bird','Sur cet écran d’aide au stationnement, quelle vue permet de repérer les deux côtés de la voiture par rapport aux traces dans la neige ?','В каком окне этого экрана помощи при парковке видны обе стороны машины относительно следов на снегу?',[
['Le menu des réglages dans la colonne de droite','В меню настроек в правом столбце'],
['La vue au centre, avec la silhouette entière de la voiture représentée de dessus','В центральном окне, где виден весь автомобиль сверху'],
['Le cadrage de gauche, où la voiture est représentée entièrement de dessus','В левом окне, где весь автомобиль показан сверху'],
['Le bandeau tout en haut, à côté de l’horloge','В верхней строке рядом с часами']
],1,'La carrosserie entière est représentée dans le panneau central, avec du sol visible des deux côtés. Le panneau de gauche est une autre vue ; l’écran reste une aide et ne remplace pas le contrôle des alentours.','В центральном окне показана вся машина и поверхность по обе стороны. Слева — другой ракурс. Экран помогает при парковке, но не заменяет проверку обстановки вокруг.')
];
