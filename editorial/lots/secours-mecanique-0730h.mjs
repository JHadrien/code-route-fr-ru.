/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0730-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6402','À quel endroit faut-il notamment laisser de la place à cette équipe pendant l’exercice ?','Где именно во время этих учений нужно оставить место для работы бригады?',[
 ['Devant la portière du conducteur','Перед дверью водителя'],
 ['Devant l’ouverture arrière du véhicule de secours','Перед открытой задней частью машины спасателей'],
 ['Devant une porte latérale coulissante','Перед боковой сдвижной дверью'],
 ['Près du capot ouvert','Рядом с открытым капотом']
],1,'Les portes arrière sont grandes ouvertes et les intervenants ont amené le brancard devant le seuil. Je ne gêne pas cette zone de chargement.','Задние двери распахнуты, и спасатели поднесли носилки к порогу. Я не мешаю работе в этой зоне.'),
q(5,'6411','Pour décrire au téléphone les victimes visibles dans cette zone d’exercice, que puis-je préciser ?','Что можно уточнить по телефону о пострадавших, видимых на этом участке учений?',[
 ['Deux personnes sont allongées sur des brancards','Два человека лежат на носилках'],
 ['Une seule personne est visible, allongée','Виден только один человек, он лежит'],
 ['Une personne est allongée et une autre est assise','Один человек лежит, другой сидит'],
 ['Deux personnes sont assises côte à côte','Два человека сидят рядом']
],2,'Au premier plan, le figurant est allongé ; juste derrière lui, une autre personne est assise près de l’intervenante. Je décris ce que je vois sans déduire la gravité des blessures.','На переднем плане участник учений лежит; сразу за ним рядом со спасателем сидит другой человек. Я сообщаю, что вижу, не делая выводов о тяжести травм.'),
];
