const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h01-'+key,fr,ru,answers,correct,clue,clueRu
});
/* Fatigue et pause, conseil officiel : https://modules.securite-routiere.gouv.fr/jsrt/Fatigue/Fatigue.html */
export default [
q(1,'alerte-pause','Quel conseil précis donne l’alerte au centre de ce tableau de bord ?','Какой именно совет даёт предупреждение в центре приборной панели?',[
 ['Prévoir une pause dans un lieu sûr','Сделать остановку для отдыха в безопасном месте'],
 ['Mettre la boîte en mode neige','Переключить коробку в режим «снег»'],
 ['Faire le plein de carburant','Заправить автомобиль'],
 ['Augmenter la distance réglée pour le régulateur','Увеличить дистанцию, заданную в круиз-контроле']
],0,'L’écran montre une tasse et « Take a break! » : c’est une invitation à faire une pause. Il ne faut pas attendre cette alerte pour s’arrêter si l’on ressent de la somnolence.','На экране видны чашка и надпись «Take a break!» — предложение сделать перерыв. При сонливости не нужно ждать такого предупреждения, чтобы остановиться.'),
q(1,'arret-millau','Je m’arrête sur cette aire pour faire une pause. De quel aménagement puis-je me servir pour marcher à l’écart des voitures ?','Я остановился на этой площадке отдохнуть. Где можно пройти пешком отдельно от автомобилей?',[
 ['Des passages entre les rangées de voitures au centre','Между рядами автомобилей в центре'],
 ['De la route qui tourne derrière le bâtiment','По дороге, огибающей здание'],
 ['Du chemin au premier plan à droite, du côté extérieur de la clôture','По дорожке справа на переднем плане, с внешней стороны ограды'],
 ['La photo ne montre aucun chemin distinct','На фото нет отдельной дорожки']
],2,'On distingue des personnes sur le chemin à droite. Une clôture le sépare de la pente qui descend vers le parking. C’est différent de marcher entre les voitures qui manœuvrent.','Справа на дорожке видны люди. Ограда отделяет её от склона, спускающегося к парковке. Так не придётся идти между маневрирующими машинами.'),
q(1,'souffle-test','Sur l’appareil que je vois, quel détail indique ce que la graduation sert à contrôler ?','Какая деталь на этом приборе показывает, что именно измеряет шкала?',[
 ['Une pompe à carburant dessinée au milieu des témoins','Рисунок топливной колонки посреди индикаторов'],
 ['Une indication de pression en bars près de l’aiguille','Единица давления в барах возле стрелки'],
 ['Un pictogramme de batterie près de l’interrupteur','Значок аккумулятора возле выключателя'],
 ['La mention « ALCOHOL TEST % » au-dessous de la graduation','Надпись «ALCOHOL TEST %» под шкалой']
],3,'Le cadran porte les mots « ALCOHOL TEST % ». La photo d’un ancien appareil ne dit ni s’il a été utilisé, ni si une mesure serait valable pour décider de conduire.','На циферблате написано «ALCOHOL TEST %». Фото старого прибора не показывает, использовался ли он и можно ли доверять его показанию при решении садиться за руль.'),
q(1,'nuit-volant','Avant de m’engager, de quel endroit vers le passage vient le faisceau qui se reflète nettement sur la chaussée ?','Прежде чем начать движение, откуда у перехода идёт луч, хорошо заметный в отражении на дороге?',[
 ['Des feux du véhicule clair qui me fait face, vers le milieu de l’image','От фар светлой машины напротив, ближе к центру кадра'],
 ['Du véhicule sombre garé de dos tout à gauche','От задних фонарей тёмной машины у левого края'],
 ['D’une borne lumineuse au premier plan sur le trottoir de droite','От светящегося столбика справа на переднем плане'],
 ['D’un feu rouge visible juste au-dessus des bandes blanches','От красного сигнала прямо над белыми полосами']
],0,'Deux projecteurs blancs sont visibles sur le véhicule clair en face ; un reflet lumineux se prolonge sur les bandes près de lui. Les fortes différences de luminosité justifient de bien observer les zones plus sombres.','На светлой машине напротив видны две белые фары, и их свет отражается на полосах перед ней. Из-за резкого контраста важно внимательно смотреть и на тёмные участки.'),
q(1,'indicateur-golf','Quel indice affiché justifie de rester attentif à la possibilité de verglas, sans prouver que la route est gelée ?','Какой показатель на панели напоминает о возможном гололёде, но сам по себе не доказывает, что дорога покрыта льдом?',[
 ['Le totalisateur dépasse 280 000 kilomètres','Общий пробег превышает 280 000 километров'],
 ['L’horloge indique 5 h 30','Часы показывают 5:30'],
 ['L’afficheur indique –7,5 °C','На дисплее показано –7,5 °C'],
 ['La jauge de carburant est éclairée','Указатель уровня топлива подсвечен']
],2,'L’indication –7,5 °C signale une température négative. Cette donnée ne décrit pas l’état exact de la chaussée ; il faut notamment observer les zones ombragées et les ponts.','Отметка –7,5 °C показывает температуру ниже нуля. По ней нельзя точно судить о состоянии покрытия; особое внимание нужно уделять затенённым местам и мостам.'),
q(6,'capteur-oeil','Avant de quitter la voiture, quelle position de la boîte est indiquée tout en bas à gauche du grand cadran ?','Какое положение коробки указано в нижней левой части большого циферблата перед выходом из машины?',[
 ['La marche arrière, R','Задний ход, R'],
 ['Le stationnement, P','Парковка, P'],
 ['Le point mort, N','Нейтраль, N'],
 ['La marche avant, D','Движение вперёд, D']
],1,'La lettre P est encadrée tout en bas à gauche, près de l’aiguille au repos. Cette indication est distincte du témoin de frein de stationnement visible ailleurs sur le tableau.','Буква P в рамке находится внизу слева рядом с неподвижной стрелкой. Это не индикатор стояночного тормоза, который расположен в другом месте на панели.'),
q(6,'portiere-icone','Avant de partir, quel ouvrant dois-je vérifier d’après le dessin au centre du tableau de bord ?','Что нужно проверить перед выездом по рисунку в центре приборной панели?',[
 ['La portière avant droite','Переднюю правую дверь'],
 ['Le hayon','Заднюю дверь багажника'],
 ['La portière arrière gauche','Заднюю левую дверь'],
 ['La portière avant gauche','Переднюю левую дверь']
],3,'Sur la silhouette vue de dessus, seule la portière tout en haut à gauche est représentée ouverte. Je vérifie sa fermeture avant le départ.','На схеме сверху открытой показана только верхняя левая дверь. Перед выездом нужно проверить, закрыта ли она.')
];
