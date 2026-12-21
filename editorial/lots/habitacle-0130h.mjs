const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h0130-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'start-stop','Dans cet habitacle, où est placée la commande de démarrage du moteur ?','Где в этом салоне находится кнопка запуска двигателя?',[
 ['Sur la grosse molette au centre, marquée AUTO','На большом центральном регуляторе с надписью AUTO'],
 ['Sur la palette rouge de la rangée du bas','На красной клавише в нижнем ряду'],
 ['À droite de la rangée de climatisation','Справа в ряду управления климатом'],
 ['Sur la molette qui affiche 21','На регуляторе, который показывает 21']
],1,'La palette rouge porte « START STOP » et se distingue des commandes du chauffage et de la climatisation. Avant de mettre en route un véhicule inconnu, je repère ses commandes à l’arrêt.','На красной клавише написано «START STOP». Она отличается от кнопок отопления и кондиционера. Перед запуском незнакомой машины нужно найти необходимые органы управления.'),
q(6,'remote','En partant de la gauche de la photo, quelle touche faut-il maintenir pour commander le coffre sur cette télécommande ?','Какую кнопку на брелоке нужно удерживать, чтобы открыть багажник, если считать слева на фото?',[
 ['La première','Первую'],['La deuxième','Вторую'],['La troisième','Третью'],['La quatrième','Четвёртую']
],2,'La troisième touche porte une silhouette de voiture avec le coffre ouvert et la mention HOLD. La quatrième indique un signal sonore, pas l’ouverture du coffre.','На третьей кнопке изображена машина с открытым багажником и написано HOLD. Четвёртая кнопка обозначает звуковой сигнал, а не открытие багажника.'),
q(6,'rear-camera','Sur l’image de la caméra, quelle configuration faut-il contrôler avant de poursuivre cette manœuvre ?','Какая обстановка видна на камере и требует проверки, прежде чем продолжать манёвр?',[
 ['Une grille fermée touche déjà presque le pare-chocs','Закрытые ворота уже почти касаются бампера'],
 ['Deux véhicules se font face de chaque côté','Две машины стоят друг напротив друга по сторонам'],
 ['Un mur plein barre toute la largeur de l’image','Сплошная стена перекрывает кадр по всей ширине'],
 ['Un passage pavé entre des battants ouverts','Вымощенный проезд между открытыми створками']
],3,'Le passage est pavé et les deux battants sont ouverts sur les côtés. Avant de reculer, je contrôle aussi les alentours et les zones que l’écran ne montre pas.','Проезд вымощен, а створки открыты по сторонам. Перед движением задним ходом нужно проверить и пространство вне поля зрения камеры.'),
q(6,'dual-control','Quel équipement inhabituel peut-on repérer devant le siège au premier plan ?','Какое необычное оборудование видно перед сиденьем на переднем плане?',[
 ['Un deuxième volant','Второй руль'],
 ['Une seconde pédale d’accélérateur, seule visible','Вторую педаль газа, единственную видимую'],
 ['Un deuxième frein de stationnement à main','Второй ручной стояночный тормоз'],
 ['Un écran rabattable devant le passager','Откидной экран перед пассажиром']
],0,'Deux volants sont visibles : l’un devant chaque siège avant. C’est une configuration de double commande particulière, pas l’équipement de série de toutes les voitures-écoles.','Виден руль перед каждым передним сиденьем. Это особая система дублирования управления, а не стандартное оборудование всех учебных машин.'),
q(6,'power-window','Combien de commandes principales de vitres peut-on distinguer sur ce panneau ?','Сколько основных клавиш управления стёклами видно на этой панели?',[
 ['Deux','Две'],['Trois','Три'],['Quatre','Четыре'],['Six','Шесть']
],2,'Quatre grandes bascules portent le même dessin de vitre, par groupes de deux. Les petites touches avec les cadenas ne sont pas des commandes individuelles de vitres.','На четырёх крупных клавишах, расположенных попарно, виден одинаковый значок стекла. Маленькие кнопки с замками не управляют отдельными стёклами.'),
q(1,'steering-hand','Où la main que l’on voit prend-elle appui sur le volant ?','На какую часть руля опирается видимая рука?',[
 ['Sur le haut de la jante, vers midi','На верхнюю часть обода, примерно на 12 часов'],
 ['Vers la branche gauche, plus bas que le centre','На левую спицу, немного ниже центра'],
 ['Au milieu du bouton d’avertisseur','На центр кнопки звукового сигнала'],
 ['Sur le haut de la branche droite','На верхнюю часть правой спицы']
],1,'Sur la photo, la main touche la branche qui part vers la gauche du centre. Le cadrage ne montre pas l’autre main. Pour mieux contrôler la trajectoire, je tiens le volant par son pourtour.','На фото рука касается спицы слева от центра руля. Второй руки в кадре нет. Для уверенного контроля направления руль держат за обод.'),
q(6,'mirror-fold','Quel symbole indique la commande de rabattement des rétroviseurs sur cette console ?','Какой значок на этой панели обозначает складывание зеркал?',[
 ['Le symbole avec une flèche courbée dans un contour, sous ESP','Значок с изогнутой стрелкой внутри контура, под надписью ESP'],
 ['Les lettres ESP, en haut de la colonne de gauche','Буквы ESP вверху левой колонки'],
 ['Le projecteur barré à gauche dans la colonne du milieu','Фара с волнистой линией слева в средней колонке'],
 ['Le petit projecteur tourné à gauche, tout à droite','Маленькая фара, обращённая влево, у правого края']
],0,'Le symbole situé sous ESP dessine le mouvement de rabattement. Les deux pictogrammes de projecteur servent à d’autres fonctions. Avant de rouler, je vérifie que les rétroviseurs sont déployés et bien réglés.','Значок под ESP показывает движение при складывании. Оба значка фар относятся к другим функциям. Перед выездом нужно проверить, что зеркала разложены и правильно настроены.'),
q(6,'diesel-cap','Avant de prendre le pistolet à la pompe, qu’indique précisément l’étiquette à l’intérieur de cette trappe ?','Что именно указано на наклейке с внутренней стороны лючка перед заправкой?',[
 ['SP95','SP95'],['E85','E85'],['GPL','СУГ'],['DIESEL','DIESEL']
],3,'L’étiquette jaune porte « DIESEL ». Je me fie à l’indication sur le véhicule et à sa notice plutôt qu’à la couleur du pistolet.','На жёлтой наклейке написано «DIESEL». Ориентироваться нужно по обозначению на машине и инструкции, а не по цвету заправочного пистолета.'),
q(6,'captiva-trunk','Pour reproduire cette ouverture dans un garage, dans quel espace faut-il surtout vérifier le dégagement du hayon ?','Где прежде всего нужно проверить свободное место, чтобы так же открыть багажник в гараже?',[
 ['Au-dessus et derrière l’arrière du véhicule','Над задней частью и позади автомобиля'],
 ['Uniquement le long de la portière avant droite','Только вдоль передней правой двери'],
 ['Uniquement au niveau du plancher intérieur','Только на уровне пола в салоне'],
 ['Devant le capot','Перед капотом']
],0,'Le hayon se soulève au-dessus du coffre et dépasse vers l’arrière. Une porte de garage basse ou un mur proche pourraient donc le gêner.','Крышка багажника поднимается вверх и выступает назад. Ей могут помешать низкие гаражные ворота или близкая стена.'),
q(6,'garage-exit','Au premier mouvement vers l’avant, quelle zone visible faut-il surveiller en priorité ?','За какой видимой зоной нужно прежде всего следить при первом движении вперёд?',[
 ['Le côté droit du mur derrière la voiture','За правой частью стены позади машины'],
 ['Le fond du garage, en restant à l’abri de la lumière','За дальней стеной гаража, оставаясь в тени'],
 ['L’ouverture à gauche de l’image, devant la roue avant','За проёмом слева на фото, перед передним колесом'],
 ['L’espace au-dessus du toit, qui touche le plafond','За пространством над крышей, которая касается потолка']
],2,'La roue avant et le capot sont du côté de l’ouverture lumineuse. Je contrôle le passage de la porte et regarde à l’extérieur avant de m’engager.','Переднее колесо и капот находятся со стороны светлого проёма. Перед выездом нужно проверить сам проём и обстановку снаружи.')
];
