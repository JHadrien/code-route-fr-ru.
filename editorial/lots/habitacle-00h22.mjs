const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'h00d22-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(6,'console-panda','Sur ce combiné, à quel endroit de la silhouette de voiture est dessiné le pictogramme du dégivrage arrière ?','Где на схеме автомобиля на этой приборной панели нанесён символ обогрева заднего стекла?',[
['Au centre, dans l’espace de l’habitacle','В центре, внутри салона'],
['À l’avant, avec les symboles de batterie et d’huile','Спереди, рядом с символами аккумулятора и масла'],
['À l’extrémité droite, à l’emplacement de la lunette','На правом краю, на месте заднего стекла'],
['Sous la silhouette, à côté du témoin de frein','Под схемой, рядом с индикатором тормоза']],2,
'Le petit rectangle avec des traits ondulés est à droite dans le dessin. C’est un repère de dégivrage, pas une preuve qu’il est activé.','Маленький прямоугольник с волнистыми линиями находится справа на схеме. Это обозначение обогрева, а не подтверждение того, что он включён.'),
q(6,'bx','Pour changer la température sans modifier où l’air est envoyé, de quel côté se trouve la molette à utiliser parmi les deux visibles à droite du volant ?','Какая из двух ручек справа от руля меняет температуру, не меняя направление потока воздуха?',[
['La molette la plus à gauche, avec des arcs rouge et bleu','Крайняя левая ручка с красной и синей дугами'],
['La molette la plus à droite, avec des dessins de destinations de l’air','Крайняя правая ручка с обозначениями направлений воздуха'],
['Les deux ensemble, sans inscription visible','Обе вместе, без видимых обозначений'],
['Aucune : ces deux molettes commandent l’éclairage','Ни одна: обе ручки управляют освещением']],0,
'La commande rouge et bleue se trouve à gauche de celle qui porte les symboles de répartition de l’air.','Регулятор с красной и синей разметкой находится слева от ручки с символами направления воздуха.'),
q(6,'mini','Avant de prendre en main cette voiture, je veux identifier le rôle du grand cadran : d’après son unité, qu’affiche-t-il ?','Перед поездкой я хочу определить назначение большого прибора: что он показывает, судя по единице измерения?',[
['La vitesse du véhicule en kilomètres par heure','Скорость автомобиля в километрах в час'],
['Le régime du moteur en milliers de tours par minute','Частоту вращения двигателя в тысячах оборотов в минуту'],
['La pression du circuit en bars','Давление в системе в барах'],
['Le rapport de boîte engagé, de 1 à 7','Включённую передачу от первой до седьмой']],1,
'L’inscription « ×1000 RPM » signifie milliers de tours par minute. La taille du cadran ne suffit pas à reconnaître un compteur de vitesse.','Надпись « ×1000 RPM » означает тысячи оборотов в минуту. По одному размеру шкалы нельзя определить спидометр.')
];
