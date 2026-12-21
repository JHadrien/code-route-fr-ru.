const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:5,photo:'aide12-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('croix','Je suis déjà en sécurité du côté de la bande d’herbe. Où est le point d’appel visible, par rapport à l’entrée du tunnel ?','Я уже в безопасном месте со стороны газона. Где находится видимое устройство связи относительно въезда в тоннель?',[
['Après l’entrée, au fond de la première voie','За въездом, в глубине первой полосы'],
['Sous le panneau de vitesse, sur le petit îlot central','Под знаком ограничения скорости, на маленьком островке посередине'],
['De l’autre côté, derrière le portail de gauche','На другой стороне, за левым порталом'],
['Tout près, à droite avant l’entrée, en bordure de l’herbe','Совсем рядом, справа перед въездом, у газона']
],3,'Le pictogramme du téléphone figure sur le boîtier orange au premier plan droit. Il est avant le tunnel ; inutile de traverser ou d’entrer dans le tunnel pour aller vers le repère visible.','Значок телефона находится на оранжевой стойке справа на переднем плане. Стойка перед тоннелем: чтобы подойти к видимому ориентиру, не нужно пересекать дорогу или входить в тоннель.'),
q('nanterre','Pour guider les secours vers la grille verte, quel repère au sol puis-je indiquer dans cette scène ?','Какой ориентир на покрытии можно назвать экстренным службам, чтобы указать зелёную ограду в этой сцене?',[
['Une piste cyclable verte longe le mur','Вдоль стены идёт зелёная велодорожка'],
['Un passage piéton arrive sur le trottoir juste à côté','Пешеходный переход выходит на тротуар совсем рядом'],
['Un damier jaune couvre l’entrée de la grille','У входа в ограду нанесена жёлтая клетчатая разметка'],
['Une ligne de tramway débouche juste à gauche','Слева вплотную подходят трамвайные пути']
],1,'Les bandes blanches du passage piéton aboutissent au trottoir devant le bâtiment, près de la grille verte. C’est un repère concret à décrire avec l’adresse lorsque j’appelle.','Белые полосы перехода выходят на тротуар перед зданием, рядом с зелёной оградой. При вызове это наглядный ориентир, который можно назвать вместе с адресом.'),
q('rassemblement','Le service de secours me demande si je me trouve près d’un point de rassemblement signalé. Quelle combinaison apparaît sur le panneau devant moi ?','Экстренная служба спрашивает, нахожусь ли я рядом с обозначенным местом сбора. Какое сочетание видно на знаке передо мной?',[
['Quatre flèches dirigées vers un point, avec « PRS » et un numéro en dessous','Четыре стрелки к одной точке, а ниже — «PRS» и номер'],
['Deux flèches s’écartant vers des portes et une distance en mètres','Две расходящиеся стрелки к дверям и расстояние в метрах'],
['Un combiné téléphonique et un simple numéro de téléphone','Телефонная трубка и обычный телефонный номер'],
['Une croix dans un carré et le nom d’un établissement','Крест в квадрате и название учреждения']
],0,'Les quatre flèches convergent vers un point. En dessous, « PRS » est suivi du numéro propre au repère. Je peux communiquer ce qui est inscrit, sans traiter ce numéro comme un numéro à composer.','Четыре стрелки сходятся к одной точке. Ниже после «PRS» указан номер самого ориентира. Надпись можно сообщить оператору, но это не номер для набора.')
];
