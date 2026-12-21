/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm00h22-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'2','Le cône est couché. Quel autre repère montre que je ne dois pas entrer dans cette zone ?','Конус лежит на боку. Какой другой ориентир показывает, что на этот участок не следует заходить?',[
 ['Une grille a été tirée derrière le cône','За конусом закрыли решётку'],
 ['Une bande jaune délimite la zone le long du sol abîmé','Жёлтая сигнальная лента обозначает границу вдоль повреждённого участка'],
 ['Une ligne blanche a été peinte tout autour des gravats','Вокруг обломков нанесена белая линия'],
 ['Des feux rouges sont allumés à l’entrée','У входа горят красные сигнальные огни']
],1,'La bande jaune reste visible de part et d’autre du cône, au niveau des gravats. Un cône renversé ne suffit pas à considérer que le passage est rouvert.','Жёлтая лента видна по обе стороны конуса, у обломков. Упавший конус не означает, что проход снова открыт.'),
q(5,'3','Sur cette borne photographiée à l’étranger, où se situe la commande d’appel marquée « SOS » ?','Где на этой стойке экстренной связи за границей находится кнопка вызова с надписью «SOS»?',[
 ['Tout en haut, sur le feu rouge extérieur','В самом верху, на внешнем красном фонаре'],
 ['En haut de la façade, au-dessus du haut-parleur','В верхней части панели, над динамиком'],
 ['Sur la façade, sous le haut-parleur et les petits voyants','На панели, под динамиком и маленькими индикаторами'],
 ['Sous le boîtier, au niveau du câble extérieur','Под корпусом на уровне наружного кабеля']
],2,'Le petit bouton rond « SOS » se trouve dans la partie basse de la façade. Le gros feu rouge au-dessus de la borne est distinct de la commande d’appel.','Маленькая круглая кнопка «SOS» находится в нижней части панели. Большой красный фонарь над стойкой — не кнопка вызова.'),
q(5,'6','Où se trouve l’intervenant que je dois surveiller en passant près de ce dépannage ?','Где находится сотрудник, за которым нужно следить, проезжая мимо этого места технической помощи?',[
 ['Entre la voiture immobilisée et l’extrémité basse du plateau','Между остановившейся машиной и нижним концом платформы'],
 ['Derrière la cabine du camion, du côté de la voie de circulation','За кабиной грузовика со стороны полосы движения'],
 ['À droite, au-delà de la ligne blanche discontinue','Справа за прерывистой белой линией'],
 ['Dans la voiture à gauche, derrière le volant','В автомобиле слева, за рулём']
],0,'La personne en tenue réfléchissante se tient près du bas du plateau, entre les deux véhicules. Je ne suppose pas qu’elle restera immobile et je laisse de l’espace en passant.','Человек в светоотражающей одежде стоит у нижнего края платформы между двумя машинами. Я не рассчитываю, что он останется на месте, и оставляю запас расстояния при проезде.'),
q(5,'8','Pourquoi ne dois-je pas rester près du véhicule, au pied de ce mur, pendant l’intervention ?','Почему во время этой работы нельзя оставаться у машины возле стены?',[
 ['Une grille automatique ferme le passage au pied du mur','Автоматические ворота перекрывают проход у стены'],
 ['Une échelle glisse sur le toit du véhicule','Лестница соскальзывает на крышу машины'],
 ['Une lance à incendie projette de l’eau depuis le balcon','С балкона пожарный ствол подаёт струю воды'],
 ['Les intervenants dégagent au-dessus du véhicule des branches qui pourraient tomber','Спасатели убирают над машиной ветви, которые могут упасть']
],3,'Les deux intervenants travaillent près de grosses branches au-dessus du véhicule. Je laisse libre la zone au pied du mur plutôt que de me placer sous leur travail.','Два сотрудника работают с крупными ветвями выше машины. Я не встаю под ними и оставляю участок у стены свободным.'),
];
