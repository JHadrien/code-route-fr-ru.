/* Authentic individually verified road photographs. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(0,"cr03-feu-affiche","Pour connaître l’autorisation de passer à cet instant, dois-je lire le triangle au premier plan ou le petit appareil plus bas et plus loin ?","Чтобы узнать, разрешён ли проезд в этот момент, нужно смотреть на треугольный знак на переднем плане или на устройство ниже и дальше?",[
 ["Le triangle, dont le dessin m’impose toujours l’arrêt","На треугольный знак: его рисунок всегда требует остановки"],
 ["Le triangle, dont les trois couleurs donnent l’état instantané","На треугольный знак: его три цвета показывают текущий сигнал"],
 ["L’appareil plus loin, dont on voit un feu rouge à cet instant","На устройство дальше: сейчас виден красный сигнал"],
 ["L’appareil plus loin, dont on voit un feu vert à cet instant","На устройство дальше: сейчас виден зелёный сигнал"]
],3,"Le triangle prévient de la présence de feux sans afficher leur état. Le véritable feu visible au-delà du panneau est allumé en vert sur la photo.","Треугольный знак предупреждает о светофоре, но не показывает его текущий сигнал. На настоящем светофоре дальше горит зелёный."),
q(0,"cr03-branches-gabarit","Mon véhicule fait 4,2 m de haut. Pour lesquelles des destinations indiquées le panneau annonce-t-il un seuil qui empêche ce véhicule d’emprunter la branche ?","Высота моего автомобиля 4,2 м. Рядом с какими пунктами указано ограничение, не позволяющее ему проехать по ветке?",[
 ["Modane et Turin","Модан и Турин"],
 ["Chambéry et Albertville","Шамбери и Альбервиль"],
 ["Saint-Jean-de-Maurienne et l’A43","Сен-Жан-де-Морьен и A43"],
 ["Toutes les destinations mentionnées","Все указанные пункты назначения"]
],0,"Les panneaux qui pointent à droite vers Turin et Modane portent chacun le symbole de hauteur et « 4,1 m ». Un véhicule de 4,2 m dépasse ce seuil. La photo ne garantit pas le gabarit d’autres itinéraires.","На указателях направо к Турину и Модану рядом с символом высоты указано «4,1 м». Машина высотой 4,2 м превышает этот предел. О габаритах других маршрутов по фото судить нельзя."),
q(2,"cr03-transhumance","La route est libre jusqu’au virage. Quel événement doit quand même entrer dans mon appréciation du danger ?","До поворота дорога свободна. Какую опасность всё равно следует учитывать?",[
 ["Des pierres qui peuvent tomber de la pente","Камни могут упасть со склона"],
 ["Des animaux domestiques peuvent traverser en troupeau","Домашние животные могут перейти дорогу стадом"],
 ["Des véhicules agricoles circulent obligatoirement en sens inverse","Сельскохозяйственные машины обязательно движутся навстречу"],
 ["Une remontée mécanique coupe la chaussée","Канатная дорога пересекает проезжую часть"]
],1,"Le pictogramme de bovin et la plaque « Traversée de troupeaux » signalent le risque. Le fait de ne voir aucun animal au premier plan ne le fait pas disparaître.","Силуэт коровы и табличка «Переход стад» предупреждают об опасности. То, что на переднем плане животных не видно, не устраняет риск."),
q(0,"cr03-fin-sans-perte-prio","En voyant les deux panneaux sur le même support, quel changement faut-il retenir ?","Какое изменение следует учесть по двум знакам на одной опоре?",[
 ["La route cesse d’être prioritaire, mais les interdictions précédentes restent","Дорога перестаёт быть главной, но прежние запреты остаются"],
 ["La route est indiquée comme prioritaire ; des interdictions antérieures visant les véhicules en mouvement prennent fin","Дорога обозначена как главная, а прежние запреты для движущегося транспорта заканчиваются"],
 ["Le losange annonce un danger temporaire et le cercle interdit l’accès","Ромб предупреждает о временной опасности, а круг запрещает въезд"],
 ["Les deux panneaux suppriment la priorité et toutes les règles générales de circulation","Оба знака отменяют преимущество и все общие правила движения"]
],1,"Le losange jaune n’est pas barré : la route est indiquée comme prioritaire. La diagonale du cercle blanc concerne les interdictions antérieures visant les véhicules en mouvement, pas les règles générales.","Жёлтый ромб не перечёркнут: дорога обозначена как главная. Чёрная полоса на белом круге относится к ранее введённым запретам для движущихся машин, а не к общим правилам."),
q(0,"cr03-cyclomoteur-parc","À quelle catégorie le panneau circulaire au-dessus des annonces s’adresse-t-il précisément ?","К какой категории транспорта относится круглый знак над объявлениями?",[
 ["Aux vélos ordinaires","К обычным велосипедам"],
 ["Aux poids lourds","К грузовым автомобилям"],
 ["Aux cyclomoteurs","К мопедам"],
 ["Aux véhicules légers à quatre roues","К легковым четырёхколёсным автомобилям"]
],2,"On distingue un moteur dans la silhouette : le cercle blanc à bord rouge interdit ici l’accès aux cyclomoteurs. Les inscriptions sous le cercle communiquent d’autres consignes.","На силуэте различим двигатель. Белый круг с красной каймой запрещает здесь въезд мопедам. Надписи ниже относятся к другим правилам."),
q(0,"cr03-annonce-zone","Le panneau supérieur annonce une zone. Que précise le petit panneau du dessous ?","Верхний знак сообщает о зоне. Что уточняет небольшая табличка под ним?",[
 ["L’entrée de la zone est annoncée à 90 m","Въезд в зону находится через 90 м"],
 ["La zone s’étend seulement sur 90 m","Зона имеет длину только 90 м"],
 ["La zone se termine au panneau et couvre les 90 m qui précèdent","Зона заканчивается у знака и охватывает предыдущие 90 м"],
 ["Il faut rouler à 90 km/h jusqu’au panneau suivant","До следующего знака надо ехать со скоростью 90 км/ч"]
],0,"« 90 m » figure seul sur un panonceau de distance : il annonce l’entrée de la zone 30, pas sa longueur ni une vitesse à respecter avant elle.","«90 м» отдельно указано на табличке расстояния: это расстояние до начала зоны 30, а не её длина и не ограничение скорости перед ней."),
q(0,"cr03-car-place","Pour m’arrêter en voiture personnelle, quel détail indique que je ne dois pas prendre l’emplacement occupé par le grand véhicule visible ?","Какая деталь подсказывает, что на личной машине нельзя остановиться на месте, где стоит большой транспорт?",[
 ["Un panneau bleu indique un point de recharge réservé aux voitures électriques","Синий знак обозначает зарядку для электромобилей"],
 ["Un panneau bleu indique un emplacement pour le transport en commun","Синий знак обозначает место для общественного транспорта"],
 ["Un panneau carré indique une aire de camping autorisée","Квадратный знак обозначает разрешённую стоянку для кемпинга"],
 ["Un panneau à pictogramme de taxi indique une tête de station","Знак с такси обозначает начало стоянки такси"]
],1,"La silhouette de bus sur le carré bleu et le marquage correspondent à l’arrêt des véhicules de transport public. En voiture particulière, cherchez un emplacement autorisé qui ne gêne pas l’arrêt.","Силуэт автобуса на синем квадрате и разметка обозначают остановку общественного транспорта. На личной машине ищите разрешённое место, не занимая остановку."),
q(2,"cr03-intersection-pistes","En arrivant au niveau de la traversée, quel aménagement latéral débouche sur mon côté droit et mérite aussi un contrôle visuel ?","Подъезжая к переходу, какую боковую дорожку справа нужно также проверить взглядом?",[
 ["Une voie sur rails longeant la chaussée","Рельсовый путь вдоль проезжей части"],
 ["Une ruelle à double sens pour camions","Двустороннюю улицу для грузовых машин"],
 ["Une piste latérale repérable au vélo peint au sol","Боковую велодорожку, отмеченную велосипедом на покрытии"],
 ["Une rampe de sortie d’un parking souterrain","Выезд с подземной парковки"]
],2,"Le vélo blanc est peint sur le revêtement à droite, près de la traversée et de l’arrêt de bus. Un cycliste peut s’y trouver : recherchez-le avant de franchir ou de tourner.","Справа рядом с переходом и остановкой на покрытии нарисован белый велосипед. Там может быть велосипедист: проверьте это перед проездом или поворотом."),
];
