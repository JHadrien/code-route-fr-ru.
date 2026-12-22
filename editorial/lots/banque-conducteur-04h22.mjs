/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'bc04h22-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(1,'2','Où la lumière du soleil rend-elle les contours de la voie particulièrement difficiles à distinguer ?','Где солнечный свет особенно мешает различить границы полосы?',[
 ['Sur la chaussée devant moi, dans la longue traînée lumineuse','На проезжей части впереди, в длинной полосе бликов'],
 ['Uniquement dans le ciel, au-dessus des réverbères','Только в небе над фонарями'],
 ['Sur le bas-côté gauche, sous les arbres','На левой обочине под деревьями'],
 ['Sur une zone blanche au sommet du pare-brise','На белом участке в верхней части ветрового стекла']
],0,'La bande orange traverse le revêtement dans l’axe du regard. L’éblouissement affecte donc aussi ce que je peux voir au sol, pas seulement la vue de l’horizon.','Оранжевый блик тянется по дорожному покрытию прямо перед водителем. Свет мешает видеть не только горизонт, но и поверхность дороги.'),
q(1,'3','Avant de manœuvrer dans cet exercice, quelle personne dois-je particulièrement repérer parce qu’elle se trouve tout près du flanc du véhicule ?','Кого особенно важно заметить перед манёвром на этих учениях, потому что человек стоит совсем рядом с боком машины?',[
 ['La personne en chemise à carreaux au premier plan','Человека в клетчатой рубашке на переднем плане'],
 ['La personne près de la portière, juste derrière le cône orange le plus proche du véhicule','Человека у дверцы, сразу за ближайшим к машине оранжевым конусом'],
 ['La personne en haut de l’image, derrière les autres cônes','Человека в глубине снимка за остальными конусами'],
 ['Une personne devant le pare-chocs','Человека перед бампером']
],1,'La personne à côté de la portière est beaucoup plus proche du véhicule que celle en chemise à carreaux. Avant de bouger, je vérifie l’espace autour du véhicule : cette photo ne permet pas de savoir ce que voit le conducteur dans ses rétroviseurs.','Человек у дверцы стоит гораздо ближе к машине, чем человек в клетчатой рубашке. Перед движением я проверяю пространство вокруг машины: по снимку нельзя узнать, что видит водитель в зеркалах.'),
];
