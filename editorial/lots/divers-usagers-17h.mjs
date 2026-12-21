/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(4,"du17-mairie","Je voyage avec une caravane. D’après ce panneau, auprès de qui dois-je me renseigner sur le stationnement avant de laisser mon véhicule ?","Я путешествую с жилым прицепом. Куда, судя по этому указателю, нужно обратиться за условиями стоянки, прежде чем оставить машину?",[
 ["Au péage autoroutier indiqué sur la flèche","На пункт оплаты автомагистрали, указанный стрелкой"],
 ["À la mairie de la commune","В местную мэрию"],
 ["Au bureau d’une station-service de la rue","В офис автозаправки на этой улице"],
 ["À personne : le panneau annonce un stationnement sans condition","Никуда: знак объявляет стоянку без условий"]
],1,"Sous le dessin de la caravane, le panneau annonce un stationnement réglementé et demande de s’adresser à la mairie. Il ne rend pas la place libre du seul fait qu’il y a un dessin de caravane.","Под изображением жилого прицепа написано, что стоянка регулируется и за информацией нужно обращаться в мэрию. Сам рисунок прицепа не означает, что стоянка свободная."),
q(4,"du17-largeur","Mon fourgon a un PTAC de 3,2 t et mesure 2,12 m de large avec son chargement. D’après ces deux panneaux, qu’est-ce qui m’empêche de prendre cet accès ?","Разрешённая максимальная масса фургона — 3,2 т, ширина с грузом — 2,12 м. Какое из двух ограничений не позволяет въехать?",[
 ["Seulement la masse autorisée : elle excède le nombre écrit en tonnes","Только разрешённая масса: она выше значения в тоннах"],
 ["Aucune indication ne concerne mon véhicule","Ни одно из указанных ограничений к машине не относится"],
 ["Seulement la largeur totale : elle excède la valeur donnée entre les flèches horizontales","Только полная ширина: она превышает значение между горизонтальными стрелками"],
 ["À la fois la masse et la largeur","И масса, и ширина"]
],2,"Le premier panneau indique 3,5 t ; le second encadre 2 m entre des flèches dirigées vers les côtés du véhicule, ce qui concerne la largeur chargement compris. La masse autorisée de 3,2 t est inférieure à 3,5 t, mais 2,12 m dépassent la limite de largeur.","На первом знаке указано 3,5 т, на втором — 2 м между горизонтальными стрелками, то есть ширина с грузом. Разрешённые 3,2 т меньше 3,5 т, но 2,12 м превышают допустимую ширину."),
q(4,"du17-avide","Mon véhicule vide pèse 2,8 t, mais son PTAC est de 3,8 t. Puis-je emprunter le chemin indiqué si aucune exception n’est affichée ?","Пустая машина весит 2,8 т, но её разрешённая максимальная масса — 3,8 т. Можно ли въехать на обозначенную дорогу, если исключения не указаны?",[
 ["Non : le PTAC excède la valeur de 3,5 t inscrite","Нет: разрешённая максимальная масса превышает указанные 3,5 т"],
 ["Oui : le véhicule vide est sous une limite de masse réelle","Да: пустая машина легче предела фактической массы"],
 ["Oui : il n’y a qu’une plaque de nom de voie, sans limitation","Да: видна только табличка с названием дороги, без ограничения"],
 ["Non : le panneau fixe une largeur maximale de 3,5 m","Нет: знак указывает предельную ширину 3,5 м"]
],0,"Le disque bordé de rouge porte « 3,5 t » sans symbole d’essieu. La limite de ce panneau se compare au PTAC applicable, non au poids du véhicule vide.","В круглом знаке с красной каймой указано «3,5 т» без символа оси. Это значение сравнивают с разрешённой максимальной массой, а не с массой пустой машины."),
q(4,"du17-essieu","Avec le véhicule chargé, quelle mesure dois-je comparer à la limite du trajet « centre ville » ?","Какой показатель загруженной машины нужно сравнить с ограничением на указателе к центру города?",[
 ["La masse totale à vide de l’ensemble","Общую массу всей сцепки без груза"],
 ["La masse réelle supportée par chacun des essieux","Фактическую нагрузку на каждую ось"],
 ["Le nombre de roues arrière","Количество задних колёс"],
 ["La largeur entre les rétroviseurs","Ширину между зеркалами"]
],1,"Le symbole noir qui ressemble à un axe reliant deux roues est sous « 3,5 t ». Il s’agit d’une limite par essieu pour ce trajet, et non de la masse totale affichée sans pictogramme.","Под «3,5 т» изображена ось с двумя колёсами. Значение относится к нагрузке на ось на этом маршруте, а не к общей массе без такого символа."),
q(4,"du17-desserte","Je conduis un véhicule de transport de marchandises et ne fais que transiter. Sur quelle branche le schéma place-t-il la restriction avec l’exception de desserte locale ?","Я еду на грузовой машине транзитом. На каком ответвлении схема показывает ограничение с исключением для местного обслуживания?",[
 ["Sur la branche qui part à droite","На ответвлении направо"],
 ["Sur la branche qui continue tout droit","На ветке прямо"],
 ["Sur toutes les voies, sans distinction","На всех полосах одинаково"],
 ["Sur une sortie à gauche qui n’apparaît pas sur le schéma","На левом съезде, которого нет на схеме"]
],0,"Le disque rouge avec le camion figure sur la flèche oblique de droite. Le texte « Sauf desserte locale » est associé à cette restriction, et non à la flèche qui continue tout droit.","Красный круг с грузовиком нанесён на правую наклонную стрелку. Надпись «за исключением местного обслуживания» относится к этому ограничению, а не к стрелке прямо."),
q(4,"du17-vidange","Quel service pour mon véhicule est annoncé ici, et dans quelle direction dois-je le chercher ?","Какое обслуживание для моей машины обозначено и в каком направлении его искать?",[
 ["Une voie de recharge électrique vers la droite","Место для зарядки справа"],
 ["Un parking relais tout droit","Перехватывающая парковка прямо"],
 ["Un point de vidange pour camping-cars vers la gauche","Пункт слива для автодомов слева"],
 ["Une station de contrôle technique derrière moi","Станция техосмотра позади"]
],2,"Le dessin montre un camping-car au-dessus d’une évacuation et la flèche du dessous indique la gauche. Il s’agit d’un service de vidange ; le panneau n’indique aucune durée de stationnement.","На знаке автодом изображён над сливом, а стрелка под ним указывает налево. Это пункт слива; разрешённое время стоянки на знаке не указано."),
q(4,"du17-ensemble","Le grand « P » est complété par un petit dessin. Quel ensemble le panonceau près de l’emplacement représente-t-il précisément ?","Под большим знаком «P» есть рисунок. Какая сцепка точно изображена на табличке рядом с местом?",[
 ["Deux automobiles accolées en covoiturage","Два автомобиля рядом для совместной поездки"],
 ["Un camping-car seul, sans véhicule tracteur","Автодом без отдельного тягача"],
 ["Un véhicule de dépannage qui remorque une voiture","Эвакуатор, буксирующий легковую машину"],
 ["Une voiture tractant une caravane","Легковая машина с жилым прицепом"]
],3,"Le dessin montre une voiture reliée à une caravane. Le panonceau précise le type d’ensemble visé à cet emplacement, au lieu de laisser interpréter la seule lettre « P ».","На рисунке легковая машина соединена с жилым прицепом. Табличка уточняет, для какой сцепки предназначено место, поэтому одной буквой «P» руководствоваться нельзя."),
q(4,"du17-evacuation","Sur cette aire de service, vers quel élément dois-je aligner l’orifice de mon réservoir si l’aire confirme que cette évacuation reçoit bien les eaux usées du véhicule ?","С какой деталью на площадке нужно совместить слив бака, если на месте подтверждено, что она предназначена для сточных вод автодома?",[
 ["Avec le pied de l’arbre de l’autre côté du trottoir","С основанием дерева с другой стороны тротуара"],
 ["Avec la longue grille rectangulaire au sol près de la borne","С длинной прямоугольной решёткой в земле рядом со стойкой"],
 ["Avec la petite flaque visible sur la rue","С небольшой лужей на улице"],
 ["Avec le sommet de la colonne d’eau","С верхней частью водяной стойки"]
],1,"La longue grille intégrée à la bande de béton est l’élément prévu au niveau du sol sur cette aire. Je vérifie d’abord les instructions de la borne : un avaloir de rue ordinaire ne remplace pas une installation de service.","Длинная решётка встроена в бетонную полосу и находится на уровне земли. Сначала проверяю указания на площадке: обычная уличная ливнёвка не заменяет специальный слив."),
q(4,"du17-depose","Je viens déposer un voyageur et j’ai besoin du dépose-minute. Quelle option l’affichage distingue-t-il de l’accès au parking payant ?","Я привёз пассажира и ищу место для быстрой высадки. Какой вариант на указателе отделён от въезда на платную парковку?",[
 ["L’accès de gauche aux taxis, sans autre solution","Въезд слева для такси, других вариантов нет"],
 ["Une aire du côté de la façade, sans direction indiquée","Площадка у фасада без указания направления"],
 ["Le parking de la gare SNCF, à l’arrière, dans la direction de la flèche verte","Парковка железнодорожного вокзала с задней стороны, по зелёной стрелке"],
 ["Le parking payant signalé à gauche, avec la même flèche verte","Платная парковка слева, обозначенная той же зелёной стрелкой"]
],2,"La flèche verte vers la droite annonce le dépose-minute derrière la gare SNCF et indique 15 minutes gratuites. La section plus sombre vers la gauche annonce séparément la gare, les taxis et le parking payant.","Зелёная стрелка направо ведёт к месту быстрой высадки за железнодорожным вокзалом, где указаны 15 бесплатных минут. Тёмная стрелка налево отдельно обозначает вокзал, такси и платную стоянку."),
q(4,"du17-branche","Avant de quitter cet emplacement de service avec le véhicule au premier plan, quel aménagement visible doit m’amener à vérifier une liaison avec l’extérieur ?","Какая видимая деталь на стоянке подсказывает, что перед выездом на ближайшем автомобиле нужно проверить соединение с внешним оборудованием?",[
 ["Un câble noir passe au sol entre les véhicules et les équipements le long du mur","Чёрный кабель проходит по земле между машинами и оборудованием вдоль стены"],
 ["Une rampe mobile relie le toit du véhicule à l’arbre","Переносной трап соединяет крышу машины с деревом"],
 ["Une passerelle rigide ferme toute la sortie des véhicules","Жёсткий мостик полностью перекрывает выезд"],
 ["Des potelets mobiles sont posés sur le toit du véhicule","На крыше машины расставлены переносные столбики"]
],0,"Des câbles sont déroulés au bord des camping-cars, le long de la zone équipée. Il faut vérifier que son propre raccordement est retiré et rangé avant de bouger, même si d’autres véhicules restent branchés.","Кабели лежат вдоль автодомов рядом с оборудованием стоянки. Перед выездом проверяю, что собственный кабель отсоединён и убран, даже если другие машины остаются подключёнными."),
q(4,"du17-jauge","Je compare uniquement les deux parcs orange indiqués. Lequel affiche le plus de places libres et quel repère l’identifie ?","Я сравниваю только две парковки на оранжевых указателях. Где показано больше свободных мест и какой номер у этой парковки?",[
 ["Fahnenberg, P8, avec plus de 400 places affichées","Fahnenberg, P8, показано больше 400 мест"],
 ["Schwarzwald-City, P9, avec 439 places affichées","Schwarzwald-City, P9, показано 439 мест"],
 ["Bahnhof, sans flèche, avec exactement 42 places","Bahnhof, без стрелки, ровно 42 места"],
 ["Les deux affichent le même nombre de places","На обеих парковках указано одинаковое число мест"]
],1,"Les lignes orange montrent 439 places pour Schwarzwald-City P9 et 42 pour Fahnenberg P8. Ce sont les indications de l’instant photographié, pas une garantie de disponibilité à l’arrivée.","На оранжевых строках указано 439 мест для Schwarzwald-City P9 и 42 для Fahnenberg P8. Это данные в момент съёмки, а не гарантия наличия мест по прибытии."),
q(4,"du17-troismetres","Mon véhicule chargé mesure 3,16 m de haut. Quelle manœuvre est annoncée comme interdite pour ce gabarit, et où ?","Высота моей гружёной машины — 3,16 м. Какой манёвр запрещён для такого габарита и где?",[
 ["Tourner à droite environ 180 m après le support","Повернуть направо примерно через 180 м после знака"],
 ["Tourner à droite immédiatement au pied du support","Повернуть направо прямо у знака"],
 ["Tourner à gauche environ 3 m après le support","Повернуть налево примерно через 3 м после знака"],
 ["Poursuivre tout droit après 180 m","Продолжить движение прямо через 180 м"]
],0,"La flèche barrée vise le virage à droite. Les flèches verticales encadrent une hauteur de 3 m, tandis que le panonceau inférieur annonce la distance de 180 m jusqu’à l’application.","Перечёркнутая стрелка относится к повороту направо. Вертикальные стрелки обозначают высоту 3 м, а нижняя табличка показывает расстояние 180 м до начала действия."),
q(4,"du17-free","Que puis-je déterminer sur le coût et la durée de stationnement à partir de la seule face visible de ce panneau ?","Что можно определить о стоимости и продолжительности стоянки только по видимой стороне знака?",[
 ["Il est gratuit et la durée est limitée à deux heures","Стоянка бесплатна, но ограничена двумя часами"],
 ["Le stationnement est gratuit, mais cette face ne précise pas de durée maximale","Стоянка бесплатна, но на этой стороне не указана максимальная продолжительность"],
 ["Il est payant uniquement en soirée, à partir de 18 h","Стоянка платная только вечером после 18:00"],
 ["La gratuité est réservée aux véhicules électriques","Бесплатная стоянка только для электромобилей"]
],1,"Sous le « P », le seul ajout lisible indique « Free », soit gratuit. Aucun horaire ni durée ne figure sur cette face ; il peut y avoir d’autres panneaux à vérifier.","Под буквой «P» читается только «Free», то есть бесплатно. На этой стороне нет часов действия или предельной длительности; нужно проверить, нет ли других знаков."),
q(4,"du17-peage","En approchant de ce péage comme sur la photo, quel ensemble d’affichages puis-je déjà exclure avant même de choisir un moyen de paiement ?","При приближении к пункту оплаты, как на снимке, какие полосы можно сразу исключить, ещё не выбирая способ оплаты?",[
 ["Toutes celles qui portent un affichage lumineux, quelle que soit sa couleur","Все полосы со светящимися обозначениями любого цвета"],
 ["Toutes celles qui se trouvent à droite du bâtiment","Все полосы справа от здания"],
 ["Les voies surmontées d’une croix rouge allumée","Полосы, над которыми горит красный крест"],
 ["Les voies qui indiquent une flèche verte, sans examiner aucun autre symbole","Полосы с зелёной стрелкой, даже не проверяя другие символы"]
],2,"Plusieurs croix rouges sont allumées sur le portique au-dessus des guichets. Elles signalent des voies fermées. Je choisis parmi les voies ouvertes selon le moyen de paiement et le gabarit signalés.","На портале над пунктами оплаты горят несколько красных крестов. Эти полосы закрыты. Из открытых выбираю полосу по обозначенному способу оплаты и габариту."),
q(4,"du17-horaire","Je me présente à 15 h. Quel jour figure encore dans le créneau du dispositif à disque affiché : le vendredi ou le samedi ?","Я приезжаю в 15:00. В какой из этих дней время ещё входит в указанный период действия парковочного диска: в пятницу или субботу?",[
 ["Le samedi seulement","Только в субботу"],
 ["Ni le vendredi ni le samedi","Ни в пятницу, ни в субботу"],
 ["Les deux jours","В оба дня"],
 ["Le vendredi seulement","Только в пятницу"]
],3,"« Mo–Fr 9–18 h » fait aller le créneau du lundi au vendredi jusqu’à 18 h, alors que « Sa 9–14 h » termine celui du samedi à 14 h. L’indication « 2 Std. » signifie deux heures dans les créneaux affichés.","«Mo–Fr 9–18 h» означает с понедельника по пятницу до 18:00; «Sa 9–14 h» — в субботу до 14:00. Надпись «2 Std.» означает два часа в указанные периоды."),
];
