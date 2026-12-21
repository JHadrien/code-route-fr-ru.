const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'vis1230-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(6,'heat','Le pare-brise est embué. Sur cette commande double, de quel côté se situe le bouton qui vise le vitrage avant ?','Ветровое стекло запотело. Какая из двух частей этой кнопки служит для обдува переднего стекла?',[
['Dans la moitié supérieure, au pictogramme incurvé','В верхней половине со значком изогнутого стекла'],
['Dans la moitié inférieure, au pictogramme rectangulaire','В нижней половине с прямоугольным значком'],
['Sur la molette de droite, sous le mot DUAL','На правой ручке, под надписью DUAL'],
['Sur la rangée du haut, au voyant d’airbag passager','В верхнем ряду, у индикатора подушки пассажира']
],0,'Le pictogramme supérieur représente le pare-brise incurvé, alors que le symbole rectangulaire juste en dessous désigne la lunette arrière. Dégager la visibilité avant de partir.', 'Верхний значок изображает изогнутое ветровое стекло, а прямоугольный значок снизу относится к заднему стеклу. Перед поездкой восстановите обзор.'),
q(1,'nav','Je contrôle mon champ de vision avant de partir. Sur cette photo, où l’accessoire de navigation masque-t-il une partie du paysage ?','Перед поездкой я проверяю обзор. В каком месте навигатор на снимке закрывает часть пейзажа?',[
['Tout en bas à gauche, sous le volant','В самом низу слева, под рулём'],
['Presque au centre du pare-brise, au-dessus du tableau de bord','Почти в центре ветрового стекла, над приборной панелью'],
['Sur la vitre latérale la plus à droite, près de la poignée','На крайнем правом боковом стекле, у ручки'],
['Sur le rétroviseur central, tout en haut de la photo','На салонном зеркале в самом верху снимка']
],1,'L’écran et sa ventouse se trouvent dans la zone centrale, avec la route derrière. Je vérifie depuis mon siège que rien ne masque ma vue de la chaussée.', 'Экран и присоска находятся в центральной зоне; за ними дорога. С водительского места проверьте, чтобы ничто не закрывало вид на проезжую часть.')
];
