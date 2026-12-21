const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'p0630-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(9,'voie-direction','Je repère où se prolonge la voie qui longe le bord droit. À côté du mot peint au sol, dans quelle direction la flèche m’informe-t-elle que cette voie se poursuit ?','Я смотрю, куда продолжается крайняя правая полоса. Какое направление указывает стрелка рядом с надписью на покрытии?',[
 ['Vers une sortie qui part franchement à droite','К съезду, который резко уходит направо'],
 ['Dans le sens inverse, vers l’appareil photo','В обратном направлении, в сторону камеры'],
 ['Vers l’avant, sur la trajectoire de la chaussée','Вперёд, по направлению дороги'],
 ['La flèche n’est pas peinte sur cette voie','На этой полосе нет нарисованной стрелки']
],2,'La flèche au-dessus de « BUS » est orientée dans le sens de progression de la route. Elle ne pointe pas vers un embranchement droit. Le marquage concerne cette voie et n’est pas une autorisation de la prendre avec n’importe quel véhicule.','Стрелка над надписью «BUS» направлена вперёд по ходу дороги, а не к ответвлению вправо. Разметка относится к этой полосе и не означает, что по ней может ехать любой транспорт.'),
q(3,'angles-trottoir','En longeant les voitures à l’arrêt et en arrivant à l’angle, quel indice m’indique le chemin pris par un piéton qui reste sur le trottoir ?','Проезжая мимо стоящих машин у угла улицы, по какой детали можно проследить путь пешехода, который остаётся на тротуаре?',[
 ['Il emprunte une passerelle matérialisée au-dessus de la voiture bleue','Он идёт по обозначенному переходу над синей машиной'],
 ['La bordure du trottoir longe le bâtiment et tourne avec son angle','Бордюр идёт вдоль здания и огибает его угол'],
 ['Une rangée de plots le force à marcher au milieu de la chaussée','Ряд столбиков заставляет его идти посередине дороги'],
 ['Il n’existe plus de trottoir à cet angle','У угла тротуара нет']
],1,'Le trottoir fait le tour de la façade à l’angle ; sa bordure reste visible à droite de la voiture bleue. J’anticipe que des piétons peuvent arriver en suivant cette bordure.','Тротуар огибает фасад у угла, его бордюр виден справа от синей машины. Я учитываю, что вдоль него могут подойти пешеходы.'),
];
