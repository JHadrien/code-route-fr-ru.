/* Authentic, individually checked photo-observation questions. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(2,"crs-deux-chaussees","La voiture grise est à ma gauche. Comment reconnaître la séparation entre notre chaussée et celle située tout à gauche ?","Серая машина находится слева от меня. Что отделяет нашу проезжую часть от проезжей части у левого края кадра?",[
 ["Une simple ligne blanche discontinue entre la voiture grise et moi","Обычная белая прерывистая линия между мной и серым автомобилем"],
 ["Des potelets souples entre la voiture grise et moi","Гибкие столбики между мной и серым автомобилем"],
 ["Un terre-plein borduré, à gauche de la voiture grise","Разделительная полоса с бордюрами слева от серого автомобиля"],
 ["Aucune séparation n’est visible dans le cadre","Никакой разделительной полосы в кадре нет"]
],2,"La ligne discontinue sépare deux voies sur notre chaussée. Le terre-plein, entre deux bordures, se trouve à gauche de ces deux voies.","Прерывистая линия разделяет две полосы нашей проезжей части. Разделительный участок между бордюрами находится слева от обеих полос."),
q(2,"crs-rampe-mairie","Après avoir franchi les bandes blanches, où se situe l’accès sans marches à la partie surélevée devant les portes ?","Где после перехода находится вход без ступеней на приподнятую площадку перед дверями?",[
 ["Près du débouché du passage, par le bord gauche du garde-corps","Рядом с выходом с перехода, у левого края ограждения"],
 ["À droite du bâtiment, sous le toit du fond","Справа от здания, под крышей в глубине"],
 ["Au milieu, en franchissant le garde-corps blanc","Посередине, через белое ограждение"],
 ["À l’extrémité droite, après les marches visibles","У правого края, за видимыми ступенями"]
],0,"L’entrée basse de la rampe est près du débouché de la traversée. Elle commence à gauche du garde-corps ; les marches sont à l’autre bout.","Нижний вход на пандус находится рядом с выходом с перехода, слева от ограждения. Ступени расположены с противоположной стороны."),
q(0,"crs-interdit-retour","En plus du signal lumineux, quel mouvement le panneau rond juste en dessous interdit-il ?","Какой манёвр запрещает круглый знак непосредственно под светофором?",[
 ["Tourner à gauche","Повернуть налево"],
 ["Tourner à droite","Повернуть направо"],
 ["Continuer tout droit","Проехать прямо"],
 ["Faire demi-tour","Развернуться"]
],3,"La flèche noire revient sur elle-même, et la barre rouge interdit ce demi-tour. Le panneau ne représente pas un simple angle droit.","Чёрная стрелка разворачивается в обратную сторону, а красная черта запрещает разворот. На знаке изображён не обычный поворот под прямым углом."),
q(2,"crs-balisage-personnel","Si je circule sur la partie de chaussée laissée libre, quel indice m’oblige à garder une marge au-delà du simple encombrement du véhicule de chantier ?","Если я еду по свободной части дороги, какая видимая деталь требует оставить дополнительный запас, а не просто объехать рабочую машину?",[
 ["Un piéton intervient à pied à proximité immédiate des voies","На дороге рядом с проездом работает человек"],
 ["Les ouvriers se trouvent derrière une clôture fixe hors de la chaussée","Рабочие стоят за стационарным ограждением вне дороги"],
 ["Un bus attend dans un arrêt en retrait","Автобус ждёт в заездном кармане"],
 ["Une barrière pleine isole entièrement la zone de travail","Сплошное ограждение полностью отделяет рабочую зону"]
],0,"Un agent se tient debout sur la chaussée à côté du véhicule de chantier, avec un outil au sol. Le balisage est constitué de cônes, pas d’un écran rigide. La photo ne sert pas à apprendre les règles françaises des lignes jaunes.","Рабочий стоит на проезжей части у рабочей машины с инструментом. Рабочую зону отмечают конусы, а не сплошное ограждение. Снимок не иллюстрирует французские правила жёлтой разметки."),
q(2,"crs-voute-roche","J’arrive avec un véhicule large. Pourquoi le passage au pied de la falaise laisse-t-il peu de marge pour croiser un autre véhicule ?","Я подъезжаю на широком автомобиле. Почему на участке у скалы мало места для разъезда со встречной машиной?",[
 ["Il n’y a de place que dans un couloir provisoire délimité par des cônes","Проехать можно только по временному коридору между конусами"],
 ["Les limites sont fixes : roche d’un côté et parapet maçonné de l’autre","Края дороги жёсткие: скала с одной стороны, каменный парапет с другой"],
 ["Une bande centrale est réservée aux autobus","Центральная полоса выделена для автобусов"],
 ["Un rang de voitures en stationnement dépasse sur la chaussée","Ряд припаркованных машин выступает на проезжую часть"]
],1,"L’ouverture est taillée dans la roche, avec une paroi qui borde directement la route à gauche. Le parapet à droite laisse peu de marge latérale.","Проём вырублен в скале, которая непосредственно ограничивает дорогу слева. Каменный парапет справа также не оставляет места для бокового манёвра."),
q(0,"crs-depassement-marchandises","Quel type de manœuvre vise le panneau circulaire sur le terre-plein, avant l’ouvrage ?","Какой манёвр регулирует круглый знак на разделительной полосе перед сооружением?",[
 ["Le stationnement du côté droit","Стоянку на правой стороне"],
 ["Le demi-tour pour tous les conducteurs","Разворот для всех водителей"],
 ["Le dépassement pour les véhicules de transport de marchandises concernés","Обгон для грузовых транспортных средств, подпадающих под ограничение"],
 ["Le franchissement d’une hauteur maximale pour tous les véhicules","Проезд при превышении ограниченной высоты для всех машин"]
],2,"Le panneau montre un poids lourd rouge à côté d’une voiture noire : c’est une interdiction de dépassement visant certains véhicules de transport de marchandises, pas un gabarit d’entrée. Le panonceau est trop petit pour être lu ici.","На знаке рядом с чёрным автомобилем изображён красный грузовик. Это запрет обгона для определённых грузовых транспортных средств, а не ограничение по габаритам. Дополнительная табличка слишком мала для чтения на этом снимке."),
q(0,"crs-priorite-opposes","Si une voiture arrive en face au moment où j’aborde le passage et que nous ne pouvons pas nous croiser, que m’impose la signalisation devant moi ?","Если у въезда в проезд появляется встречная машина и разъехаться нельзя, что предписывает мне знак передо мной?",[
 ["M’engager le premier","Проехать первым"],
 ["M’engager en même temps que l’autre véhicule","Въехать одновременно со встречной машиной"],
 ["Laisser passer le véhicule venant en face avant de m’engager","Пропустить встречную машину, прежде чем въезжать"],
 ["M’arrêter obligatoirement même si aucun véhicule n’arrive","Обязательно остановиться, даже если встречных машин нет"]
],2,"Le panneau du bas a un cercle rouge et deux flèches opposées. La flèche dirigée vers le haut est rouge : je dois laisser passer la circulation qui vient de l’autre côté.","На нижнем знаке красная кайма и две стрелки в противоположных направлениях. Стрелка вверх красная: я должен уступить встречному транспорту."),
q(0,"crs-distance-panneau","À quelle distance le grand panneau de droite annonce-t-il le début du sens interdit dans ma direction ?","Через какое расстояние, по большому знаку справа, начнётся запрет въезда в моём направлении?",[
 ["Immédiatement au niveau du panneau","Сразу у знака"],
 ["À 25 mètres après ce panneau","Через 25 метров после знака"],
 ["À 25 mètres avant ce panneau","За 25 метров до знака"],
 ["À 250 mètres après ce panneau","Через 250 метров после знака"]
],1,"La petite plaque blanche annonce « 25 m ». On distingue les deux panneaux répétés plus loin, à l’entrée de la section qu’on ne doit pas emprunter dans ce sens.","На белой табличке указано «25 м». Дальше видны два повторных знака у начала участка, на который нельзя въезжать в этом направлении."),
q(2,"crs-rampe-virage","En approchant de cet accès, quelle forme de route le panneau triangulaire du premier plan me demande-t-il d’anticiper ?","К какому изменению направления дороги предлагает подготовиться треугольный знак на переднем плане?",[
 ["Un virage vers la gauche","Поворот налево"],
 ["Deux virages, le premier à gauche","Два поворота, первый налево"],
 ["Un rétrécissement simultané à gauche et à droite","Сужение с двух сторон"],
 ["Un virage vers la droite","Поворот направо"]
],3,"Le tracé noir unique s’incurve vers la droite. Le chiffre sous ce panneau répond à une autre question : la limite de vitesse affichée.","Единственная чёрная линия изгибается вправо. Число под этим знаком относится к другому указанию — ограничению скорости."),
q(0,"crs-insertion","J’arrive par l’accès que longe le panneau triangulaire au premier plan. Si un véhicule circule déjà sur la voie que je souhaite rejoindre, que dois-je faire ?","Я подъезжаю по примыканию рядом с треугольным знаком на переднем плане. Как мне действовать, если по полосе, на которую я хочу выехать, уже движется автомобиль?",[
 ["Le laisser passer si je ne peux pas m’insérer sans le gêner","Уступить ему, если я не могу выехать, не создав помехи"],
 ["M’imposer parce que j’arrive de la droite","Выехать первым, потому что я нахожусь справа"],
 ["Forcer son changement de voie, dès que je suis au niveau du panneau","Заставить его перестроиться, как только я поравняюсь со знаком"],
 ["M’arrêter systématiquement même si l’insertion est libre","В любом случае остановиться, даже если выезд свободен"]
],0,"Le triangle pointe en bas et la plaque porte « Cédez le passage ». Ce signal ne donne pas la priorité à l’accès et ne commande pas un arrêt systématique lorsque la circulation est libre.","Треугольник направлен вершиной вниз, а на табличке написано «Уступите дорогу». Примыкание не имеет преимущества, но обязательной остановки при свободной дороге нет."),
];
