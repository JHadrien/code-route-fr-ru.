/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm12-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6708','Si je signale cette scène d’exercice aux secours, quelle difficulté d’accès est visible autour du brancard ?','Если я описываю эту учебную сцену диспетчеру, какое препятствие для доступа видно рядом с носилками?',[
 ['Une grille verrouillée se trouve juste au-dessus du brancard','Прямо над носилками находится запертая решётка'],
 ['La zone est entièrement à ciel ouvert','Участок целиком находится под открытым небом'],
 ['Deux parois rapprochées laissent peu de place autour de l’équipe','Две близкие стены оставляют мало места вокруг бригады'],
 ['Une profonde flaque bloque le passage','Глубокая лужа перекрывает проход']
],2,'Les deux parois sont très proches de l’équipe. Lors de l’alerte, je peux préciser que l’espace est étroit afin d’aider les secours à préparer leur accès.','Две стены находятся совсем близко к бригаде. При вызове я могу уточнить, что проход узкий, чтобы спасатели могли подготовиться.'),
];
