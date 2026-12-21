/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm1430-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'7201','À l’étranger, à quoi sert l’emplacement indiqué par cette pancarte rouge ?','Для чего предназначено место, обозначенное этой красной табличкой за границей?',[
 ['À déclencher une alarme au moyen d’un bouton','Подать сигнал тревоги нажатием кнопки'],
 ['À stocker des extincteurs en libre accès','Хранить огнетушители в свободном доступе'],
 ['À regrouper les personnes évacuées en cas d’incendie','Собирать эвакуированных людей при пожаре'],
 ['À réserver un emplacement de stationnement aux pompiers','Резервировать место стоянки для пожарных']
],2,'On lit « Fire Assembly Point » : c’est un point de rassemblement après évacuation, et non une borne d’alarme ou une réserve de matériel.','Надпись «Fire Assembly Point» означает место сбора после эвакуации, а не пожарный извещатель или место хранения оборудования.'),
q(5,'7203','Sur cette route à l’étranger, lequel des panneaux indique l’itinéraire d’évacuation ?','Какой из знаков на этой дороге за границей указывает путь эвакуации?',[
 ['Le panneau du haut avec la flèche vers le haut','Верхний знак со стрелкой вверх'],
 ['Le panneau du milieu avec un vélo','Средний знак с велосипедом'],
 ['Le panneau orange à droite','Оранжевый знак справа'],
 ['Aucun : il n’y a ici qu’une indication sur la circulation des vélos','Ни один: здесь есть только указание для велосипедистов']
],0,'La flèche du panneau supérieur est accompagnée des mots « EVACUATION ROUTE ». Le panneau au vélo, plus bas, donne une autre information.','Возле стрелки на верхнем знаке написано «EVACUATION ROUTE». Нижний знак с велосипедом сообщает о другом.'),
q(5,'7204','Les deux flacons sont fixés au mur de ce local. D’après le marquage, à quel usage est destinée cette station ?','Два флакона закреплены на стене помещения. Для чего предназначена эта станция согласно надписи?',[
 ['Donner de l’eau potable','Для питьевой воды'],
 ['Nettoyer des lunettes de sécurité','Для очистки защитных очков'],
 ['Désinfecter les mains','Для дезинфекции рук'],
 ['Rincer les yeux en urgence','Для экстренного промывания глаз']
],3,'Le panneau central porte « EMERGENCY EYEWASH STATION » et montre un œil. Il identifie le matériel, sans indiquer à lui seul la conduite à tenir pour un produit donné.','На центральной табличке написано «EMERGENCY EYEWASH STATION» и изображён глаз. Так обозначено оборудование; сама надпись не определяет, что делать при попадании конкретного вещества.'),
q(5,'7205','Dans ce couloir, où se trouve le dispositif pour donner l’alarme incendie ?','Где в этом коридоре находится устройство для подачи пожарной тревоги?',[
 ['Dans le petit boîtier rouge fixé sous la notice murale','В небольшом красном блоке под настенной инструкцией'],
 ['Sur la poignée de l’extincteur au sol','На рукоятке огнетушителя у пола'],
 ['Sur le rebord inférieur de la vitre de la porte','На нижнем краю стекла двери'],
 ['Sur la petite plaque à droite qui signale l’extincteur','На маленькой табличке справа, обозначающей огнетушитель']
],0,'Le déclencheur est dans le petit boîtier rouge séparé, sous la notice. L’extincteur est le grand cylindre rouge situé plus bas.','Пожарный извещатель находится в отдельном маленьком красном блоке под инструкцией. Огнетушитель — это большой красный цилиндр ниже.'),
q(5,'7206','Je cherche la couverture de survie dans cette petite trousse. Dans quel compartiment son emballage est-il visible ?','Я ищу изотермическое одеяло в этой маленькой аптечке. В каком отделении видна его упаковка?',[
 ['À gauche, en haut de la trousse','Слева в верхней части аптечки'],
 ['À droite, au-dessus du livret','Справа над инструкцией'],
 ['À gauche, en bas de la trousse','Слева в нижней части аптечки'],
 ['À droite, seul sur le bord de la fermeture','Справа у самого края застёжки']
],2,'Le paquet en bas à gauche porte notamment la mention « Couverture de survie ». Le paquet au-dessus et le livret de l’autre côté sont distincts.','На упаковке внизу слева видна надпись «Couverture de survie», то есть «изотермическое одеяло». Выше лежит другой пакет, а с другой стороны — инструкция.'),
q(5,'7207','À quel endroit le panneau demande-t-il de ne pas faire obstacle au passage des secours ?','Какой участок знак просит не перекрывать, чтобы оставить доступ спасателям?',[
 ['Devant la rangée de voitures garées au fond','Перед рядом припаркованных машин в глубине'],
 ['Au débouché du trottoir le long du mur à droite','Там, где заканчивается тротуар у стены справа'],
 ['Au pied du poteau de signalisation près de l’arbre','У основания дорожного столба возле дерева'],
 ['Devant la barrière noire, entre les deux îlots','Перед чёрным шлагбаумом между двумя островками']
],3,'Le panneau « Emergency access / Do not obstruct » est fixé sur la barrière noire entre les îlots. Il s’agit du passage à laisser libre, même si la barrière est fermée sur la photo.','Табличка «Emergency access / Do not obstruct» закреплена на чёрном шлагбауме между островками. Этот проезд надо оставить свободным, даже если на снимке шлагбаум закрыт.'),
q(5,'7208','Après ce glissement de terrain, quel repère visuel puis-je signaler aux secours pour décrire le chemin déjà emprunté par les intervenants ?','Какой видимый ориентир после оползня поможет описать спасателям путь, которым уже воспользовались сотрудники?',[
 ['Des plaques plates posées sur la boue','Плоские щиты, уложенные на грязи'],
 ['Un escalier en béton derrière les arbres','Бетонная лестница за деревьями'],
 ['Une route peinte de lignes blanches','Дорога с белой разметкой'],
 ['Une passerelle suspendue au-dessus du terrain','Подвесной мостик над участком']
],0,'Des plaques claires traversent la zone boueuse jusqu’aux intervenants. Je peux donner ce repère sans conclure que le passage est sûr pour le public.','Светлые щиты тянутся по грязи к сотрудникам. Я могу сообщить об этом ориентире, но не считаю проход безопасным для всех.'),
q(5,'7210','Le véhicule de secours franchit la zone. Quel indice visible me dissuade de m’y engager à mon tour ?','Машина спасателей проезжает этот участок. Какой видимый признак говорит, что мне не следует ехать следом?',[
 ['Un véhicule remorque un autre au milieu de ma voie','Одна машина буксирует другую посередине моей полосы'],
 ['Un contre-jour m’empêche de distinguer les feux','Встречный свет мешает различить огни'],
 ['Une nappe d’eau recouvre largement la chaussée','Вода покрывает значительную часть проезжей части'],
 ['Des branches bloquent tous les accès à la route','Ветки перекрывают все подъезды к дороге']
],2,'On voit l’eau recouvrir la chaussée et les roues projeter de grandes gerbes. Le passage d’une ambulance ne rend pas la route praticable : je ne m’y engage pas.','Вода закрывает дорожное полотно, из-под колёс летят большие брызги. Проезд машины скорой помощи не означает, что дорога проходима: я туда не въезжаю.'),
];
