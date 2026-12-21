const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'nuit1430-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('silhouette','Pourquoi l’usager immobile au bord de la voie est-il difficile à distinguer nettement dans cette scène ?','Почему в этой сцене трудно чётко разглядеть человека, стоящего у края дороги?',[
['Il est masqué par un mur clair qui traverse toute la photo','Его закрывает светлая стена, проходящая через весь кадр'],
['On ne voit que son reflet dans le vitrage d’un bâtiment','Видно только его отражение в стекле здания'],
['Des sources lumineuses se trouvent derrière lui : son corps ressort surtout en silhouette sombre','Источники света находятся за ним, и тело видно главным образом как тёмный силуэт'],
['Le feu de circulation projette une lumière rouge uniforme sur ses vêtements','Светофор равномерно освещает его одежду красным']
],2,'Les sources lumineuses sont surtout à l’arrière du piéton. Le contour ressort mais les détails du corps et des vêtements sont peu visibles. Une zone éclairée ne signifie pas que tous les usagers y sont bien visibles.','Источники света в основном за пешеходом. Контур виден, но детали фигуры и одежды плохо различимы. В освещённой зоне не обязательно хорошо видно каждого участника движения.'),
q('talus','Si je rencontre une voiture dans ce passage, qu’est-ce qui m’empêche de compter sur un accotement praticable pour croiser ?', 'Если в этом проезде появится встречная машина, почему нельзя рассчитывать на пригодную для разъезда обочину?',[
['Un chemin secondaire clairement dégagé double la route sur la droite','Справа дорогу дублирует свободный боковой проезд'],
['Il y a une file entière de stationnement vide à gauche','Слева есть целый ряд свободных парковочных мест'],
['Le bord droit est un trottoir plat et large, séparé par une ligne','Правый край представляет собой широкий ровный тротуар, отделённый линией'],
['La chaussée est encaissée entre deux talus et des troncs proches','Дорога проходит между двумя откосами, а стволы деревьев стоят близко']
],3,'Le revêtement est étroit et les talus montent tout de suite de part et d’autre ; les troncs sont proches du côté droit. Si le croisement est impossible, il faut rechercher un emplacement réellement plus large, pas forcer sur les bords.','Покрытие узкое, а склоны начинаются сразу с обеих сторон; справа близко стоят деревья. Если разъехаться нельзя, ищите действительно более широкое место, не протискиваясь по краям.')
];
