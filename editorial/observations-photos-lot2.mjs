/*
 * Additional bilingual observation questions using separate original photographs.
 * The clue is for the correction, not the prompt or the alternative text.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(0,"line","Je roule vers l’horizon dans la moitié droite de l’image. Quel marquage axial borde directement ma voie ?","Я еду вперёд по правой половине дороги на фото. Какая осевая линия находится непосредственно у моей полосы?",[
 ["Un trait discontinu","Прерывистая"],
 ["Un trait continu","Сплошная"],
 ["Une simple suite de flèches de rabattement","Только ряд стрелок возврата на свою полосу"],
 ["Aucun marquage axial","Осевой разметки нет"]
],1,"Le trait continu se trouve du côté droit des deux lignes accolées. Le trait discontinu est du côté opposé.","Из двух соседних линий справа находится сплошная. Прерывистая расположена с противоположной стороны."),
q(0,"curve","Quelle indication réglementaire donne le panneau visible à droite du virage ?","О чём сообщает дорожный знак справа у поворота?",[
 ["La fin du caractère prioritaire de la route","Конец главной дороги"],
 ["La priorité uniquement au prochain carrefour","Приоритет только на ближайшем перекрёстке"],
 ["L’obligation de céder le passage au prochain carrefour","Обязанность уступить дорогу на ближайшем перекрёстке"],
 ["Le caractère prioritaire de la route","Дорога является главной"]
],3,"Le losange jaune bordé de blanc n’est pas barré : il indique une route à caractère prioritaire, pas seulement la priorité au prochain carrefour.","Жёлтый ромб с белой каймой не перечёркнут: это знак «Главная дорога», а не указание на приоритет только на ближайшем перекрёстке."),
q(0,"school","Quelle vitesse maximale le panneau circulaire au milieu du groupe de droite indique-t-il ?","Какую максимальную скорость показывает средний круглый знак в группе справа?",[
 ["30 km/h","30 км/ч"],
 ["20 km/h","20 км/ч"],
 ["40 km/h","40 км/ч"],
 ["50 km/h","50 км/ч"]
],0,"Le nombre 30 est inscrit dans le cercle à bord rouge. Il s’agit d’un maximum indiqué, pas d’une vitesse à atteindre.","В круге с красной каймой указано число 30. Это максимальная скорость по знаку, а не скорость, которую нужно набрать."),
q(2,"rail","Quel indice visuel puis-je relever à cet instant, sans en déduire à lui seul que le passage est sûr ?","Какой признак виден в этот момент, хотя по нему одному нельзя судить о безопасности проезда?",[
 ["Une lisse horizontale bouche la voie d’approche","Горизонтальный шлагбаум перекрывает подъезд"],
 ["Les deux lisses rayées visibles sont relevées","Оба видимых полосатых шлагбаума подняты"],
 ["Un feu rouge allumé est clairement visible","Отчётливо горит красный сигнал"],
 ["Un train occupe clairement la chaussée","Поезд явно перекрывает дорогу"]
],1,"Les deux lisses rouges et blanches sont dressées. Un instantané ne suffit pas pour autoriser le franchissement : respectez le signal, vérifiez l’approche et ne vous engagez que si vous pouvez dégager les voies.","Оба красно-белых шлагбаума подняты. По одному кадру нельзя решить, что проезд разрешён: соблюдайте сигналы, проверяйте обстановку и въезжайте только если сможете полностью освободить пути."),
q(3,"vest","Sur la chaussée au premier plan, où faut-il ménager de la marge à la personne en gilet ?","Где на проезжей части на переднем плане нужно оставить запас до человека в жилете?",[
 ["À droite, sur l’accotement extérieur","Справа, на внешней обочине"],
 ["Au milieu, entre les deux véhicules qui roulent au premier plan","Посередине, между двумя движущимися машинами на переднем плане"],
 ["À gauche, près de la glissière centrale et de la portière ouverte","Слева, у разделительного ограждения и открытой двери"],
 ["Uniquement sur l’autre chaussée, à l’arrêt de bus","Только на встречной проезжей части, у автобусной остановки"]
],2,"La personne se tient du côté circulé de la voiture immobilisée près du terre-plein, immédiatement à côté de la portière ouverte. Elle peut faire un pas sur la voie.","Человек стоит у открытой двери автомобиля рядом с разделительным ограждением, со стороны потока. Он может шагнуть на полосу."),
q(3,"helmet","Qu’est-ce que cet équipement laisse sans coque rigide à l’avant ?","Какой участок спереди у этого шлема остаётся без жёсткой защиты?",[
 ["Le sommet du crâne","Макушка"],
 ["La tempe visible de profil","Видимый сбоку висок"],
 ["Le haut du front","Верхняя часть лба"],
 ["Le menton","Подбородок"]
],3,"La coque descend sur les côtés mais s’arrête avant le bas du visage : sur ce modèle ouvert, il n’y a pas de mentonnière rigide.","Корпус опускается по бокам, но нижняя часть лица остаётся открытой: у этого открытого шлема нет жёсткой защиты подбородка."),
q(5,"aed","En attendant les secours pour une personne en arrêt cardiaque, quel appareil puis-je envoyer un témoin chercher à l’emplacement photographié ?","В ожидании помощи при остановке сердца за каким устройством можно послать очевидца к месту на фото?",[
 ["Un défibrillateur automatisé externe","Автоматический наружный дефибриллятор"],
 ["Une bouteille d’oxygène","Кислородный баллон"],
 ["Un poste d’appel d’urgence","Устройство экстренной связи"],
 ["Une trousse de pansements","Аптечка с перевязочными средствами"]
],0,"Le sigle AED et le cœur barré d’un éclair (avec une croix à côté) signalent un défibrillateur automatisé externe.","Аббревиатура AED и сердце с молнией и крестом рядом обозначают автоматический наружный дефибриллятор."),
q(5,"rescue","D’après ce qui est inscrit sur son flanc, quelle mission est indiquée pour ce véhicule ?","Какая задача указана на борту этого автомобиля?",[
 ["Dépannage et remorquage","Техническая помощь и эвакуация машин"],
 ["Secours et assistance aux victimes","Спасение и помощь пострадавшим"],
 ["Transport de matériel de balisage routier","Перевозка оборудования для ограждения дороги"],
 ["Interventions exclusivement contre les feux de forêt","Только тушение лесных пожаров"]
],1,"Le flanc porte « Véhicule de secours et d’assistance aux victimes ». Ce marquage ne montre pas à lui seul qu’une intervention est en cours.","На борту написано «Автомобиль спасения и помощи пострадавшим». Надпись сама по себе не означает, что машина сейчас выполняет вызов."),
q(7,"underhood","Sous le capot ouvert, quel élément noir circulaire distingue-t-on juste derrière le pare-chocs, au premier plan ?","Какой круглый чёрный узел виден под открытым капотом сразу за бампером, на переднем плане?",[
 ["Une poulie de courroie du moteur","Шкив ремня двигателя"],
 ["Le couvercle d’un filtre à air","Крышка воздушного фильтра"],
 ["Un ventilateur de refroidissement","Вентилятор системы охлаждения"],
 ["Le bouchon du vase d’expansion","Крышка расширительного бачка"]
],2,"On distingue les pales derrière la grille circulaire devant l’échangeur métallique : le ventilateur fait circuler l’air qui aide à évacuer la chaleur.","За круглой решёткой перед металлическим теплообменником видны лопасти: вентилятор создаёт поток воздуха для отвода тепла."),
q(7,"tread","Quelle observation sur ce pneu est possible à partir de la photo, sans mesure ?","Какой вывод об этой шине можно сделать по фото, без измерений?",[
 ["La pression correspond à la préconisation du constructeur","Давление соответствует рекомендации производителя"],
 ["Toute la bande visible est lisse","Вся видимая беговая дорожка гладкая"],
 ["La profondeur minimale réglementaire est mesurée","Измерена минимальная допустимая глубина"],
 ["Des blocs et des rainures sont visibles sur la bande de roulement","На протекторе видны блоки и канавки"]
],3,"Les blocs et les rainures sont visibles de face, mais la photo ne donne ni pression ni mesure fiable de profondeur.","На беговой дорожке видны блоки и канавки. По фото нельзя узнать давление или надёжно измерить глубину протектора."),
q(7,"pedals","En regardant ce pédalier, quelle commande distingue ce poste de conduite d’un poste automatique ordinaire à deux pédales ?","Какая педаль отличает это место водителя от обычного автомобиля с автоматической коробкой и двумя педалями?",[
 ["L’embrayage, sur la gauche","Педаль сцепления слева"],
 ["L’embrayage, sur la droite","Педаль сцепления справа"],
 ["Le frein principal, sur la droite","Основная педаль тормоза справа"],
 ["Un accélérateur doublé, au milieu","Дополнительная педаль газа посередине"]
],0,"On distingue trois pédales : embrayage à gauche, frein au milieu, accélérateur à droite. C’est la disposition habituelle d’une boîte manuelle.","Видны три педали: сцепление слева, тормоз посередине, газ справа. Это обычная схема для механической коробки."),
q(8,"childseat","Avant de vérifier le trajet de ceinture indiqué dans la notice de ce siège, où puis-je repérer ses deux guides rouges du bas ?","Прежде чем сверить маршрут ремня с инструкцией, где на этом кресле можно найти две нижние красные направляющие?",[
 ["Côte à côte au centre de l’assise","Рядом друг с другом по центру сиденья"],
 ["Au-dessus de l’appuie-tête","Над подголовником"],
 ["Sur les côtés, juste au-dessus de l’assise","По бокам, сразу над сиденьем"],
 ["À l’arrière, au bas du dossier","Сзади у основания спинки"]
],2,"Les deux guides visibles en bas sont les éléments rouges à gauche et à droite de l’assise. La notice reste nécessaire pour vérifier le trajet du haut et du bas de la ceinture.","Внизу видны две красные направляющие слева и справа от сиденья. Маршрут плечевой и поясной частей ремня нужно сверить с инструкцией.")
];
