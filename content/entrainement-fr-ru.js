/* Exercices originaux, non officiels. Sources de vérification :
 * Sécurité routière, Guide du bon conducteur : https://www.securite-routiere.gouv.fr/sites/default/files/2024-09/dsr_guide_bon_conducteur.pdf
 * Code de la route : https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074228/
 * Équipements : https://www.service-public.gouv.fr/particuliers/vosdroits/F19459
 * Secours : https://www.croix-rouge.fr/les-gestes-de-premiers-secours/4-etapes-pour-porter-secours
 * DAE : https://www.croix-rouge.fr/les-gestes-de-premiers-secours/defibrillateur
 * Écoconduite : https://www.securite-routiere.gouv.fr/chacun-son-mode-de-deplacement/dangers-de-la-route-en-voiture/mieux-conduire-en-voiture/eco
 */
(() => {
  const bank = [];
  let g = 0;
  // Ordre stable et varié ; les deux langues utilisent toujours la même permutation.
  function add(fr, ru, optionsFr, optionsRu, exFr, exRu, key = [0]) {
    const a=optionsFr.split('|'), b=optionsRu.split('|');
    const order=[0,1,2,3].map(i=>(i+bank.length+g)%4);
    const mask=order.reduce((n,value,i)=>n|(key.includes(value)?1<<i:0),0);
    bank.push([g,fr,ru,mask,exFr,exRu,order.map(i=>a[i]),order.map(i=>b[i])]);
  }
  g=1;
  add("Le soleil est très bas et je ne distingue plus correctement les marquages. Quelles actions sont utiles ?","Солнце низко, и я плохо различаю разметку. Какие действия помогут?","Ralentir progressivement|Utiliser le pare-soleil s’il améliore la visibilité|Suivre de près la voiture devant moi|Garder l’allure tant que je vois ses feux","Плавно снизить скорость|Опустить козырёк, если он улучшает обзор|Прижаться к машине впереди|Сохранять скорость, пока видны её фары","Le pare-soleil aide à retrouver la visibilité. Ralentir donne du temps pour observer sans se rapprocher du véhicule précédent.","Козырёк помогает улучшить обзор. Снижение скорости даёт время осмотреться, не приближаясь к машине впереди.",[0,1]);
  add("Une bouteille a roulé près de mes pédales pendant que je conduis. Quelle est la meilleure réaction ?","Во время движения бутылка закатилась к педалям. Как лучше поступить?","M’arrêter dès que possible en sécurité pour la retirer|Se pencher pour la retirer en roulant|Demander au passager de la chercher pendant que je roule|Attendre le prochain feu sans vérifier qu’elle gêne","Как можно скорее безопасно остановиться и убрать её|Наклониться за ней на ходу|Попросить пассажира искать её во время движения|Дождаться следующего светофора, не проверяя помеху","Un objet peut gêner le freinage ; essayer de l’attraper en roulant ajoute un risque.","Предмет может помешать торможению, а попытка достать его на ходу создаёт ещё одну опасность.");
  add("Mon passager veut me montrer une vidéo en roulant. Que lui réponds-je ?","Пассажир хочет показать мне видео во время движения. Что я ему скажу?","On regardera une fois stationnés|Pose le téléphone face à moi pour que je voie sans le tenir|Montre-la seulement dans les lignes droites|Baisse la luminosité pour que je puisse la regarder","Посмотрим после парковки|Поставь телефон передо мной, чтобы я смотрел, не держа его|Показывай только на прямых участках|Убавь яркость, чтобы я мог смотреть","Le risque vient du regard et de l’attention détournés, pas seulement du fait de tenir un écran.","Опасность связана с отвлечением взгляда и внимания, а не только с тем, что экран держат в руках.");
  add("Je n’ai pas entendu l’indication du GPS et j’arrive à une séparation de voies. Que faire ?","Я не расслышал подсказку навигатора и подъезжаю к разветвлению полос. Что делать?","Poursuivre sur ma voie et laisser le GPS recalculer|Freiner très fort pour réécouter la consigne|Changer de voie avant de vérifier l’angle mort|M’arrêter sur le zébra pour lire l’écran","Продолжить движение по своей полосе и дождаться нового маршрута|Резко затормозить, чтобы услышать подсказку|Перестроиться, не проверив слепую зону|Остановиться на заштрихованной зоне для чтения экрана","Rater une direction se corrige plus facilement qu’une manœuvre brusque.","Пропущенный поворот исправить легче, чем последствия резкого манёвра.");
  add("La nuit, je dois programmer une nouvelle adresse. Je suis seul dans la voiture. Quand le faire ?","Ночью мне нужно задать новый адрес. Я один в машине. Когда это делать?","Une fois garé dans un endroit autorisé et sûr|Au premier feu rouge|En circulant lentement dans une file|Pendant les quelques secondes avant de tourner","После парковки в разрешённом безопасном месте|На первом красном сигнале|При медленном движении в очереди|За несколько секунд до поворота","Pour saisir l’adresse, je quitte la circulation et me stationne sans créer de danger.","Чтобы ввести адрес, я выезжаю из потока и безопасно паркуюсь.");
  add("Avec un véhicule inconnu, quelle préparation est la plus utile avant de rouler de nuit sous la pluie ?","Что полезнее сделать перед ночной поездкой под дождём на незнакомой машине?","Repérer les commandes des feux, des essuie-glaces et du désembuage à l’arrêt|Repérer uniquement la commande des feux|Attendre la première averse pour chercher les essuie-glaces|Tester la commande de désembuage en regardant le tableau de bord en roulant","На стоянке найти управление светом, дворниками и удалением запотевания|Найти только выключатель света|Дождаться ливня, чтобы искать дворники|На ходу смотреть на панель и пробовать включить обдув","Trouver les commandes avant de partir évite de quitter la route des yeux quand la visibilité baisse.","Знакомство с управлением заранее не отвлекает от дороги, если видимость ухудшится.");
  add("Je conduis à 72 km/h à allure constante. Deux secondes s’écoulent entre l’apparition d’un obstacle et le début du freinage. Quelle distance ai-je parcourue pendant ces deux secondes ?","Я еду с постоянной скоростью 72 км/ч. До начала торможения с момента появления препятствия прошло две секунды. Какое расстояние я проехал за это время?","40 m|20 m|72 m|144 m","40 м|20 м|72 м|144 м","72 km/h correspondent à 20 m/s. La distance parcourue avant de freiner est donc 20 × 2 = 40 m.","72 км/ч — это 20 м/с. До начала торможения машина проедет 20 × 2 = 40 м.");
  add("Une conversation entre passagers m’empêche de me concentrer dans une zone complexe. Que faire ?","Разговор пассажиров мешает мне сосредоточиться на сложном участке. Как поступить?","Leur demander de faire une pause dans la conversation|Monter le volume de la radio pour couvrir leurs voix|Suivre la voiture de devant pour moins avoir à observer|Regarder les passagers pour clarifier ce qu’ils disent","Попросить их на время прекратить разговор|Прибавить громкость радио, чтобы заглушить их|Сосредоточиться на машине впереди и меньше смотреть по сторонам|Повернуться к пассажирам, чтобы понять, что они говорят","Réduire les distractions rend toute l’attention disponible pour les décisions de conduite.","Если убрать отвлекающие факторы, можно сосредоточиться на дороге.");
  add("Au cours d’un long trajet, les premiers signes de somnolence apparaissent avant l’aire prévue. Quelle décision prendre ?","В долгой поездке первые признаки сонливости появились до запланированной остановки. Как поступить?","M’arrêter à la première possibilité sûre|Attendre impérativement l’aire prévue|Ouvrir la vitre et conserver mon objectif|Me fier à l’alerte de franchissement de ligne pour continuer","Остановиться при первой безопасной возможности|Обязательно доехать до запланированного места|Открыть окно и продолжить по плану|Продолжить, полагаясь на предупреждение о выезде из полосы","Une pause régulière ne remplace pas l’arrêt immédiat dès les signes de somnolence ; ni l’air frais ni une aide électronique ne restaurent la vigilance.","Плановые перерывы не заменяют остановку при первых признаках сонливости; свежий воздух и электронная помощь не восстанавливают бдительность.");
  add("Deux voitures identiques roulent à la même vitesse. Le premier conducteur met deux secondes à réagir, le second une seconde. Qu’est-ce qui diffère avec certitude ?","Две одинаковые машины едут с одинаковой скоростью. У первого водителя реакция занимает две секунды, у второго одну. В чём точно будет разница?","Le premier parcourt une distance de réaction deux fois plus longue|Le premier parcourt une distance de freinage deux fois plus longue|Les deux ont forcément la même distance d’arrêt|La distance de réaction ne dépend que de l’état des pneus","У первого путь за время реакции вдвое длиннее|У первого тормозной путь вдвое длиннее|Полный остановочный путь обязательно одинаков|Путь за время реакции зависит только от шин","La distance de réaction est proportionnelle au temps de réaction à vitesse égale. La distance de freinage, elle, commence quand le freinage débute.","При одинаковой скорости путь за время реакции пропорционален времени реакции. Тормозной путь отсчитывают только после начала торможения.");

  g=2;
  add("Une nappe d’eau recouvre la route et je n’en distingue pas le fond ni la profondeur. Que faire ?","Дорога затоплена, и я не вижу дна и не знаю глубины. Как поступить?","Ne pas m’engager et chercher un autre itinéraire sûr|Suivre de près le véhicule qui traverse|Traverser rapidement pour réduire le temps dans l’eau|M’engager dès que l’eau paraît calme","Не въезжать и поискать другой безопасный путь|Ехать вплотную за машиной, которая пересекает воду|Проехать быстро, чтобы сократить время в воде|Въехать, если вода кажется спокойной","L’eau peut masquer un trou et être plus profonde que prévu ; le passage d’un autre véhicule ne prouve pas qu’elle est franchissable.","Вода может скрывать яму или оказаться глубже, чем кажется. Проезд другой машины не гарантирует безопасность.");
  add("Des gravillons sont visibles dans un virage avant son entrée. Quand ajuster mon allure ?","Перед поворотом я замечаю россыпь гравия на дороге. Когда снизить скорость?","Dès l’approche du virage, progressivement|Seulement au milieu du virage, en freinant fort|Une fois les roues sur les gravillons|Après la sortie du virage","На подъезде к повороту, плавно|Только в середине поворота, резко тормозя|Когда колёса уже окажутся на гравии|После выхода из поворота","Les gravillons réduisent l’adhérence ; mieux vaut ralentir avant d’avoir besoin de la direction et du freinage en même temps.","Гравий ухудшает сцепление, поэтому лучше заранее снизить скорость, пока не нужно одновременно поворачивать и тормозить.");
  add("Des feuilles mouillées recouvrent une descente. Quelles précautions prendre ?","На спуске лежат мокрые листья. Какие меры предосторожности принять?","Augmenter ma marge avec le véhicule qui me précède|Garder des commandes douces et progressives|Garder exactement la même allure qu’au sec|Freiner tard et fortement pour tester l’adhérence","Увеличить дистанцию до машины впереди|Управлять плавно, без резких действий|Ехать с той же скоростью, что и на сухой дороге|Поздно и резко затормозить, чтобы проверить сцепление","Les feuilles mouillées peuvent être glissantes. Une marge accrue et des gestes progressifs réduisent le risque de perte d’adhérence.","Мокрые листья могут быть скользкими. Большая дистанция и плавные действия уменьшают риск потери сцепления.",[0,1]);
  add("Une bosse cache totalement la chaussée en sens inverse. La voiture devant moi est lente. Que puis-je faire ?","За вершиной подъёма встречная полоса полностью скрыта. Машина впереди едет медленно. Как поступить?","Rester derrière tant que je ne vois pas assez loin|Dépasser si la voiture de devant serre à droite|Dépasser dès que j’ai mis le clignotant|Me déporter sur la voie opposée pour voir au-delà de la bosse","Остаться сзади, пока обзор не станет достаточным|Обогнать, если машина впереди прижалась вправо|Обогнать сразу после включения поворотника|Выдвинуться на встречную полосу, чтобы заглянуть за вершину","Pour dépasser, il faut une visibilité suffisante avant de quitter sa voie, indépendamment de la vitesse du véhicule suivi.","Перед обгоном обзор должен быть достаточным ещё до выезда из своей полосы, независимо от скорости машины впереди.");
  add("Je commence une longue descente en voiture à boîte manuelle. Comment limiter l’échauffement des freins ?","Я начинаю длинный спуск на автомобиле с механической коробкой. Как уменьшить нагрев тормозов?","Choisir un rapport adapté pour profiter du frein moteur|Descendre au point mort et maintenir la pédale de frein enfoncée|Débrayer pendant toute la descente|Garder le rapport le plus élevé quelle que soit la pente","Выбрать передачу, позволяющую тормозить двигателем|Спускаться на нейтрали с постоянно нажатой педалью тормоза|Весь спуск держать выжатым сцепление|Оставаться на высшей передаче при любом уклоне","Le frein moteur aide à retenir le véhicule. Je choisis un rapport adapté et conserve la maîtrise de ma vitesse.","Торможение двигателем помогает сдерживать машину. Нужна подходящая передача и постоянный контроль скорости.");
  add("De la boue laissée par un tracteur couvre une partie de ma voie. Comment traverser la zone si je ne peux pas l’éviter sans danger ?","Грязь после трактора покрыла часть моей полосы. Как проехать этот участок, если безопасно объехать нельзя?","Réduire l’allure avant la zone et garder une trajectoire douce|Donner un coup de volant au dernier moment|Accélérer franchement en entrant dans la boue|Freiner fort en braquant sur la boue","Заранее снизить скорость и двигаться плавно|Резко повернуть руль в последний момент|Резко прибавить газ при въезде в грязь|Резко тормозить, одновременно поворачивая на грязи","Sur une surface sale ou glissante, limiter les changements brusques réduit le risque de dérapage.","На грязном или скользком покрытии плавные действия уменьшают риск заноса.");
  add("Un balisage de chantier rétrécit fortement la chaussée. Je ne suis pas certain que mon véhicule passe sans toucher. Que faire ?","Ограждения на дорожных работах сильно сузили проезд. Я не уверен, что машина пройдёт, ничего не задев. Как поступить?","Ralentir et ne pas m’engager tant que le passage n’est pas certain|Passer à l’allure du véhicule plus étroit qui me précède|Me fier uniquement à la largeur du capot sans compter mes rétroviseurs|Franchir le balisage pour élargir le passage","Снизить скорость и не въезжать, пока не ясно, что проезд достаточен|Ехать со скоростью более узкой машины впереди|Оценивать ширину только по капоту, не учитывая зеркала|Заехать за ограждение, чтобы расширить проезд","Le gabarit comprend aussi les rétroviseurs. Le passage d’un véhicule plus petit ne garantit pas celui du mien.","Габариты машины включают зеркала. Если прошла более узкая машина, это не означает, что проедет моя.");
  add("Dans un essai, la voiture parcourt 18 mètres avant que le conducteur freine, puis 30 mètres du début du freinage jusqu’à l’arrêt. Quelle est sa distance d’arrêt ?","В испытании машина проезжает 18 метров до начала торможения и ещё 30 метров от начала торможения до остановки. Каков полный остановочный путь?","48 m|30 m|18 m|12 m","48 м|30 м|18 м|12 м","Distance d’arrêt = distance de réaction + distance de freinage, soit 18 + 30 = 48 m.","Остановочный путь равен сумме пути за время реакции и тормозного пути: 18 + 30 = 48 м.");

  g=3;
  add("Une file de véhicules à l’arrêt masque une partie du trottoir. Un autobus vient d’arriver à un arrêt. Quel risque surveiller ?","Стоящие машины частично закрывают тротуар. Автобус только что подъехал к остановке. За какой опасностью следить?","Un piéton qui surgit d’une zone masquée|Un piéton parfaitement visible et éloigné sur l’autre côté|Uniquement le changement de voie de l’autobus|Uniquement les véhicules arrivant derrière moi","Пешеход может выйти из-за препятствия|Пешеход, хорошо видимый вдали на другой стороне|Только перестроение автобуса|Только машины, подъезжающие сзади","À proximité d’un arrêt, des personnes peuvent chercher à traverser. Je réduis l’allure quand la vue est masquée.","Рядом с остановкой люди могут выйти на дорогу. Если обзор ограничен, я снижаю скорость.");
  add("Un cycliste qui me précède s’écarte d’une bouche d’égout sur sa trajectoire. Pourquoi attendre avant de le dépasser ?","Велосипедист впереди отклоняется от люка на своём пути. Почему стоит подождать с обгоном?","Son écart peut l’amener plus près de ma trajectoire|Il doit toujours s’arrêter à hauteur du regard d’égout|Mon clignotant suffit à garder l’intervalle|L’écart n’a aucun effet sur la marge latérale","Он может сместиться ближе к моей траектории|Велосипедист обязан остановиться рядом с люком|Поворотник сам обеспечивает безопасный интервал|Смещение не влияет на боковой интервал","Les obstacles peuvent provoquer des écarts. Je laisse de l’espace et ne dépasse que si la marge reste suffisante.","Из-за препятствий велосипедист может сместиться. Я оставляю запас и обгоняю только при достаточном интервале.");
  add("Je croise un cavalier sur une petite route avec une bonne visibilité. Comment limiter le risque de surprendre le cheval ?","На узкой дороге с хорошей видимостью я встречаю всадника. Как снизить риск испугать лошадь?","Ralentir et passer avec une marge suffisante sans bruit inutile|Klaxonner avant de passer à vitesse inchangée|Attendre d’être à hauteur du cheval pour accélérer|Raser l’accotement en évitant seulement le cavalier","Снизить скорость и проехать с запасом, не создавая лишнего шума|Посигналить и проехать с прежней скоростью|Резко ускориться рядом с лошадью|Проехать вплотную к обочине, объехав только всадника","Un cheval peut réagir au bruit ou à un passage trop proche. Je conserve vitesse modérée et marge latérale.","Лошадь может испугаться шума или близкого проезда. Я снижаю скорость и оставляю боковой интервал.");
  add("Une personne en fauteuil roulant arrive au passage piéton par une bordure abaissée. Où puis-je attendre dans une file arrêtée ?","Человек на коляске приближается к переходу через пониженный бордюр. Где мне ожидать в остановившемся потоке?","Avant le passage, en laissant libre la bordure abaissée|Sur la bordure abaissée si je reste au volant|Sur les premières bandes blanches si je peux repartir vite|Au milieu du passage pour combler l’intervalle","Перед переходом, не перекрывая выезд с пониженного бордюра|На выезде с пониженного бордюра, если я остаюсь за рулём|На первых полосах «зебры», если могу быстро уехать|Посередине перехода, чтобы заполнить свободное место","Le passage et son accès doivent rester libres, même si la circulation s’arrête.","Переход и подход к нему необходимо оставлять свободными даже в стоящем потоке.");
  add("Un véhicule de collecte est arrêté et un agent travaille à l’arrière, caché en partie par la benne. Quelle conduite adopter ?","Мусоровоз остановился, и позади него работает человек, частично скрытый кузовом. Как действовать?","Ralentir et n’avancer que si la trajectoire laisse une marge sûre|Frôler la benne pour rester strictement dans ma voie|Suivre la voiture qui passe sans chercher l’agent|Klaxonner et conserver l’allure","Снизить скорость и проехать только с достаточным запасом|Ехать вплотную к кузову, не выходя из полосы|Следовать за другой машиной, не глядя на работника|Посигналить и сохранить скорость","La benne masque des déplacements possibles. Je n’avance qu’une fois la zone observée et le passage sûr.","Кузов может скрывать перемещения работника. Ехать следует только после проверки, что проезд безопасен.");
  add("Une moto apparaît dans mon rétroviseur, puis je ne la vois plus lorsque je veux me déporter. Que vérifier ?","Мотоцикл был виден в зеркале, но исчез, когда я собрался перестраиваться. Что проверить?","L’angle mort du côté du déport avant toute manœuvre|Uniquement le rétroviseur intérieur|Uniquement que mon clignotant fonctionne|Que la voiture derrière garde sa vitesse","Слепую зону со стороны перестроения до манёвра|Только салонное зеркало|Только исправность поворотника|Не изменила ли скорость машина позади","Une moto peut rester proche du véhicule sans être visible dans les rétroviseurs.","Мотоцикл может оставаться рядом с машиной, не будучи видимым в зеркалах.");
  add("Un tracteur qui arrive en face tire un outil plus large que ses roues. Sur la partie étroite de la route, quel repère compte ?","Встречный трактор тянет орудие шире своих колёс. Что важно учитывать на узком участке?","Le bord extérieur de l’outil et la marge disponible|Seulement la largeur des roues avant du tracteur|Le centre de ma propre voie, quel que soit l’espace|Seulement la présence d’un gyrophare","Наружный край орудия и доступный интервал|Только ширину передних колёс трактора|Только середину своей полосы, независимо от места|Только наличие проблескового маячка","La partie la plus large détermine si les véhicules peuvent se croiser en sécurité.","Возможность безопасно разъехаться определяет самая широкая часть транспорта.");
  add("Mon feu passe au vert, mais une personne marche encore sur le passage qui coupe ma trajectoire. Que faire ?","Мой сигнал стал зелёным, но человек ещё идёт по переходу на моей траектории. Как поступить?","Attendre que sa trajectoire soit dégagée|Avancer jusqu’à ce qu’elle accélère|La contourner sur le passage sans ralentir|Démarrer si le véhicule voisin démarre","Подождать, пока человек освободит мою траекторию|Подъехать ближе, чтобы человек ускорился|Объехать его на переходе, не снижая скорость|Тронуться, если соседняя машина тронулась","Le feu vert ne dispense pas de laisser traverser la personne déjà engagée.","Зелёный сигнал не отменяет обязанность дать закончить переход человеку, уже вышедшему на дорогу.");
  add("Un conducteur entrouvre sa portière le long d’une rangée de voitures. Comment préparer mon passage ?","Водитель приоткрыл дверь в ряду припаркованных машин. Как подготовиться к проезду?","Prévoir que la portière s’ouvre davantage et garder une marge|Supposer qu’elle restera à la même ouverture|Passer avant qu’elle ne s’ouvre plus même si l’intervalle est faible|Regarder seulement la circulation en face","Предусмотреть, что дверь может открыться шире, и оставить запас|Считать, что она не откроется дальше|Проскочить до её открытия, даже при малом зазоре|Смотреть только на встречные машины","Une portière peut s’ouvrir complètement et une personne peut sortir ; je ne passe qu’avec un intervalle sûr.","Дверь может открыться полностью, а человек — выйти. Я проезжаю только при безопасном интервале.");
  add("Des animaux sont conduits au milieu d’une route étroite. Le passage libre est incertain. Quelle attitude adopter ?","Животных ведут по середине узкой дороги. Не ясно, достаточно ли места для проезда. Как поступить?","M’arrêter si nécessaire et attendre un passage sûr|M’engager à vitesse constante pour écarter les animaux|Couper le groupe dès qu’un petit espace apparaît|Klaxonner pour que les animaux libèrent la voie","При необходимости остановиться и дождаться безопасного проезда|Продолжать с прежней скоростью, разгоняя животных|Проехать через группу при появлении небольшого просвета|Сигналить, чтобы животные освободили дорогу","Les réactions des animaux sont imprévisibles ; je laisse le temps à la personne qui les guide de libérer la route.","Реакция животных непредсказуема; нужно дать сопровождающему время освободить дорогу.");

  g=4;
  add("Je veux prendre un parking limité à 1,90 m. Avec le coffre de toit, ma voiture mesure 2,05 m. Quelle décision prendre ?","Высота въезда в паркинг ограничена 1,90 м. С боксом на крыше машина имеет высоту 2,05 м. Как поступить?","Choisir un autre parking|Entrer au pas pour compenser la différence|Mesurer uniquement la hauteur sans le coffre|Passer sur le côté du portique en gardant le coffre","Выбрать другой паркинг|Въехать медленно, чтобы компенсировать разницу|Учитывать только высоту без бокса|Объехать ограничитель сбоку, не снимая бокс","La hauteur totale dépasse la limite de 15 cm. Ralentir ne change pas le gabarit.","Общая высота превышает предел на 15 см. Снижение скорости не изменит габариты.");
  add("Je signe un contrat de location qui n’autorise pas le passage de la frontière prévue dans mon trajet. Que faire avant de partir ?","Договор аренды запрещает пересекать границу на моём маршруте. Как поступить до выезда?","Obtenir une autorisation du loueur ou choisir un trajet autorisé|Prendre la route si je rends la voiture en France|Attendre d’être à la frontière pour lire le contrat|Se fier à l’entretien du véhicule plutôt qu’au contrat","Получить разрешение прокатчика или изменить маршрут|Поехать, если машина будет возвращена во Франции|Прочитать договор только на границе|Ориентироваться на исправность машины, а не на договор","Le trajet doit respecter les conditions de location même si le véhicule revient dans son pays de départ.","Условия аренды действуют независимо от того, в какой стране машину вернут.");
  add("Mon assurance commence demain. Je voudrais conduire la voiture ce soir après l’achat. Quelle décision prendre ?","Страховка начинает действовать завтра, но я хочу поехать на купленной машине сегодня вечером. Как поступить?","Attendre la prise d’effet ou obtenir une couverture valable avant de rouler|Partir avec le contrat signé mais pas encore en vigueur|Conduire seulement quelques kilomètres|Remplacer l’assurance par le certificat de cession","Подождать начала действия либо оформить действующую страховку до поездки|Поехать с подписанным, но ещё не действующим договором|Проехать всего несколько километров|Заменить страховку документом о передаче машины","Une assurance n’est valable qu’à compter de sa prise d’effet. Le trajet doit être couvert dès le départ.","Страховка действует только с момента вступления договора в силу; поездка должна быть застрахована с её начала.");
  g=5;
  add("Au téléphone, les secours me demandent de rester en ligne. Un autre témoin veut appeler de son côté. Quel est mon rôle ?","Диспетчер просит не вешать трубку. Другой очевидец тоже хочет позвонить. Как мне действовать?","Rester en ligne et écouter les consignes|Raccrocher pour laisser l’autre témoin recommencer l’alerte|Laisser le téléphone sans interlocuteur|Couper l’appel dès que j’ai donné le numéro de route","Оставаться на линии и слушать указания|Прервать вызов, чтобы другой очевидец начал заново|Оставить телефон без собеседника|Повесить трубку сразу после сообщения номера дороги","L’opérateur peut demander des précisions et guider les premiers gestes ; je le laisse me dire quand raccrocher.","Диспетчер может задать вопросы и подсказать первые действия. Я жду указания завершить вызов.");
  add("L’accident est sur la chaussée opposée d’une autoroute. Comment apporter une aide sans m’exposer au trafic ?","Авария произошла на противоположной стороне автомагистрали. Как помочь, не выходя в поток машин?","Donner l’alerte depuis un endroit sûr sans traverser les voies|Traverser à pied dès qu’un intervalle apparaît|Faire demi-tour par le terre-plein|M’arrêter sur ma voie pour être vu des secours","Вызвать помощь из безопасного места, не переходя полосы|Перейти при первом просвете в потоке|Развернуться через разделительную полосу|Остановиться на своей полосе, чтобы спасатели меня увидели","Je ne traverse pas l’autoroute : je transmets aux secours le lieu et, si je le connais, le sens concerné.","Пересекать автомагистраль нельзя. Я сообщаю спасателям место и, если знаю, направление движения.");
  add("Le défibrillateur annonce qu’il analyse le rythme. Que doivent faire les témoins pendant l’analyse ?","Дефибриллятор сообщает, что анализирует ритм. Что делать окружающим во время анализа?","Ne pas toucher la victime et suivre les indications de l’appareil|Déplacer la victime pendant l’analyse|Retirer les électrodes jusqu’à l’annonce suivante|Tenir une électrode à la main pour l’aider","Не касаться пострадавшего и следовать указаниям прибора|Переместить пострадавшего во время анализа|Снять электроды до следующего сообщения|Держать один электрод рукой","L’appareil demande de s’écarter pendant l’analyse ainsi que pendant un éventuel choc.","Во время анализа и возможного разряда прибор требует не касаться пострадавшего.");
  g=6;
  add("Le tapis du conducteur s’est déplacé vers les pédales avant que je démarre. Que faire ?","Перед выездом коврик сдвинулся к педалям. Что сделать?","Le remettre en place et le fixer avant de rouler|Le laisser en place si l’accélérateur fonctionne|Poser un deuxième tapis dessus|Attendre un feu rouge pour le remettre en place","Поправить и закрепить коврик до выезда|Оставить, если педаль газа работает|Положить поверх второй коврик|Поправить его только на светофоре","Le tapis ne doit ni gêner l’enfoncement d’une pédale ni bloquer son retour.","Коврик не должен мешать нажатию или возврату педалей.");
  add("Un enfant doit descendre de ma voiture arrêtée le long d’une rue très fréquentée. Quel côté privilégier si le trottoir est accessible et libre ?","Ребёнку нужно выйти из машины на оживлённой улице. Какую сторону выбрать, если тротуар свободен и доступен?","Le côté du trottoir, après vérification|Le côté circulation dès qu’un véhicule ralentit|La porte la plus proche du siège, sans autre contrôle|Le côté où ma voiture est la plus visible des conducteurs","Сторону тротуара после проверки|Сторону движения, как только машина рядом замедлится|Ближайшую к сиденью дверь без проверки|Сторону, с которой машину лучше видно водителям","La sortie côté protégé réduit l’exposition de l’enfant à la circulation ; je vérifie quand même les abords.","Выход с защищённой стороны уменьшает риск, но обстановку рядом с дверью всё равно нужно проверить.");
  add("Le pare-brise est givré. Je n’ai dégagé qu’un petit rectangle devant le volant. Puis-je partir ainsi ?","Лобовое стекло покрыто инеем. Я очистил только маленький участок перед рулём. Как поступить?","Attendre d’avoir dégagé les vitrages nécessaires à une visibilité suffisante|Partir lentement avec ce petit rectangle|Compter sur les essuie-glaces pour dégivrer en roulant|Regarder seulement par la fenêtre latérale","Подождать, пока необходимые для обзора стёкла будут очищены|Поехать медленно с этим небольшим участком|Рассчитывать, что дворники уберут лёд в пути|Смотреть только через боковое окно","Il faut voir au-delà de l’axe immédiat de la route, notamment aux intersections et dans les rétroviseurs.","Нужно видеть не только дорогу прямо перед собой, но и обстановку на перекрёстках и в зеркалах.");
  g=7;
  add("En inspectant un pneu, je repère une hernie sur le flanc. Quelle suite donner au contrôle ?","На боковине шины я заметил вздутие. Что делать дальше?","Ne pas rouler avec ce pneu et le faire contrôler ou remplacer|Le regonfler puis conclure qu’il est réparé|Laisser le pneu en service s’il ne fuit pas|Permuter la roue endommagée avec une roue arrière et rouler","Не ехать на этой шине и организовать проверку или замену|Подкачать шину и считать её исправной|Оставить, если нет утечки воздуха|Переставить повреждённое колесо назад и ездить","Une hernie signale une atteinte possible du pneu ; une pression correcte ne répare pas le flanc.","Вздутие означает возможное повреждение шины. Правильное давление не восстанавливает боковину.");
  add("Depuis plusieurs semaines, le même pneu perd régulièrement de la pression. Quelle est la meilleure suite ?","Уже несколько недель одна и та же шина регулярно теряет давление. Как лучше поступить?","Faire rechercher la cause de la perte de pression|Gonfler au-dessus de la valeur prescrite pour tout le mois|Vérifier uniquement l’état des trois autres pneus|Attendre un voyant rouge avant toute vérification","Проверить, почему падает давление|Накачать выше нормы с запасом на месяц|Проверить только три остальные шины|Ничего не проверять до красного предупреждения","Regonfler peut remettre temporairement le pneu à la bonne pression, mais une perte répétée réclame un diagnostic.","Подкачка временно восстановит давление, но повторяющееся падение требует проверки причины.");
  add("Mon moteur vient de terminer un long trajet. Je veux vérifier le liquide de refroidissement. À quel moment puis-je ouvrir le bouchon conformément au manuel ?","Двигатель только что работал в долгой поездке. Я хочу проверить охлаждающую жидкость. Когда можно открыть крышку, соблюдая руководство?","Quand le moteur a refroidi|Immédiatement après la coupure du moteur|Dès que je peux toucher le capot|En laissant le moteur tourner au ralenti","Когда двигатель остынет|Сразу после выключения двигателя|Как только можно прикоснуться к капоту|При работе двигателя на холостом ходу","Un circuit chaud peut être sous pression et projeter du liquide brûlant. Je suis les indications du constructeur.","Горячая система может находиться под давлением и выбросить обжигающую жидкость. Я следую указаниям производителя.");
  add("L’essuie-glace laisse une large bande opaque même sur pare-brise propre. Quel contrôle effectuer en premier à l’arrêt ?","Даже на чистом стекле дворник оставляет широкую непрозрачную полосу. Что проверить в первую очередь на стоянке?","L’état et l’appui du balai d’essuie-glace|Le niveau du liquide de refroidissement|La pression du pneu arrière|Le réglage du frein de stationnement","Состояние и прилегание щётки стеклоочистителя|Уровень охлаждающей жидкости|Давление в задней шине|Регулировку стояночного тормоза","Un balai abîmé ou mal appliqué peut laisser une zone mal essuyée et gêner la visibilité.","Повреждённая или неплотно прилегающая щётка ухудшает очистку и обзор.");
  g=8;
  add("Le passager avant a posé ses pieds sur le tableau de bord. Quelle position lui demander avant le départ ?","Передний пассажир положил ноги на приборную панель. Какую позу попросить его принять до выезда?","S’asseoir normalement et poser les pieds au sol|Garder cette position avec le dossier incliné|Mettre les pieds sur le bord de l’airbag uniquement en ville|Passer la ceinture sous le bras pour être plus à l’aise","Сесть нормально и поставить ноги на пол|Остаться так, откинув спинку|Класть ноги возле подушки безопасности только в городе|Пропустить ремень под рукой для удобства","Une mauvaise position augmente le risque de blessures en cas de choc ou de déclenchement de l’airbag.","Неправильная поза увеличивает риск травм при ударе или срабатывании подушки.");
  add("Nous sommes six personnes mais la voiture n’a que cinq places équipées. Quelle solution choisir ?","Нас шестеро, но в машине только пять оборудованных мест. Что выбрать?","Prévoir un autre transport pour la personne en trop|Attacher deux personnes avec la même ceinture|Faire asseoir la sixième personne dans le coffre|Réserver les ceintures uniquement aux passagers avant","Организовать другой транспорт для лишнего пассажира|Пристегнуть двоих одним ремнём|Посадить шестого человека в багажник|Оставить ремни только передним пассажирам","Chaque occupant doit avoir une place adaptée. Une ceinture n’est pas prévue pour retenir deux personnes.","Каждому пассажиру нужно подходящее место. Один ремень не рассчитан на двух людей.");
  add("Un siège enfant requiert une sangle supérieure d’ancrage selon sa notice. Où la fixer ?","По инструкции детскому креслу нужен верхний страховочный ремень. Куда его крепить?","Sur le point d’ancrage prévu par le véhicule et la notice|Sur un crochet quelconque pour sacs|Sur la tige de l’appuie-tête du siège avant|Sur la boucle de la ceinture du voisin","К точке крепления, предусмотренной машиной и инструкцией|К любому крючку для сумок|К стойке подголовника переднего кресла|К замку ремня соседнего места","Le point doit être conçu pour la retenue du siège, pas seulement être accessible.","Точка крепления должна быть рассчитана на удержание кресла, а не просто находиться в удобном месте.");
  g=9;
  add("Après une vidange, comment me débarrasser de l’huile moteur usagée ?","Что делать с отработанным моторным маслом после замены?","L’apporter à un point de collecte qui accepte l’huile usagée|La verser dans une bouche d’égout avec de l’eau|La mettre avec les bouteilles recyclables|La laisser s’écouler sur du gravier","Сдать в пункт, принимающий отработанное масло|Вылить в канализацию вместе с водой|Выбросить вместе с бутылками на переработку|Вылить на гравий","Une collecte adaptée prévient le rejet d’un produit polluant et permet son traitement.","Специальный сбор не даёт загрязняющему веществу попасть в окружающую среду и обеспечивает обработку.");
  add("Plusieurs collègues font le même trajet et ont des horaires compatibles. Quelle organisation réduit le nombre de voitures utilisées ?","Несколько коллег едут по одному маршруту, и их графики совпадают. Как сократить число машин?","Partager un véhicule en covoiturage|Partir à la même heure dans des véhicules séparés|Emprunter la même route chacun dans sa voiture|Rassembler les véhicules uniquement sur le dernier parking","Поехать вместе в одной машине|Выехать одновременно на разных машинах|Поехать одним маршрутом, каждый на своей машине|Собрать машины только на конечной парковке","Le covoiturage mutualise le trajet ; rouler ensemble mais dans des voitures distinctes ne réduit pas leur nombre.","Совместная поездка заменяет несколько машин одной. Одновременный выезд на разных машинах их число не уменьшает.");
  add("Pour trois courses dans le même quartier, qu’est-ce qui évite de répéter des kilomètres inutiles ?","Нужно заехать по трём делам в одном квартале. Как избежать лишних километров?","Regrouper les courses sur un seul passage lorsque c’est possible|Rentrer après chaque course systématiquement|Prendre à chaque fois un détour identique|Accélérer davantage sur les trois trajets","Объединить дела в одну поездку, когда это возможно|Каждый раз обязательно возвращаться домой|Каждый раз делать один и тот же крюк|Сильнее разгоняться в каждой из трёх поездок","L’organisation du déplacement peut réduire la distance parcourue, pas seulement modifier la manière de conduire.","Планирование может уменьшить пройденное расстояние, а не только изменить стиль вождения.");

  // EXERCICES COMPLÉMENTAIRES : cas calculés ou cas à indices variables.
  // Les faits changent d’une situation à l’autre ; une permutation des réponses ne compte pas comme un nouveau cas.
  const lessons = [
  [
    {
      "prompt": [
        "Au volant, je prépare mon prochain déplacement latéral. Quels éléments m’imposent de le différer ?",
        "За рулём я собираюсь перестроиться. Какие обстоятельства требуют отложить манёвр?"
      ],
      "fields": [
        [
          "La ligne qui me sépare de la voie visée est continue",
          "Между полосами сплошная линия",
          "La ligne qui me sépare de la voie visée est discontinue",
          "Между полосами прерывистая линия",
          "Le marquage entre les voies",
          "Разметка между полосами"
        ],
        [
          "Une moto occupe mon angle mort du côté visé",
          "Со стороны перестроения в слепой зоне мотоцикл",
          "Le contrôle direct confirme que mon angle mort est libre",
          "Проверка поворотом головы показала, что слепая зона свободна",
          "La présence dans l’angle mort",
          "Помеха в слепой зоне"
        ],
        [
          "Un véhicule sur la voie visée devrait freiner pour me laisser entrer",
          "Водителю в соседней полосе придётся тормозить, чтобы меня пропустить",
          "L’intervalle sur la voie visée est suffisant sans gêner personne",
          "На соседней полосе достаточно места, никому не придётся тормозить",
          "L’intervalle disponible",
          "Недостаточный интервал"
        ],
        [
          "Une croix rouge lumineuse ferme la voie visée",
          "Над нужной полосой горит красный крест",
          "Une flèche verte verticale autorise la circulation sur la voie visée",
          "Над нужной полосой зелёная стрелка вниз разрешает движение",
          "Le signal d’affectation de voie",
          "Сигнал над полосой"
        ],
        [
          "La voie visée est réservée aux autobus à cette heure et ma voiture n’y est pas autorisée",
          "В это время полоса только для автобусов, моей машине въезд запрещён",
          "La voie visée est ouverte à toutes les voitures à cette heure",
          "В это время по полосе разрешено ехать всем автомобилям",
          "La restriction d’accès",
          "Ограничение доступа"
        ],
        [
          "Des cônes barrent l’accès à la voie visée",
          "Конусы перекрывают въезд на полосу",
          "Les cônes sont rangés derrière la glissière et la voie est ouverte",
          "Конусы убраны за ограждение, полоса открыта",
          "Le balisage de chantier",
          "Ограждение дорожных работ"
        ],
        [
          "Une ambulance en intervention arrive sur la voie visée et mon déport la gênerait",
          "По соседней полосе приближается скорая со спецсигналами, я помешаю ей",
          "L’ambulance est déjà loin devant et mon déport ne la gênerait pas",
          "Скорая уже далеко впереди, мой манёвр ей не помешает",
          "Le passage de l’ambulance",
          "Проезд скорой помощи"
        ],
        [
          "De la buée m’empêche de voir dans le rétroviseur du côté visé",
          "Запотевшее стекло мешает видеть зеркало со стороны перестроения",
          "La vitre est désembuée et le rétroviseur offre une vue nette",
          "Стекло очищено от запотевания, обзор в зеркало чёткий",
          "La visibilité dans le rétroviseur",
          "Обзор в зеркало"
        ]
      ]
    },
    {
      "prompt": [
        "Vous préparez un dépassement hors agglomération. Quels éléments vous obligent à le reporter ?",
        "Вы готовитесь к обгону вне населённого пункта. Какие обстоятельства вынуждают отложить его?"
      ],
      "fields": [
        [
          "Un véhicule venant en face est déjà trop proche",
          "Встречная машина уже слишком близко",
          "La voie opposée est libre assez loin pour le dépassement",
          "На встречной полосе достаточно свободного места для обгона",
          "La circulation en sens inverse",
          "Встречное движение"
        ],
        [
          "Un véhicule derrière a déjà commencé à me dépasser",
          "Машина сзади уже начала меня обгонять",
          "Aucun véhicule ne me dépasse ni ne commence à le faire",
          "Никто не обгоняет меня и не начинает обгон",
          "Le véhicule derrière",
          "Машина сзади"
        ],
        [
          "Je dépasserais la vitesse maximale en doublant",
          "При обгоне я превысил бы разрешённую скорость",
          "Je peux dépasser à l’intérieur de la limitation",
          "Можно выполнить обгон в пределах ограничения",
          "La vitesse nécessaire",
          "Необходимая скорость"
        ],
        [
          "Je ne pourrai pas me rabattre sans couper la trajectoire du véhicule dépassé",
          "Я не смогу вернуться на свою полосу, не подрезав обгоняемого",
          "Un espace suffisant me permet de me rabattre sans gêner",
          "Места достаточно, чтобы вернуться, никому не мешая",
          "La place pour se rabattre",
          "Место для возвращения в полосу"
        ],
        [
          "Un panneau interdit ce dépassement à ma catégorie de véhicule",
          "Знак запрещает этот обгон транспортным средствам моей категории",
          "La signalisation n’interdit pas ce dépassement",
          "Знаки не запрещают этот обгон",
          "La signalisation verticale",
          "Дорожные знаки"
        ],
        [
          "Une crête masque la portion de voie opposée nécessaire",
          "Перелом профиля скрывает нужный участок встречной полосы",
          "La route est visible sur toute la portion nécessaire",
          "Весь нужный участок дороги просматривается",
          "La portée de la vue",
          "Дальность обзора"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Avant de prendre le volant, quels éléments de mon bilan personnel demandent une correction ?",
        "Что в моей подготовке к поездке требует исправления?"
      ],
      "fields": [
        [
          "Je lutte déjà pour garder les yeux ouverts",
          "Мне уже трудно держать глаза открытыми",
          "Je suis reposé et attentif",
          "Я отдохнул и внимателен",
          "Mon état de vigilance",
          "Моя бодрость"
        ],
        [
          "J’ai prévu de taper l’adresse sur le téléphone en roulant",
          "Я собираюсь вводить адрес на телефоне на ходу",
          "J’ai saisi l’adresse avant de partir",
          "Я ввёл адрес до выезда",
          "Le moment choisi pour régler le GPS",
          "Момент настройки навигатора"
        ],
        [
          "Mon permis impose des lunettes que j’ai oubliées",
          "В правах указаны очки, но я их забыл",
          "Je porte la correction visuelle prescrite",
          "На мне предписанные очки",
          "Ma correction visuelle",
          "Коррекция зрения"
        ],
        [
          "Je compte conduire malgré le pictogramme rouge de niveau 3 sur mon médicament",
          "Я собираюсь за руль несмотря на красную пиктограмму третьего уровня на лекарстве",
          "Je ne prends aucun médicament susceptible de gêner ma conduite",
          "Я не принимаю лекарств, способных повлиять на вождение",
          "La prise de médicament",
          "Приём лекарства"
        ],
        [
          "Pour écouter le guidage, je garde un écouteur dans l’oreille",
          "Чтобы слышать навигатор, я оставляю наушник в ухе",
          "Le guidage est diffusé à volume modéré par les haut-parleurs",
          "Подсказки негромко звучат из динамиков",
          "Le dispositif audio choisi",
          "Выбранное аудиоустройство"
        ],
        [
          "Je prévois de lire les notifications sur ma montre en conduisant",
          "Я планирую читать уведомления на часах за рулём",
          "Mes notifications sont coupées pour le trajet",
          "На время поездки уведомления отключены",
          "La gestion des notifications",
          "Настройка уведомлений"
        ],
        [
          "Je dois me pencher hors du dossier pour atteindre le volant",
          "Чтобы дотянуться до руля, мне приходится отрывать спину от сиденья",
          "Le dos appuyé, je tiens le volant les bras légèrement fléchis",
          "Я держу руль слегка согнутыми руками, опираясь спиной на сиденье",
          "Ma position au volant",
          "Посадка за рулём"
        ],
        [
          "J’ai prévu de conduire après avoir consommé du cannabis",
          "Я собираюсь за руль после употребления каннабиса",
          "Je n’ai consommé aucun stupéfiant",
          "Я не употреблял наркотических веществ",
          "La consommation de stupéfiants",
          "Употребление наркотических веществ"
        ]
      ]
    },
    {
      "prompt": [
        "Je prépare une longue étape. Quelles habitudes sont à modifier pour garder mon attention sur la route ?",
        "Я готовлюсь к длительной поездке. Какие привычки стоит изменить, чтобы сохранять внимание на дороге?"
      ],
      "fields": [
        [
          "Je prévois de lire les messages au volant",
          "Я собираюсь читать сообщения за рулём",
          "J’active le mode conduite pour ne pas recevoir les messages en roulant",
          "Я включаю режим вождения, чтобы сообщения не отвлекали",
          "Les messages",
          "Сообщения"
        ],
        [
          "Je veux continuer même si la fatigue apparaît tôt",
          "Я хочу ехать дальше, даже если устану раньше",
          "Si des signes de somnolence apparaissent, je prévois un arrêt dès que possible en sécurité",
          "При признаках сонливости я как можно скорее безопасно остановлюсь",
          "La réaction à la fatigue",
          "Реакция на усталость"
        ],
        [
          "Je fixe le prochain arrêt à quatre heures de conduite sans pause",
          "Я планирую четыре часа непрерывной езды до следующей остановки",
          "Je prévois une pause au plus tard au bout de deux heures",
          "Я планирую перерыв не позже чем через два часа",
          "Le plan des pauses",
          "План перерывов"
        ],
        [
          "Je prévois de chercher mon ticket dans un sac en roulant",
          "Я собираюсь искать билет в сумке на ходу",
          "Je range mon ticket à portée avant de partir",
          "Я кладу билет под рукой перед выездом",
          "L’accès au ticket",
          "Доступ к билету"
        ],
        [
          "Je compte prendre le volant malgré des vertiges persistants",
          "Я собираюсь сесть за руль несмотря на продолжающееся головокружение",
          "Si j’ai des vertiges persistants, je renonce à conduire et fais évaluer la situation",
          "При продолжающемся головокружении я откажусь от поездки за рулём и обращусь за оценкой состояния",
          "La réaction aux vertiges",
          "Действия при головокружении"
        ],
        [
          "Je regarde l’écran pour changer de musique dans une zone encombrée",
          "Я смотрю на экран, чтобы сменить музыку в плотном потоке",
          "Je règle la musique avant de rouler",
          "Я настраиваю музыку перед выездом",
          "Le réglage de la musique",
          "Настройка музыки"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "En arrivant sur cette portion de route, quels indices justifient d’augmenter ma marge de sécurité ?",
        "Какие признаки на этом участке требуют большего запаса безопасности?"
      ],
      "fields": [
        [
          "Des plaques de glace brillent à l’ombre",
          "В тени блестят ледяные участки",
          "La chaussée est sèche, sans trace de glace",
          "Покрытие сухое, следов льда нет",
          "L’état de la surface",
          "Состояние покрытия"
        ],
        [
          "Une haie masque la sortie d’une ferme",
          "Живая изгородь скрывает выезд с фермы",
          "La vue sur la sortie de ferme est entièrement dégagée",
          "Выезд с фермы полностью просматривается",
          "La visibilité à la sortie de ferme",
          "Обзор выезда с фермы"
        ],
        [
          "Des rafales déplacent les véhicules près d’un viaduc",
          "У виадука машины сносит порывами ветра",
          "La manche à air est immobile, aucun vent latéral perceptible",
          "Ветроуказатель неподвижен, боковой ветер не ощущается",
          "L’effet du vent",
          "Действие ветра"
        ],
        [
          "Une nappe de brouillard cache le virage",
          "Полоса тумана скрывает поворот",
          "L’air est limpide jusqu’au-delà du virage",
          "Воздух прозрачен, виден весь поворот",
          "La visibilité atmosphérique",
          "Видимость в воздухе"
        ],
        [
          "Un engin dépose de la terre sur ma trajectoire",
          "Техника оставляет землю на моей траектории",
          "L’engin est derrière une clôture et la route est propre",
          "Техника за ограждением, дорога чистая",
          "Les dépôts laissés par l’engin",
          "Грязь от техники"
        ],
        [
          "Une partie de ma voie s’est affaissée",
          "Часть моей полосы просела",
          "La voie est plane et intacte",
          "Полоса ровная и целая",
          "La déformation de la chaussée",
          "Деформация дороги"
        ],
        [
          "Une flaque profonde occupe toute ma bande de roulement",
          "Глубокая лужа перекрывает мою траекторию",
          "L’eau s’écoule dans le caniveau, hors de ma trajectoire",
          "Вода уходит в лоток за пределами моей траектории",
          "L’eau sur ma trajectoire",
          "Вода на траектории"
        ],
        [
          "Du gravier libre recouvre l’entrée du virage",
          "На входе в поворот рассыпан гравий",
          "Les gravillons sont stockés derrière la barrière",
          "Гравий складирован за ограждением",
          "La présence de gravillons sur la route",
          "Гравий на дороге"
        ]
      ]
    },
    {
      "prompt": [
        "À l’approche d’un passage étroit, quels éléments justifient d’attendre au lieu de s’engager ?",
        "Перед узким проездом какие обстоятельства требуют подождать, не въезжая?"
      ],
      "fields": [
        [
          "Une voiture venant en face occupe déjà la partie étroite",
          "Встречная машина уже в узкой части",
          "Je ne vois aucun véhicule engagé sur le passage bien visible",
          "На хорошо просматриваемом участке нет въехавших машин",
          "Le véhicule venant en face",
          "Встречная машина"
        ],
        [
          "Une branche dépasse à hauteur des rétroviseurs sans marge latérale",
          "Ветка выступает на высоте зеркал, бокового запаса нет",
          "Les branches sont hors de la trajectoire et laissent de la marge",
          "Ветки не выходят на траекторию и оставляют запас",
          "La branche en bordure",
          "Ветка у края проезда"
        ],
        [
          "Je vois un vélo qui doit sortir par le seul espace libre",
          "Я вижу велосипедиста, которому предстоит выехать через единственный свободный просвет",
          "Aucun cycliste n’est engagé dans cette zone",
          "На этом участке нет въехавшего велосипедиста",
          "Le passage du cycliste",
          "Проезд велосипедиста"
        ],
        [
          "La largeur signalée est inférieure à la largeur de mon véhicule",
          "Указанная ширина меньше ширины моей машины",
          "La largeur utile est clairement suffisante pour mon véhicule",
          "Доступная ширина явно достаточна для моей машины",
          "Le gabarit",
          "Габариты"
        ],
        [
          "Après le passage, une file ne me laisserait pas de place pour en sortir",
          "За проездом очередь, и я не смогу освободить проезд",
          "La sortie est libre sur une longueur suffisante",
          "На выезде достаточно свободного места",
          "La place à la sortie",
          "Место на выезде"
        ],
        [
          "Un agent de chantier me fait signe d’attendre",
          "Работник, регулирующий проезд на стройке, показывает подождать",
          "L’agent de chantier m’invite à avancer quand le passage est sûr",
          "Работник разрешает двигаться, когда проезд будет безопасен",
          "Les indications de l’agent",
          "Указания регулировщика"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Depuis mon vélo, j’observe les abords de ma trajectoire. Quels mouvements dois-je particulièrement anticiper ?",
        "Я еду на велосипеде и наблюдаю за дорогой. Какие перемещения могут затронуть мою траекторию?"
      ],
      "fields": [
        [
          "Dans une voiture garée à ma droite, une main actionne la poignée côté chaussée",
          "В припаркованной справа машине человек берётся за ручку двери со стороны дороги",
          "La voiture à ma droite est vide, portes fermées",
          "Припаркованная справа машина пуста, двери закрыты",
          "L’ouverture d’une portière devant moi",
          "Открывание двери передо мной"
        ],
        [
          "Le camion à ma gauche annonce un virage à droite à travers ma piste",
          "Грузовик слева собирается повернуть направо через мою велодорожку",
          "Le camion reste derrière un séparateur continu sans intersection ici",
          "Грузовик за сплошным ограждением, пересечения здесь нет",
          "Le camion qui coupe la piste",
          "Пересечение велодорожки грузовиком"
        ],
        [
          "Un enfant court vers un ballon qui roule sur ma voie",
          "Ребёнок бежит за мячом, который катится на мою полосу",
          "L’enfant et son ballon sont derrière le grillage fermé d’un terrain",
          "Ребёнок с мячом за закрытым ограждением площадки",
          "L’irruption de l’enfant",
          "Появление ребёнка на пути"
        ],
        [
          "Un véhicule recule d’un garage sur la piste",
          "Машина сдаёт назад из гаража на велодорожку",
          "La porte du garage est fermée",
          "Ворота гаража закрыты",
          "La sortie en marche arrière",
          "Выезд задним ходом"
        ],
        [
          "Le chien d’un promeneur traverse devant moi au bout d’une longue laisse",
          "Собака на длинном поводке перебегает передо мной",
          "Le chien est dans un jardin clos",
          "Собака в огороженном саду",
          "La traversée du chien et de sa laisse",
          "Собака и поводок на пути"
        ],
        [
          "Le cycliste devant moi tend le bras gauche et se décale",
          "Велосипедист впереди вытянул левую руку и смещается",
          "Le cycliste roule sur une piste parallèle séparée par une clôture",
          "Велосипедист движется по параллельной дорожке за ограждением",
          "Le changement de direction de l’autre cycliste",
          "Изменение направления другого велосипедиста"
        ],
        [
          "Une passagère descend du bus directement sur la piste",
          "Пассажирка выходит из автобуса прямо на велодорожку",
          "Le quai du bus se trouve de l’autre côté d’une barrière fermée",
          "Автобусная платформа за закрытым ограждением",
          "La descente de la passagère",
          "Выход пассажирки"
        ],
        [
          "Un livreur pousse son diable à travers la piste",
          "Курьер катит тележку поперёк велодорожки",
          "Le livreur range son diable à l’intérieur du magasin",
          "Курьер убирает тележку внутри магазина",
          "La traversée du livreur",
          "Пересечение пути курьером"
        ]
      ]
    },
    {
      "prompt": [
        "Je conduis en ville à allure modérée. Quels mouvements peuvent couper ma trajectoire ?",
        "Я еду по городу с умеренной скоростью. Какие движения могут пересечь мою траекторию?"
      ],
      "fields": [
        [
          "Un piéton sort entre deux utilitaires garés et s’oriente vers ma voie",
          "Пешеход выходит между припаркованными фургонами и направляется к моей полосе",
          "Le piéton s’éloigne de la chaussée derrière la clôture du square",
          "Пешеход удаляется от дороги за оградой сквера",
          "La trajectoire du piéton",
          "Траектория пешехода"
        ],
        [
          "Une voiture commence à reculer depuis une place côté rue",
          "Машина начинает сдавать назад с места вдоль дороги",
          "La voiture stationnée reste immobilisée et je vois que la place voisine est vide",
          "Припаркованная машина стоит неподвижно, соседнее место хорошо видно и свободно",
          "La sortie de la voiture",
          "Выезд автомобиля"
        ],
        [
          "Un vélo se décale sur ma voie pour éviter un obstacle fixe",
          "Велосипедист смещается на мою полосу из-за препятствия",
          "Le vélo roule derrière un séparateur continu qui ne s’interrompt pas ici",
          "Велосипедист едет за непрерывным ограждением, которое здесь не прерывается",
          "Le déport du vélo",
          "Смещение велосипедиста"
        ],
        [
          "Le bus arrêté devant moi signale une remise en circulation",
          "Стоящий впереди автобус подаёт сигнал о выезде",
          "Le bus roule sur une chaussée parallèle séparée par une barrière",
          "Автобус движется по параллельной дороге за ограждением",
          "Le mouvement du bus",
          "Движение автобуса"
        ],
        [
          "Une personne tire une valise et s’engage sur le passage",
          "Человек с чемоданом начинает пересекать дорогу по переходу",
          "La personne range sa valise dans un hall fermé",
          "Человек убирает чемодан внутри закрытого холла",
          "La traversée avec la valise",
          "Переход человека с чемоданом"
        ],
        [
          "Un fourgon sort d’une cour en direction de ma voie",
          "Фургон выезжает из двора в сторону моей полосы",
          "Le fourgon reste au fond d’une cour derrière un portail fermé",
          "Фургон остаётся во дворе за закрытыми воротами",
          "La sortie du fourgon",
          "Выезд фургона"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Je prépare un déplacement précis. Quels points du dossier restent à régler avant le départ ?",
        "Я готовлю конкретную поездку. Какие вопросы нужно решить до выезда?"
      ],
      "fields": [
        [
          "La voiture de location doit franchir une frontière que le contrat interdit de traverser",
          "На арендованной машине предстоит пересечь границу, а договор это запрещает",
          "Le loueur a confirmé par écrit l’autorisation pour le pays traversé",
          "Прокатчик письменно разрешил поездку в эту страну",
          "L’autorisation transfrontalière du loueur",
          "Разрешение прокатчика на выезд за границу"
        ],
        [
          "La couverture d’assurance du véhicule commence demain, le départ est prévu aujourd’hui",
          "Страховка машины начнёт действовать завтра, выезд сегодня",
          "L’assurance du véhicule couvre le trajet dès aujourd’hui",
          "Страховка машины действует с сегодняшнего дня",
          "La date d’effet de l’assurance",
          "Дата начала страховки"
        ],
        [
          "Le parking réservé limite la hauteur à 1,90 m pour un véhicule chargé de 2,05 m",
          "Высота въезда 1,90 м, высота загруженной машины 2,05 м",
          "Le parking admet 2,20 m pour un véhicule chargé de 1,85 m",
          "Высота въезда 2,20 м, машины с грузом 1,85 м",
          "La compatibilité avec la hauteur du parking",
          "Соответствие высоте паркинга"
        ],
        [
          "La rue de destination est fermée pendant tout le créneau de livraison prévu",
          "Улица назначения закрыта всё запланированное время доставки",
          "La mairie confirme que la rue sera ouverte au créneau prévu",
          "Мэрия подтвердила, что улица будет открыта в нужное время",
          "L’accès au point de livraison",
          "Доступ к месту доставки"
        ],
        [
          "Ma réservation désigne un autre conducteur et le loueur exige que je sois déclaré",
          "Бронь на другого водителя, а прокатчик требует вписать меня",
          "Je figure sur le contrat parmi les conducteurs autorisés",
          "Я указан в договоре как допущенный водитель",
          "La désignation du conducteur",
          "Указание водителя в договоре"
        ],
        [
          "L’itinéraire inclut un bac qui ne fonctionne plus à l’heure prévue",
          "Маршрут включает паром, который в нужное время уже не работает",
          "Le passage en bac est confirmé pour l’horaire prévu",
          "Переправа подтверждена на нужное время",
          "L’horaire de la traversée",
          "Время переправы"
        ],
        [
          "La masse réelle dépasse le PTAC inscrit pour ce véhicule",
          "Фактическая масса выше разрешённой максимальной массы автомобиля",
          "La pesée confirme une marge sous le PTAC du véhicule",
          "Взвешивание подтвердило запас до разрешённой максимальной массы",
          "La charge totale du véhicule",
          "Общая загрузка автомобиля"
        ],
        [
          "Le stationnement réservé prend fin avant mon arrivée",
          "Бронь парковки заканчивается до моего прибытия",
          "La réservation de stationnement couvre entièrement ma visite",
          "Бронь парковки действует всё время визита",
          "Le créneau de stationnement",
          "Время парковки"
        ]
      ]
    },
    {
      "prompt": [
        "Le départ d’une voiture louée est imminent. Quelles incompatibilités imposent de changer le plan avant de rouler ?",
        "Скоро выезжать на арендованной машине. Какие несоответствия требуют изменить план до поездки?"
      ],
      "fields": [
        [
          "Le conducteur prévu n’est pas autorisé dans le contrat",
          "Запланированный водитель не указан среди допущенных договором",
          "Tous les conducteurs prévus sont déclarés et autorisés",
          "Все запланированные водители указаны и допущены",
          "Les conducteurs déclarés",
          "Заявленные водители"
        ],
        [
          "Le trajet doit passer une frontière interdite par le loueur",
          "Нужно пересечь границу, что запрещено прокатчиком",
          "Le pays de destination est autorisé par le loueur",
          "Прокатчик разрешает въезд в страну назначения",
          "Le passage de frontière",
          "Пересечение границы"
        ],
        [
          "Le chargement pesé dépasse la masse maximale autorisée",
          "Взвешенная машина с грузом превышает допустимую массу",
          "La masse mesurée est en dessous de la masse maximale autorisée",
          "Измеренная масса ниже допустимого предела",
          "La masse du véhicule chargé",
          "Масса машины с грузом"
        ],
        [
          "L’entrée réservée est plus basse que la voiture équipée de son coffre",
          "Высота забронированного въезда меньше высоты машины с боксом",
          "L’entrée offre une marge suffisante au-dessus du coffre de toit",
          "Над боксом остаётся достаточный зазор на въезде",
          "La hauteur de l’entrée",
          "Высота въезда"
        ],
        [
          "La couverture d’assurance ne commence qu’après l’heure du départ",
          "Страховка вступит в силу после времени выезда",
          "L’assurance est déjà en vigueur pour le trajet prévu",
          "Страховка уже действует на запланированную поездку",
          "La validité de l’assurance au départ",
          "Действие страховки к началу поездки"
        ],
        [
          "La traversée réservée interdit ce gabarit de véhicule",
          "На забронированную переправу не допускают машины таких габаритов",
          "Le transporteur confirme que le gabarit est accepté",
          "Перевозчик подтвердил допустимость габаритов",
          "Les restrictions de la traversée",
          "Ограничения переправы"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "J’appelle les secours depuis un emplacement sûr. Quelles informations puis-je confirmer personnellement ?",
        "Я вызываю помощь из безопасного места. Какие сведения я могу подтвердить лично?"
      ],
      "fields": [
        [
          "Je lis le nom de la route sur le panneau",
          "Я читаю название дороги на указателе",
          "Le nom de la route m’est inconnu",
          "Я не знаю названия дороги",
          "Le nom de la route",
          "Название дороги"
        ],
        [
          "Je vois le repère kilométrique à côté du véhicule",
          "Я вижу километровую отметку рядом с машиной",
          "Aucun repère kilométrique n’est visible",
          "Километровой отметки не видно",
          "Le point kilométrique",
          "Километровую отметку"
        ],
        [
          "J’ai vérifié le sens de circulation indiqué vers Lyon",
          "Я проверил, это направление на Лион",
          "J’ignore dans quel sens de circulation se trouve l’accident",
          "Я не знаю, в каком направлении произошло ДТП",
          "Le sens de circulation concerné",
          "Направление движения на месте ДТП"
        ],
        [
          "Une flamme est visible sous le capot",
          "Под капотом видно пламя",
          "Depuis mon emplacement je ne vois pas le capot ni de flamme",
          "С моего места не видно ни капота, ни пламени",
          "La présence de flammes visibles",
          "Наличие видимого пламени"
        ],
        [
          "Deux voitures se sont heurtées sous mes yeux",
          "Я видел столкновение двух машин",
          "Un obstacle m’a empêché de voir quels véhicules se sont heurtés",
          "Помеха закрыла обзор, я не видел, какие машины столкнулись",
          "La collision entre deux voitures",
          "Столкновение двух автомобилей"
        ],
        [
          "J’entends la personne au volant me répondre distinctement",
          "Я отчётливо слышу ответ человека за рулём",
          "Je suis trop loin pour entendre une réponse du conducteur",
          "Я слишком далеко, чтобы услышать ответ водителя",
          "Une réponse verbale du conducteur",
          "Словесный ответ водителя"
        ],
        [
          "Je vois qu’une remorque bloque toute la voie de droite",
          "Я вижу, что прицеп полностью перекрыл правую полосу",
          "De mon emplacement, je ne vois pas la voie de droite",
          "С моего места правая полоса не видна",
          "L’obstruction de la voie de droite par une remorque",
          "Перекрытие правой полосы прицепом"
        ],
        [
          "Je vois du liquide s’écouler sous le véhicule, sans pouvoir l’identifier",
          "Я вижу, как из-под машины течёт жидкость, но не знаю какая",
          "Le dessous du véhicule m’est caché et aucun écoulement n’est visible",
          "Низ машины скрыт, утечки не видно",
          "Un écoulement visible de liquide non identifié",
          "Видимую утечку неопознанной жидкости"
        ]
      ]
    },
    {
      "prompt": [
        "Je suis un témoin et non un professionnel. Les secours me demandent ce que j’ai observé sans déductions. Quels renseignements leur donner tels quels ?",
        "Я очевидец, а не специалист. Диспетчер просит сообщить только наблюдения без догадок. Какие сведения можно передать как факты?"
      ],
      "fields": [
        [
          "Le nom affiché au-dessus du carrefour est lisible",
          "Я могу прочитать название на табличке над перекрёстком",
          "Quelqu’un croit reconnaître le nom du carrefour mais le panneau est illisible",
          "Кто-то предполагает название перекрёстка, но табличка не читается",
          "Le nom du carrefour",
          "Название перекрёстка"
        ],
        [
          "Depuis ma position, je compte trois personnes à côté du véhicule",
          "Со своего места я вижу три человека рядом с машиной",
          "Je ne vois pas derrière le véhicule, quelqu’un dit qu’il y aurait trois personnes",
          "Я не вижу, что за машиной, и кто-то предполагает, что там трое",
          "Le nombre de personnes visibles près du véhicule",
          "Число видимых людей рядом с машиной"
        ],
        [
          "L’accès nord est visiblement bloqué par une barrière fermée",
          "Северный подъезд явно перекрыт закрытым шлагбаумом",
          "Je suppose que l’accès nord est fermé, mais je ne le vois pas",
          "Я предполагаю, что северный подъезд закрыт, но не вижу его",
          "L’état de l’accès nord",
          "Состояние северного подъезда"
        ],
        [
          "Une personne répond clairement quand je lui parle",
          "Человек отчётливо отвечает, когда я к нему обращаюсь",
          "Je n’ai vu que de loin une personne et j’ignore si elle répond",
          "Человека видно лишь издалека, я не знаю, отвечает ли он",
          "La réponse de la personne",
          "Ответ человека"
        ],
        [
          "La plaque de rue indique un numéro dont je suis certain",
          "Я точно вижу номер на уличной табличке",
          "Je devine un numéro malgré deux chiffres effacés",
          "Я лишь догадываюсь о номере, потому что две цифры стёрты",
          "Le numéro lu sur la plaque",
          "Номер, прочитанный на табличке"
        ],
        [
          "Je vois de la fumée sortir de l’avant de la voiture",
          "Я вижу дым из передней части машины",
          "Je ne vois pas l’avant de la voiture et quelqu’un suppose qu’il y a de la fumée",
          "Я не вижу переднюю часть машины, кто-то только предполагает наличие дыма",
          "La fumée à l’avant du véhicule",
          "Дым из передней части машины"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Installé au poste de conduite, quels réglages dois-je reprendre avant de démarrer ?",
        "Я на месте водителя. Что нужно исправить до начала движения?"
      ],
      "fields": [
        [
          "Pour appuyer à fond sur la pédale, je dois décoller le bassin du siège",
          "Чтобы полностью нажать педаль, мне приходится отрывать таз от сиденья",
          "Je peux enfoncer la pédale à fond en gardant le bassin au dossier",
          "Я могу полностью нажать педаль, не отрывая таз от спинки",
          "La distance entre le siège et les pédales",
          "Расстояние от сиденья до педалей"
        ],
        [
          "Le dossier est si incliné que mes épaules le quittent pour tenir le volant",
          "Спинка так откинута, что плечи отрываются от неё, когда я держу руль",
          "Mes épaules restent appuyées quand je tiens le volant",
          "Когда я держу руль, плечи опираются на спинку",
          "L’inclinaison du dossier",
          "Наклон спинки"
        ],
        [
          "Le haut de l’appuie-tête arrive sous mes oreilles",
          "Верх подголовника ниже ушей",
          "Le haut de l’appuie-tête arrive au sommet de ma tête",
          "Верх подголовника на уровне макушки",
          "La hauteur de l’appuie-tête",
          "Высоту подголовника"
        ],
        [
          "Le rétroviseur intérieur vise la garniture du plafond",
          "В салонном зеркале видна обивка потолка",
          "La lunette arrière est centrée dans le rétroviseur intérieur",
          "Заднее стекло видно по центру салонного зеркала",
          "L’orientation du rétroviseur intérieur",
          "Положение салонного зеркала"
        ],
        [
          "Ma cuisse gêne la rotation du volant",
          "Бедро мешает вращать руль",
          "Le volant tourne librement au-dessus de mes jambes",
          "Руль свободно вращается над ногами",
          "Le dégagement du volant",
          "Свободное пространство под рулём"
        ],
        [
          "La sangle diagonale appuie sur mon cou",
          "Диагональная лямка давит на шею",
          "La sangle diagonale passe au milieu de mon épaule",
          "Диагональная лямка проходит по середине плеча",
          "Le passage de la sangle diagonale",
          "Положение диагональной лямки"
        ],
        [
          "Mon rétroviseur extérieur gauche montre presque uniquement la carrosserie",
          "В левом наружном зеркале виден почти только кузов",
          "Le rétroviseur extérieur gauche offre une vue dégagée vers l’arrière",
          "Левое наружное зеркало обеспечивает хороший обзор назад",
          "L’orientation du rétroviseur gauche",
          "Положение левого зеркала"
        ],
        [
          "Le siège coulisse encore après mon réglage",
          "После регулировки сиденье продолжает скользить",
          "Le siège est verrouillé sur ses glissières",
          "Сиденье зафиксировано на направляющих",
          "Le verrouillage du siège",
          "Фиксацию сиденья"
        ]
      ]
    },
    {
      "prompt": [
        "Je fais le tour du véhicule avant de partir. Que dois-je corriger avant de m’insérer dans la circulation ?",
        "Я осматриваю машину перед выездом. Что нужно исправить до начала движения?"
      ],
      "fields": [
        [
          "Le pare-brise reste opaque sur une grande partie de mon champ de vision",
          "Значительная часть лобового стекла остаётся непрозрачной",
          "Le pare-brise est dégagé sur tout mon champ de vision",
          "Лобовое стекло в поле зрения полностью очищено",
          "La visibilité avant",
          "Обзор вперёд"
        ],
        [
          "La porte arrière est mal verrouillée",
          "Задняя дверь закрыта неплотно",
          "La porte arrière est correctement fermée",
          "Задняя дверь правильно закрыта",
          "La fermeture de la porte",
          "Закрытие двери"
        ],
        [
          "Une sangle du chargement dépasse du coffre et traîne au sol",
          "Ремень для груза свисает из багажника и волочится по земле",
          "La sangle est rangée et ne dépasse pas du coffre",
          "Ремень убран и не выходит из багажника",
          "La sangle du coffre",
          "Ремень багажника"
        ],
        [
          "Le rétroviseur côté conducteur est encore rabattu",
          "Зеркало со стороны водителя сложено",
          "Le rétroviseur côté conducteur est en position d’usage et réglé",
          "Зеркало со стороны водителя раскрыто и настроено",
          "Le rétroviseur conducteur",
          "Зеркало водителя"
        ],
        [
          "Un objet dur reste posé sur la plage arrière sans retenue",
          "На задней полке лежит незакреплённый твёрдый предмет",
          "L’objet est rangé dans un compartiment fermé",
          "Предмет убран в закрытый отсек",
          "L’objet laissé sur la plage arrière",
          "Предмет на задней полке"
        ],
        [
          "Le câble de recharge est toujours branché à la voiture",
          "Зарядный кабель всё ещё подключён к машине",
          "La recharge est terminée et le câble est rangé",
          "Зарядка завершена, кабель убран",
          "Le câble de recharge",
          "Зарядный кабель"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Je contrôle une voiture à l’arrêt. Quelles observations indiquent un défaut à corriger ?",
        "Я проверяю стоящую машину. Какие признаки указывают на неисправность?"
      ],
      "fields": [
        [
          "Une toile de carcasse apparaît sur un pneu",
          "На шине виден корд",
          "La bande de roulement et le flanc sont intacts",
          "Протектор и боковина целы",
          "L’état du pneu",
          "Состояние шины"
        ],
        [
          "Le clignotant arrière gauche reste éteint pendant l’essai",
          "При проверке задний левый указатель не мигает",
          "Le clignotant arrière gauche fonctionne pendant l’essai",
          "При проверке задний левый указатель мигает",
          "Le clignotant arrière gauche",
          "Задний левый указатель поворота"
        ],
        [
          "Le feu de croisement droit ne s’allume pas",
          "Правый ближний свет не включается",
          "Le feu de croisement droit éclaire normalement",
          "Правый ближний свет работает нормально",
          "Le feu de croisement droit",
          "Правый ближний свет"
        ],
        [
          "La bande de caoutchouc de l’essuie-glace est déchirée",
          "Резиновая лента щётки стеклоочистителя порвана",
          "L’essuie-glace balaie la vitre sans laisser de zone opaque",
          "Щётка очищает стекло без мутных участков",
          "Le balai d’essuie-glace",
          "Щётка стеклоочистителя"
        ],
        [
          "Le niveau de liquide de refroidissement à froid est sous MIN",
          "На холодном двигателе уровень охлаждающей жидкости ниже MIN",
          "À froid le niveau de liquide de refroidissement est entre MIN et MAX",
          "На холодном двигателе уровень охлаждающей жидкости между MIN и MAX",
          "Le niveau du liquide de refroidissement",
          "Уровень охлаждающей жидкости"
        ],
        [
          "Le pare-brise présente un impact qui gêne ma vision",
          "На лобовом стекле скол, мешающий обзору",
          "Le pare-brise est intact dans mon champ de vision",
          "В моём поле зрения лобовое стекло цело",
          "Le pare-brise",
          "Лобовое стекло"
        ],
        [
          "Le boîtier du rétroviseur pend au bout de son câble",
          "Корпус зеркала висит на проводе",
          "Le boîtier du rétroviseur est solidement fixé",
          "Корпус зеркала прочно закреплён",
          "La fixation du rétroviseur",
          "Крепление зеркала"
        ],
        [
          "Lors du test, aucun feu stop ne réagit à l’appui sur la pédale",
          "При нажатии на педаль ни один стоп-сигнал не загорается",
          "Lors du test, les feux stop s’allument à l’appui sur la pédale",
          "При проверке стоп-сигналы загораются при нажатии на педаль",
          "Les feux stop",
          "Стоп-сигналы"
        ]
      ]
    },
    {
      "prompt": [
        "Avant un départ de nuit sous la pluie, quels signes signalent une anomalie d’équipement à traiter ?",
        "Перед ночной поездкой под дождём какие признаки указывают на неисправность оборудования, которую нужно устранить?"
      ],
      "fields": [
        [
          "Le lave-glace avant ne projette plus rien et le réservoir est vide",
          "Омыватель переднего стекла не подаёт жидкость, бачок пуст",
          "Le lave-glace projette du liquide des deux côtés",
          "Омыватель подаёт жидкость с обеих сторон",
          "Le lave-glace",
          "Омыватель"
        ],
        [
          "Le balai laisse une zone opaque devant le conducteur à chaque passage",
          "Щётка при каждом проходе оставляет непрозрачную зону перед водителем",
          "Le balai retire l’eau sur toute la zone devant le conducteur",
          "Щётка удаляет воду по всей зоне перед водителем",
          "La zone essuyée",
          "Зона очистки"
        ],
        [
          "Les feux de position arrière restent éteints quand ils sont commandés",
          "Задние габаритные огни не загораются при включении",
          "Les feux de position arrière s’allument normalement",
          "Задние габаритные огни загораются нормально",
          "Les feux de position arrière",
          "Задние габаритные огни"
        ],
        [
          "La commande de désembuage laisse une buée persistante sur le pare-brise",
          "После включения обдува лобовое стекло остаётся запотевшим",
          "Le désembuage permet de retrouver rapidement une vue nette",
          "Обдув быстро восстанавливает видимость",
          "L’efficacité du désembuage",
          "Эффективность удаления запотевания"
        ],
        [
          "Une hernie est visible sur le flanc d’un pneu",
          "На боковине одной шины видно вздутие",
          "Le flanc des pneus ne montre ni déformation ni blessure visible",
          "На боковинах шин нет видимых деформаций и повреждений",
          "Le flanc du pneu",
          "Боковина шины"
        ],
        [
          "La plaque d’immatriculation arrière n’est plus éclairée lorsque les feux sont allumés",
          "При включённых огнях задний регистрационный знак не подсвечивается",
          "L’éclairage rend la plaque arrière lisible à l’arrêt",
          "Подсветка позволяет читать задний номер",
          "L’éclairage de la plaque",
          "Подсветка номера"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Avant de transporter ma famille, quels points demandent encore une intervention ?",
        "Что ещё нужно исправить до начала семейной поездки?"
      ],
      "fields": [
        [
          "La boucle du passager avant se rouvre quand il tire sur la sangle",
          "Замок ремня переднего пассажира открывается, когда он тянет за лямку",
          "La boucle du passager avant reste verrouillée quand il tire sur la sangle",
          "Замок ремня переднего пассажира остаётся закрытым при натяжении",
          "Le verrouillage de la ceinture avant",
          "Фиксация переднего ремня"
        ],
        [
          "Un sac lourd est posé sans retenue sur la plage arrière",
          "На задней полке лежит незакреплённая тяжёлая сумка",
          "Le sac lourd est calé et arrimé dans le coffre",
          "Тяжёлая сумка закреплена в багажнике",
          "Le rangement du sac",
          "Размещение сумки"
        ],
        [
          "La tête de l’enfant dépasse la limite indiquée par la notice du siège",
          "Голова ребёнка выше предела, указанного в инструкции к креслу",
          "La taille et le poids de l’enfant sont dans les limites prévues pour le siège",
          "Рост и вес ребёнка соответствуют пределам кресла",
          "L’adaptation du siège à l’enfant",
          "Соответствие кресла ребёнку"
        ],
        [
          "Le harnais du siège enfant laisse un jeu important malgré la notice",
          "Ремни детского кресла сильно провисают вопреки инструкции",
          "Le harnais est ajusté selon la notice, sans torsion",
          "Ремни подогнаны по инструкции и не перекручены",
          "Le réglage du harnais",
          "Регулировка ремней детского кресла"
        ],
        [
          "Le passager arrière a passé sa ceinture dans la boucle de la place voisine",
          "Задний пассажир вставил ремень в замок соседнего места",
          "Le passager arrière utilise la boucle correspondant à sa place",
          "Задний пассажир использует замок своего места",
          "Le choix de la boucle arrière",
          "Выбор заднего замка ремня"
        ],
        [
          "La caisse de transport du chat peut glisser sous un siège",
          "Переноска для кошки может съехать под сиденье",
          "La caisse du chat est fixée selon sa notice",
          "Переноска закреплена по инструкции",
          "La fixation de la caisse de transport",
          "Фиксация переноски"
        ],
        [
          "Le dossier rabattable ne s’est pas verrouillé après remise en place",
          "После возврата на место складная спинка не зафиксировалась",
          "Le dossier rabattable est verrouillé en position de route",
          "Складная спинка зафиксирована в рабочем положении",
          "Le verrouillage du dossier rabattable",
          "Фиксация складной спинки"
        ],
        [
          "Une gourde métallique est posée librement sur le tableau de bord",
          "Металлическая фляга лежит незакреплённой на панели",
          "La gourde est rangée dans un compartiment fermé",
          "Фляга убрана в закрытое отделение",
          "Le rangement de la gourde",
          "Размещение фляги"
        ]
      ]
    },
    {
      "prompt": [
        "Au moment de partir avec des passagers et des bagages, quels points ne sont pas sûrs en l’état ?",
        "Перед выездом с пассажирами и багажом какие условия пока небезопасны?"
      ],
      "fields": [
        [
          "Un adulte a remonté la sangle diagonale sous son bras",
          "Взрослый пропустил диагональный ремень под рукой",
          "La sangle diagonale passe au milieu de l’épaule",
          "Диагональная лямка проходит по середине плеча",
          "Le passage de la sangle",
          "Положение диагонального ремня"
        ],
        [
          "L’enfant est dans un siège monté à l’encontre de sa notice",
          "Детское кресло установлено вопреки инструкции",
          "Le siège enfant est conforme à sa notice et adapté à l’enfant",
          "Кресло установлено по инструкции и подходит ребёнку",
          "L’installation du siège enfant",
          "Установка детского кресла"
        ],
        [
          "Le conducteur ne voit pas la chaussée devant lui à cause d’un objet suspendu",
          "Водитель не видит дорогу впереди из-за подвешенного предмета",
          "Aucun objet ne masque le champ de vision devant le véhicule",
          "Обзор дороги впереди ничем не закрыт",
          "Le champ de vision du conducteur",
          "Поле зрения водителя"
        ],
        [
          "Une boîte d’outils lourde est libre de glisser sur la banquette",
          "Тяжёлый ящик с инструментами свободно скользит по заднему сиденью",
          "La boîte d’outils est immobilisée dans le coffre",
          "Ящик с инструментами закреплён в багажнике",
          "L’immobilisation de la boîte",
          "Фиксация ящика"
        ],
        [
          "Deux personnes comptent utiliser la même ceinture",
          "Двое собираются использовать один ремень",
          "Chaque personne dispose d’une place et d’une ceinture distinctes",
          "У каждого есть отдельное место и отдельный ремень",
          "Les ceintures disponibles",
          "Наличие ремней"
        ],
        [
          "Le passager avant garde les pieds sur le tableau de bord",
          "Передний пассажир держит ноги на приборной панели",
          "Le passager avant est assis droit, les pieds au sol",
          "Передний пассажир сидит прямо, ноги стоят на полу",
          "La position du passager avant",
          "Положение переднего пассажира"
        ]
      ]
    }
  ],
  [
    {
      "prompt": [
        "Je compare mes habitudes pour réduire l’impact du prochain trajet. Lesquelles puis-je améliorer ?",
        "Я оцениваю свои привычки перед поездкой. Какие стоит изменить, чтобы уменьшить воздействие на окружающую среду?"
      ],
      "fields": [
        [
          "Je garde un porte-vélos vide pour toute la saison",
          "Я весь сезон езжу с пустым велобагажником",
          "J’ai démonté le porte-vélos inutilisé",
          "Я снял ненужный велобагажник",
          "La gestion du porte-vélos",
          "Использование велобагажника"
        ],
        [
          "Je transporte encore plusieurs sacs de sable sans utilité",
          "Я продолжаю возить ненужные мешки с песком",
          "J’ai retiré les charges lourdes inutiles",
          "Я убрал ненужный тяжёлый груз",
          "La masse transportée",
          "Масса груза"
        ],
        [
          "Je maintiens l’accélérateur jusqu’au dernier moment devant une file arrêtée",
          "Перед стоящей очередью машин я до последнего держу газ",
          "Je relâche progressivement l’accélérateur dès que je vois la file arrêtée",
          "Увидев стоящую очередь машин, я заранее плавно отпускаю газ",
          "L’anticipation du ralentissement",
          "Заблаговременное замедление"
        ],
        [
          "Je laisse le moteur thermique tourner dix minutes lors d’un stationnement sans nécessité",
          "Без необходимости оставляю двигатель работать десять минут на стоянке",
          "Je coupe le moteur thermique quand je stationne pour attendre",
          "Когда паркуюсь для ожидания, я глушу двигатель",
          "L’usage du moteur en stationnement",
          "Работа двигателя на стоянке"
        ],
        [
          "Les pneus sont nettement sous la pression à froid recommandée",
          "Давление в холодных шинах значительно ниже рекомендованного",
          "La pression à froid correspond à la charge selon le constructeur",
          "Давление в холодных шинах соответствует загрузке по инструкции",
          "La pression des pneus",
          "Давление в шинах"
        ],
        [
          "Je prévois deux allers-retours alors que tout peut être fait sur un seul passage",
          "Я планирую две поездки туда и обратно, хотя всё можно сделать за один раз",
          "J’ai regroupé les courses réalisables en un trajet",
          "Я объединил дела в одну поездку",
          "L’organisation des courses",
          "Планирование поездок по делам"
        ],
        [
          "Je compte jeter un bidon d’huile usagée dans les ordures ménagères",
          "Я собираюсь выбросить канистру отработанного масла с бытовым мусором",
          "Je dépose l’huile usagée dans un point de collecte adapté",
          "Я сдаю отработанное масло в специальный пункт",
          "La filière choisie pour l’huile usagée",
          "Способ утилизации отработанного масла"
        ],
        [
          "J’accélère vivement entre chaque ralentisseur pour freiner juste après",
          "Я резко разгоняюсь между лежачими полицейскими, чтобы сразу затормозить",
          "Je conserve une allure adaptée à la succession de ralentisseurs",
          "Я поддерживаю скорость, подходящую для проезда нескольких неровностей",
          "La régularité de l’allure",
          "Равномерность скорости"
        ]
      ]
    },
    {
      "prompt": [
        "Je choisis comment utiliser et entretenir ma voiture cette semaine. Quelles décisions diminuent l’impact sans compromettre la sécurité ?",
        "Я планирую поездки и обслуживание машины на эту неделю. Какие решения уменьшают воздействие на окружающую среду без ущерба безопасности?"
      ],
      "fields": [
        [
          "Je regroupe les trois courses proches sur un seul passage",
          "Я объединяю три дела поблизости в одну поездку",
          "Je reviens trois fois au même endroit sans nécessité",
          "Я трижды без необходимости езжу к одному и тому же месту",
          "L’organisation des courses",
          "Организация поездок"
        ],
        [
          "Pour un trajet très court avec un itinéraire sûr, je choisis la marche",
          "Для очень короткого маршрута с безопасным проходом я выбираю пешую прогулку",
          "Je prends la voiture pour un trajet que je pourrais faire à pied sans difficulté",
          "Я еду на машине там, где мог бы легко дойти пешком",
          "Le mode de déplacement",
          "Способ передвижения"
        ],
        [
          "Je démonte le coffre de toit vide avant mon trajet rapide",
          "Перед быстрой поездкой я снимаю пустой бокс с крыши",
          "Je laisse le coffre de toit vide alors que je n’en aurai pas besoin",
          "Я оставляю пустой бокс, хотя он не понадобится",
          "Le coffre de toit inutilisé",
          "Ненужный бокс на крыше"
        ],
        [
          "J’adapte ma vitesse assez tôt à la file tout en gardant une distance sûre",
          "Я заранее подстраиваю скорость к потоку, сохраняя безопасную дистанцию",
          "Je relance inutilement avant chaque freinage dans la file",
          "Я без необходимости разгоняюсь перед каждым торможением",
          "L’anticipation de l’allure",
          "Плавное изменение скорости"
        ],
        [
          "J’apporte ma batterie usagée dans un point de collecte adapté",
          "Я сдаю старый аккумулятор в подходящий пункт сбора",
          "Je place la batterie usagée avec les ordures ménagères",
          "Я выбрасываю старый аккумулятор с бытовым мусором",
          "La filière de la batterie",
          "Утилизация аккумулятора"
        ],
        [
          "J’organise un covoiturage qui remplace plusieurs voitures pour le même trajet",
          "Я организую общую поездку вместо нескольких машин",
          "Les mêmes personnes font le même trajet dans des voitures séparées",
          "Те же люди едут по одному маршруту на разных машинах",
          "Le nombre de voitures",
          "Количество машин"
        ]
      ]
    }
  ]
];
  const calculations = [
    [1,"Je roule à 36 km/h. Si je réagis en 1 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 36 км/ч. Сколько метров я проеду до начала торможения при времени реакции 1 с?",4,"36 ÷ 3,6 × 1 = 10 m avant le début du freinage.","36 ÷ 3,6 × 1 = 10 м до начала торможения.",["20 m","5 m","10 m","15 m"],["20 м","5 м","10 м","15 м"]],
    [1,"Je roule à 54 km/h. Si je réagis en 2 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 54 км/ч. Сколько метров я проеду до начала торможения при времени реакции 2 с?",4,"54 ÷ 3,6 × 2 = 30 m avant le début du freinage.","54 ÷ 3,6 × 2 = 30 м до начала торможения.",["40 m","15 m","30 m","35 m"],["40 м","15 м","30 м","35 м"]],
    [1,"Je roule à 72 km/h. Si je réagis en 1,5 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 72 км/ч. Сколько метров я проеду до начала торможения при времени реакции 1,5 с?",4,"72 ÷ 3,6 × 1,5 = 30 m avant le début du freinage.","72 ÷ 3,6 × 1,5 = 30 м до начала торможения.",["40 m","15 m","30 m","35 m"],["40 м","15 м","30 м","35 м"]],
    [1,"Je roule à 90 km/h. Si je réagis en 2 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 90 км/ч. Сколько метров я проеду до начала торможения при времени реакции 2 с?",4,"90 ÷ 3,6 × 2 = 50 m avant le début du freinage.","90 ÷ 3,6 × 2 = 50 м до начала торможения.",["60 m","25 m","50 m","55 m"],["60 м","25 м","50 м","55 м"]],
    [1,"Je roule à 108 km/h. Si je réagis en 1 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 108 км/ч. Сколько метров я проеду до начала торможения при времени реакции 1 с?",4,"108 ÷ 3,6 × 1 = 30 m avant le début du freinage.","108 ÷ 3,6 × 1 = 30 м до начала торможения.",["40 m","15 m","30 m","35 m"],["40 м","15 м","30 м","35 м"]],
    [1,"Je roule à 36 km/h. Si je réagis en 2,5 s, combien de mètres est-ce que je parcours avant de commencer à freiner ?","Я еду со скоростью 36 км/ч. Сколько метров я проеду до начала торможения при времени реакции 2,5 с?",4,"36 ÷ 3,6 × 2,5 = 25 m avant le début du freinage.","36 ÷ 3,6 × 2,5 = 25 м до начала торможения.",["35 m","12,5 m","25 m","30 m"],["35 м","12,5 м","25 м","30 м"]],
    [2,"Dans cet essai, la voiture parcourt 12 m pendant la réaction puis 18 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 12 м за время реакции и ещё 18 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 12 + 18 = 30 m.","Остановочный путь включает оба этапа: 12 + 18 = 30 м.",["18 m","30 m","12 m","6 m"],["18 м","30 м","12 м","6 м"]],
    [2,"Dans cet essai, la voiture parcourt 18 m pendant la réaction puis 30 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 18 м за время реакции и ещё 30 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 18 + 30 = 48 m.","Остановочный путь включает оба этапа: 18 + 30 = 48 м.",["30 m","48 m","18 m","12 m"],["30 м","48 м","18 м","12 м"]],
    [2,"Dans cet essai, la voiture parcourt 25 m pendant la réaction puis 42 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 25 м за время реакции и ещё 42 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 25 + 42 = 67 m.","Остановочный путь включает оба этапа: 25 + 42 = 67 м.",["42 m","67 m","25 m","17 m"],["42 м","67 м","25 м","17 м"]],
    [2,"Dans cet essai, la voiture parcourt 15 m pendant la réaction puis 26 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 15 м за время реакции и ещё 26 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 15 + 26 = 41 m.","Остановочный путь включает оба этапа: 15 + 26 = 41 м.",["26 m","41 m","15 m","11 m"],["26 м","41 м","15 м","11 м"]],
    [2,"Dans cet essai, la voiture parcourt 28 m pendant la réaction puis 58 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 28 м за время реакции и ещё 58 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 28 + 58 = 86 m.","Остановочный путь включает оба этапа: 28 + 58 = 86 м.",["58 m","86 m","28 m","30 m"],["58 м","86 м","28 м","30 м"]],
    [2,"Dans cet essai, la voiture parcourt 11 m pendant la réaction puis 14 m en freinant. Quelle est la distance totale d’arrêt ?","В этом испытании автомобиль проехал 11 м за время реакции и ещё 14 м при торможении. Каков полный остановочный путь?",2,"La distance d’arrêt additionne les deux phases : 11 + 14 = 25 m.","Остановочный путь включает оба этапа: 11 + 14 = 25 м.",["14 m","25 m","11 m","3 m"],["14 м","25 м","11 м","3 м"]],
    [4,"La voiture avec ses occupants pèse 1420 kg avant les bagages. Son PTAC est de 1900 kg. Après ajout de 330 kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?","Машина с пассажирами без багажа весит 1420 кг. Разрешённая максимальная масса 1900 кг. Какой запас остаётся после загрузки 330 кг багажа, если учитывать только этот предел?",8,"1900 − 1420 − 330 = 150 kg de marge.","1900 − 1420 − 330 = 150 кг запаса.",["480 kg","200 kg","250 kg","150 kg"],["480 кг","200 кг","250 кг","150 кг"]],
    [4,"La voiture avec ses occupants pèse 1260 kg avant les bagages. Son PTAC est de 1700 kg. Après ajout de 290 kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?","Машина с пассажирами без багажа весит 1260 кг. Разрешённая максимальная масса 1700 кг. Какой запас остаётся после загрузки 290 кг багажа, если учитывать только этот предел?",8,"1700 − 1260 − 290 = 150 kg de marge.","1700 − 1260 − 290 = 150 кг запаса.",["440 kg","200 kg","250 kg","150 kg"],["440 кг","200 кг","250 кг","150 кг"]],
    [4,"La voiture avec ses occupants pèse 1580 kg avant les bagages. Son PTAC est de 2100 kg. Après ajout de 390 kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?","Машина с пассажирами без багажа весит 1580 кг. Разрешённая максимальная масса 2100 кг. Какой запас остаётся после загрузки 390 кг багажа, если учитывать только этот предел?",8,"2100 − 1580 − 390 = 130 kg de marge.","2100 − 1580 − 390 = 130 кг запаса.",["520 kg","180 kg","230 kg","130 kg"],["520 кг","180 кг","230 кг","130 кг"]],
    [4,"La voiture avec ses occupants pèse 1120 kg avant les bagages. Son PTAC est de 1600 kg. Après ajout de 350 kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?","Машина с пассажирами без багажа весит 1120 кг. Разрешённая максимальная масса 1600 кг. Какой запас остаётся после загрузки 350 кг багажа, если учитывать только этот предел?",8,"1600 − 1120 − 350 = 130 kg de marge.","1600 − 1120 − 350 = 130 кг запаса.",["480 kg","180 kg","230 kg","130 kg"],["480 кг","180 кг","230 кг","130 кг"]],
    [4,"La voiture avec ses occupants pèse 1800 kg avant les bagages. Son PTAC est de 2500 kg. Après ajout de 480 kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?","Машина с пассажирами без багажа весит 1800 кг. Разрешённая максимальная масса 2500 кг. Какой запас остаётся после загрузки 480 кг багажа, если учитывать только этот предел?",8,"2500 − 1800 − 480 = 220 kg de marge.","2500 − 1800 − 480 = 220 кг запаса.",["700 kg","270 kg","320 kg","220 kg"],["700 кг","270 кг","320 кг","220 кг"]],
    [9,"Après 200 km, je remets 12 litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?","После 200 км я долил 12 л до прежнего уровня топлива. Каков средний расход?",2,"12 ÷ 200 × 100 = 6 L/100 km.","12 ÷ 200 × 100 = 6 л/100 км.",["8 L/100 km","6 L/100 km","3 L/100 km","10 L/100 km"],["8 л/100 км","6 л/100 км","3 л/100 км","10 л/100 км"]],
    [9,"Après 300 km, je remets 15 litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?","После 300 км я долил 15 л до прежнего уровня топлива. Каков средний расход?",2,"15 ÷ 300 × 100 = 5 L/100 km.","15 ÷ 300 × 100 = 5 л/100 км.",["7 L/100 km","5 L/100 km","2,5 L/100 km","9 L/100 km"],["7 л/100 км","5 л/100 км","2,5 л/100 км","9 л/100 км"]],
    [9,"Après 400 km, je remets 28 litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?","После 400 км я долил 28 л до прежнего уровня топлива. Каков средний расход?",2,"28 ÷ 400 × 100 = 7 L/100 km.","28 ÷ 400 × 100 = 7 л/100 км.",["9 L/100 km","7 L/100 km","3,5 L/100 km","11 L/100 km"],["9 л/100 км","7 л/100 км","3,5 л/100 км","11 л/100 км"]],
    [9,"Après 250 km, je remets 20 litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?","После 250 км я долил 20 л до прежнего уровня топлива. Каков средний расход?",2,"20 ÷ 250 × 100 = 8 L/100 km.","20 ÷ 250 × 100 = 8 л/100 км.",["10 L/100 km","8 L/100 km","4 L/100 km","12 L/100 km"],["10 л/100 км","8 л/100 км","4 л/100 км","12 л/100 км"]],
    [9,"Après 500 km, je remets 25 litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?","После 500 км я долил 25 л до прежнего уровня топлива. Каков средний расход?",2,"25 ÷ 500 × 100 = 5 L/100 km.","25 ÷ 500 × 100 = 5 л/100 км.",["7 L/100 km","5 L/100 km","2,5 L/100 km","9 L/100 km"],["7 л/100 км","5 л/100 км","2,5 л/100 км","9 л/100 км"]],
    [4,"Mon véhicule chargé mesure 225 cm. Les deux passages indiquent respectivement 210 et 260 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 225 см. Для двух проездов указаны пределы 210 и 260 см. Какой маршрут подходит по высоте?",2,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["portique A uniquement","portique B uniquement","Les deux","Aucun des deux"],["Только портал A","Только портал B","Оба","Ни один"]],
    [4,"Mon véhicule chargé mesure 205 cm. Les deux passages indiquent respectivement 230 et 190 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 205 см. Для двух проездов указаны пределы 230 и 190 см. Какой маршрут подходит по высоте?",1,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["entrée A uniquement","entrée B uniquement","Les deux","Aucun des deux"],["Только въезд A","Только въезд B","Оба","Ни один"]],
    [4,"Mon véhicule chargé mesure 245 cm. Les deux passages indiquent respectivement 230 et 220 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 245 см. Для двух проездов указаны пределы 230 и 220 см. Какой маршрут подходит по высоте?",8,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["entrée A uniquement","entrée B uniquement","Les deux","Aucun des deux"],["Только въезд A","Только въезд B","Оба","Ни один"]],
    [4,"Mon véhicule chargé mesure 195 cm. Les deux passages indiquent respectivement 220 et 235 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 195 см. Для двух проездов указаны пределы 220 и 235 см. Какой маршрут подходит по высоте?",4,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["portique A uniquement","portique B uniquement","Les deux","Aucun des deux"],["Только портал A","Только портал B","Оба","Ни один"]],
    [4,"Mon véhicule chargé mesure 275 cm. Les deux passages indiquent respectivement 290 et 250 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 275 см. Для двух проездов указаны пределы 290 и 250 см. Какой маршрут подходит по высоте?",1,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["entrée A uniquement","entrée B uniquement","Les deux","Aucun des deux"],["Только въезд A","Только въезд B","Оба","Ни один"]],
    [4,"Mon véhicule chargé mesure 235 cm. Les deux passages indiquent respectivement 215 et 260 cm. Quel itinéraire respecte ces limites de hauteur ?","Высота загруженной машины 235 см. Для двух проездов указаны пределы 215 и 260 см. Какой маршрут подходит по высоте?",2,"Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.","Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.",["entrée A uniquement","entrée B uniquement","Les deux","Aucun des deux"],["Только въезд A","Только въезд B","Оба","Ни один"]]
  ];
  // Une entrée : catégorie, fiche, quatre indices de faits, masque des observations, rotation des réponses.
  const variations = [
    [0,0,1,2,4,6,5,0],
    [0,1,0,1,3,5,1,3],
    [0,0,1,4,6,7,14,3],
    [0,1,0,1,2,5,10,2],
    [0,0,0,1,2,3,8,2],
    [0,1,1,2,3,4,5,1],
    [0,0,1,2,3,6,6,1],
    [0,1,0,2,3,4,14,0],
    [0,0,0,2,6,7,3,0],
    [0,1,1,3,4,5,1,3],
    [0,0,0,1,5,7,11,3],
    [0,1,0,2,3,5,5,2],
    [0,0,1,5,6,7,8,2],
    [0,1,1,2,3,5,10,1],
    [0,0,0,1,3,5,9,1],
    [0,1,0,1,2,3,7,0],
    [0,0,3,4,5,6,5,0],
    [0,1,0,1,4,5,4,3],
    [0,0,1,2,4,5,11,3],
    [0,1,0,2,4,5,10,2],
    [0,0,1,3,4,7,8,2],
    [0,1,0,1,3,4,12,1],
    [0,0,1,2,6,7,12,1],
    [0,1,2,3,4,5,7,0],
    [0,0,2,4,5,7,5,0],
    [0,1,1,2,4,5,8,3],
    [0,0,2,3,6,7,14,3],
    [0,1,0,1,2,4,6,2],
    [0,0,1,3,4,5,1,2],
    [0,1,0,3,4,5,12,1],
    [0,0,0,2,3,7,3,1],
    [0,1,0,1,3,5,4,0],
    [0,0,0,2,3,5,3,0],
    [0,1,0,1,2,5,5,3],
    [0,0,2,3,4,7,11,3],
    [0,1,1,2,3,4,3,2],
    [0,0,2,5,6,7,8,2],
    [0,1,0,2,3,4,13,1],
    [0,0,3,4,6,7,12,1],
    [0,1,1,3,4,5,4,0],
    [0,0,0,3,4,6,6,0],
    [0,1,0,2,3,5,10,3],
    [0,0,2,3,4,5,13,3],
    [0,1,1,2,3,5,9,2],
    [0,0,2,4,5,6,2,2],
    [0,1,0,1,2,3,11,1],
    [0,0,0,2,3,4,6,1],
    [0,1,0,1,4,5,1,0],
    [0,0,1,2,3,4,6,0],
    [0,1,0,2,4,5,6,3],
    [0,0,1,2,3,7,14,3],
    [0,1,0,1,3,4,6,2],
    [0,0,0,2,4,5,4,2],
    [0,1,2,3,4,5,13,1],
    [0,0,0,1,3,7,5,1],
    [0,1,1,2,4,5,1,0],
    [0,0,0,2,3,6,5,0],
    [0,1,0,1,2,4,10,3],
    [0,0,0,3,4,7,11,3],
    [0,1,0,3,4,5,6,2],
    [0,0,0,1,6,7,1,2],
    [0,1,0,1,3,5,8,1],
    [0,0,0,1,3,6,5,1],
    [0,1,0,1,2,5,6,0],
    [0,0,1,4,5,7,5,0],
    [0,1,1,2,3,4,6,3],
    [0,0,1,3,6,7,11,3],
    [0,1,0,2,3,4,7,2],
    [0,0,0,3,5,7,4,2],
    [0,1,1,3,4,5,2,1],
    [0,0,0,1,4,6,12,1],
    [0,1,0,2,3,5,12,0],
    [0,0,0,1,3,4,5,0],
    [0,1,1,2,3,5,12,3],
    [0,0,4,5,6,7,14,3],
    [0,1,0,1,2,3,14,2],
    [0,0,1,2,3,5,4,2],
    [0,1,0,1,4,5,2,1],
    [0,0,2,3,5,6,9,1],
    [0,1,0,2,4,5,9,0],
    [0,0,3,5,6,7,12,0],
    [0,1,0,1,3,4,9,3],
    [0,0,0,2,5,6,7,3],
    [0,1,2,3,4,5,14,2],
    [0,0,0,1,2,5,8,2],
    [0,1,1,2,4,5,2,1],
    [0,0,0,1,2,7,12,1],
    [0,1,0,1,2,4,3,0],
    [1,0,0,3,4,5,9,3],
    [1,1,0,1,2,5,7,2],
    [1,0,2,4,5,7,10,2],
    [1,1,0,1,3,5,1,1],
    [1,0,0,2,3,6,11,1],
    [1,1,2,3,4,5,5,0],
    [1,0,3,5,6,7,8,0],
    [1,1,0,1,2,4,5,3],
    [1,0,0,3,5,7,5,3],
    [1,1,1,2,3,5,13,2],
    [1,0,1,4,6,7,9,2],
    [1,1,1,3,4,5,2,1],
    [1,0,0,3,4,6,11,1],
    [1,1,1,2,3,4,9,0],
    [1,0,3,4,6,7,2,0],
    [1,1,0,1,2,3,9,3],
    [1,0,0,1,5,7,9,3],
    [1,1,0,1,3,4,11,2],
    [1,0,0,3,4,7,10,2],
    [1,1,1,2,4,5,2,1],
    [1,0,0,2,3,4,11,1],
    [1,1,0,1,4,5,6,0],
    [1,0,0,2,6,7,2,0],
    [1,1,0,2,3,4,5,3],
    [1,0,0,2,5,6,5,3],
    [1,1,0,2,4,5,13,2],
    [1,0,1,2,3,5,3,2],
    [1,1,0,3,4,5,4,1],
    [1,0,0,2,4,5,14,1],
    [1,1,0,2,3,5,10,0],
    [1,0,1,3,6,7,2,0],
    [1,1,0,1,2,5,11,3],
    [1,0,0,2,3,7,5,3],
    [1,1,0,1,3,5,8,2],
    [1,0,2,3,4,5,10,2],
    [1,1,2,3,4,5,6,1],
    [1,0,1,2,3,7,14,1],
    [1,1,0,1,2,4,10,0],
    [1,0,0,1,2,3,2,0],
    [1,1,1,2,3,5,7,3],
    [1,0,1,3,5,6,5,3],
    [1,1,1,3,4,5,8,2],
    [1,0,2,4,6,7,12,2],
    [1,1,1,2,3,4,10,1],
    [1,0,0,4,5,6,11,1],
    [1,1,0,1,2,3,6,0],
    [1,0,2,3,5,7,2,0],
    [1,1,0,1,3,4,7,3],
    [1,0,4,5,6,7,10,3],
    [1,1,1,2,4,5,1,2],
    [1,0,0,1,2,4,3,2],
    [1,1,0,1,4,5,3,1],
    [1,0,2,4,5,6,7,1],
    [1,1,0,2,3,4,9,0],
    [1,0,0,2,4,6,4,0],
    [1,1,0,2,4,5,7,3],
    [1,0,1,2,5,6,3,3],
    [1,1,0,3,4,5,2,2],
    [1,0,1,4,5,7,6,2],
    [1,1,0,2,3,5,12,1],
    [1,0,0,1,2,5,11,1],
    [1,1,0,1,2,5,13,0],
    [1,0,0,4,6,7,4,0],
    [1,1,0,1,3,5,4,3],
    [1,0,2,3,5,6,6,3],
    [1,1,2,3,4,5,10,2],
    [1,0,3,4,5,6,6,2],
    [1,1,0,1,2,4,6,1],
    [1,0,0,5,6,7,13,1],
    [1,1,1,2,3,5,11,0],
    [1,0,0,1,2,7,1,0],
    [1,1,1,3,4,5,4,3],
    [1,0,2,5,6,7,10,3],
    [1,1,1,2,3,4,3,2],
    [1,0,0,3,6,7,9,2],
    [1,1,0,1,2,3,3,1],
    [1,0,1,3,4,6,7,1],
    [1,1,0,1,3,4,13,0],
    [1,0,0,1,3,5,2,0],
    [1,1,1,2,4,5,4,3],
    [1,0,0,2,4,7,5,3],
    [1,1,0,1,4,5,5,2],
    [1,0,1,2,3,6,5,2],
    [1,1,0,2,3,4,12,1],
    [1,0,1,2,4,6,14,1],
    [1,1,0,2,4,5,14,0],
    [1,0,0,1,4,7,2,0],
    [1,1,0,3,4,5,8,3],
    [1,0,0,1,5,6,3,3],
    [2,0,0,1,3,7,1,2],
    [2,1,0,1,4,5,12,1],
    [2,0,1,4,5,6,10,1],
    [2,1,0,2,4,5,14,0],
    [2,0,3,4,5,7,6,0],
    [2,1,1,2,3,5,4,3],
    [2,0,0,2,4,6,14,3],
    [2,1,0,2,3,4,9,2],
    [2,0,0,1,3,4,4,2],
    [2,1,2,3,4,5,12,1],
    [2,0,1,2,3,7,10,1],
    [2,1,1,3,4,5,14,0],
    [2,0,1,2,5,7,6,0],
    [2,1,0,2,3,5,2,3],
    [2,0,0,2,3,7,7,3],
    [2,1,1,2,4,5,12,2],
    [2,0,2,3,4,5,8,2],
    [2,1,0,1,2,4,12,1],
    [2,0,1,4,6,7,12,1],
    [2,1,0,1,3,4,11,0],
    [2,0,0,1,2,6,6,0],
    [2,1,0,1,2,3,8,3],
    [2,0,0,1,6,7,14,3],
    [2,1,0,1,2,5,12,2],
    [2,0,0,1,3,5,8,2],
    [2,1,0,3,4,5,6,1],
    [2,0,4,5,6,7,6,1],
    [2,1,1,2,3,4,11,0],
    [2,0,0,2,5,7,9,0],
    [2,1,0,1,3,5,1,3],
    [2,0,0,1,5,7,13,3],
    [2,1,0,1,4,5,9,2],
    [2,0,0,3,6,7,8,2],
    [2,1,0,2,4,5,11,1],
    [2,0,2,3,6,7,5,1],
    [2,1,1,2,3,5,8,0],
    [2,0,1,2,3,4,3,0],
    [2,1,0,2,3,4,12,3],
    [2,0,0,3,4,5,13,3],
    [2,1,2,3,4,5,6,2],
    [2,0,1,2,3,6,1,2],
    [2,1,1,3,4,5,7,1],
    [2,0,0,2,6,7,9,1],
    [2,1,0,2,3,5,8,0],
    [2,0,0,3,5,6,9,0],
    [2,1,1,2,4,5,5,3],
    [2,0,0,4,6,7,13,3],
    [2,1,0,1,2,4,10,2],
    [2,0,0,1,4,6,2,2],
    [2,1,0,1,3,4,13,1],
    [2,0,1,2,4,6,3,1],
    [2,1,0,1,2,3,1,0],
    [2,0,0,1,2,5,5,0],
    [2,1,0,1,2,5,10,3],
    [2,0,1,3,4,6,11,3],
    [2,1,0,3,4,5,3,2],
    [2,0,0,5,6,7,1,2],
    [2,1,1,2,3,4,14,1],
    [2,0,1,4,5,7,10,1],
    [2,1,0,1,3,5,4,0],
    [2,0,2,3,5,6,5,0],
    [2,1,0,1,4,5,5,3],
    [2,0,0,1,2,3,14,3],
    [2,1,0,2,4,5,7,2],
    [2,0,2,4,5,6,8,2],
    [2,1,1,2,3,5,1,1],
    [2,0,0,1,2,7,3,1],
    [2,1,0,2,3,4,6,0],
    [2,0,0,2,4,7,10,0],
    [2,1,2,3,4,5,3,3],
    [2,0,2,3,4,7,13,3],
    [2,1,1,3,4,5,11,2],
    [2,0,1,3,4,5,2,2],
    [2,1,0,2,3,5,4,1],
    [2,0,3,5,6,7,6,1],
    [2,1,1,2,4,5,6,0],
    [2,0,0,1,3,6,12,0],
    [2,1,0,1,2,4,6,3],
    [2,0,2,3,4,6,13,3],
    [2,1,0,1,3,4,14,2],
    [2,0,0,1,4,7,4,2],
    [2,1,0,1,2,3,4,1],
    [2,0,0,2,3,5,5,1],
    [2,1,0,1,2,5,3,0],
    [2,0,0,3,5,7,12,0],
    [2,1,0,3,4,5,9,3],
    [2,0,0,1,5,6,13,3],
    [2,1,1,2,3,4,13,2],
    [2,0,1,2,6,7,8,2],
    [2,1,0,1,3,5,8,1],
    [3,0,1,3,4,6,13,1],
    [3,1,1,2,3,5,5,0],
    [3,0,0,4,6,7,1,0],
    [3,1,0,1,2,4,3,3],
    [3,0,1,4,5,6,10,3],
    [3,1,1,2,3,4,13,2],
    [3,0,0,1,3,6,5,2],
    [3,1,0,1,4,5,1,1],
    [3,0,2,3,4,7,7,1],
    [3,1,0,2,4,5,6,0],
    [3,0,1,4,6,7,4,0],
    [3,1,1,3,4,5,3,3],
    [3,0,0,3,5,7,3,3],
    [3,1,1,2,4,5,13,2],
    [3,0,1,3,4,5,12,2],
    [3,1,0,1,2,5,8,1],
    [3,0,3,4,5,7,13,1],
    [3,1,2,3,4,5,12,0],
    [3,0,0,1,2,5,4,0],
    [3,1,0,2,3,4,10,3],
    [3,0,1,2,5,7,5,3],
    [3,1,0,1,3,5,13,2],
    [3,0,3,4,5,6,3,2],
    [3,1,0,3,4,5,2,1],
    [3,0,0,2,3,5,14,1],
    [3,1,0,1,3,4,9,0],
    [3,0,0,1,2,6,8,0],
    [3,1,0,1,2,3,10,3],
    [3,0,0,1,5,7,9,3],
    [3,1,0,2,3,5,13,2],
    [3,0,0,5,6,7,10,2],
    [3,1,1,2,3,5,12,1],
    [3,0,0,4,5,6,7,1],
    [3,1,0,1,2,4,9,0],
    [3,0,1,2,5,6,1,0],
    [3,1,1,2,3,4,11,3],
    [3,0,0,2,5,6,6,3],
    [3,1,0,1,4,5,2,2],
    [3,0,2,3,5,6,10,2],
    [3,1,0,2,4,5,12,1],
    [3,0,0,2,3,6,14,1],
    [3,1,1,3,4,5,12,0],
    [3,0,0,2,6,7,4,0],
    [3,1,1,2,4,5,11,3],
    [3,0,0,2,4,7,10,3],
    [3,1,0,1,2,5,1,2],
    [3,0,0,1,3,7,5,2],
    [3,1,2,3,4,5,3,1],
    [3,0,0,1,3,4,14,1],
    [3,1,0,2,3,4,12,0],
    [3,0,1,4,5,7,2,0],
    [3,1,0,1,3,5,11,3],
    [3,0,0,1,2,4,10,3],
    [3,1,0,3,4,5,8,2],
    [3,0,1,2,6,7,9,2],
    [3,1,0,1,3,4,3,1],
    [3,0,0,2,5,7,14,1],
    [3,1,0,1,2,3,12,0],
    [3,0,1,2,4,5,4,0],
    [3,1,0,2,3,5,11,3],
    [3,0,0,1,2,7,9,3],
    [3,1,1,2,3,5,9,2],
    [3,0,2,3,4,6,9,2],
    [3,1,0,1,2,4,5,1],
    [3,0,0,3,4,5,13,1],
    [3,1,1,2,3,4,7,0],
    [3,0,1,2,3,5,2,0],
    [3,1,0,1,4,5,4,3],
    [3,0,1,3,5,6,9,3],
    [3,1,0,2,4,5,10,2],
    [3,0,1,3,4,7,12,2],
    [3,1,1,3,4,5,5,1],
    [3,0,2,4,6,7,13,1],
    [3,1,1,2,4,5,7,0],
    [3,0,0,1,4,7,4,0],
    [3,1,0,1,2,5,2,3],
    [3,0,0,1,6,7,10,3],
    [3,1,2,3,4,5,9,2],
    [3,0,2,4,5,6,5,2],
    [3,1,0,2,3,4,3,1],
    [3,0,0,3,4,7,14,1],
    [3,1,0,1,3,5,14,0],
    [3,0,0,3,4,6,8,0],
    [3,1,0,3,4,5,4,3],
    [3,0,1,3,6,7,5,3],
    [3,1,0,1,3,4,12,2],
    [3,0,0,1,5,6,12,2],
    [3,1,0,1,2,3,5,1],
    [3,0,0,3,5,6,11,1],
    [3,1,0,2,3,5,7,0],
    [3,0,0,1,2,3,2,0],
    [3,1,1,2,3,5,6,3],
    [3,0,1,2,3,4,10,3],
    [3,1,0,1,2,4,6,2],
    [3,0,2,3,5,7,12,2],
    [4,0,0,1,2,5,3,0],
    [4,1,2,3,4,5,8,3],
    [4,0,0,1,4,6,13,3],
    [4,1,0,1,2,3,9,2],
    [4,0,0,4,5,7,2,2],
    [4,1,0,2,3,4,10,1],
    [4,0,1,2,6,7,10,1],
    [4,1,0,2,3,5,11,0],
    [4,0,2,3,6,7,6,0],
    [4,1,1,3,4,5,4,3],
    [4,0,1,4,5,6,7,3],
    [4,1,1,2,4,5,10,2],
    [4,0,0,5,6,7,2,2],
    [4,1,0,1,4,5,9,1],
    [4,0,1,2,4,5,12,1],
    [4,1,0,1,2,5,14,0],
    [4,0,1,4,6,7,12,0],
    [4,1,1,2,3,4,1,3],
    [4,0,0,2,4,7,14,3],
    [4,1,0,1,2,4,9,2],
    [4,0,0,1,3,5,8,2],
    [4,1,0,2,4,5,9,1],
    [4,0,1,3,6,7,12,1],
    [4,1,0,1,3,5,11,0],
    [4,0,0,3,4,7,9,0],
    [4,1,0,3,4,5,1,3],
    [4,0,1,3,4,7,13,3],
    [4,1,1,2,3,5,12,2],
    [4,0,2,3,5,6,4,2],
    [4,1,0,1,3,4,9,1],
    [4,0,2,5,6,7,12,1],
    [4,1,2,3,4,5,1,0],
    [4,0,0,3,4,6,5,0],
    [4,1,0,1,2,3,10,3],
    [4,0,2,3,4,6,14,3],
    [4,1,0,2,3,4,5,2],
    [4,0,0,1,5,7,4,2],
    [4,1,0,2,3,5,13,1],
    [4,0,1,4,5,7,5,1],
    [4,1,1,3,4,5,1,0],
    [4,0,3,4,5,7,10,0],
    [4,1,1,2,4,5,9,3],
    [4,0,2,3,5,7,11,3],
    [4,1,0,1,4,5,6,2],
    [4,0,1,2,5,7,8,2],
    [4,1,0,1,2,5,11,1],
    [4,0,0,1,2,7,3,1],
    [4,1,1,2,3,4,8,0],
    [4,0,0,2,4,6,6,0],
    [4,1,0,1,2,4,6,3],
    [4,0,0,1,2,6,14,3],
    [4,1,0,2,4,5,3,2],
    [4,0,0,1,4,7,4,2],
    [4,1,0,1,3,5,14,1],
    [4,0,1,2,3,6,10,1],
    [4,1,0,3,4,5,4,0],
    [4,0,0,2,6,7,9,0],
    [4,1,1,2,3,5,3,3],
    [4,0,0,2,3,4,14,3],
    [4,1,0,1,3,4,5,2],
    [4,0,0,3,6,7,1,2],
    [4,1,2,3,4,5,4,1],
    [4,0,3,4,6,7,6,1],
    [4,1,0,1,2,3,3,0],
    [4,0,0,2,4,5,5,0],
    [4,1,0,2,3,4,12,3],
    [4,0,3,5,6,7,13,3],
    [4,1,0,2,3,5,14,2],
    [4,0,0,1,5,6,1,2],
    [4,1,1,3,4,5,8,1],
    [4,0,2,4,5,7,12,1],
    [4,1,1,2,4,5,5,0],
    [4,0,1,5,6,7,10,0],
    [4,1,0,1,4,5,3,3],
    [4,0,2,4,5,6,7,3],
    [4,1,0,1,2,5,13,2],
    [4,0,3,4,5,6,2,2],
    [4,1,1,2,3,4,4,1],
    [4,0,0,2,5,7,6,1],
    [4,1,0,1,2,4,3,0],
    [4,0,0,1,3,4,10,0],
    [4,1,0,2,4,5,10,3],
    [4,0,1,2,4,6,14,3],
    [4,1,0,1,3,5,13,2],
    [4,0,0,3,4,5,2,2],
    [4,1,0,3,4,5,2,1],
    [4,0,0,1,3,6,6,1],
    [4,1,1,2,3,5,5,0],
    [4,0,0,1,3,7,5,0],
    [4,1,0,1,3,4,3,3],
    [4,0,2,3,4,7,11,3],
    [4,1,2,3,4,5,2,2],
    [4,0,0,3,5,7,8,2],
    [4,1,0,1,2,3,12,1],
    [4,0,1,2,5,6,10,1],
    [5,0,2,3,5,6,3,3],
    [5,1,0,2,3,5,11,2],
    [5,0,0,4,5,7,10,2],
    [5,1,1,2,3,4,4,1],
    [5,0,0,1,6,7,14,1],
    [5,1,0,2,4,5,12,0],
    [5,0,2,3,4,6,1,0],
    [5,1,0,1,3,4,3,3],
    [5,0,1,4,5,6,5,3],
    [5,1,0,1,2,4,11,2],
    [5,0,1,2,5,6,6,2],
    [5,1,0,1,2,3,2,1],
    [5,0,0,3,5,6,13,1],
    [5,1,2,3,4,5,10,0],
    [5,0,0,1,3,6,4,0],
    [5,1,0,1,2,5,6,3],
    [5,0,1,4,6,7,10,3],
    [5,1,1,2,4,5,14,2],
    [5,0,0,2,3,4,6,2],
    [5,1,1,3,4,5,1,1],
    [5,0,3,4,6,7,13,1],
    [5,1,0,1,3,5,6,0],
    [5,0,0,2,4,5,1,0],
    [5,1,0,1,4,5,5,3],
    [5,0,0,3,5,7,3,3],
    [5,1,0,2,3,4,11,2],
    [5,0,1,4,5,7,12,2],
    [5,1,0,3,4,5,2,1],
    [5,0,0,4,5,6,13,1],
    [5,1,1,2,3,5,9,0],
    [5,0,1,2,4,6,1,0],
    [5,1,0,2,3,5,13,3],
    [5,0,0,1,2,7,9,3],
    [5,1,1,2,3,4,2,2],
    [5,0,2,3,4,7,3,2],
    [5,1,0,2,4,5,6,1],
    [5,0,0,1,4,7,7,1],
    [5,1,0,1,3,4,10,0],
    [5,0,0,1,2,4,2,0],
    [5,1,0,1,2,4,7,3],
    [5,0,2,4,5,7,12,3],
    [5,1,0,1,2,3,1,2],
    [5,0,0,1,5,7,6,2],
    [5,1,2,3,4,5,9,1],
    [5,0,1,5,6,7,11,1],
    [5,1,0,1,2,5,9,0],
    [5,0,1,3,4,5,4,0],
    [5,1,1,2,4,5,11,3],
    [5,0,0,2,5,6,12,3],
    [5,1,1,3,4,5,4,2],
    [5,0,3,4,5,7,9,2],
    [5,1,0,1,3,5,10,1],
    [5,0,2,5,6,7,14,1],
    [5,1,0,1,4,5,3,0],
    [5,0,0,1,4,6,8,0],
    [5,1,0,2,3,4,14,3],
    [5,0,1,2,3,4,10,3],
    [5,1,0,3,4,5,4,2],
    [5,0,1,2,5,7,12,2],
    [5,1,1,2,3,5,10,1],
    [5,0,1,3,4,6,7,1],
    [5,1,0,2,3,5,7,0],
    [5,0,0,1,2,6,1,0],
    [5,1,1,2,3,4,8,3],
    [5,0,0,1,5,6,9,3],
    [5,1,0,2,4,5,5,2],
    [5,0,0,2,6,7,3,2],
    [5,1,0,1,3,4,6,1],
    [5,0,0,2,3,5,7,1],
    [5,1,0,1,2,4,14,0],
    [5,0,0,2,3,6,2,0],
    [5,1,0,1,2,3,8,3],
    [5,0,2,3,6,7,6,3],
    [5,1,2,3,4,5,12,2],
    [5,0,1,2,3,7,6,2],
    [5,1,0,1,2,5,5,1],
    [5,0,2,4,5,6,14,1],
    [5,1,1,2,4,5,13,0],
    [5,0,4,5,6,7,1,0],
    [5,1,1,3,4,5,8,3],
    [5,0,1,3,5,6,10,3],
    [5,1,0,1,3,5,5,2],
    [5,0,2,4,6,7,12,2],
    [5,1,0,1,4,5,12,1],
    [5,0,0,4,6,7,11,1],
    [5,1,0,2,3,4,7,0],
    [5,0,1,2,3,5,4,0],
    [5,1,0,3,4,5,1,3],
    [5,0,2,3,4,5,5,3],
    [5,1,1,2,3,5,12,2],
    [5,0,0,1,3,5,9,2],
    [5,1,0,2,3,5,14,1],
    [5,0,0,2,3,7,11,1],
    [5,1,1,2,3,4,1,0],
    [5,0,0,2,5,7,4,0],
    [5,1,0,2,4,5,3,3],
    [5,0,1,2,6,7,10,3],
    [5,1,0,1,3,4,9,2],
    [5,0,0,3,4,5,3,2],
    [5,1,0,1,2,4,13,1],
    [5,0,0,1,3,4,14,1],
    [5,1,0,1,2,3,4,0],
    [5,0,1,3,6,7,1,0],
    [5,1,2,3,4,5,6,3],
    [5,0,1,2,4,7,3,3],
    [6,0,0,2,3,5,2,2],
    [6,1,0,1,4,5,6,1],
    [6,0,0,1,3,4,3,1],
    [6,1,0,1,3,4,13,0],
    [6,0,0,1,2,3,9,0],
    [6,1,0,1,2,5,4,3],
    [6,0,1,3,4,6,14,3],
    [6,1,0,2,3,4,10,2],
    [6,0,2,4,5,7,2,2],
    [6,1,0,2,4,5,10,1],
    [6,0,0,4,5,7,6,1],
    [6,1,1,2,3,4,7,0],
    [6,0,0,2,3,6,12,0],
    [6,1,1,2,4,5,8,3],
    [6,0,0,1,2,7,13,3],
    [6,1,0,1,2,3,9,2],
    [6,0,0,1,4,7,1,2],
    [6,1,0,2,3,5,12,1],
    [6,0,1,3,5,6,6,1],
    [6,1,0,1,2,4,13,0],
    [6,0,1,4,5,6,5,0],
    [6,1,1,3,4,5,1,3],
    [6,0,1,4,6,7,14,3],
    [6,1,0,1,3,5,12,2],
    [6,0,1,4,5,7,4,2],
    [6,1,2,3,4,5,9,1],
    [6,0,0,1,3,5,3,1],
    [6,1,1,2,3,5,13,0],
    [6,0,2,4,6,7,3,0],
    [6,1,0,3,4,5,2,3],
    [6,0,1,5,6,7,7,3],
    [6,1,0,1,4,5,3,2],
    [6,0,0,1,3,7,2,2],
    [6,1,0,1,3,4,11,1],
    [6,0,3,4,5,6,3,1],
    [6,1,0,1,2,5,1,0],
    [6,0,1,2,3,5,5,0],
    [6,1,0,2,3,4,12,3],
    [6,0,0,1,5,7,14,3],
    [6,1,0,2,4,5,9,2],
    [6,0,4,5,6,7,8,2],
    [6,1,1,2,3,4,14,1],
    [6,0,0,1,5,6,3,1],
    [6,1,1,2,4,5,2,0],
    [6,0,1,2,3,7,9,0],
    [6,1,0,1,2,3,3,3],
    [6,0,3,5,6,7,11,3],
    [6,1,0,2,3,5,9,2],
    [6,0,0,4,6,7,8,2],
    [6,1,0,1,2,4,11,1],
    [6,0,0,3,5,6,12,1],
    [6,1,1,3,4,5,4,0],
    [6,0,0,1,6,7,12,0],
    [6,1,0,1,3,5,10,3],
    [6,0,1,2,6,7,7,3],
    [6,1,2,3,4,5,10,2],
    [6,0,2,3,4,5,8,2],
    [6,1,1,2,3,5,7,1],
    [6,0,1,3,6,7,9,1],
    [6,1,0,3,4,5,8,0],
    [6,0,3,4,5,7,10,0],
    [6,1,0,1,4,5,5,3],
    [6,0,0,2,6,7,11,3],
    [6,1,0,1,3,4,7,2],
    [6,0,1,2,3,6,1,2],
    [6,1,0,1,2,5,8,1],
    [6,0,1,2,5,7,3,1],
    [6,1,0,2,3,4,6,0],
    [6,0,0,1,2,6,12,0],
    [6,1,0,2,4,5,6,3],
    [6,0,0,3,4,7,11,3],
    [6,1,1,2,3,4,11,2],
    [6,0,1,2,5,6,1,2],
    [6,1,1,2,4,5,4,1],
    [6,0,0,2,4,6,6,1],
    [6,1,0,1,2,3,5,0],
    [6,0,2,3,5,7,5,0],
    [6,1,0,2,3,5,3,3],
    [6,0,2,4,5,6,13,3],
    [6,1,0,1,2,4,7,2],
    [6,0,1,2,4,5,1,2],
    [6,1,1,3,4,5,2,1],
    [6,0,2,5,6,7,3,1],
    [6,1,0,1,3,5,5,0],
    [6,0,0,3,6,7,6,0],
    [6,1,2,3,4,5,3,3],
    [6,0,0,2,3,7,11,3],
    [6,1,1,2,3,5,11,2],
    [6,0,0,3,4,6,2,2],
    [6,1,0,3,4,5,1,1],
    [6,0,0,1,3,6,5,1],
    [6,1,0,1,4,5,12,0],
    [6,0,1,3,4,7,12,0],
    [6,1,0,1,3,4,14,3],
    [6,0,0,4,5,6,14,3],
    [6,1,0,1,2,5,2,2],
    [6,0,0,1,2,4,1,2],
    [6,1,0,2,3,4,3,1],
    [6,0,0,1,2,5,3,1],
    [6,1,0,2,4,5,3,0],
    [6,0,0,3,5,7,12,0],
    [6,1,1,2,3,4,13,3],
    [6,0,0,1,4,6,14,3],
    [6,1,1,2,4,5,1,2],
    [6,0,1,2,3,4,1,2],
    [6,1,0,1,2,3,6,1],
    [6,0,0,2,4,7,9,1],
    [6,1,0,2,3,5,6,0],
    [7,0,1,5,6,7,11,1],
    [7,1,0,1,2,4,3,0],
    [7,0,0,1,2,7,8,0],
    [7,1,0,2,3,5,12,3],
    [7,0,1,2,3,6,10,3],
    [7,1,0,1,2,5,7,2],
    [7,0,1,4,5,7,3,2],
    [7,1,0,1,3,4,1,1],
    [7,0,0,1,4,6,13,1],
    [7,1,0,1,4,5,6,0],
    [7,0,0,2,5,7,1,0],
    [7,1,1,2,4,5,6,3],
    [7,0,1,3,6,7,5,3],
    [7,1,0,1,3,5,14,2],
    [7,0,4,5,6,7,10,2],
    [7,1,0,2,4,5,1,1],
    [7,0,0,3,4,5,13,1],
    [7,1,1,3,4,5,6,0],
    [7,0,0,1,2,4,2,0],
    [7,1,0,1,2,3,10,3],
    [7,0,1,4,6,7,10,3],
    [7,1,1,2,3,5,7,2],
    [7,0,0,4,5,7,5,2],
    [7,1,1,2,3,4,1,1],
    [7,0,1,4,5,6,13,1],
    [7,1,0,2,3,4,5,0],
    [7,0,0,4,5,6,8,0],
    [7,1,0,3,4,5,5,3],
    [7,0,0,4,6,7,6,3],
    [7,1,2,3,4,5,13,2],
    [7,0,0,2,4,6,12,2],
    [7,1,0,1,2,4,9,1],
    [7,0,0,1,3,6,11,1],
    [7,1,0,2,3,5,10,0],
    [7,0,1,2,6,7,8,0],
    [7,1,0,1,2,5,14,3],
    [7,0,1,2,3,4,12,3],
    [7,1,0,1,3,4,8,2],
    [7,0,1,2,3,7,12,2],
    [7,1,0,1,4,5,12,1],
    [7,0,2,3,5,7,14,1],
    [7,1,1,2,4,5,12,0],
    [7,0,0,3,4,7,8,0],
    [7,1,0,1,3,5,11,3],
    [7,0,0,3,6,7,12,3],
    [7,1,0,2,4,5,4,2],
    [7,0,0,3,5,7,9,2],
    [7,1,1,3,4,5,3,1],
    [7,0,0,1,2,3,14,1],
    [7,1,0,1,2,3,3,0],
    [7,0,0,1,5,6,8,0],
    [7,1,1,2,3,5,11,3],
    [7,0,1,2,4,5,10,3],
    [7,1,1,2,3,4,2,2],
    [7,0,2,3,4,5,9,2],
    [7,1,0,2,3,4,3,1],
    [7,0,0,3,4,6,11,1],
    [7,1,0,3,4,5,6,0],
    [7,0,0,1,3,4,2,0],
    [7,1,2,3,4,5,11,3],
    [7,0,2,3,4,7,3,3],
    [7,1,0,1,2,4,5,2],
    [7,0,0,1,5,7,5,2],
    [7,1,0,2,3,5,9,1],
    [7,0,2,3,6,7,14,1],
    [7,1,0,1,2,5,13,0],
    [7,0,1,3,4,7,2,0],
    [7,1,0,1,3,4,2,3],
    [7,0,0,1,3,7,3,3],
    [7,1,0,1,4,5,5,2],
    [7,0,0,2,5,6,12,2],
    [7,1,1,2,4,5,10,1],
    [7,0,1,2,4,6,11,1],
    [7,1,0,1,3,5,13,0],
    [7,0,0,2,3,7,1,0],
    [7,1,0,2,4,5,8,3],
    [7,0,3,4,5,6,5,3],
    [7,1,1,3,4,5,12,2],
    [7,0,0,1,2,5,5,2],
    [7,1,0,1,2,3,5,1],
    [7,0,0,2,6,7,13,1],
    [7,1,1,2,3,5,13,0],
    [7,0,1,3,4,5,2,0],
    [7,1,1,2,3,4,4,3],
    [7,0,3,4,5,7,5,3],
    [7,1,0,2,3,4,12,2],
    [7,0,2,4,5,6,12,2],
    [7,1,0,3,4,5,10,1],
    [7,0,1,2,5,7,13,1],
    [7,1,2,3,4,5,14,0],
    [7,0,0,1,2,6,2,0],
    [7,1,0,1,2,4,6,3],
    [7,0,0,2,4,7,12,3],
    [7,1,0,2,3,5,3,2],
    [7,0,0,1,3,5,6,2],
    [7,1,0,1,2,5,11,1],
    [7,0,0,2,3,4,11,1],
    [7,1,0,1,3,4,4,0],
    [7,0,0,5,6,7,2,0],
    [7,1,0,1,4,5,10,3],
    [7,0,3,4,6,7,9,3],
    [7,1,1,2,4,5,9,2],
    [7,0,0,2,4,5,9,2],
    [7,1,0,1,3,5,7,1],
    [8,0,1,4,5,7,3,0],
    [8,1,1,2,3,4,1,3],
    [8,0,0,2,5,6,11,3],
    [8,1,1,2,4,5,3,2],
    [8,0,0,3,4,6,8,2],
    [8,1,0,2,3,4,5,1],
    [8,0,1,2,4,5,12,1],
    [8,1,2,3,4,5,11,0],
    [8,0,0,1,6,7,10,0],
    [8,1,0,1,3,4,4,3],
    [8,0,1,2,4,6,11,3],
    [8,1,0,1,3,5,9,2],
    [8,0,0,1,3,5,8,2],
    [8,1,0,1,2,4,9,1],
    [8,0,1,3,4,7,5,1],
    [8,1,1,2,3,5,7,0],
    [8,0,1,4,6,7,10,0],
    [8,1,0,1,4,5,1,3],
    [8,0,2,3,4,5,7,3],
    [8,1,0,2,3,5,12,2],
    [8,0,1,4,5,6,1,2],
    [8,1,1,3,4,5,12,1],
    [8,0,0,4,5,7,12,1],
    [8,1,0,1,2,3,13,0],
    [8,0,1,3,4,5,3,0],
    [8,1,0,3,4,5,4,3],
    [8,0,0,1,5,6,11,3],
    [8,1,0,2,4,5,3,2],
    [8,0,1,3,5,6,4,2],
    [8,1,0,1,2,5,10,1],
    [8,0,2,4,6,7,6,1],
    [8,1,1,2,3,4,8,0],
    [8,0,3,5,6,7,9,0],
    [8,1,1,2,4,5,12,3],
    [8,0,0,2,3,5,7,3],
    [8,1,0,2,3,4,3,2],
    [8,0,0,3,4,5,4,2],
    [8,1,2,3,4,5,7,1],
    [8,0,0,2,5,7,3,1],
    [8,1,0,1,3,4,1,0],
    [8,0,0,2,3,6,9,0],
    [8,1,0,1,3,5,5,3],
    [8,0,1,2,5,6,7,3],
    [8,1,0,1,2,4,10,2],
    [8,0,0,2,3,7,4,2],
    [8,1,1,2,3,5,13,1],
    [8,0,0,2,3,4,12,1],
    [8,1,0,1,4,5,8,0],
    [8,0,0,1,2,5,12,0],
    [8,1,0,2,3,5,6,3],
    [8,0,0,1,5,7,14,3],
    [8,1,1,3,4,5,9,2],
    [8,0,0,1,2,3,4,2],
    [8,1,0,1,2,3,14,1],
    [8,0,3,4,6,7,9,1],
    [8,1,0,3,4,5,8,0],
    [8,0,0,2,4,5,3,0],
    [8,1,0,2,4,5,5,3],
    [8,0,1,2,3,5,7,3],
    [8,1,0,1,2,5,5,2],
    [8,0,0,2,4,7,1,2],
    [8,1,1,2,3,4,4,1],
    [8,0,1,3,4,6,3,1],
    [8,1,1,2,4,5,6,0],
    [8,0,0,1,4,6,10,0],
    [8,1,0,2,3,4,10,3],
    [8,0,0,5,6,7,14,3],
    [8,1,2,3,4,5,14,2],
    [8,0,1,2,3,4,2,2],
    [8,1,0,1,3,4,8,1],
    [8,0,0,1,3,4,10,1],
    [8,1,0,1,3,5,12,0],
    [8,0,0,1,2,4,6,0],
    [8,1,0,1,2,4,3,3],
    [8,0,0,2,6,7,14,3],
    [8,1,1,2,3,5,14,2],
    [8,0,2,3,4,6,4,2],
    [8,1,0,1,4,5,2,1],
    [8,0,0,4,5,6,12,1],
    [8,1,0,2,3,5,5,0],
    [8,0,2,4,5,6,10,0],
    [8,1,1,3,4,5,10,3],
    [8,0,1,2,3,6,7,3],
    [8,1,0,1,2,3,7,2],
    [8,0,0,1,3,6,1,2],
    [8,1,0,3,4,5,1,1],
    [8,0,2,4,5,7,12,1],
    [8,1,0,2,4,5,10,0],
    [8,0,0,1,2,6,10,0],
    [8,1,0,1,2,5,9,3],
    [8,0,3,4,5,7,7,3],
    [8,1,1,2,3,4,2,2],
    [8,0,1,2,5,7,1,2],
    [8,1,1,2,4,5,10,1],
    [8,0,2,3,5,6,5,1],
    [8,1,0,2,3,4,12,0],
    [8,0,0,1,3,7,6,0],
    [8,1,2,3,4,5,13,3],
    [8,0,0,3,5,7,7,3],
    [8,1,0,1,3,4,2,2],
    [8,0,0,2,4,6,4,2],
    [8,1,0,1,3,5,6,1],
    [8,0,1,2,4,7,6,1],
    [8,1,0,1,2,4,12,0],
    [8,0,1,3,6,7,5,0],
    [9,0,1,2,3,5,10,3],
    [9,1,0,2,3,5,14,2],
    [9,0,0,1,2,4,6,2],
    [9,1,0,2,4,5,8,1],
    [9,0,0,1,3,7,7,1],
    [9,1,1,2,4,5,3,0],
    [9,0,0,4,5,6,8,0],
    [9,1,0,1,3,5,9,3],
    [9,0,0,1,5,6,9,3],
    [9,1,1,2,3,5,14,2],
    [9,0,0,2,3,4,6,2],
    [9,1,0,1,3,4,8,1],
    [9,0,1,3,4,6,11,1],
    [9,1,1,2,3,4,5,0],
    [9,0,1,4,6,7,8,0],
    [9,1,2,3,4,5,6,3],
    [9,0,0,2,4,5,12,3],
    [9,1,1,3,4,5,11,2],
    [9,0,3,4,6,7,12,2],
    [9,1,0,1,2,5,1,1],
    [9,0,2,5,6,7,11,1],
    [9,1,0,2,3,4,6,0],
    [9,0,1,4,5,6,4,0],
    [9,1,0,1,4,5,5,3],
    [9,0,3,4,5,6,9,3],
    [9,1,0,3,4,5,14,2],
    [9,0,1,2,3,6,3,2],
    [9,1,0,1,2,4,8,1],
    [9,0,0,1,3,6,14,1],
    [9,1,0,1,2,3,6,0],
    [9,0,0,4,5,7,2,0],
    [9,1,0,2,3,5,7,3],
    [9,0,0,1,2,5,3,3],
    [9,1,0,2,4,5,4,2],
    [9,0,0,3,5,6,10,2],
    [9,1,1,2,4,5,5,1],
    [9,0,0,2,3,7,13,1],
    [9,1,0,1,3,5,6,0],
    [9,0,0,2,4,7,2,0],
    [9,1,1,2,3,5,7,3],
    [9,0,2,3,6,7,12,3],
    [9,1,0,1,3,4,1,2],
    [9,0,0,3,5,7,10,2],
    [9,1,1,2,3,4,9,1],
    [9,0,0,1,6,7,7,1],
    [9,1,2,3,4,5,3,0],
    [9,0,0,5,6,7,1,0],
    [9,1,1,3,4,5,7,3],
    [9,0,0,2,4,6,6,3],
    [9,1,0,1,2,5,2,2],
    [9,0,0,3,6,7,9,2],
    [9,1,0,2,3,4,12,1],
    [9,0,0,1,5,7,7,1],
    [9,1,0,1,4,5,9,0],
    [9,0,1,3,6,7,8,0],
    [9,1,0,3,4,5,13,3],
    [9,0,2,3,5,7,10,3],
    [9,1,0,1,2,4,4,2],
    [9,0,2,3,4,6,9,2],
    [9,1,0,1,2,3,12,1],
    [9,0,2,3,4,7,11,1],
    [9,1,0,2,3,5,11,0],
    [9,0,0,3,4,5,8,0],
    [9,1,0,2,4,5,1,3],
    [9,0,2,4,5,7,9,3],
    [9,1,1,2,4,5,10,2],
    [9,0,0,2,5,7,3,2],
    [9,1,0,1,3,5,10,1],
    [9,0,0,3,4,7,11,1],
    [9,1,1,2,3,5,11,0],
    [9,0,0,2,5,6,8,0],
    [9,1,0,1,3,4,2,3],
    [9,0,0,1,2,3,5,3],
    [9,1,1,2,3,4,3,2],
    [9,0,1,2,6,7,3,2],
    [9,1,2,3,4,5,12,1],
    [9,0,2,3,5,6,7,1],
    [9,1,1,3,4,5,14,0],
    [9,0,0,1,3,5,8,0],
    [9,1,0,1,2,5,8,3],
    [9,0,2,4,5,6,12,3],
    [9,1,0,2,3,4,9,2],
    [9,0,0,2,6,7,5,2],
    [9,1,0,1,4,5,3,1],
    [9,0,1,5,6,7,13,1],
    [9,1,0,3,4,5,11,0],
    [9,0,0,4,6,7,1,0],
    [9,1,0,1,2,4,1,3],
    [9,0,4,5,6,7,3,3],
    [9,1,0,1,2,3,5,2],
    [9,0,0,3,4,6,6,2],
    [9,1,0,2,3,5,13,1],
    [9,0,3,5,6,7,13,1],
    [9,1,0,2,4,5,2,0],
    [9,0,1,2,4,6,8,0],
    [9,1,1,2,4,5,12,3],
    [9,0,1,2,4,7,5,3],
    [9,1,0,1,3,5,3,2],
    [9,0,1,2,4,5,12,2],
    [9,1,1,2,3,5,13,1],
    [9,0,1,2,5,6,14,1]
  ];
  const cases = variations.map(([group,lesson,...data])=>{
    const {prompt,fields}=lessons[group][lesson];
    const shown=data.slice(0,4).map((id,i)=>({
      correct:Boolean(data[4]&(1<<i)),field:fields[id]
    }));
    const described=(n)=>shown.map(({correct,field})=>field[n+(correct?0:2)]);
    const statement=n=>described(n).map(s=>'• '+s+'.').join('\n')+'\n\n'+prompt[n];
    const explain=(n,label)=>label+described(n).filter((_,i)=>shown[i].correct).join('; ')+'.';
    const order=[0,1,2,3].map(i=>((i+data[5])%4));
    const key=order.reduce((mask,j,i)=>mask|(shown[j].correct?1<<i:0),0);
    return [group,statement(0),statement(1),key,
      explain(0,'Indices à retenir : '),explain(1,'Важные признаки: '),
      order.map(i=>shown[i].field[4]),order.map(i=>shown[i].field[5])];
  });
  window.PERMIT_EXTRA_QUESTIONS=bank.concat(calculations,cases);
})();
