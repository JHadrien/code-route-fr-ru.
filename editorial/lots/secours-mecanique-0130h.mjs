/* Observations bilingues sur photos originales, distinctes entre les lots. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0130-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5201','En entrant dans l’atelier après une projection, quel élément de cet équipement permet de le distinguer d’un simple robinet ?','Что отличает это оборудование в мастерской от обычного крана, если в лицо попали брызги?',[
 ['Une prise de recharge étanche entourée de rouge','Герметичная розетка для зарядки с красной каймой'],
 ['Deux buses disposées à la même hauteur de part et d’autre du support','Два сопла на одинаковой высоте по обе стороны крепления'],
 ['Une grille de ventilation à trois bandes','Вентиляционная решётка с тремя полосами'],
 ['Un long bec unique orienté au centre','Один длинный носик, направленный к центру']
],1,'Les deux sorties symétriques repérables par leur entourage vert correspondent au lave-yeux, et non au seul bec d’un robinet.','Два симметричных выхода с зелёными ободками относятся к устройству для промывания глаз, а не к обычному крану с одним носиком.'),
q(5,'5203','Quelle zone est entourée de bandes dans cette démonstration ?','Какая часть тела обёрнута бинтом на этой демонстрации?',[
 ['Le coude et le haut du bras','Локоть и верхняя часть руки'],
 ['Le genou du participant assis','Колено сидящего участника'],
 ['Le cou et l’arrière de la tête','Шея и затылок'],
 ['La main et le poignet de l’homme assis','Кисть и запястье сидящего мужчины']
],3,'Le participant debout travaille sur l’extrémité du bras appuyé sur la table : les bandes sont autour de la main et du poignet, pas autour du coude.','Стоящий участник работает с кистью лежащей на столе руки: бинт обёрнут вокруг кисти и запястья, а не локтя.'),
q(7,'5205','Que montrent les zones cerclées sur cette photo du pneu ?','Что показано в отмеченных кружками местах на шине?',[
 ['Deux bouchons de valve enfoncés dans le pneu','Два колпачка вентиля, вдавленные в шину'],
 ['Des corps étrangers pris dans la gomme','Посторонние предметы, застрявшие в резине'],
 ['De petits ponts de gomme au fond des rainures et leur repère sur le bord','Небольшие перемычки из резины на дне канавок и метка у края'],
 ['Un emplacement pour fixer une chaîne à neige','Места крепления цепей противоскольжения']
],2,'Les deux cercles du haut montrent des barrettes dans les rainures ; celui du bas repère leur emplacement sur l’épaulement. Les barrettes servent de témoins d’usure.','В двух верхних кругах видны перемычки в канавках, в нижнем — их указатель у края протектора. Перемычки служат индикаторами износа.'),
q(7,'5206','Quel équipement est visible au sol, à côté du passage de roue dont la roue a été déposée ?','Какое оборудование видно на земле рядом с колёсной аркой, где колесо снято?',[
 ['Un cric rouleur rouge avec son long manche','Красный подкатной домкрат с длинной рукояткой'],
 ['Une chandelle fixe triangulaire rouge','Красная стационарная опора треугольной формы'],
 ['Un triangle de présignalisation rouge sans manche','Красный знак аварийной остановки без рукоятки'],
 ['Une cale rouge appuyée contre le pneu visible','Красный противооткатный упор у видимой шины']
],0,'Le bâti rouge et le long levier sont ceux d’un cric rouleur. Une photo ne permet pas de confirmer la stabilité de l’ensemble ; un cric seul n’est pas un support pour travailler sous une voiture.','Красная рама и длинный рычаг принадлежат подкатному домкрату. По фото нельзя подтвердить устойчивость; одного домкрата недостаточно, чтобы работать под автомобилем.'),
q(7,'5207','À quel endroit le liquide est-il versé sur cette photo ?','Куда заливают жидкость на фото?',[
 ['Dans le logement qui porte le capuchon rouge','В гнездо с красным колпачком'],
 ['Directement sur le dessus de la batterie','Прямо на верхнюю часть аккумулятора'],
 ['Dans l’ouverture au-dessus du tuyau argenté à droite','В отверстие над серебристой трубкой справа'],
 ['Dans l’orifice circulaire à gauche de la batterie','В круглое отверстие слева от аккумулятора']
],3,'Le filet de liquide tombe dans l’ouverture ronde à gauche de la batterie, sans entrer en contact avec sa borne rouge. Pour son véhicule, il faut vérifier le pictogramme du réservoir et la notice ; la couleur d’un liquide ne suffit pas à l’identifier.','Струя попадает в круглое отверстие слева от аккумулятора, не затрагивая красную клемму. На своей машине проверяйте значок бачка и руководство: цвет жидкости не определяет её назначение.'),
q(7,'5208','Quel constat est possible sur la position des essuie-glaces à l’avant de ce véhicule immobile ?','Что можно сказать о положении передних стеклоочистителей этой неподвижной машины?',[
 ['Les deux balais sont rangés à l’horizontale en bas du pare-brise','Обе щётки лежат горизонтально у нижнего края стекла'],
 ['Les deux bras sont relevés et écartés du pare-brise','Оба рычага подняты и отведены от стекла'],
 ['Seul le bras à gauche de l’image est relevé','Поднят только рычаг слева на фото'],
 ['Les bras ont tous deux été démontés','Оба рычага сняты']
],1,'Deux bras se distinguent, chacun éloigné de sa position de repos au bas de la vitre. Avant de partir, il faut qu’ils retrouvent leur position d’usage.','Видны два рычага, оба отведены от обычного положения у нижнего края стекла. Перед поездкой стеклоочистители нужно вернуть в рабочее положение.'),
q(5,'5212','Quelle protection de la peau est déjà en place dans ce gros plan ?','Какое средство уже наложено на кожу на этом крупном плане?',[
 ['Une bande de maintien enroulée autour du genou','Фиксирующий бинт, обёрнутый вокруг колена'],
 ['Une attelle rigide attachée avec deux sangles','Жёсткая шина с двумя ремнями'],
 ['Un petit pansement adhésif directement sur la peau','Небольшой пластырь непосредственно на коже'],
 ['Une compresse maintenue uniquement à la main','Салфетка, которую удерживают только рукой']
],2,'Le rectangle souple imprimé est collé directement sur la peau : il ne fait pas le tour de la jambe. L’état de la peau qu’il recouvre ne peut pas être évalué sur l’image.','Мягкий прямоугольник с рисунками приклеен непосредственно к коже и не охватывает ногу. Состояние кожи под ним по кадру оценить нельзя.'),
];
