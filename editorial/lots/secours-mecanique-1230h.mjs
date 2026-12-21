/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm1230-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6801','Quel repère permet de guider quelqu’un vers le poste de secours de cet événement ?','Какой ориентир поможет направить человека к пункту первой помощи на этом мероприятии?',[
 ['La tente bleue située derrière le portail ouvert','Синяя палатка за открытой решётчатой калиткой'],
 ['La porte à droite, avec des décorations rouges','Дверь справа с красными украшениями'],
 ['L’abri rouge qui dépasse du côté de la rue','Красный навес, выступающий со стороны улицы'],
 ['Le balcon en hauteur au fond de la rue','Балкон наверху в конце улицы']
],0,'La pancarte avec la croix rouge et l’inscription du poste est fixée sur la tente bleue, en retrait derrière le portail ouvert.','Табличка с красным крестом и надписью закреплена на синей палатке в глубине за открытой калиткой.'),
q(5,'6802','Près de l’eau, quel équipement est immédiatement visible à cet emplacement ?','Какое спасательное средство сразу видно в этом месте у воды?',[
 ['Une perche télescopique suspendue au mur','Телескопический шест, подвешенный на стене'],
 ['Une bouée avec un cordage à disposition','Спасательный круг с верёвкой'],
 ['Un gilet de sauvetage enfermé derrière une vitre','Спасательный жилет за стеклом'],
 ['Une échelle fixée sur le côté du quai','Лестница, закреплённая сбоку набережной']
],1,'On voit l’anneau orange et le cordage enroulé au centre. C’est du matériel disponible depuis le quai : je n’ai pas à entrer dans l’eau pour y accéder.','Виден оранжевый круг, в центре которого свёрнута верёвка. Снаряжение доступно с набережной: чтобы добраться до него, не нужно входить в воду.'),
q(5,'6805','À l’étranger, quel indice inscrit sur cette borne indique qu’on y trouve un défibrillateur ?','Какой знак на этом шкафчике за границей указывает на наличие дефибриллятора?',[
 ['Le toit plat au-dessus de la borne','Плоский козырёк над шкафчиком'],
 ['La couleur jaune de l’armoire','Жёлтый цвет шкафчика'],
 ['Les trois grandes lettres AED','Три крупные буквы AED'],
 ['Le nom de la ville dans la partie supérieure','Название города в верхней части']
],2,'On lit « AED » sur le devant de la borne. C’est le sigle anglais du défibrillateur automatisé externe (DAE en français) ; la couleur du boîtier ne suffit pas à l’identifier.','На передней стороне шкафчика написано «AED». Это английское сокращение для автоматического наружного дефибриллятора (по-французски DAE); одного цвета для опознания недостаточно.'),
q(5,'6806','Au moment de l’alerte, quel détail sur l’emplacement du véhicule accidenté est utile pour préparer l’accès des secours ?','Какую деталь о месте аварии стоит сообщить диспетчеру, чтобы спасатели могли подготовить доступ?',[
 ['Il est arrêté sur le pont au niveau de la route','Автомобиль остановился на мосту на уровне дороги'],
 ['Il se trouve à côté des véhicules de secours sur la chaussée','Автомобиль находится рядом с машинами спасателей на проезжей части'],
 ['Il est sur la voie étroite dans le fond droit de l’image','Автомобиль стоит на узкой дороге в глубине справа'],
 ['Il est dans la pente, bien en contrebas de la route principale','Автомобиль находится на склоне значительно ниже основной дороги']
],3,'La route principale et les camions sont en haut du talus ; la voiture et les intervenants sont au milieu de la pente. Cette différence de niveau compte pour l’accès.','Основная дорога и машины спасателей находятся наверху; автомобиль и спасатели видны на середине склона. Такой перепад высоты важен при выборе пути к месту аварии.'),
];
