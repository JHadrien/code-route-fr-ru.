const q=(photo,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'cv0422-'+photo,fr,ru,answers,correct,clue,clueRu});
export default [
q("fissures","L’obstacle visuel au premier plan disparaîtrait-il si je m’éloignais des deux voitures ?","Исчезнет ли помеха обзору на переднем плане, если отъехать от двух машин?",[
 ["Oui : seules les carrosseries cachent la vue","Да: обзор закрывают только кузова"],
 ["Non : des fissures du pare-brise se superposent à l’ensemble de la scène","Нет: трещины на лобовом стекле накладываются на всю сцену"],
 ["Oui : les lignes claires sont des marquages au sol devant les voitures","Да: светлые линии — это разметка перед машинами"],
 ["Non : un cache opaque est uniquement placé devant le feu de gauche","Нет: непрозрачная накладка закрывает только левый светофор"]
],1,"Les lignes blanchâtres passent devant les voitures, les arbres et le ciel. Elles appartiennent au vitrage : changer de position dans la circulation ne rétablit pas la visibilité à travers ce pare-brise endommagé.","Светлые линии видны поверх машин, деревьев и неба. Они на стекле: изменение положения на дороге не восстановит обзор через повреждённое лобовое стекло."),
q("ombrepanneau","Deux objets contigus sont fixés à la barrière. Lequel fournit une information lisible sans que je confonde une zone d’ombre avec une inscription ?","На ограждении рядом две детали. Какая из них передаёт читаемую информацию, если не принимать тень за надпись?",[
 ["La plaque sombre à droite : on y distingue des chiffres","Тёмная табличка справа: на ней различимы цифры"],
 ["La traverse horizontale : elle indique le sens de déviation","Горизонтальная перекладина: она указывает направление объезда"],
 ["Le triangle à gauche : sa silhouette noire reste identifiable malgré l’éclairage irrégulier","Треугольный знак слева: чёрный символ различим, несмотря на неравномерный свет"],
 ["Toutes les deux : elles portent le même symbole","Обе: на них одинаковый символ"]
],2,"On distingue un personnage en train de travailler sur le triangle à gauche, même si une partie est à l’ombre. La plaque sombre à droite ne fournit aucune indication lisible depuis ce côté.","Слева на треугольном знаке различим работающий человек, хотя часть знака в тени. На тёмной табличке справа с этой стороны ничего не читается."),
q("reflet","Face à cette voiture à l’arrêt, où se situe le point lumineux principal qu’il ne faut pas prendre pour un phare allumé ?","Где на стоящей передо мной машине находится главное яркое пятно, которое не следует принимать за включённую фару?",[
 ["Dans le bloc optique sous le bord du capot","В блоке фары под краем капота"],
 ["Sur le capot, au-dessus du bloc optique","На капоте над блоком фары"],
 ["Au centre de la plaque d’immatriculation","Посередине номерного знака"],
 ["Dans la vitre arrière visible derrière le conducteur","На заднем стекле за водителем"]
],1,"La tache brillante est sur le métal du capot, plus haut que le bloc optique sombre. Le reflet du soleil seul ne permet pas de déduire que le véhicule a allumé ses feux ou va se mettre en mouvement.","Яркое пятно находится на металле капота выше тёмной фары. По одному солнечному блику нельзя заключить, что машина включила фары или собирается тронуться."),
q("creux","Je distingue un tronçon de route au loin. Quel détail montre que cela ne suffit pas pour vérifier que toute la voie opposée est libre ?","Вдали виден участок дороги. Какая деталь показывает, что этого недостаточно, чтобы убедиться, что встречная полоса свободна на всём протяжении?",[
 ["La chaussée disparaît entre l’avant-plan et le tronçon lointain, puis réapparaît","Дорога скрывается между ближним и дальним участками, а затем снова появляется"],
 ["Deux feux rouges bloquent visiblement l’autre voie","Встречная полоса явно перекрыта двумя красными светофорами"],
 ["Un mur sépare continuellement les deux sens","Сплошная стена отделяет встречные направления"],
 ["La chaussée reste visible sans interruption jusqu’à l’horizon","Дорога видна непрерывно до горизонта"]
],0,"Le relief cache une partie de la route entre deux portions visibles, ce que les panneaux signalent aussi. Un véhicule peut être dans le creux sans être visible : je ne m’engage pas dans un dépassement sur cette seule observation.","Рельеф скрывает участок между двумя видимыми частями дороги; об этом предупреждают и знаки. В низине может быть незаметная машина: одной такой проверки недостаточно для обгона."),
];
