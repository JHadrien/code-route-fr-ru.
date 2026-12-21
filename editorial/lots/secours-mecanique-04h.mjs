/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm04-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(7,'5703','À quel circuit appartient le tube coudé avec une tresse métallique que désigne la main ?','К какой системе относится изогнутая труба с металлической оплёткой, на которую указывает рука?',[
 ['Le circuit d’échappement','К системе выпуска отработавших газов'],
 ['Le circuit électrique haute tension','К высоковольтной электрической системе'],
 ['La commande de direction reliée au volant','К приводу рулевого управления'],
 ['L’arrivée de liquide aux gicleurs de pare-brise','К подаче жидкости в сопла стеклоомывателя']
],0,'La main indique un tube de grand diamètre raccordé à une partie tressée : c’est un tronçon de l’échappement visible sous le plancher. La photo ne permet pas de confirmer son étanchéité.','Рука указывает на трубу большого диаметра, соединённую с участком в металлической оплётке. Это часть выхлопной системы под днищем. По фото нельзя проверить её герметичность.'),
q(7,'5705','Quel détail visible de ces petites masses d’équilibrage montre qu’elles peuvent se fixer au bord d’une jante ?','Какая видимая деталь на этих балансировочных грузиках позволяет закреплять их на краю колёсного диска?',[
 ['De longues tiges filetées qui traversent la roue','Длинные резьбовые стержни, проходящие через колесо'],
 ['De larges poignées destinées à être serrées à la main','Широкие рукоятки для затяжки вручную'],
 ['De petites agrafes métalliques sur les masses','Металлические скобы на самих грузиках'],
 ['Des ventouses transparentes pour la surface du pneu','Прозрачные присоски для поверхности шины']
],2,'Plusieurs masses portent une petite agrafe métallique. Ce type de pièce compense un déséquilibre de la roue ; ce n’est ni un écrou de fixation ni un témoin d’usure.','На нескольких грузиках видны небольшие металлические скобы. Такие детали компенсируют дисбаланс колеса: это не крепёжные гайки и не индикаторы износа.'),
q(7,'5708','Quelle pièce d’entraînement le mécanicien tient-il au-dessus du compartiment moteur ?','Какую деталь привода механик держит над моторным отсеком?',[
 ['Une courroie souple formant une boucle','Гибкий ремень, образующий петлю'],
 ['Un engrenage rigide à grandes dents','Жёсткая шестерня с крупными зубьями'],
 ['Une chaîne métallique à maillons apparents','Металлическая цепь с видимыми звеньями'],
 ['Un tuyau ouvert, terminé par deux raccords','Незамкнутая трубка с двумя штуцерами']
],0,'La pièce noire et plate forme une boucle continue sans raccord. La photo montre une courroie d’accessoires ; elle ne permet pas de vérifier son montage ni sa tension.','Чёрная плоская деталь образует замкнутую петлю без соединительных штуцеров. Это приводной ремень навесного оборудования; по снимку нельзя проверить монтаж или натяжение.'),
q(7,'5711','Quel accessoire visible aide à guider le liquide vers l’ouverture de remplissage ?','Какой видимый предмет помогает направить жидкость в заливное отверстие?',[
 ['Une pompe électrique tubulaire noire','Чёрный трубчатый электронасос'],
 ['Un bac de vidange large et plat posé dessous','Широкий плоский поддон для слива, поставленный снизу'],
 ['Une jauge de niveau glissée sous le bouchon','Щуп уровня, вставленный под пробку'],
 ['Un entonnoir rouge en forme de cône','Красная конусная воронка']
],3,'Le cône rouge, entre la bouteille et l’ouverture, est un entonnoir. La couleur du contenant ne permet pas à elle seule de choisir le bon fluide.','Красный конус между бутылкой и отверстием — воронка. По цвету ёмкости нельзя определить, какая жидкость подходит.'),
q(7,'5712','Quel indice à droite de cette photo montre que la roue n’est pas encore remontée ?','Какая деталь справа показывает, что колесо ещё не установлено?',[
 ['Les goujons filetés ressortent du moyeu, sans jante devant eux','Резьбовые шпильки выступают из ступицы, и перед ними нет колёсного диска'],
 ['Le bord d’un enjoliveur vient recouvrir les écrous','Край колпака закрывает колёсные гайки'],
 ['La valve de gonflage dépasse de la jante en place','Вентиль выступает из установленного диска'],
 ['L’outil est posé sur le dessus du pneu monté','Инструмент лежит сверху на установленной шине']
],0,'À droite, les goujons sont visibles sans roue devant. Le cliché montre le moyeu dégagé, pas une roue fixée et serrée.','Справа видны шпильки без установленного колеса. На фото открытая ступица, а не закреплённое колесо с затянутыми гайками.'),
q(7,'5713','Où est placé le dispositif noir de récupération visible dans cet atelier ?','Где находится видимое на фото чёрное устройство для сбора жидкости?',[
 ['Sur le toit du véhicule bleu, au fond de l’atelier','На крыше синего автомобиля в глубине мастерской'],
 ['Sous le véhicule blanc soulevé, à hauteur de l’intervenant en rouge','Под поднятым белым автомобилем рядом с человеком в красном'],
 ['À droite de la zone de levage, derrière le cône orange au fond','Справа от подъёмника за дальним оранжевым конусом'],
 ['Directement sous le pneu arrière du véhicule bleu','Прямо под задней шиной синего автомобиля']
],1,'Le récupérateur noir à large coupelle se trouve sous la voiture blanche. La photo ne montre pas quel liquide est recueilli ni si une vidange est en cours.','Чёрный сборник с широкой чашей находится под белой машиной. По фото нельзя узнать, какая жидкость собирается и выполняется ли слив в этот момент.')
];
