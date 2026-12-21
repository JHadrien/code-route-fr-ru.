/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
/* Hélicoptère : consignes officielles DGAC, Consignes de sécurité en présence d’hélicoptère. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm13-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6901','L’hélicoptère est au sol. Quel détail visible me rappelle que je dois encore rester à distance ?','Вертолёт на земле. Какая видимая деталь напоминает, что по-прежнему нужно держаться на расстоянии?',[
 ['Le rotor arrière apparaît flou, ce qui indique qu’il tourne encore','Хвостовой винт размыт, значит, он ещё вращается'],
 ['La porte est fermée et l’équipage est invisible','Дверь закрыта, экипажа не видно'],
 ['Un mur sépare l’hélicoptère du terrain','Вертолёт отделён от площадки стеной'],
 ['Une barrière bloque le chemin devant son nez','Перед носом вертолёта путь перекрыт ограждением']
],0,'Les pales du rotor arrière sont floues alors que la queue de l’appareil est nette. Je ne m’approche pas et je suis les consignes de l’équipage.','Лопасти хвостового винта размыты, а сам хвост виден чётко. Я не приближаюсь и следую указаниям экипажа.'),
q(5,'6902','Dans cette trousse d’exercice, quel emballage indique qu’il contient un pansement non adhérent ?','В этой учебной аптечке какая упаковка указывает, что в ней неприлипающая повязка?',[
 ['Le sachet transparent au milieu de la rangée du bas','Прозрачный пакет в середине нижнего ряда'],
 ['Le sachet à droite des deux petits rouleaux, en haut','Пакет справа от двух маленьких рулонов в верхнем ряду'],
 ['Le gros paquet bleu en haut à gauche','Большой синий пакет вверху слева'],
 ['Le sachet à droite du paquet transparent, en bas','Пакет справа от прозрачной упаковки в нижнем ряду']
],1,'Le sachet placé en haut, au centre, porte la mention anglaise « NON-ADHERENT DRESSING ». « GLOVES » désigne les gants.','На пакете вверху по центру написано «NON-ADHERENT DRESSING», то есть «неприлипающая повязка». «GLOVES» означает «перчатки».'),
q(5,'6904','Je veux me faire entendre d’une autre personne qui pourrait aider. À quoi servent les objets visibles sur la photo ?','Я хочу привлечь внимание человека, который может помочь. Для чего предназначены предметы на снимке?',[
 ['Ils éclairent le sol comme une petite lampe','Они освещают землю, как маленькие фонарики'],
 ['Ils rendent visible la position par un faisceau lumineux','Они обозначают место лучом света'],
 ['Ils émettent un signal sonore quand on y souffle','Они издают звуковой сигнал, когда в них дуют'],
 ['Ils dégagent les vitres embuées en les raclant','Ими очищают запотевшие стёкла']
],2,'Ce sont deux sifflets à cordon ; on distingue l’embout et les ouvertures du sifflet de gauche. Ils peuvent attirer l’attention à proximité, sans remplacer l’alerte aux secours.','Это два свистка на шнурках; у свистка слева видны мундштук и отверстия. Они могут привлечь внимание людей поблизости, но не заменяют вызов спасателей.'),
q(5,'6905','Quel détail visible faut-il préciser si l’on décrit aux secours l’accès à cette zone de baignade surveillée ?','Какую видимую деталь нужно уточнить при описании спасателям доступа к этой зоне купания под присмотром?',[
 ['Une rampe descend vers l’eau depuis un quai en bois','Спуск ведёт в воду с деревянного причала'],
 ['Une embarcation bloque l’ouverture dans la glace','Лодка перекрывает прорубь'],
 ['Une passerelle franchit toute la zone d’eau','Мостик пересекает всю открытую воду'],
 ['Une échelle débouche dans l’eau à la limite de la glace','Лестница спускается в воду у края льда']
],3,'Au milieu de l’image, deux montants avec des barreaux plongent dans l’eau au bord de l’ouverture. Leur présence ne signifie pas que le reste de la glace est praticable.','В центре снимка видны две стойки с перекладинами: лестница уходит в воду у края проруби. Это не означает, что по остальному льду безопасно ходить.'),
q(5,'6907','Dans cette rue, je vois un véhicule de secours au premier plan. Quel détail indique que l’intervention s’étend aussi plus loin devant lui ?','На этой улице видна машина спасателей на переднем плане. Какой признак показывает, что впереди тоже работают спасатели?',[
 ['Des feux bleus sont allumés sur un deuxième véhicule plus loin','Дальше ещё у одной машины включены синие проблесковые огни'],
 ['Un deuxième véhicule recule avec ses feux blancs','Вторая машина сдаёт назад с включёнными белыми фонарями'],
 ['Un panneau de déviation couvre toute la rue','Указатель объезда перекрывает всю улицу'],
 ['Une seconde ambulance est placée derrière le photographe','Вторая машина скорой помощи находится позади фотографа']
],0,'On voit les feux bleus des deux véhicules : l’un est proche, l’autre se trouve plus loin, derrière les voitures garées. Je garde mes distances et laisse l’accès libre.','Видны синие огни двух машин: одна близко, другая дальше, за припаркованными автомобилями. Я держусь на расстоянии и оставляю проезд свободным.'),
];
