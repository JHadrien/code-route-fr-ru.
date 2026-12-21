/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(4,"du1430-disque","J’arrive à 14 h 50 et je voudrais rester jusqu’à 15 h 15. Est-ce possible avec les seules conditions affichées sur ce panneau ?","Я приехал в 14:50 и хочу остаться до 15:15. Можно ли это по условиям на знаке?",[
 ["Non : la durée affichée est inférieure aux 25 minutes prévues","Нет: указанная продолжительность меньше запланированных 25 минут"],
 ["Oui : la durée affichée est de 30 minutes","Да: указано 30 минут"],
 ["Oui : le stationnement est limité à une heure","Да: стоянка ограничена одним часом"],
 ["Oui : aucune durée maximale n’est indiquée","Да: максимальная продолжительность не указана"]
],0,"Le panonceau inférieur indique « MAXI 20 MN » avec un pictogramme de disque. Entre 14 h 50 et 15 h 15, il y a 25 minutes : cinq minutes au-delà de cette limite affichée.","На нижней табличке с изображением диска указано не более 20 минут. Между 14:50 и 15:15 проходит 25 минут, на пять минут больше указанного предела."),
q(4,"du1430-parcrelais","Pour un rendez-vous de covoiturage à 1 h du matin, que permettent de vérifier les seules informations de ce totem ?","Что можно проверить по этому указателю, если я встречаюсь с попутчиками в час ночи?",[
 ["Le premier départ du train a lieu exactement à 1 h","Первый поезд отправляется ровно в час ночи"],
 ["Le parking est réservé aux personnes munies d’un billet de train de nuit","Стоянка только для пассажиров с билетом на ночной поезд"],
 ["Le covoiturage figure parmi les usages et l’accès au parking est annoncé ouvert à cette heure","Совместные поездки указаны среди вариантов, а стоянка обозначена как открытая в это время"],
 ["Il s’agit d’une aire où seuls les vélos sont acceptés après minuit","После полуночи туда допускаются только велосипеды"]
],2,"Le totem porte « ACCÈS LIBRE », « OUVERT 24h/24 » et le mot « COVOIT’ ». Il confirme l’accès annoncé au parc à cette heure, mais ne donne aucun horaire de train.","На указателе написано, что въезд свободный и круглосуточный, и обозначены совместные поездки. Это сообщает о доступе на стоянку, но не о расписании поездов."),
q(4,"du1430-minute","J’interprète ensemble les deux panneaux du premier plan. Quelle information sur la place est clairement affichée, sans indication chiffrée de durée ?","Я читаю оба знака на переднем плане вместе. Какое назначение места указано, хотя точное число минут не написано?",[
 ["Stationnement réservé minute, avec durée exacte à vérifier sur place","Место для кратковременной стоянки, точное время нужно уточнить на месте"],
 ["Place de livraison avec créneau écrit sur le panonceau","Место для разгрузки с указанным временем на табличке"],
 ["Emplacement de recharge réservé aux voitures électriques","Место для зарядки только электромобилей"],
 ["Parking résidentiel réservé à des véhicules abonnés","Стоянка для жителей с абонементом"]
],0,"Le petit panneau indique « RÉSERVÉ STATIONNEMENT MINUTE », sans nombre. Il ne faut pas inventer une durée à partir du mot « minute » : je cherche la règle locale affichée avant de laisser le véhicule.","На нижней табличке указана кратковременная стоянка, но времени в минутах нет. Не угадываю продолжительность по названию, а проверяю местные условия."),
q(4,"du1430-payant","L’accès est ouvert et je ne vois aucun guichet au portail. Sur quel détail de la photo puis-je néanmoins m’appuyer pour identifier un stationnement payant ?","Въезд открыт, кассы у ворот не видно. Какая деталь на фото всё равно указывает на платную парковку?",[
 ["Le numéro de rue fixé au pilier de droite","Номер дома на правом столбе"],
 ["Les grilles au-dessus du muret de chaque côté","Решётка на стене по обе стороны"],
 ["Le nom du parking sur la flèche à gauche, sans autre mention","Название стоянки на стрелке слева без других надписей"],
 ["Le mot peint au sol juste à l’intérieur du portail","Слово, написанное на покрытии сразу за воротами"]
],3,"On lit « PAYANT » au sol derrière le portail. Une grille ouverte ou l’absence de guichet à l’entrée ne veut pas dire que la place est gratuite ; je vérifie le tarif et les horaires affichés.","Сразу за воротами на покрытии написано «PAYANT» — платно. Открытые ворота и отсутствие кассы у въезда не означают, что парковка бесплатная: проверяю тариф и часы действия."),
q(4,"du1430-deuxplus","Le nombre affiché dans le dessin de la voiture renvoie à quoi sur ce panneau, plutôt qu’à une durée ou à un tarif ?","К чему относится число на изображении автомобиля, если это не время и не цена?",[
 ["À une durée minimale de deux heures","К минимальной продолжительности стоянки два часа"],
 ["Au nombre de places de stationnement encore disponibles","К числу оставшихся свободных мест"],
 ["À la hauteur maximale du véhicule, exprimée en mètres","К предельной высоте машины в метрах"],
 ["Au nombre d’occupants dans la voiture pour le covoiturage","К числу людей в машине при совместной поездке"]
],3,"Le « 2+ » est dessiné dans la voiture avec deux silhouettes, et le panonceau inférieur évoque le covoiturage. Le nombre concerne les occupants, pas le temps ni la taille du véhicule.","«2+» написано внутри машины с двумя силуэтами, а нижняя табличка относится к совместным поездкам. Число обозначает людей в машине, а не время стоянки или размер автомобиля."),
q(4,"du1430-recharge","Je cherche une place avec accès à la borne centrale. Lesquelles de celles visibles portent le marquage associé à cette borne ?","Я ищу место с доступом к центральной зарядной станции. Какие из видимых мест отмечены соответствующей разметкой?",[
 ["Seulement la place droite occupée par la voiture bleue","Только правое место с синей машиной"],
 ["Seulement l’emplacement situé sur le trottoir derrière la borne","Только место на тротуаре за станцией"],
 ["Les deux places adjacentes et vides devant la borne","Два соседних свободных места перед станцией"],
 ["Toutes les places de la rue, y compris derrière le panneau de parking","Все места на улице, включая места за знаком парковки"]
],2,"Les deux cases devant la borne portent chacune le dessin d’une voiture et d’une prise ; elles sont délimitées séparément. La place de la voiture bleue est à l’extérieur de ces deux cases.","На каждом из двух мест перед станцией нарисованы машина и вилка. У этих мест отдельные границы, а синяя машина стоит за их пределами."),
q(4,"du1430-clavier","Si cet appareil me demande une saisie numérique avant de valider, où se trouvent les touches à utiliser plutôt que le panneau d’information ?","Если этот аппарат просит ввести цифры перед подтверждением, где находятся нужные клавиши, а не информационная табличка?",[
 ["Sur la grande partie verte en dessous de toutes les commandes","На большой зелёной части ниже всех кнопок"],
 ["Sur le petit clavier à droite, sous les boutons de couleur","На небольшой клавиатуре справа под цветными кнопками"],
 ["Sur la vignette bleue collée sur le côté","На синей наклейке сбоку"],
 ["Sur le bandeau bleu tout en haut","На синей полосе в самом верху"]
],1,"La façade présente un petit pavé de touches chiffrées, à droite sous la rangée colorée. La photo ne permet pas de déduire ce que l’appareil demandera pour la zone : il faut lire son écran.","На передней панели справа под цветным рядом есть небольшая цифровая клавиатура. По снимку нельзя определить, какие данные потребуются именно здесь: нужно читать экран."),
];
