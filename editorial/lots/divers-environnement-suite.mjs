/*
 * Questions d’observation FR/RU ; crédits des photographies dans le JSON compagnon.
 * Vérifications : Code de la route, articles R417-3 et R417-10 ;
 * https://aura.citiz.coop/autopartage/ (fonctionnement de l’autopartage),
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F31954 (pneus usagés).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'des-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'shortstay','Je me gare à 10 h 10. En lisant l’afficheur, au plus tard à quelle heure dois-je libérer la place ?','Я паркуюсь в 10:10. Если исходить из сообщения на табло, во сколько самое позднее нужно освободить место?',[
  ['10 h 20','10:20'],
  ['10 h 25','10:25'],
  ['10 h 40','10:40'],
  ['11 h 10','11:10']
],2,'L’afficheur indique « arrêt limité à 30 minutes » : 10 h 10 + 30 minutes = 10 h 40.','На табло написано «остановка не более 30 минут»: 10:10 + 30 минут = 10:40.'),
q(9,'citiz','Je n’ai besoin d’une voiture que deux heures. D’après les inscriptions sur la photo, quel usage cette station propose-t-elle ?','Мне нужна машина всего на два часа. Какой способ воспользоваться машиной предлагает эта станция, судя по надписям на фото?',[
  ['Réserver cette voiture partagée pour un créneau et la conduire moi-même','Забронировать общий автомобиль на нужное время и самому сесть за руль'],
  ['Attendre un conducteur qui se rend au même endroit que moi','Подождать водителя, который едет туда же, куда я'],
  ['Attendre un taxi à la station','Дождаться такси на стоянке'],
  ['Confier ma propre voiture à un service de recharge','Оставить свою машину для зарядки']
],0,'« Citiz » figure sur le panneau et la carrosserie, avec « Partagez cette voiture ». C’est de l’autopartage : je réserve le véhicule, sans devoir trouver un conducteur qui fait mon trajet.','На стойке и кузове написано «Citiz», а на машине — «Возьмите этот автомобиль в совместное пользование». Это каршеринг: я бронирую машину, а не ищу попутчика с таким же маршрутом.'),
q(9,'cargo','Pour déposer un petit colis sans prendre la voiture, je veux le placer dans le volume rigide intégré au cycle photographié. Où se situe ce volume ?','Чтобы отвезти небольшую посылку без машины, я хочу положить её во встроенный жёсткий отсек этого велосипеда. Где находится отсек?',[
  ['Derrière la roue arrière, sur une remorque','Позади заднего колеса, на прицепе'],
  ['Au-dessus de la roue arrière, sur un porte-bagages','Над задним колесом, на багажнике'],
  ['Au-dessus du guidon, suspendu à ses poignées','Над рулём, на его ручках'],
  ['Devant le guidon, au niveau du châssis allongé','Перед рулём, на удлинённой части рамы']
],3,'Le bac orange est porté par le châssis, devant le guidon. Le petit porte-bagages au-dessus de la roue arrière n’est pas le bac principal.','Оранжевый ящик установлен на раме перед рулём. Небольшой багажник над задним колесом — не основной грузовой отсек.'),
q(4,'vichyparking','Je reviens avec le ticket papier pris à l’entrée du parking. Sur cette borne, quelle ouverture est explicitement signalée pour le ticket ?','Я возвращаюсь с бумажным талоном, выданным при въезде на парковку. Отверстие для талона на этом автомате обозначено явно. Где оно?',[
  ['La fente à gauche de l’écran','Щель слева от экрана'],
  ['L’ouverture située dans l’encadré rouge','Отверстие в красной рамке'],
  ['L’ouverture rectangulaire tout en bas de la borne','Прямоугольное отверстие в самом низу автомата'],
  ['L’ouverture à gauche du clavier de paiement','Отверстие слева от платёжной клавиатуры']
],1,'Le mot « TICKET » figure deux fois, en haut et en bas de l’encadré rouge autour de la fente.','Слово «TICKET» дважды написано на красной рамке: сверху и снизу от щели.'),
q(9,'ramp','Je cherche si ce transport collectif propose un accès sans franchir une marche. Quel aménagement est déjà en place dans la scène ?','Я проверяю, можно ли войти в этот общественный транспорт без подъёма на ступеньку. Какое приспособление уже установлено на фото?',[
  ['Une plateforme élévatrice verticale','Вертикальная подъёмная платформа'],
  ['Un quai qui arrive à la hauteur du plancher sans dispositif mobile','Остановка с платформой на уровне пола без подвижного оборудования'],
  ['Une rampe déployée entre la porte et le trottoir','Выдвинутый пандус между дверью и тротуаром'],
  ['Un escalier mobile à deux marches','Передвижная лестница с двумя ступенями']
],2,'Le plateau bordé de jaune descend en pente depuis le seuil jusqu’au trottoir. Il est déjà déployé.','Платформа с жёлтыми краями наклонена от дверного порога к тротуару. Пандус уже выдвинут.'),
q(9,'camper','Avant d’utiliser cette borne de service pour camping-car, je cherche le panneau articulé au niveau du sol. Où se trouve-t-il effectivement ?','Перед использованием сервисной колонки для автодома я ищу откидную крышку на уровне земли. Где она находится на фото?',[
  ['Sur le socle bleu, devant le montant de la borne','На синем основании перед стойкой колонки'],
  ['Dans la bordure grise, derrière la borne','В сером бордюре за колонкой'],
  ['Sur le côté gauche du chemin, face à la borne','Слева на дорожке напротив колонки'],
  ['Sous le capot supérieur, au-dessus des prises','Под верхним козырьком над разъёмами']
],0,'La partie rectangulaire munie d’une petite poignée est intégrée au socle bleu. J’identifie et vérifie l’usage précis de chaque prise ou ouverture avant de raccorder ou de vider quoi que ce soit.','Прямоугольная деталь с небольшой ручкой встроена в синее основание. Прежде чем что-то подключить или слить, надо проверить назначение каждого разъёма и отверстия.'),
q(9,'waste','Je veux savoir quels déchets automobiles ce site reprend. Lequel des panneaux visibles m’aide à vérifier les catégories acceptées et refusées ?','Я хочу узнать, какие автомобильные отходы здесь принимают. На каком из видимых щитов можно посмотреть категории принимаемых и запрещённых к сдаче отходов?',[
  ['Le totem rouge situé à droite, avec les horaires','На красной стойке справа с графиком работы'],
  ['Le tableau à gauche qui rassemble les pictogrammes','На щите слева с пиктограммами'],
  ['Aucun : les deux panneaux donnent seulement les horaires','Ни на одном: на обоих только график работы'],
  ['Aucun : les deux panneaux donnent seulement la direction du site','Ни на одном: оба только указывают направление']
],1,'Le tableau de gauche sépare les « déchets acceptés » et les « déchets refusés », avec des pictogrammes. Le totem est distinct. En cas de doute sur mon déchet précis, je demande à l’accueil.','На левом щите есть разделы «принимаемые отходы» и «непринимаемые отходы» с пиктограммами. Это не красная стойка справа. Если нужный вид отходов неясен, спрашиваю сотрудника.'),
];
