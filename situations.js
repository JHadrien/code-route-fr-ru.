const drivingSituations = [
  [
    [
      "Le feu passe au vert mais la sortie du carrefour est bloquée",
      "Свет зелёный, но выезд с перекрёстка занят",
      "Attendre avant le carrefour",
      "Подождать перед перекрёстком"
    ],
    [
      "Un agent me fait signe de m’arrêter",
      "Регулировщик показывает мне остановиться",
      "Suivre le geste de l’agent",
      "Выполнить сигнал регулировщика"
    ],
    [
      "Je vais quitter un giratoire par la prochaine sortie",
      "Я собираюсь покинуть круг на следующем съезде",
      "Signaler ma sortie à droite",
      "Включить правый указатель поворота"
    ],
    [
      "Mon GPS me propose une rue en sens interdit",
      "Навигатор предлагает въезд под знак «Въезд запрещён»",
      "Recalculer mon itinéraire",
      "Изменить маршрут"
    ],
    [
      "Je sors d’une cour privée sur la chaussée",
      "Я выезжаю из частного двора на дорогу",
      "Céder aux usagers de la route",
      "Уступить участникам движения на дороге"
    ],
    [
      "Un feu rouge clignote au passage à niveau",
      "На переезде мигает красный сигнал",
      "M’arrêter avant le passage à niveau",
      "Остановиться перед переездом"
    ],
    [
      "Deux voies se rejoignent et ma voie porte un cédez-le-passage",
      "Две полосы сходятся, на моей установлен знак «Уступите дорогу»",
      "Attendre un intervalle suffisant",
      "Дождаться достаточного интервала"
    ],
    [
      "La flèche au sol de ma voie impose de tourner à gauche",
      "Стрелка на моей полосе указывает только налево",
      "Respecter la direction indiquée",
      "Следовать в указанном направлении"
    ],
    [
      "Je m’apprête à dépasser, un véhicule derrière a déjà commencé à me dépasser",
      "Я хочу начать обгон, но машина сзади уже обгоняет меня",
      "Reporter mon dépassement",
      "Отложить обгон"
    ],
    [
      "Un panneau temporaire impose une déviation",
      "Временный знак предписывает объезд",
      "Suivre la déviation",
      "Следовать по объезду"
    ],
    [
      "Une ligne continue sépare ma voie de la voie opposée et je veux dépasser une voiture",
      "Я хочу обогнать автомобиль через сплошную осевую линию",
      "Rester derrière la voiture",
      "Остаться за автомобилем"
    ],
    [
      "La voie de gauche est fermée par une croix rouge lumineuse",
      "Над левой полосой горит красный крест",
      "Choisir une voie ouverte",
      "Выбрать открытую полосу"
    ],
    [
      "Je tourne dans une rue que traverse déjà un piéton",
      "Я поворачиваю на улицу, которую уже переходит пешеход",
      "Laisser le piéton terminer sa traversée",
      "Дать пешеходу закончить переход"
    ],
    [
      "Je manque ma sortie sur autoroute",
      "Я пропускаю свой съезд с автомагистрали",
      "Continuer jusqu’à la prochaine sortie",
      "Доехать до следующего съезда"
    ],
    [
      "Le feu jaune fixe s’allume et je peux m’arrêter sans danger",
      "Загорается постоянный жёлтый, я могу безопасно остановиться",
      "M’arrêter avant la ligne d’effet du feu",
      "Остановиться перед стоп-линией"
    ]
  ],
  [
    [
      "Mes paupières se ferment malgré moi",
      "Глаза невольно закрываются",
      "M’arrêter en sécurité pour dormir",
      "Безопасно остановиться и поспать"
    ],
    [
      "Je veux écrire un message pendant le trajet",
      "Мне нужно написать сообщение в пути",
      "Attendre d’être stationné pour écrire",
      "Написать после парковки"
    ],
    [
      "Je dois lire la notice d’un médicament avant de partir",
      "Перед поездкой мне нужно прочитать инструкцию к лекарству",
      "Vérifier ses effets sur la conduite",
      "Проверить влияние лекарства на вождение"
    ],
    [
      "Mon passager veut me montrer une vidéo",
      "Пассажир хочет показать мне видео",
      "Lui demander de garder la vidéo pour l’arrivée",
      "Попросить показать видео после поездки"
    ],
    [
      "Le soleil rasant m’éblouit",
      "Низкое солнце слепит меня",
      "Abaisser le pare-soleil si cela améliore la vue",
      "Опустить козырёк, если это улучшает обзор"
    ],
    [
      "Je ne retrouve pas mes lunettes imposées pour conduire",
      "Я потерял очки, обязательные для вождения",
      "Renoncer au départ sans correction visuelle",
      "Отложить поездку до получения очков"
    ],
    [
      "Je me sens trop bouleversé pour me concentrer",
      "Я слишком расстроен и не могу сосредоточиться",
      "Différer mon départ",
      "Отложить выезд"
    ],
    [
      "Mon itinéraire doit être reprogrammé en chemin",
      "В пути нужно заново настроить маршрут",
      "Confier le réglage au passager disponible",
      "Поручить настройку пассажиру"
    ],
    [
      "J’ai bu et j’hésite à reprendre le volant",
      "Я выпил и сомневаюсь, можно ли садиться за руль",
      "Organiser un retour avec un conducteur sobre",
      "Найти трезвого водителя для возвращения"
    ],
    [
      "Je découvre une voiture de location avant le départ",
      "Перед выездом я впервые сажусь в арендованный автомобиль",
      "Repérer les commandes essentielles à l’arrêt",
      "На стоянке найти основные органы управления"
    ],
    [
      "Une conversation animée me détourne de la circulation",
      "Оживлённый разговор отвлекает меня от дороги",
      "Interrompre la conversation",
      "Прервать разговор"
    ],
    [
      "Une bouteille roule vers mes pédales",
      "Бутылка катится к педалям",
      "M’arrêter en sécurité pour dégager le pédalier",
      "Безопасно остановиться и убрать бутылку"
    ],
    [
      "Je n’ai pas entendu l’instruction de navigation",
      "Я не расслышал подсказку навигатора",
      "Continuer sans manœuvre brusque",
      "Продолжить движение без резкого манёвра"
    ],
    [
      "Je me sens malade avant de rentrer",
      "Перед обратной дорогой мне стало плохо",
      "Faire conduire une autre personne apte",
      "Передать руль тому, кто может вести"
    ],
    [
      "Je dois régler mon siège trop éloigné du volant",
      "Я сижу слишком далеко от руля",
      "Régler ma position avant de rouler",
      "Настроить посадку перед началом движения"
    ]
  ],
  [
    [
      "Un pont peut être verglacé alors que ses abords sont secs",
      "На мосту возможен лёд, хотя подъезды сухие",
      "Adapter ma vitesse avant le pont",
      "Снизить скорость перед мостом"
    ],
    [
      "Une mare masque la profondeur de la chaussée",
      "Лужа скрывает глубину затопленного участка",
      "Éviter de m’engager dans une eau de profondeur inconnue",
      "Не въезжать в воду неизвестной глубины"
    ],
    [
      "Des gravillons recouvrent le virage",
      "В повороте лежит мелкий гравий",
      "Ralentir avant le virage",
      "Снизить скорость до поворота"
    ],
    [
      "Je sors d’une zone boisée par fort vent latéral",
      "При сильном боковом ветре я выезжаю из леса",
      "Anticiper une rafale à découvert",
      "Ожидать порыва на открытом участке"
    ],
    [
      "Le brouillard épaissit devant moi",
      "Туман впереди густеет",
      "Adapter ma vitesse à la portée de ma vue",
      "Выбрать скорость с учётом видимости"
    ],
    [
      "Des ornières retiennent de l’eau",
      "В колеях стоит вода",
      "Réduire le risque d’aquaplanage en ralentissant",
      "Снизить скорость из-за риска аквапланирования"
    ],
    [
      "Des feuilles mouillées tapissent la descente",
      "На спуске лежат мокрые листья",
      "Augmenter ma marge de freinage",
      "Увеличить запас для торможения"
    ],
    [
      "La chaussée rétrécit entre des barrières de chantier",
      "Между ограждениями стройки дорога сужается",
      "Vérifier le gabarit disponible",
      "Оценить доступную ширину проезда"
    ],
    [
      "Une bosse masque la circulation en face",
      "Перегиб дороги скрывает встречный поток",
      "Renoncer à dépasser avant le sommet",
      "Отказаться от обгона перед вершиной"
    ],
    [
      "La descente de montagne est longue",
      "Впереди длинный горный спуск",
      "Utiliser un rapport adapté au frein moteur",
      "Выбрать передачу для торможения двигателем"
    ],
    [
      "Je passe du plein soleil à l’obscurité d’un tunnel",
      "Я въезжаю с яркого солнца в тёмный тоннель",
      "Anticiper le temps d’adaptation de la vue",
      "Учесть время адаптации зрения"
    ],
    [
      "Je vois de la boue laissée par un tracteur",
      "Я вижу грязь, оставленную трактором",
      "Éviter un changement brusque de trajectoire",
      "Избегать резкого изменения траектории"
    ],
    [
      "Des branches tombées encombrent ma voie",
      "На моей полосе лежат ветки",
      "Vérifier la voie opposée avant tout contournement",
      "Проверить встречную полосу перед объездом"
    ],
    [
      "Les marquages sont masqués par la neige",
      "Разметку скрывает снег",
      "Augmenter les marges latérales",
      "Оставить больший боковой интервал"
    ],
    [
      "La pluie redouble au point de masquer les véhicules",
      "Из-за усилившегося дождя плохо видно машины",
      "Chercher un lieu sûr hors circulation si la visibilité devient insuffisante",
      "При недостаточной видимости найти безопасное место вне потока"
    ]
  ],
  [
    [
      "Un enfant disparaît derrière un véhicule stationné",
      "Ребёнок скрывается за припаркованной машиной",
      "Prévoir qu’il puisse ressortir sur ma trajectoire",
      "Предвидеть, что он может выбежать на мой путь"
    ],
    [
      "Un cycliste évite une bouche d’égout",
      "Велосипедист объезжает люк",
      "Lui laisser de la place pour son écart",
      "Оставить ему место для объезда"
    ],
    [
      "Un bus masque le trottoir près d’un arrêt",
      "Автобус закрывает обзор тротуара у остановки",
      "Chercher des piétons susceptibles de surgir",
      "Следить за возможным появлением пешеходов"
    ],
    [
      "Un cavalier avance sur l’accotement",
      "По обочине едет всадник",
      "Éviter de surprendre le cheval par le bruit",
      "Не пугать лошадь шумом"
    ],
    [
      "Une personne munie d’une canne blanche attend pour traverser",
      "Человек с белой тростью собирается перейти дорогу",
      "Tenir compte de sa difficulté à me voir",
      "Учитывать, что он может меня не видеть"
    ],
    [
      "Un camion tourne à droite en s’écartant d’abord à gauche",
      "Грузовик перед правым поворотом смещается влево",
      "Rester hors de l’espace intérieur de son virage",
      "Держаться за пределами внутренней стороны его поворота"
    ],
    [
      "Un fauteuil roulant descend d’un trottoir",
      "Человек на коляске съезжает с тротуара",
      "Laisser libre le passage abaissé",
      "Оставить свободным пониженный бордюр"
    ],
    [
      "Une moto disparaît de mon rétroviseur avant mon déport",
      "Перед моим перестроением мотоцикл исчез из зеркала",
      "Contrôler l’angle mort du côté du déport",
      "Проверить слепую зону со стороны перестроения"
    ],
    [
      "Un agent de collecte travaille derrière une benne",
      "За мусоровозом работает человек",
      "Garder une marge autour de l’arrière du camion",
      "Оставить запас пространства за мусоровозом"
    ],
    [
      "Un tracteur tracte un outil très large",
      "Трактор тянет широкое орудие",
      "Tenir compte de la largeur de l’outil",
      "Учитывать ширину прицепного орудия"
    ],
    [
      "Une trottinette arrive sur la piste que je dois couper",
      "По пересекаемой мной велодорожке приближается электросамокат",
      "Vérifier que ma manœuvre ne lui coupe pas la route",
      "Убедиться, что мой манёвр не пересечёт его путь опасным образом"
    ],
    [
      "Un piéton âgé est encore sur le passage après le changement de feu",
      "После смены сигнала пожилой пешеход ещё на переходе",
      "Patienter jusqu’à ce que sa trajectoire soit libre",
      "Подождать, пока пешеход освободит мой путь"
    ],
    [
      "Un conducteur stationné entrouvre sa portière",
      "Водитель припаркованной машины приоткрыл дверь",
      "Prévoir l’ouverture complète de la porte",
      "Учесть возможность полного открытия двери"
    ],
    [
      "Un troupeau occupe une route étroite",
      "Стадо заняло узкую дорогу",
      "Attendre les indications de la personne qui le guide",
      "Дождаться указаний погонщика"
    ],
    [
      "Un véhicule prioritaire approche en intervention avec ses avertisseurs",
      "Приближается оперативная машина с включёнными спецсигналами",
      "Faciliter son passage sans mettre autrui en danger",
      "Облегчить проезд, не создавая опасности"
    ]
  ],
  [
    [
      "Je quitte la France avec un véhicule loué",
      "Я выезжаю из Франции на арендованной машине",
      "Vérifier que le contrat autorise le passage de frontière",
      "Проверить, разрешает ли договор пересечение границы"
    ],
    [
      "Je veux tracter une remorque avec mon permis B",
      "Я хочу буксировать прицеп с правами категории B",
      "Vérifier les masses autorisées et la catégorie nécessaire",
      "Проверить разрешённые массы и требуемую категорию прав"
    ],
    [
      "Je prête ma voiture pour le week-end",
      "Я даю машину знакомому на выходные",
      "Vérifier les conditions de prêt prévues par mon assurance",
      "Проверить условия страхования при передаче автомобиля"
    ],
    [
      "Je constate une erreur sur le constat avant signature",
      "Перед подписанием извещения о ДТП я замечаю ошибку",
      "Faire rectifier les informations avant de signer",
      "Исправить данные до подписи"
    ],
    [
      "Je réserve une voiture pour un jeune conducteur",
      "Я бронирую автомобиль для начинающего водителя",
      "Vérifier les exigences du loueur sur l’ancienneté du permis",
      "Проверить требования прокатчика к стажу"
    ],
    [
      "Je prépare un trajet qui traverse une zone à accès réglementé",
      "Мой маршрут проходит через зону с ограниченным въездом",
      "Consulter les restrictions locales applicables au trajet",
      "Уточнить местные ограничения на маршруте"
    ],
    [
      "J’entre dans un parking souterrain avec un coffre de toit",
      "Я въезжаю в подземный паркинг с боксом на крыше",
      "Comparer la hauteur totale à celle de l’entrée",
      "Сравнить общую высоту автомобиля с высотой въезда"
    ],
    [
      "Je veux circuler en hiver dans une commune de montagne",
      "Зимой я еду в горную коммуну",
      "Vérifier les obligations locales d’équipement hivernal",
      "Узнать местные требования к зимнему оснащению"
    ],
    [
      "Je récupère une voiture avec une rayure déjà visible",
      "Я получаю арендованную машину с заметной царапиной",
      "Faire noter le dommage à la prise en charge",
      "Зафиксировать повреждение при получении"
    ],
    [
      "Je prévois un trajet à péage en flux libre",
      "На маршруте есть платная дорога без шлагбаумов",
      "Identifier les modalités de règlement du trajet",
      "Узнать порядок оплаты проезда"
    ],
    [
      "Une rue est temporairement fermée pour un marché",
      "Улица временно перекрыта из-за рынка",
      "Rechercher un autre accès autorisé",
      "Найти другой разрешённый подъезд"
    ],
    [
      "Je dois stationner en zone bleue pendant la période réglementée",
      "Я паркуюсь в синей зоне в часы действия ограничения",
      "Vérifier la durée autorisée et utiliser le disque requis",
      "Уточнить разрешённое время и выставить парковочный диск"
    ],
    [
      "Je prépare un déplacement dans un pays dont je connais mal les règles",
      "Я готовлю поездку в страну с незнакомыми правилами",
      "Consulter les règles routières du pays traversé",
      "Изучить правила страны по маршруту"
    ],
    [
      "J’achète une voiture d’occasion pour la conduire aussitôt",
      "Я покупаю подержанную машину и хочу сразу уехать на ней",
      "M’assurer que je suis couvert dès le premier trajet",
      "Убедиться, что страховка действует с первой поездки"
    ],
    [
      "Le vendeur annonce une charge utile pour un autre modèle",
      "Продавец называет грузоподъёмность другой модели",
      "Consulter les caractéristiques de mon véhicule",
      "Проверить характеристики своей машины"
    ]
  ],
  [
    [
      "Le numéro de la route est visible sur une borne",
      "На дорожном столбике виден номер дороги",
      "Transmettre le numéro de route aux secours",
      "Сообщить спасателям номер дороги"
    ],
    [
      "L’accident se trouve sur une chaussée séparée de l’autre sens",
      "Место ДТП отделено от встречной проезжей части",
      "Préciser le sens de circulation dans l’alerte",
      "При вызове указать направление движения"
    ],
    [
      "Je vois une fumée épaisse autour du véhicule accidenté",
      "Вокруг разбитой машины густой дым",
      "Signaler le risque d’incendie depuis un endroit sûr",
      "Сообщить об опасности пожара из безопасного места"
    ],
    [
      "Une victime est coincée dans l’habitacle",
      "Пострадавший зажат в салоне",
      "Préciser qu’une personne est incarcérée",
      "Сообщить, что человек зажат в машине"
    ],
    [
      "Plusieurs personnes semblent blessées",
      "Похоже, пострадали несколько человек",
      "Donner une estimation du nombre de victimes",
      "Назвать примерное число пострадавших"
    ],
    [
      "Un témoin revient avec un défibrillateur demandé par les secours",
      "Очевидец принёс дефибриллятор по указанию диспетчера",
      "Suivre les instructions vocales de l’appareil",
      "Следовать голосовым инструкциям прибора"
    ],
    [
      "Le centre de secours me pose des questions complémentaires",
      "Диспетчер задаёт уточняющие вопросы",
      "Rester en ligne jusqu’à ses instructions",
      "Оставаться на линии по указанию диспетчера"
    ],
    [
      "Un véhicule accidenté est immobilisé derrière un virage sans visibilité",
      "Разбитая машина стоит за закрытым поворотом",
      "Mentionner le danger de suraccident",
      "Предупредить о риске повторного ДТП"
    ],
    [
      "Une personne blessée demande à boire",
      "Пострадавший просит пить",
      "Attendre les consignes des secours avant toute prise orale",
      "Дождаться указаний спасателей, прежде чем давать что-либо внутрь"
    ],
    [
      "Du carburant s’écoule sur la chaussée",
      "На дорогу вытекает топливо",
      "Éloigner toute source de flamme sans m’exposer",
      "Исключить источники огня, не подвергая себя опасности"
    ],
    [
      "Je peux parler à la victime consciente en restant en sécurité",
      "Я могу безопасно поговорить с пострадавшим в сознании",
      "La rassurer en attendant les secours",
      "Успокаивать его до прибытия помощи"
    ],
    [
      "L’état de la victime change après mon premier appel",
      "После первого звонка состояние пострадавшего изменилось",
      "Informer les secours de l’évolution",
      "Сообщить спасателям об изменении состояния"
    ],
    [
      "Un câble électrique est tombé près de l’épave",
      "Рядом с разбитой машиной лежит оборванный провод",
      "Signaler le câble et rester à distance",
      "Сообщить о проводе и не приближаться"
    ],
    [
      "Des véhicules gênent l’accès des secours",
      "Машины перекрывают подъезд спасателям",
      "Laisser libre le passage des intervenants",
      "Освободить проезд экстренным службам"
    ],
    [
      "Je suis témoin depuis l’autre côté d’une autoroute",
      "Я вижу аварию с противоположной стороны автомагистрали",
      "Donner l’alerte sans traverser les voies",
      "Вызвать помощь, не пересекая полосы"
    ]
  ],
  [
    [
      "Je me prépare à ouvrir ma portière côté circulation",
      "Я собираюсь открыть дверь со стороны потока",
      "Observer derrière moi avant d’ouvrir",
      "Посмотреть назад перед открытием двери"
    ],
    [
      "Un enfant doit descendre près d’une chaussée fréquentée",
      "Ребёнку нужно выйти у оживлённой дороги",
      "Organiser la descente du côté protégé",
      "Организовать выход с безопасной стороны"
    ],
    [
      "Je quitte mon véhicule garé en pente",
      "Я покидаю машину на уклоне",
      "Assurer son immobilisation avant de sortir",
      "Надёжно зафиксировать машину до выхода"
    ],
    [
      "Le rétroviseur intérieur ne montre que le plafond",
      "В салонном зеркале виден потолок",
      "Orienter le miroir après avoir réglé le siège",
      "Настроить зеркало после регулировки сиденья"
    ],
    [
      "Mon appuie-tête se trouve au niveau de ma nuque",
      "Подголовник находится на уровне шеи",
      "Ajuster sa hauteur à celle de la tête",
      "Поднять подголовник до уровня головы"
    ],
    [
      "La sangle de ceinture passe sous mon bras",
      "Ремень безопасности проходит под рукой",
      "Replacer la sangle diagonale sur l’épaule",
      "Положить диагональную лямку на плечо"
    ],
    [
      "Mon tapis de sol se déplace sous les pieds",
      "Коврик скользит под ногами",
      "Fixer le tapis avant le départ",
      "Закрепить коврик до выезда"
    ],
    [
      "Le volant masque une partie des instruments",
      "Руль закрывает часть приборов",
      "Ajuster le volant pour lire le tableau de bord",
      "Настроить руль так, чтобы приборы были видны"
    ],
    [
      "Le pare-brise est couvert de givre avant le départ",
      "Перед выездом лобовое стекло покрыто инеем",
      "Dégivrer suffisamment toutes les surfaces nécessaires à la vue",
      "Очистить от инея все поверхности, необходимые для обзора"
    ],
    [
      "Je dois reculer là où de jeunes enfants jouent",
      "Я должен сдать назад там, где играют дети",
      "Vérifier les abords immédiats avant de monter",
      "Осмотреть пространство вокруг машины до посадки"
    ],
    [
      "Un objet dur est resté sur la plage arrière",
      "На задней полке остался твёрдый предмет",
      "Le ranger pour éviter sa projection",
      "Убрать предмет, чтобы он не полетел при торможении"
    ],
    [
      "Je m’installe avec un manteau qui gêne mes mouvements",
      "Я сажусь за руль в пальто, стесняющем движения",
      "Libérer mes mouvements avant de partir",
      "Обеспечить свободу движений до поездки"
    ],
    [
      "Une portière est mal fermée à l’arrêt",
      "На стоянке одна дверь неплотно закрыта",
      "La refermer correctement avant de démarrer",
      "Плотно закрыть дверь перед началом движения"
    ],
    [
      "Je me gare devant un accès de secours",
      "Я остановился для парковки перед аварийным подъездом",
      "Choisir un emplacement qui laisse cet accès libre",
      "Выбрать место, не перекрывающее подъезд"
    ],
    [
      "Je quitte un véhicule électrique encore en mode prêt à rouler",
      "Я выхожу из электромобиля, который ещё готов к движению",
      "Couper le système de propulsion avant de m’éloigner",
      "Отключить тяговую систему перед уходом"
    ]
  ],
  [
    [
      "Un pneu présente une hernie sur le flanc",
      "На боковине шины вздутие",
      "Faire remplacer le pneu endommagé avant de reprendre la route",
      "Заменить повреждённую шину до продолжения поездки"
    ],
    [
      "La pression d’un pneu baisse régulièrement",
      "Давление в одной шине регулярно падает",
      "Faire rechercher une fuite",
      "Проверить шину на утечку"
    ],
    [
      "Le niveau de liquide de refroidissement doit être vérifié",
      "Нужно проверить уровень охлаждающей жидкости",
      "Attendre que le moteur soit froid",
      "Дождаться остывания двигателя"
    ],
    [
      "Le balai d’essuie-glace laisse une large bande opaque",
      "Щётка стеклоочистителя оставляет широкую мутную полосу",
      "Vérifier l’état du balai",
      "Проверить состояние щётки"
    ],
    [
      "Un feu stop ne s’allume plus",
      "Не горит один стоп-сигнал",
      "Rétablir le fonctionnement du feu stop",
      "Восстановить работу стоп-сигнала"
    ],
    [
      "La pédale de frein devient anormalement molle avant le départ",
      "Перед поездкой педаль тормоза стала необычно мягкой",
      "Faire contrôler le freinage avant de rouler",
      "Проверить тормозную систему до поездки"
    ],
    [
      "Le réservoir de lave-glace est vide",
      "Бачок омывателя пуст",
      "Compléter le niveau avec un produit adapté",
      "Долить подходящую жидкость"
    ],
    [
      "La charge prévue correspond au cas « pleine charge » du constructeur",
      "Планируемая загрузка соответствует полной загрузке по инструкции",
      "Appliquer les pressions à froid prévues pour cette charge",
      "Выставить указанное для этой нагрузки давление на холодных шинах"
    ],
    [
      "Un phare éclaire trop haut après chargement",
      "После загрузки фара светит слишком высоко",
      "Vérifier le réglage de hauteur des feux",
      "Проверить регулировку фар по высоте"
    ],
    [
      "Je dois utiliser une roue de secours temporaire",
      "Мне предстоит поставить временное запасное колесо",
      "Lire les limites d’utilisation indiquées pour cette roue",
      "Проверить ограничения для временного колеса"
    ],
    [
      "Une batterie de traction doit être rechargée",
      "Нужно зарядить тяговую батарею",
      "Choisir une borne et un câble compatibles",
      "Выбрать совместимые станцию и кабель"
    ],
    [
      "Une odeur inhabituelle de carburant persiste dans le garage",
      "В гараже сохраняется необычный запах топлива",
      "Faire rechercher la cause avant de démarrer",
      "Выяснить причину до запуска двигателя"
    ],
    [
      "La direction vibre après un choc contre une bordure",
      "После удара о бордюр руль вибрирует",
      "Faire examiner la roue et la direction",
      "Проверить колесо и рулевое управление"
    ],
    [
      "Les témoins d’usure affleurent la bande de roulement",
      "Протектор сравнялся с индикаторами износа",
      "Prévoir le remplacement immédiat du pneu",
      "Незамедлительно заменить шину"
    ],
    [
      "Un voyant rouge de pression d’huile reste allumé moteur tournant",
      "При работающем двигателе горит красная лампа давления масла",
      "Arrêter le moteur dès que le véhicule est en sécurité",
      "Заглушить двигатель, как только машина окажется в безопасном месте"
    ]
  ],
  [
    [
      "La ceinture du passager est vrillée",
      "Ремень пассажира перекручен",
      "Dévriller la sangle avant le départ",
      "Расправить лямку до выезда"
    ],
    [
      "Le siège enfant bouge car sa fixation est incomplète",
      "Детское кресло шатается из-за неполного крепления",
      "Reprendre l’installation selon la notice",
      "Установить кресло заново по инструкции"
    ],
    [
      "Un bébé doit voyager à l’avant dans un siège dos à la route",
      "Младенец поедет спереди в кресле против хода движения",
      "Désactiver l’airbag frontal passager avant cette installation",
      "Отключить переднюю пассажирскую подушку до установки"
    ],
    [
      "Un enfant tente de passer la sangle diagonale derrière son dos",
      "Ребёнок пытается убрать диагональную лямку за спину",
      "Repositionner la ceinture et vérifier l’adaptation du siège",
      "Поправить ремень и проверить, подходит ли кресло"
    ],
    [
      "Mon passager pose ses pieds sur le tableau de bord",
      "Пассажир положил ноги на приборную панель",
      "Lui demander de remettre les pieds au sol",
      "Попросить его опустить ноги на пол"
    ],
    [
      "Le chien voyage librement entre les sièges",
      "Собака свободно перемещается между сиденьями",
      "Installer un dispositif de transport adapté",
      "Использовать подходящее средство перевозки"
    ],
    [
      "Une valise lourde repose sur la banquette",
      "Тяжёлый чемодан лежит на сиденье",
      "La placer et la caler dans le coffre",
      "Положить чемодан в багажник и закрепить"
    ],
    [
      "Une boucle de ceinture ne se verrouille pas",
      "Замок ремня не защёлкивается",
      "Écarter cette place tant que la boucle est défectueuse",
      "Не использовать это место до ремонта замка"
    ],
    [
      "Le nombre de personnes dépasse le nombre de places équipées",
      "Людей больше, чем оборудованных мест",
      "Prévoir un autre transport pour les personnes en trop",
      "Организовать другой транспорт для лишних пассажиров"
    ],
    [
      "Le passager arrière veut tenir un enfant sur ses genoux",
      "Задний пассажир хочет держать ребёнка на коленях",
      "Prévoir une place et un dispositif adaptés à l’enfant",
      "Обеспечить ребёнку отдельное место и подходящее удерживающее устройство"
    ],
    [
      "Un passager doit se détacher pour ramasser un objet",
      "Пассажир хочет отстегнуться, чтобы поднять предмет",
      "Attendre un arrêt en sécurité pour ramasser l’objet",
      "Поднять предмет после безопасной остановки"
    ],
    [
      "Une poussette pliée peut glisser dans le coffre",
      "Сложенная коляска может сдвинуться в багажнике",
      "Immobiliser la poussette",
      "Зафиксировать коляску"
    ],
    [
      "La notice du siège exige une sangle supérieure",
      "Инструкция к детскому креслу требует верхний ремень",
      "Fixer la sangle au point d’ancrage prévu",
      "Прикрепить ремень к предусмотренной точке"
    ],
    [
      "Une passagère enceinte demande comment placer la sangle basse",
      "Беременная пассажирка спрашивает, где должна проходить нижняя лямка",
      "Placer la sangle basse sur le bassin sous le ventre",
      "Провести нижнюю лямку по тазу под животом"
    ],
    [
      "Une veste épaisse empêche d’ajuster le harnais d’un enfant",
      "Толстая куртка мешает подтянуть ремни детского кресла",
      "Enlever l’épaisseur gênante puis ajuster le harnais",
      "Снять мешающую одежду и отрегулировать ремни"
    ]
  ],
  [
    [
      "Le coffre de toit reste monté après les vacances",
      "После отпуска бокс остался на крыше",
      "Retirer le coffre inutilisé pour réduire la traînée",
      "Снять ненужный бокс для снижения сопротивления воздуха"
    ],
    [
      "La voiture transporte en permanence des outils inutiles très lourds",
      "В машине постоянно лежат тяжёлые ненужные инструменты",
      "Alléger la charge transportée",
      "Убрать лишний груз"
    ],
    [
      "Je vois de loin le feu passer au rouge",
      "Я издалека вижу, что загорелся красный",
      "Relâcher l’accélérateur assez tôt",
      "Заранее отпустить педаль газа"
    ],
    [
      "Je compare deux trajets identiques pour plusieurs collègues",
      "Несколько коллег едут по одному маршруту",
      "Envisager le covoiturage",
      "Предложить совместную поездку"
    ],
    [
      "Une huile de vidange doit être éliminée",
      "Нужно утилизировать отработанное моторное масло",
      "L’apporter dans une filière de collecte adaptée",
      "Сдать масло в специализированный пункт"
    ],
    [
      "Je dois jeter une batterie automobile usagée",
      "Нужно утилизировать старый аккумулятор",
      "La remettre à un point de collecte de batteries",
      "Сдать аккумулятор в пункт приёма"
    ],
    [
      "Le toit porte des barres inutilisées",
      "На крыше остались ненужные поперечины",
      "Démonter les barres devenues inutiles",
      "Снять ненужные поперечины"
    ],
    [
      "Un trajet court peut se faire à pied en sécurité",
      "Короткий маршрут можно безопасно пройти пешком",
      "Envisager la marche pour ce déplacement",
      "Рассмотреть пешую прогулку вместо поездки"
    ],
    [
      "Le trafic ralentit progressivement devant moi",
      "Поток впереди постепенно замедляется",
      "Adapter mon allure pour éviter de relancer inutilement",
      "Подстроить скорость, чтобы избежать лишних разгонов"
    ],
    [
      "Mon véhicule est resté au soleil et l’habitacle est brûlant",
      "Машина стояла на солнце, салон раскалён",
      "Évacuer l’air chaud avant de solliciter fortement la climatisation",
      "Проветрить салон перед интенсивным охлаждением"
    ],
    [
      "Je dois effectuer plusieurs courses dans le même secteur",
      "Мне предстоит несколько дел в одном районе",
      "Regrouper les déplacements",
      "Объединить поездки"
    ],
    [
      "Je change deux pneus usagés",
      "Я меняю две изношенные шины",
      "Confier les pneus retirés à une filière de reprise",
      "Сдать снятые шины на переработку"
    ],
    [
      "Je stationne pour une longue attente sans besoin de chauffage",
      "Я надолго припарковался, обогрев не нужен",
      "Couper le moteur thermique",
      "Заглушить двигатель внутреннего сгорания"
    ],
    [
      "Une piste cyclable relie directement mon domicile à ma destination",
      "Велодорожка напрямую соединяет мой дом с пунктом назначения",
      "Évaluer la possibilité d’y aller à vélo",
      "Рассмотреть поездку на велосипеде"
    ],
    [
      "Je souhaite nettoyer la voiture avec un produit dégraissant",
      "Я хочу вымыть машину обезжиривающим средством",
      "Choisir une installation qui collecte les eaux de lavage",
      "Выбрать мойку со сбором сточных вод"
    ]
  ]
];
