const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h06-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(1,'descente','Pour adapter ma conduite à l’avance, quel pourcentage de pente est indiqué à l’intérieur du triangle ?','Какой уклон указан внутри треугольника, чтобы можно было заранее подготовиться?',[
 ['4 %','4 %'],['6 %','6 %'],['9 %','9 %'],['Une pente est dessinée sans valeur chiffrée','Уклон показан рисунком без числа']
],2,'Le « 9 % » est inscrit dans le dessin de la descente. Le « 400 m » est dans le panonceau séparé ; il ne s’agit pas du pourcentage.','Внутри рисунка спуска написано «9 %». Значение «400 m» находится на отдельной табличке и не обозначает уклон.'),
q(6,'stationnement-minute','Quelle indication précise au sol m’empêche de traiter cet emplacement comme une place de stationnement de longue durée ?','Какая надпись на покрытии показывает, что место не следует считать парковкой для долгой стоянки?',[
 ['Les mots « ARRÊT MINUTE » en rouge','Красная надпись «ARRÊT MINUTE» — короткая остановка'],
 ['Trois chiffres bleus donnant un horaire','Три синие цифры с указанием времени'],
 ['Un pictogramme vert de véhicule en recharge','Зелёный значок заряжающегося автомобиля'],
 ['Le seul passage d’une bordure en béton','Только бетонный бордюр']
],0,'Les mots « ARRÊT MINUTE » sont nettement peints dans l’emplacement. Ils n’indiquent pas la durée exacte : je la vérifie sur la signalisation locale plutôt que de l’inventer.','Внутри места ясно видна надпись «ARRÊT MINUTE». Точная длительность на покрытии не указана: её нужно проверить по местным знакам.'),
q(1,'soleil-hiwar','Quel détail tout près de moi montre qu’il ne faut pas prendre les traces devant le véhicule pour des lignes de voie ?','Какая деталь на переднем плане показывает, что следы перед машиной не следует принимать за дорожную разметку?',[
 ['Les traces s’interrompent à chaque poteau métallique','Следы прерываются у каждого металлического столбика'],
 ['Les seules lignes visibles sont jaunes et peintes sur l’asphalte','Единственные видимые линии жёлтые и нанесены на асфальт'],
 ['Les marques sont formées de plots blancs surélevés','Разметка состоит из приподнятых белых элементов'],
 ['On distingue plusieurs bandes irrégulières dans la neige, sans trait peint identifiable','В снегу видно несколько неровных полос, без различимой нанесённой линии']
],3,'Les bandes claires et foncées sont des traces dans le revêtement enneigé, pas des limites de voie identifiables. Je garde une marge par rapport aux bords dont le relief est masqué.','Светлые и тёмные полосы — следы на заснеженном покрытии, а не различимые границы полос движения. Нужно оставлять запас у краёв, рельеф которых скрыт снегом.'),
q(1,'pierres-rayon','Quel élément visible au-delà du triangle indique que le versant rocheux a fait l’objet d’une protection ?','Какая деталь за треугольным знаком показывает, что на склоне устроена защита?',[
 ['Un filet métallique fixé contre la paroi','Металлическая сетка, закреплённая на скале'],
 ['Un tunnel fermé à son entrée','Тоннель с закрытым въездом'],
 ['Un mur de briques qui recouvre toute la route','Кирпичная стена, перекрывающая всю дорогу'],
 ['Une rangée de cônes au milieu de ma voie','Ряд конусов посередине моей полосы']
],0,'Un filet est visible sur la paroi au-delà du panneau. Il vise à retenir des matériaux du versant ; sa présence ne permet pas de tenir la chaussée pour libre de tout obstacle.','За знаком на скале видна сетка. Она предназначена для удержания обломков, но её наличие не означает, что на дороге гарантированно нет препятствий.'),
q(1,'hiver-conduite','Quel repère ressort autour de la voiture qui fait face à l’appareil malgré le voile de neige ?','Что выделяется у машины, обращённой к камере, несмотря на снежную пелену?',[
 ['Deux feux arrière rouges','Два красных задних фонаря'],
 ['Deux points lumineux à l’avant du véhicule','Две световые точки спереди машины'],
 ['Une grande enseigne verte au-dessus du toit','Большой зелёный знак над крышей'],
 ['Une rampe clignotante bleue sur le toit','Синяя проблесковая балка на крыше']
],1,'Les points lumineux clairs ressortent à l’avant de la voiture, avant que ses contours soient bien distincts. La photo ne permet pas d’identifier le type d’éclairage utilisé.','Спереди машины видны две светлые точки, тогда как её контуры различимы хуже. По фото нельзя точно определить тип включённого освещения.'),
q(1,'hiver-lent','Dans cette scène d’hiver, où les dépôts blancs sont-ils les plus évidents par rapport aux voies de circulation ?','Где на этом зимнем фото белый покров наиболее заметен по отношению к полосам движения?',[
 ['Sur les côtés et les talus, tandis que le couloir devant moi paraît dégagé','По краям и на откосах, тогда как полоса впереди выглядит очищенной'],
 ['Sur toute la chaussée, à tel point qu’aucune ligne n’est visible','На всей дороге, так что разметки совсем не видно'],
 ['Seulement au milieu des deux voies à droite','Только между двумя полосами справа'],
 ['Uniquement sur le pare-brise devant le rétroviseur','Только на лобовом стекле перед зеркалом']
],0,'Les talus et les bords sont nettement blancs, tandis que plusieurs lignes restent visibles sur le revêtement au centre. Cette différence ne suffit pas à exclure le verglas.','Откосы и края явно покрыты снегом, а на покрытии по центру видна разметка. Это не исключает гололёда.'),
q(1,'pneus-chains','Quelle installation le panneau au damier annonce-t-il à 2 000 mètres, d’après son dessin et le texte du bas ?','Какое сооружение через 2 000 метров обозначено по клетчатому символу и нижней надписи?',[
 ['Une aire de pique-nique','Площадка для пикника'],
 ['Un poste de lavage','Автомойка'],
 ['Une zone de freinage de secours','Полоса аварийного торможения'],
 ['Un parking de montagne pour les autocars','Горная парковка для автобусов']
],2,'Les branches terminées par un damier et le texte « ZONA DE FRENADO DE EMERGENCIA » indiquent une voie de détresse. Le panonceau à gauche annonce une aire distincte.','Ответвления с клетчатым обозначением и надпись «ZONA DE FRENADO DE EMERGENCIA» указывают на полосу аварийного торможения. Небольшой знак слева относится к другой площадке.'),
q(1,'riesque-prive','L’application m’indique de suivre cette voie. Quel avertissement local visible doit me faire reconsidérer l’itinéraire ?','Приложение предлагает ехать по этой дороге. Какое предупреждение на месте заставляет пересмотреть маршрут?',[
 ['La voie est annoncée à sens unique avec une flèche','Знак со стрелкой указывает одностороннее движение'],
 ['Un panneau donne une heure pour un accès payant','На знаке указано время платного въезда'],
 ['Une pancarte réserve la chaussée aux vélos','Табличка обозначает проезд только для велосипедов'],
 ['Une inscription signale une route privée de viabilité incertaine','Надпись предупреждает о частной дороге с неизвестным состоянием покрытия']
],3,'On lit « ROUTE PRIVÉE – VIABILITÉ INCERTAINE – DANGER ». L’aspect du revêtement au premier plan et un itinéraire GPS ne garantissent pas que le passage reste praticable.','На табличке написано, что дорога частная, состояние проезда не гарантировано и есть опасность. Видимое начало дороги и маршрут в навигаторе не подтверждают, что дальше можно проехать.'),
q(6,'outil-coffre','Avant de partir, quel objet visible dois-je vérifier pour éviter qu’il se déplace dans le compartiment ?','Какой видимый предмет нужно проверить перед поездкой, чтобы он не перемещался по отсеку?',[
 ['Un bidon de carburant jaune','Жёлтую канистру с топливом'],
 ['Un extincteur rouge posé verticalement','Красный огнетушитель, стоящий вертикально'],
 ['Une caisse grise fixée par deux sangles','Серый ящик, закреплённый двумя ремнями'],
 ['Une roue de secours sous le plancher','Запасное колесо под полом']
],1,'La bouteille rouge avec poignée et goupille est un extincteur. La photo ne montre pas de retenue ; je vérifie qu’il est rangé et fixé pour ne pas devenir un objet mobile au freinage.','Красный баллон с рукояткой и чекой — огнетушитель. Крепление на снимке не видно: нужно проверить, что огнетушитель закреплён и не сдвинется при торможении.')
];
