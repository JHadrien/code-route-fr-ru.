/* Authentic, independently inspected road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(2,"cr01-gois","La limite de vitesse est lisible. Quel indice m’oblige pourtant à renoncer à traverser maintenant ?","Ограничение скорости хорошо видно. Какая деталь всё же требует отказаться от проезда сейчас?",[
 ["Une barrière fermée en travers de la chaussée","Закрытый шлагбаум поперёк дороги"],
 ["Un arbre tombé bloque toute la largeur de la route","Упавшее дерево перекрывает всю ширину дороги"],
 ["La chaussée disparaît sous l’eau, jusque derrière les supports des panneaux","Дорога уходит под воду, и даже основания знаков затоплены"],
 ["Une tranchée coupe le revêtement d’un bord à l’autre","Траншея разрывает покрытие от одного края до другого"]
],2,"Les vagues recouvrent la chaussée et les supports de plusieurs panneaux sont dans l’eau. Ne vous engagez pas sur une voie immergée, même si la signalisation habituelle est visible.","Волны закрывают проезжую часть, опоры нескольких знаков стоят в воде. Не въезжайте на затопленную дорогу, даже если обычные дорожные знаки видны."),
q(0,"cr01-bus-milieu","D’après le panneau bleu, où se situe la voie destinée aux bus dans le sens qui s’éloigne de nous ?","Судя по синему знаку, где проходит автобусная полоса по направлению от нас?",[
 ["Au milieu, entre la voie opposée et la voie de droite","Посередине, между встречной полосой и правой полосой"],
 ["Tout à droite, le long du trottoir","Крайняя справа, вдоль тротуара"],
 ["Tout à gauche, avec la flèche vers nous","Крайняя слева, со стрелкой к нам"],
 ["Le panneau ne montre aucune voie pour les bus","Знак не показывает автобусную полосу"]
],0,"Le pictogramme du bus est posé sur la flèche du milieu. La flèche de droite va aussi dans le sens qui s’éloigne, tandis que celle de gauche va en sens inverse.","Значок автобуса расположен на средней стрелке. Правая стрелка тоже направлена от нас, а левая показывает встречное направление."),
q(2,"cr01-eboulement","Quel obstacle pourrais-je trouver au sol après le panneau triangulaire ?","Какое препятствие может оказаться на дороге после треугольного знака?",[
 ["Des rails occupant toute la chaussée","Рельсы по всей ширине дороги"],
 ["Des pierres déjà tombées d’un versant","Камни, упавшие со склона"],
 ["Une couche de neige signalée par un flocon","Слой снега, обозначенный снежинкой"],
 ["Des bordures d’un rond-point","Бордюры кругового перекрёстка"]
],1,"Le pictogramme montre des pierres qui tombent d’un versant, dont certaines sont déjà au sol. Le triangle avertit aussi de la présence possible de pierres sur la route.","На знаке изображены камни, падающие со склона; часть уже лежит на земле. Знак предупреждает и о камнях, которые могут лежать на дороге."),
q(0,"cr01-double-ilot","Je veux poursuivre au-delà de l’îlot au centre de la photo. De quel côté le panneau du bas me demande-t-il de le contourner ?","Я хочу продолжить движение за островком в центре кадра. С какой стороны нижний знак требует его объехать?",[
 ["À gauche de l’îlot","Слева от островка"],
 ["Au choix, par la droite ou la gauche","Справа или слева, на выбор"],
 ["Le panneau n’indique aucune direction de contournement","Знак не указывает сторону объезда"],
 ["À droite de l’îlot","Справа от островка"]
],3,"La flèche blanche du disque bleu est inclinée vers le bas et la droite. Elle impose de passer à droite de l’îlot ; le disque rouge au-dessus porte une autre consigne.","Белая стрелка на синем круге направлена вниз и вправо. Она предписывает объехать островок справа; красный знак выше даёт другое указание."),
q(0,"cr01-fermeture-sncf","Pendant la période annoncée sur cette photo d’archive, qui ne pouvait pas emprunter ce passage ?","Кому был закрыт проезд или проход в период, указанный на этой архивной фотографии?",[
 ["Uniquement les véhicules de plus de 3,5 tonnes","Только автомобилям тяжелее 3,5 т"],
 ["Uniquement les conducteurs de voitures, pas les cyclistes ni les piétons","Только водителям легковых машин, но не велосипедистам и пешеходам"],
 ["Tous les usagers de la route, y compris les piétons","Всем участникам дорожного движения, включая пешеходов"],
 ["Uniquement les piétons","Только пешеходам"]
],2,"L’avis précise « à toute circulation routière et piétonnière ». Il s’agit d’une fermeture totale pour la période portée sur le panneau, pas d’une fermeture actuelle.","В объявлении указано, что движение закрыто для всего транспорта и пешеходов. Это полное закрытие на период, указанный на щите, а не информация о состоянии переезда сейчас."),
q(2,"cr01-adherence-soleil","La route paraît sèche et le soleil brille. Quel risque le panneau triangulaire demande-t-il quand même de prendre en compte ?","Дорога кажется сухой, светит солнце. Какую опасность всё равно нужно учитывать по треугольному знаку?",[
 ["Des traversées d’animaux sauvages","Возможный выход диких животных на дорогу"],
 ["Une circulation dans les deux sens","Двустороннее движение"],
 ["Une forte pente descendante","Крутой спуск"],
 ["Une chaussée particulièrement glissante","Особенно скользкая дорога"]
],3,"Les traces ondulées derrière la voiture du pictogramme représentent une perte d’adhérence. L’aspect ensoleillé de la route ne fait pas disparaître l’avertissement.","Извилистые следы за машиной на знаке обозначают потерю сцепления. Солнечная погода не отменяет это предупреждение."),
q(2,"cr01-echappement","Quelle fonction le panneau bleu annonce-t-il plus loin sur cette route ?","Какое сооружение впереди обозначено синим знаком?",[
 ["Une voie qui permet d’arrêter un véhicule en difficulté, par exemple si ses freins ne répondent plus","Полосу, позволяющую остановить машину в аварийной ситуации, например при отказе тормозов"],
 ["Une sortie ordinaire pour atteindre une commune","Обычный съезд к населённому пункту"],
 ["Une bande empruntable pour dépasser par la droite","Полосу для обгона справа"],
 ["Un nouvel itinéraire de délestage ouvert aux heures de pointe","Новый объезд для разгрузки движения в часы пик"]
],0,"Le texte annonce une voie de détresse à 3 500 m. Il ne désigne ni la bande visible à côté du véhicule ni une sortie à emprunter habituellement.","Согласно надписи, аварийная полоса находится через 3500 м. Речь не о полосе рядом с автомобилем и не об обычном съезде."),
q(0,"cr01-creneau-trafic","Sur le panneau où figurent trois flèches, à quelle voie est associée l’indication concernant les véhicules de transport de marchandises ?","К какой из трёх полос относится указание для грузовых транспортных средств на знаке со стрелками?",[
 ["À la voie la plus à droite, dans mon sens","К крайней правой полосе в моём направлении"],
 ["Aux deux voies qui vont dans mon sens","К обеим полосам в моём направлении"],
 ["À la voie indiquée par la flèche vers le bas","К полосе со стрелкой вниз"],
 ["À la voie qui jouxte la voie venant en sens inverse, sur la flèche du milieu","К полосе рядом со встречной, на средней стрелке"]
],3,"Le symbole apparaît sur la flèche du milieu, qui est orientée dans le même sens que la flèche de droite. Il ne concerne pas toutes les voies du schéma.","Символ расположен на средней стрелке, направленной в ту же сторону, что и правая. Он не относится ко всем полосам на схеме."),
q(0,"cr01-contresens-cycles","Je m’engage dans cette rue au volant. Quel usager le panneau bleu m’incite-t-il à rechercher aussi en face de moi ?","Я въезжаю на эту улицу на автомобиле. Кого по синему знаку нужно искать также и навстречу?",[
 ["Des cyclistes","Велосипедистов"],
 ["Des camions de plus de 19 tonnes","Грузовики тяжелее 19 т"],
 ["Des tramways uniquement","Только трамваи"],
 ["Aucun usager : les deux flèches indiquent mon sens","Никого: обе стрелки показывают моё направление"]
],0,"Sur le panneau bleu, la flèche vers le bas est accompagnée d’un vélo. La grande flèche vers le haut et la flèche peinte sur la chaussée correspondent au sens général des voitures.","На синем знаке рядом со стрелкой вниз изображён велосипед. Большая стрелка вверх и стрелка на дороге показывают общее направление движения автомобилей."),
q(2,"cr01-bord-arrets-bus","En longeant l’avenue à pied, quel aménagement sépare physiquement le trottoir au premier plan des voies ?","Я иду вдоль проспекта. Какое сооружение физически отделяет тротуар на переднем плане от полос движения?",[
 ["Un marquage discontinu seul, sans garde-corps","Только прерывистая разметка, без ограждения"],
 ["Des garde-corps métalliques fixes","Стационарные металлические ограждения"],
 ["Une bande peinte en vert sur la chaussée","Зелёная полоса на дороге"],
 ["Des rubans de chantier suspendus entre des cônes","Ленты между строительными конусами"]
],1,"Les garde-corps sont fixés au bord de l’espace piéton au premier plan. Les traits blancs se trouvent plus loin, sur la surface circulée.","На переднем плане у края пешеходной зоны закреплены ограждения. Белая разметка расположена дальше, на проезжей части."),
];
