/* Lot éditorial FR/RU ; sources des photos dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
// Pieds éloignés des parties mobiles : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842344/
q(8,"up0530-reposepied","Quel élément visible sert à placer le pied de l’enfant à distance des rayons, sur ce montage ?","Какой видимый элемент в этой конструкции помогает держать ногу ребёнка подальше от спиц?",[
 ["La caisse ajourée devant le guidon","Решётчатая корзина перед рулём"],
 ["Le logement noir à sangle claire, sur le côté du siège arrière","Чёрная опора со светлым ремешком сбоку заднего кресла"],
 ["Le haut du garde-boue de la roue avant","Верхняя часть крыла переднего колеса"],
 ["La pédale située sous le conducteur","Педаль под водителем"]
],1,"Le siège arrière possède un logement de pied avec une sangle claire, à côté de la roue arrière. Vérifier le réglage de chaque côté ; l’enfant ne doit pas pouvoir engager le pied dans une partie mobile.","У заднего кресла рядом с колесом видна опора для ноги со светлым ремешком. Проверьте регулировку с обеих сторон: нога ребёнка не должна попадать в движущиеся части."),
q(8,"up0530-bequille","Quel appui maintient le cycle rouge debout à l’arrêt avant d’installer un passager ?","Какая опора удерживает красный велосипед вертикально на стоянке перед посадкой пассажира?",[
 ["Une patte noire abaissée sous la partie centrale du cadre","Чёрная опора, опущенная под центральной частью рамы"],
 ["Le banc qui touche l’avant du guidon","Скамейка, к которой прислонена передняя часть руля"],
 ["Un poteau orange qui soutient le siège depuis l’arrière","Оранжевая стойка, которая подпирает кресло сзади"],
 ["Un câble attaché à l’arbre le plus proche","Трос, закреплённый на ближайшем дереве"]
],0,"La béquille noire rejoint le sol sous le cadre, devant la roue arrière. C’est un point d’appui visible, pas une garantie de stabilité pour y laisser un passager sans tenir le cycle.","Чёрная подножка опирается на землю под рамой перед задним колесом. Это видимая опора, но она не гарантирует устойчивость, если оставить пассажира на велосипеде без поддержки."),
q(3,"up0530-couche","Avant d’envisager un dépassement, quelle portion de route ne puis-je pas vérifier depuis le point de vue photographié ?","Какой участок дороги нельзя проверить с точки съёмки, прежде чем решать, можно ли обогнать?",[
 ["La bordure droite à hauteur du cycle chargé","Правый край дороги рядом с гружёным велосипедом"],
 ["La partie rougeâtre qui monte devant moi","Красноватый участок, поднимающийся впереди"],
 ["Le prolongement de la route au-delà du sommet et de la courbe","Продолжение дороги за вершиной подъёма и изгибом"],
 ["L’accotement en herbe au pied du panneau de droite","Травяную обочину у знака справа"]
],2,"La route disparaît sur la crête et s’infléchit vers les arbres. Je ne peux pas évaluer la circulation opposée au-delà : attendre de retrouver une visibilité adaptée avant de dépasser.","Дорога скрывается за вершиной подъёма и изгибается к деревьям. Встречное движение дальше не видно: обгоняйте только после того, как обзор станет достаточным."),
q(3,"up0530-roues","Pour évaluer la marge latérale autour de cet engin, à quel endroit sa silhouette s’élargit-elle au niveau des roues ?","Где на уровне колёс это транспортное средство становится шире, что нужно учитывать при выборе бокового интервала?",[
 ["À l’avant, où deux roues sont visibles de part et d’autre","Спереди, где по обеим сторонам видны два колеса"],
 ["Au milieu, exactement sous la selle","Посередине прямо под седлом"],
 ["À la hauteur du petit phare, sans élargissement à l’arrière","На уровне маленькой фары, без расширения сзади"],
 ["À l’arrière, où deux roues encadrent la grande structure","Сзади, где два колеса расположены по бокам крупной конструкции"]
],3,"On voit une seule roue à l’avant à droite de l’image, mais deux roues sous la large partie arrière. Garder une marge autour de tout l’engin, pas seulement autour de la roue avant.","Справа на снимке видна одна передняя шина, а под широкой задней частью — два колеса. Оставляйте место вокруг всей машины, а не только у переднего колеса."),
q(3,"up0530-caisson","Si ce cycle sort d’une allée, quelle particularité explique pourquoi la roue avant peut apparaître bien avant la personne qui le conduit ?","Если этот велосипед выезжает из проезда, какая особенность объясняет, почему переднее колесо может стать видно задолго до велосипедиста?",[
 ["Il existe une longue partie de cadre avec une caisse entre le guidon et la roue avant","Между рулём и передним колесом расположен длинный участок рамы с ящиком"],
 ["Le guidon est au-dessus de la roue avant sans espace entre les deux","Руль находится прямо над передним колесом, без промежутка"],
 ["Un porte-bagages derrière la selle prolonge seulement l’arrière","Багажник за седлом удлиняет только заднюю часть"],
 ["Le cycle n’a pas de roue distincte à l’avant","У велосипеда нет отдельного переднего колеса"]
],0,"La roue qui se trouve à gauche est très en avant de la selle et du guidon, au-delà de la caisse. Au débouché d’une allée, une partie de l’engin peut donc être visible avant son conducteur.","Колесо слева находится далеко впереди седла и руля, за ящиком. При выезде из проезда часть велосипеда может показаться раньше самого велосипедиста."),
q(8,"up0530-sangles","Où voit-on les sangles qui indiquent un aménagement pour retenir des passagers, plutôt qu’une caisse vide pour des colis ?","Где на снимке видны ремни, указывающие на приспособление для удержания пассажиров, а не на пустой грузовой ящик?",[
 ["Sur le porte-bagages noir au-dessus de la roue arrière","На чёрном багажнике над задним колесом"],
 ["Sur la face extérieure de la grande paroi en bois, près de la roue","Снаружи большой деревянной стенки возле колеса"],
 ["Sur l’assise rouge à pois à l’intérieur de la caisse","На сиденье в красный горошек внутри ящика"],
 ["Autour de la selle unique du conducteur","Вокруг единственного седла велосипедиста"]
],2,"Les sangles noires se détachent sur le tissu rouge, dans la caisse. Elles montrent un équipement destiné aux passagers, mais l’image seule ne permet pas de confirmer le nombre de places utilisables ni son homologation.","Чёрные ремни заметны на красной ткани внутри ящика. Они указывают на пассажирское оборудование, но по одному фото нельзя подтвердить число разрешённых мест или сертификацию."),
q(8,"up0530-deuxsieges","Comment les deux passagers sont-ils disposés derrière la personne qui pédale ?","Как расположены два пассажира позади велосипедиста?",[
 ["L’un à côté de l’autre sur une banquette large","Рядом друг с другом на широкой скамье"],
 ["L’un derrière l’autre, dans deux sièges à dossier distincts","Друг за другом в двух отдельных креслах со спинками"],
 ["L’un devant le guidon et l’autre derrière la selle","Один перед рулём, другой за седлом"],
 ["Dans la même remorque à distance de la roue arrière","В одном прицепе на расстоянии от заднего колеса"]
],1,"Les deux dossiers sont séparés et alignés à l’arrière du cycle, pas sur une remorque. Chaque place doit convenir à son passager et être utilisée selon les limites du cycle et des sièges.","Две отдельные спинки расположены друг за другом сзади велосипеда, а не в прицепе. Каждое место должно подходить своему пассажиру и использоваться в пределах, указанных для велосипеда и кресел."),
q(3,"up0530-poste","Quel indice du véhicule photographié invite à ne pas se fier uniquement au bruit pour détecter son arrivée ?","Какая деталь на показанной машине напоминает, что при её приближении нельзя ориентироваться только на шум?",[
 ["Le mot « électrique » sur le coffre derrière le conducteur","Слово «электрический» на ящике позади водителя"],
 ["Une sirène bleue allumée au-dessus du casque","Синяя сирена, включённая над шлемом"],
 ["Une inscription qui indique que le moteur est à essence","Надпись о бензиновом двигателе"],
 ["Un avertisseur à la main déjà actionné sur le trottoir","Ручной звуковой сигнал, который уже подают с тротуара"]
],0,"L’inscription verte sur le coffre indique « véhicule électrique ». Ce type d’engin peut être discret à faible allure ; vérifier visuellement sa trajectoire plutôt que compter sur le bruit seul.","Зелёная надпись на ящике указывает, что машина электрическая. На малой скорости такой транспорт может быть тихим; смотрите, куда он движется, а не полагайтесь только на звук."),
q(3,"up0530-tandem","Que dois-je prendre en compte dans cette scène avant de dépasser les deux personnes casquées ?","Что нужно учесть в этой ситуации перед обгоном двух людей в шлемах?",[
 ["Elles sont côte à côte sur deux cycles courts et indépendants","Они едут рядом на двух коротких велосипедах"],
 ["Une personne descend déjà d’un vélo d’enfant à l’arrêt","Один человек уже сходит с остановленного детского велосипеда"],
 ["Elles sont l’une derrière l’autre sur un même cycle allongé et chargé ; une voiture arrive en face","Они едут друг за другом на одном длинном гружёном велосипеде; навстречу приближается машина"],
 ["Elles occupent une voie isolée de la chaussée par une barrière","Они едут по полосе, отделённой от дороги ограждением"]
],2,"Les deux personnes partagent un tandem portant des sacoches ; la voiture blanche est visible de face. Tenir compte de la longueur et de la largeur du cycle entier, puis attendre un passage sûr.","Два человека едут на тандеме с сумками; белая машина видна спереди. Учитывайте длину и ширину всего велосипеда и ждите безопасной возможности для обгона."),
q(3,"up0530-assisebasse","Qu’est-ce qui peut rendre cet usager moins visible derrière un autre véhicule, par comparaison avec un cycliste en position habituelle ?","Что может делать этого участника движения менее заметным за другой машиной по сравнению с обычной посадкой велосипедиста?",[
 ["Son assise est basse et inclinée sur un châssis proche du sol","Его сиденье расположено низко и наклонено на раме близко к земле"],
 ["Son dossier est dressé au-dessus de la tête des personnes debout","Спинка возвышается над головами стоящих людей"],
 ["Il est debout sur une plateforme au-dessus des roues","Он стоит на площадке над колёсами"],
 ["Il porte un chargement haut qui dépasse largement son propre corps","Он везёт высокий груз, выступающий далеко над ним"]
],0,"La personne est assise bas, dos incliné et jambes vers l’avant. Derrière une voiture ou un obstacle, cette faible hauteur peut la masquer : rechercher les usagers bas dans le champ de vision.","Человек сидит низко, отклонившись назад и вытянув ноги вперёд. За машиной или препятствием из-за малой высоты его можно не заметить: следите и за низко расположенными участниками."),
];
