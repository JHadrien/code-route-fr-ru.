const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h02-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
/* R412-6-1 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041910422/ */
q(1,'telephone-main','Qu’est-ce qui, dans la scène photographiée, empêche la personne de tenir le volant des deux mains ?','Что в этой сцене мешает человеку держать руль обеими руками?',[
 ['Un appel arrive sur le système mains libres','Вызов поступает через систему громкой связи'],
 ['Les deux mains tiennent et manipulent un appareil devant le volant','Перед рулём человек держит устройство и нажимает кнопки обеими руками'],
 ['Un appareil fixé au tableau de bord cache le volant','Устройство, закреплённое на панели, закрывает руль'],
 ['Une des mains règle un bouton sur la portière','Одна рука регулирует переключатель на двери']
],1,'Les deux mains sont sur un téléphone, dont l’écran montre un message. La photo ne permet pas de savoir si le véhicule roule ; en circulation, l’usage d’un téléphone tenu en main par le conducteur est interdit en France.','Человек держит телефон обеими руками, а на экране видно сообщение. По фото нельзя установить, движется ли машина; во Франции водителю в процессе дорожного движения запрещено пользоваться телефоном, держа его в руке.'),
q(6,'lane-pic','Quelle partie du vitrage doit rester dégagée devant l’objectif que l’on voit ici ?','Какой участок стекла перед видимым объективом должен оставаться свободным?',[
 ['La zone sombre en haut, autour de l’ouverture en forme de trapèze','Тёмный участок сверху вокруг трапециевидного проёма'],
 ['La base du pare-brise, au niveau des essuie-glaces','Нижняя часть лобового стекла у щёток'],
 ['Uniquement le coin supérieur droit couvert par l’autocollant','Только правый верхний угол с наклейкой'],
 ['La vitre de la portière côté conducteur','Стекло водительской двери']
],0,'L’objectif est visible dans la partie haute du pare-brise, au sommet d’une zone en forme de trapèze. Une salissure ou un objet devant lui peut gêner une aide à la conduite qui lit la route.','Объектив виден вверху лобового стекла, у вершины трапециевидного участка. Грязь или предмет перед ним могут помешать работе системы, которая считывает дорожную обстановку.'),
q(1,'acc-dash','Sur la représentation centrale, où se trouve l’échelle visuelle d’écart vers l’avant ?','Где на центральном рисунке находится шкала дистанции впереди?',[
 ['Sur la rangée de trois silhouettes en bas à droite','В ряду из трёх силуэтов внизу справа'],
 ['Dans le nombre suivi du symbole °C','В числе со знаком °C'],
 ['Sur les barres horizontales entre les bords de voie dessinés','На горизонтальных полосах между нарисованными краями полосы движения'],
 ['Dans la lettre située tout en haut à droite','В букве в верхней правой части']
],2,'Les barres sont disposées les unes derrière les autres au milieu de la voie dessinée. C’est une représentation d’écart du régulateur adaptatif, pas une mesure de distance à lire sur cette photo.','Полосы идут одна за другой посередине нарисованной полосы движения. Это обозначение дистанции адаптивного круиз-контроля, а не расстояние, которое можно измерить по снимку.'),
q(1,'assistance-tesla','Quel véhicule réel occupe la voie voisine à droite alors que le dessin central ne l’identifie pas clairement ?','Какой реальный автомобиль находится в соседней полосе справа, хотя на центральном рисунке его нельзя чётко опознать?',[
 ['Une moto sombre','Тёмный мотоцикл'],['Un petit utilitaire bleu','Небольшой синий фургон'],['Un autobus urbain','Городской автобус'],['Un ensemble routier avec une remorque claire','Грузовик со светлым прицепом']
],3,'Le grand véhicule clair est visible par le pare-brise, dans la voie à droite. Même avec l’aide affichée au tableau, la circulation réelle reste à vérifier par observation directe.','Большой светлый грузовик виден через лобовое стекло в правой полосе. Даже при включённой системе помощи дорожную обстановку необходимо проверять непосредственным наблюдением.'),
q(1,'aux-pause','Sur cette aire, quel emplacement visible permet de faire une pause assise hors de la chaussée ?','Где на этой площадке можно присесть для отдыха в стороне от проезжей части?',[
 ['Sous la structure couverte, au bout du chemin en dur','Под навесом в конце дорожки с твёрдым покрытием'],
 ['Dans l’axe des panneaux triangulaires','Прямо на линии треугольных знаков'],
 ['Sur la petite bordure à gauche de la voie','На маленьком бордюре слева от проезда'],
 ['Aucun siège n’est visible dans la scène','На фото нет места, где можно присесть']
],0,'Un banc est visible à l’abri, sur la droite du passage couvert. En cas de fatigue, je quitte la circulation pour m’arrêter dans un emplacement aménagé.','Справа под навесом видна скамейка. При усталости нужно съехать с дороги и остановиться в предназначенном для этого месте.'),
q(1,'laterale','Dans cette scène de nuit, jusqu’où la chaussée reste-t-elle clairement discernable ?','До какого места в этой ночной сцене можно уверенно различить проезжую часть?',[
 ['Jusqu’au-delà de la ligne des arbres sous l’éclairage public','Дальше линии деревьев благодаря уличным фонарям'],
 ['Dans la partie éclairée devant moi ; plus loin le revêtement disparaît dans le noir','На освещённом участке передо мной; дальше покрытие теряется в темноте'],
 ['Seulement entre les arbres à droite, sans voir le revêtement devant la voiture','Только между деревьями справа, без видимости покрытия впереди'],
 ['Sur toute la distance visible, grâce aux feux des véhicules précédents','На всём видимом расстоянии благодаря фонарям машин впереди']
],1,'Les bords blancs se détachent près du véhicule, mais la route devient indistincte au loin. J’adapte ma vitesse à la distance sur laquelle je peux repérer un obstacle.','Белые края хорошо видны рядом с машиной, но вдали дорога сливается с темнотой. Скорость нужно выбирать с учётом расстояния, на котором можно заметить препятствие.'),
q(6,'avant-signal','Sur la face avant photographiée, quel état de surface dois-je corriger avant de compter sur le dispositif au centre ?','Что нужно исправить на показанной передней панели, прежде чем полагаться на устройство в центре?',[
 ['Une couche de neige qui masque complètement le dispositif','Слой снега, полностью закрывающий устройство'],
 ['Un autocollant placé juste au centre','Наклейку прямо посередине'],
 ['Des traces de saleté sur la surface arrondie','Следы грязи на выпуклой поверхности'],
 ['Une feuille recouvre intégralement le support','Лист, полностью закрывающий основание']
],2,'La surface arrondie porte des dépôts visibles, surtout près des bords. Sur ce véhicule, c’est un capteur du régulateur adaptatif. Je suis la notice pour le nettoyer, sans supposer que le capteur règle à lui seul tous les problèmes de distance.','На выпуклой поверхности видны загрязнения, особенно у краёв. Здесь это датчик адаптивного круиз-контроля. Его нужно очистить по инструкции, не полагаясь только на датчик при выборе дистанции.'),
q(1,'pause-fleche','Après ma pause, quel numéro d’autoroute puis-je lire au-dessus du nom du lieu ?','Какой номер автомагистрали указан над названием места, где я остановился для отдыха?',[
 ['A 31','A 31'],['A 36','A 36'],['A 39','A 39'],['A 63','A 63']
],1,'Le cartouche rouge porte « A 36 ». Le grand panneau bleu barré indique que je sors de l’aire, pas le prochain emplacement pour une pause.','На красной табличке написано «A 36». Перечёркнутая синяя табличка показывает выезд с площадки, а не следующее место для остановки.')
];
