/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. Sources de sécurité : CETU, « Conduire en tunnel » ; Enedis, « Dépannage et urgences ». */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm14-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'7103','Où voit-on que les secours interviennent encore à un second endroit, en plus du chargement à gauche ?','Где видно, что, помимо погрузки слева, спасатели ещё работают и на втором участке?',[
 ['Sur le talus, derrière les arbres','На склоне за деревьями'],
 ['Sur le toit d’une ambulance','На крыше машины скорой помощи'],
 ['Au sol, près de la voiture inclinée à droite','На земле у наклонённой машины справа'],
 ['Dans l’ambulance située la plus à gauche','В машине скорой помощи с самого левого края']
],2,'À gauche, une équipe est au seuil d’une ambulance. À droite, d’autres intervenants sont à genoux près de la voiture et du matériel posé au sol. Je garde les deux zones et le passage entre elles dégagés.','Слева одна бригада находится у дверей скорой помощи. Справа другие спасатели стоят на коленях рядом с автомобилем и разложенным на земле оборудованием. Я не мешаю работе на обоих участках и оставляю проход между ними.'),
q(5,'7105','À l’approche de cette intervention à l’étranger, quelle direction est indiquée pour éviter la zone encore occupée par les secours ?','Какое направление указано для объезда участка, где ещё работают спасатели, на этом снимке из другой страны?',[
 ['Tout droit sous le pont','Прямо под мост'],
 ['À droite, du côté indiqué par la flèche jaune','Направо, в сторону, указанную жёлтой стрелкой'],
 ['À gauche, de l’autre côté du véhicule de police','Налево, объехав полицейскую машину'],
 ['En marche arrière jusqu’au dernier carrefour','Задним ходом до предыдущего перекрёстка']
],1,'La flèche du panneau provisoire jaune pointe à droite. L’agent tend le bras dans le même sens, et le panneau rouge indique la fermeture de l’accès au pont.','Стрелка временного жёлтого знака направлена направо. Сотрудник показывает рукой в ту же сторону, а красный знак сообщает, что подъезд к мосту закрыт.'),
q(5,'7107','S’il faut quitter la chaussée à pied dans ce tunnel, où se situe l’issue d’évacuation visible ?','Если в этом тоннеле нужно пешком покинуть проезжую часть, где находится видимый эвакуационный выход?',[
 ['Sur la paroi gauche, près des lampes orange','На левой стене, возле оранжевых огней'],
 ['Au milieu de la chaussée, à hauteur des deux lignes','Посередине проезжей части, на уровне двух линий'],
 ['Plus loin à droite, après les deux panneaux ronds rouges','Дальше справа, за двумя круглыми красными знаками'],
 ['Sur la paroi droite, avant les deux panneaux ronds rouges','На правой стене, до двух круглых красных знаков']
],3,'Le pictogramme vert se situe au-dessus d’un accès éclairé en vert sur la paroi droite. En tunnel, ce balisage permet de repérer l’issue d’évacuation.','Зелёный знак расположен над проходом с зелёной подсветкой у правой стены. В тоннеле такая маркировка помогает найти эвакуационный выход.'),
q(5,'7109','Outre l’eau autour de la voiture, quel détail dois-je signaler aux secours sans m’approcher ?','Кроме воды вокруг автомобиля, о какой видимой опасности нужно сообщить спасателям, не приближаясь?',[
 ['Des fils pendent très bas à côté du véhicule et atteignent la zone inondée','Рядом с машиной низко свисают провода и доходят до затопленного участка'],
 ['Une seconde voiture avance vers le véhicule immobilisé','К застрявшему автомобилю движется вторая машина'],
 ['Un feu de circulation est tombé sur le capot','На капот упал светофор'],
 ['Une barrière bloque le conducteur à l’intérieur de la voiture','Ограждение не даёт водителю выйти из машины']
],0,'Près du poteau à droite, plusieurs fils pendent jusqu’à la zone inondée. Leur état électrique n’est pas à deviner : je n’y touche pas, je n’entre pas dans l’eau et je les signale depuis un lieu sûr.','Возле столба справа несколько проводов свисают до затопленного участка. Нельзя на глаз узнать, есть ли напряжение: я не трогаю провода, не вхожу в воду и сообщаю об опасности из безопасного места.'),
];
