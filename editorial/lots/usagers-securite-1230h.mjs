/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,"up1230-protections","Quel élément visible du vélo permet de reconnaître une protection latérale contre le contact des pieds d’un passager avec la partie arrière en mouvement ?","Какая видимая деталь велосипеда служит боковой защитой от попадания ног пассажира к движущимся деталям сзади?",[
 ["Les panneaux sombres placés sur le côté sous la banquette","Тёмные панели по бокам под пассажирским сиденьем"],
 ["Les deux coussins situés au-dessus de la roue","Две подушки над колесом"],
 ["Le support rouge fixé à l’avant du vélo","Красная рамка спереди велосипеда"],
 ["La petite lumière fixée sous la selle principale","Маленький фонарь под основным седлом"]
],0,"Sous la banquette arrière, une protection latérale sombre fait écran du côté de la roue et de la transmission. Les coussins servent à s’asseoir, mais ne protègent pas les pieds.","Под задним сиденьем тёмная боковая панель закрывает доступ со стороны колеса и передачи. Подушки предназначены для сидения, а не для защиты ног."),
q(3,"up1230-sortiemag","Sur le parking de ce magasin, je cherche un endroit où m’arrêter pour déposer un passager. Pourquoi dois-je garder libre l’espace immédiatement devant ces deux portes ?","На парковке магазина я ищу место, чтобы высадить пассажира. Почему нужно оставить свободной площадку прямо перед этими дверями?",[
 ["Elles donnent accès à une cabine de paiement des tickets","Они ведут к пункту оплаты парковочных талонов"],
 ["Elles signalent un sas destiné au lavage des voitures","Они обозначают въезд на автомойку"],
 ["Elles servent exclusivement à entreposer les chariots","Они предназначены только для хранения тележек"],
 ["Elles constituent une sortie de secours pour les personnes à l’intérieur","Они служат аварийным выходом для людей внутри"]
],3,"Les deux panneaux verts indiquent « sortie de secours, ne pas encombrer ». Une voiture même brièvement immobilisée devant ces portes pourrait gêner les personnes qui évacuent le bâtiment.","На обеих зелёных табличках написано: «Аварийный выход, не загромождать». Даже ненадолго поставленная машина может помешать людям эвакуироваться."),
q(8,"up1230-butee","Je me gare dans la place de la photo. Qu’est-ce qui, en plus de la bordure du trottoir, matérialise la fin de course pour mes roues ?","Я паркуюсь на месте с фотографии. Что, помимо бордюра тротуара, обозначает предел движения колёс?",[
 ["Une bande peinte à niveau qui ne forme aucun relief","Нарисованная полоса без перепада высоты"],
 ["Une butée basse noire et jaune fixée en travers de la place","Низкий чёрно-жёлтый упор, закреплённый поперёк места"],
 ["Une barrière levante placée à l’entrée du parking","Подъёмный шлагбаум у въезда на парковку"],
 ["Un poteau pliant situé sur le trottoir derrière la place","Складной столбик на тротуаре за местом"]
],1,"La pièce noire et jaune fait saillie devant le trottoir. J’approche lentement de la butée, sans chercher à la franchir ni oublier que le pare-chocs peut dépasser les roues.","Чёрно-жёлтая деталь выступает над покрытием перед тротуаром. Подъезжаю к упору медленно, не пытаюсь его переехать и учитываю, что бампер может выступать дальше колёс."),
q(3,"up1230-avancee","Dans la situation photographiée, quel aménagement permet aux voyageurs d’accéder au bus sans que celui-ci quitte complètement son axe pour se ranger ?","Какое устройство остановки на фото позволяет пассажирам подойти к автобусу без того, чтобы он полностью сворачивал с полосы?",[
 ["Une île d’embarquement au milieu de deux voies opposées","Посадочный островок между двумя встречными полосами"],
 ["Une avancée du trottoir qui rejoint le bord de la voie du bus","Выступ тротуара, доходящий до края автобусной полосы движения"],
 ["Un passage inférieur qui débouche sous le véhicule","Подземный проход, выходящий под машиной"],
 ["Une voie de dépassement aménagée derrière l’abri","Полоса обгона за павильоном остановки"]
],1,"Le quai pavé avance depuis le trottoir jusqu’au flanc du bus. Le véhicule reste dans l’alignement de la rue et les voyageurs n’ont pas à descendre dans le creux d’une place de stationnement.","Мощёная посадочная площадка выступает от тротуара до борта автобуса. Автобус остаётся на линии движения, а пассажирам не нужно спускаться в углубление парковочного места."),
q(3,"up1230-interaction","En suivant le vélo, quel détail montre que je dois être prêt à ralentir sans compter sur un passage piéton marqué ?","Я еду за велосипедистом. Какая деталь подсказывает, что надо быть готовым замедлиться, не полагаясь на размеченный переход?",[
 ["Un piéton traverse déjà la chaussée plus loin devant le vélo","Чуть дальше перед велосипедистом пешеход уже пересекает проезжую часть"],
 ["Des barrières continues empêchent tout accès à la chaussée","Сплошное ограждение полностью перекрывает доступ к дороге"],
 ["Tous les piétons sont derrière une vitrine fermée","Все пешеходы находятся за закрытой витриной"],
 ["Le cycliste roule seul dans une voie séparée par une clôture","Велосипедист едет один по полосе за ограждением"]
],0,"L’homme vêtu de noir, près du véhicule jaune et noir, est déjà sur la chaussée. Le vélo peut ralentir ou modifier sa trajectoire pour lui laisser de la place.","Мужчина в чёрном возле жёлто-чёрной машины уже находится на проезжей части. Велосипедист может замедлиться или изменить траекторию, чтобы дать ему место."),
];
