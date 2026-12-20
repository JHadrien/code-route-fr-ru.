/*
 * Real-photograph observations, taken one at a time from individually reviewed sources.
 * The photo key references divers-environnement-media.json; the clue is for the correction only.
 * References: ecologie.gouv.fr/peage-flux-libre and
 * ecologie.gouv.fr/politiques-publiques/voies-reservees-axes-routiers-structurants.
 * Stationnement : Code de la route R417-10 et arrêté du 23 septembre 2015 (B6a1).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'de-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'peagelibre','Je viens de quitter l’autoroute. Je n’ai pas de badge. Quel service est indiqué sur la troisième flèche depuis le haut ?','Я только что съехал с автомагистрали. У меня нет транспондера. На какую услугу указывает третья стрелка сверху?',[
  ['Un guichet où retirer le ticket d’entrée sur l’autoroute','Пункт выдачи въездного талона на автомагистраль'],
  ['L’accès à une place de recharge électrique','Подъезд к месту зарядки электромобилей'],
  ['Un point où régler un passage de péage sans barrière','Пункт оплаты проезда по системе без шлагбаумов'],
  ['Une voie réservée aux détenteurs d’un badge','Полоса только для машин с транспондером']
],2,'La flèche indique « péage flux libre » et porte un pictogramme de paiement. Flux libre signifie sans barrière, pas gratuit.','На стрелке написано «péage flux libre» и есть значок оплаты. Эта система позволяет проезжать без шлагбаума, но не отменяет оплату.'),
q(9,'zfe','D’après le panonceau inférieur sur cette photo, quelle voiture pourrait bénéficier de l’exception indiquée ?','Если смотреть только на нижнюю табличку на фото, для какой машины сделано исключение?',[
  ['Une voiture portant une vignette Crit’Air 3','Машина с наклейкой Crit’Air 3'],
  ['Une voiture portant une vignette Crit’Air 2','Машина с наклейкой Crit’Air 2'],
  ['Une voiture portant une vignette Crit’Air 4','Машина с наклейкой Crit’Air 4'],
  ['Une voiture portant une vignette Crit’Air 5','Машина с наклейкой Crit’Air 5']
],1,'Sous « sauf catégories », on distingue la pastille jaune portant le chiffre 2. On lit la signalisation photographiée ; les règles locales peuvent évoluer.','Под надписью «sauf catégories» («кроме категорий») видна жёлтая наклейка с цифрой 2. Это чтение знака на фото, а местные правила могут меняться.'),
q(9,'covolane','Sur quelle partie de la chaussée s’applique le dispositif visible sur le panneau lumineux ?','На какой части дороги действует режим, обозначенный на световом табло?',[
  ['La voie de droite','На правой полосе'],
  ['La voie centrale uniquement','Только на средней полосе'],
  ['Toutes les voies dans le même sens','На всех полосах в этом направлении'],
  ['La voie de gauche','На левой полосе']
],3,'Le losange lumineux correspond à une voie réservée. La flèche vers le bas est au-dessus de la voie de gauche : c’est cette voie qui est visée.','Светящийся ромб указывает на выделенную полосу. Стрелка вниз расположена над левой полосой и указывает именно на неё.'),
q(9,'echarge','Quel équipement est désigné par le pictogramme au milieu de ce boîtier ?','Какое оборудование обозначено значком в центре этого корпуса?',[
  ['Un point de recharge pour véhicule électrique','Станция зарядки электромобиля'],
  ['Un distributeur de carburant liquide','Колонка для жидкого топлива'],
  ['Un gonfleur de pneus','Компрессор для подкачки шин'],
  ['Un horodateur','Паркомат']
],0,'Le pictogramme réunit une voiture et une fiche électrique ; le boîtier n’est pas destiné à distribuer du carburant.','На значке изображены автомобиль и электрическая вилка. Устройство не предназначено для выдачи топлива.'),
q(9,'velocharge','Pour faire le dernier kilomètre autrement qu’en voiture, je suis venu avec mon propre vélo et mon antivol. Quel équipement visible me permet d’y accrocher le cadre ?','Чтобы не ехать на машине последний километр, я приехал на своём велосипеде с замком. К какому видимому оборудованию можно пристегнуть раму?',[
  ['Aux bornes individuelles d’un service de vélos partagés','К отдельным стойкам проката велосипедов'],
  ['Aux arceaux métalliques qui bordent les emplacements','К металлическим дугам вдоль мест для велосипедов'],
  ['À une rangée de casiers fermés pour vélos','К ряду закрытых шкафчиков для велосипедов'],
  ['À aucun équipement fixe','Ни к какому стационарному оборудованию']
],1,'Les grands arceaux fixes sont assez hauts pour accrocher le cadre. On les distingue des supports de roue au sol.','Высокие стационарные дуги позволяют пристегнуть раму. Их можно отличить от низких упоров для колёс.'),
q(4,'livraisol','Je veux laisser ma voiture sur le rectangle jaune pour faire des courses. Quel élément de la photo me dit que cette place ne m’est pas destinée ?','Я хочу оставить машину на жёлтом прямоугольнике и пойти за покупками. Какая деталь на фото показывает, что это не место для моей машины?',[
  ['Un panonceau « sauf livraisons »','Табличка «кроме доставки»'],
  ['Un panonceau « arrêt minute »','Табличка «кратковременная остановка»'],
  ['Le symbole d’une place réservée aux véhicules électriques','Знак места для электромобилей'],
  ['Une indication de stationnement payant pour tout véhicule','Указание на платную парковку для всех машин']
],0,'Sous le panneau rond, on lit « sauf livraisons ». Le marquage délimite la place concernée ; je vais chercher une place ordinaire.','Под круглым знаком написано «sauf livraisons» («кроме доставки»). Разметка очерчивает это место: нужно искать обычное парковочное место.'),
q(4,'funeraire','J’observe le panneau et le texte juste en dessous. Quelle distinction indiquent-ils ?','Я смотрю на круглый знак и текст на табличке под ним. Что они означают вместе?',[
  ['Arrêt et stationnement interdits à tous les véhicules sans exception','Остановка и стоянка запрещены без исключений'],
  ['Stationnement interdit avec exception pour les services funéraires','Стоянка запрещена, кроме машин ритуальной службы'],
  ['Stationnement gratuit de courte durée avec disque','Бесплатная кратковременная стоянка с парковочным диском'],
  ['Stationnement interdit sauf aux personnes à mobilité réduite','Стоянка запрещена, кроме людей с ограниченной мобильностью']
],1,'Le panneau comporte une seule barre oblique, et non une croix. Le panonceau précise « sauf service funéraire ».','На круглом знаке одна диагональная черта, а не крест. На табличке написано «sauf service funéraire» («кроме ритуальной службы»).'),
q(4,'horodateur','Si, avant de quitter ma voiture, cet appareil me demande mon immatriculation, quelle commande visible me permet de la saisir ?','Если устройство попросит ввести номер машины перед уходом, какой видимый элемент управления позволит это сделать?',[
  ['La fente prévue pour une carte','Щель для карты'],
  ['Le lecteur de paiement sans contact','Бесконтактный считыватель'],
  ['Le clavier avec les lettres et les chiffres','Клавиатура с буквами и цифрами'],
  ['Le compartiment de sortie d’un ticket','Отсек для выдачи талона']
],2,'Le clavier porte des lettres et des chiffres, ce qui permet par exemple de saisir une immatriculation si l’horodateur la demande.','На клавиатуре есть буквы и цифры: например, можно ввести регистрационный номер, если паркомат его запрашивает.'),
q(9,'prtram','Je suis venu en voiture et je veux continuer sans elle. Quelle correspondance est mentionnée sur le totem bleu à gauche ?','Я приехал на машине и хочу продолжить путь без неё. Какой вид транспорта указан на синей стойке слева?',[
  ['Un train régional','Региональный поезд'],
  ['Un bateau-bus','Речной трамвай'],
  ['Un métro','Метро'],
  ['Un tramway','Трамвай']
],3,'Le totem bleu porte « Parking Relais Tram ». Il signale un endroit conçu pour y laisser la voiture et changer de mode de transport.','На синей стойке написано «Parking Relais Tram». Здесь можно оставить машину и пересесть на трамвай.'),
q(9,'velib','J’ai emprunté un vélo de la station visible. Où sont les points d’attache, par rapport au grand terminal ?','Я взял велосипед напрокат на станции на фото. Где находятся гнёзда для возврата по отношению к большому терминалу?',[
  ['Dans la rangée à gauche du terminal','В ряду слева от терминала'],
  ['Sous l’écran, directement sur le terminal','Под экраном, прямо на терминале'],
  ['Au pied du mur, derrière le terminal','Возле стены, за терминалом'],
  ['Dans une rangée à droite du terminal','В ряду справа от терминала']
],0,'À côté du terminal, les petites bornes alignées sont des points d’attache. Le terminal à écran ne sert pas de point de verrouillage.','Рядом с терминалом виден ряд небольших стоек: это места для фиксации велосипеда. К самому терминалу велосипед не пристёгивают.'),
q(4,'hitchtrailer','Je dois partir avec cette remorque. D’après le premier plan, que me reste-t-il à faire au niveau de l’attelage ?','Я собираюсь ехать с этим прицепом. Что ещё нужно сделать с устройством на переднем плане?',[
  ['Défaire l’attelage, déjà engagé sur la boule','Отсоединить устройство от шара: оно уже на нём'],
  ['Laisser la remorque telle quelle : la tête est déjà verrouillée sur le véhicule','Ничего: сцепное устройство уже зафиксировано на машине'],
  ['Régler la hauteur d’une barre de toit','Отрегулировать высоту поперечной балки на крыше'],
  ['Engager la tête d’attelage sur la boule du véhicule et vérifier son verrouillage','Установить сцепное устройство на шар фаркопа и проверить фиксацию']
],3,'À droite du timon, la tête d’attelage est dans le vide : aucune boule du véhicule n’y est engagée. La voiture à l’arrière-plan ne tracte pas cette remorque.','Справа на дышле сцепное устройство находится в воздухе: шар фаркопа в него не вставлен. Машина на заднем плане не буксирует этот прицеп.'),
q(4,'bikecarrier','Je dois choisir la notice d’installation du porte-vélos visible. Quel système de fixation dois-je rechercher ?','Мне нужно найти инструкцию по установке показанного велобагажника. Какой тип крепления мне искать?',[
  ['Fixation sur les barres de toit','Крепление на поперечины крыши'],
  ['Fixation sur la boule d’attelage arrière','Крепление на шар фаркопа сзади'],
  ['Fixation par sangles au bord du hayon','Крепление ремнями к краям двери багажника'],
  ['Fixation sur un rail dans le coffre','Крепление к направляющей внутри багажника']
],1,'Le support se fixe derrière et sous le pare-chocs, sur l’attelage. Le câble visible est électrique : ce n’est pas une sangle de maintien.','Опора крепится к фаркопу сзади под бампером. Видимый кабель электрический, а не крепёжный ремень.'),
q(9,'gpl','Je dois identifier le carburant de cette pompe précise avant de faire le plein. Que puis-je sélectionner d’après le bandeau sous le toit ?','Перед заправкой я проверяю, какой вид топлива доступен на этой колонке. Что указано на полосе под крышей?',[
  ['Du gazole B7','Дизель B7'],
  ['De l’essence SP95-E10','Бензин SP95-E10'],
  ['Du gaz de pétrole liquéfié (GPL)','Сжиженный углеводородный газ (GPL)'],
  ['Du superéthanol E85','Биоэтанольное топливо E85']
],2,'Le bandeau porte les lettres « gpl ». Je me repère par l’indication écrite, pas par la forme de l’abri ou de la pompe.','На полосе написано «gpl». Ориентироваться нужно по обозначению топлива, а не по форме навеса или колонки.'),
];
