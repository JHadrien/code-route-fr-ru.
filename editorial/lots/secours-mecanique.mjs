/*
 * Real-photo observations. All newly licensed media are registered in the
 * neighboring JSON. One pre-existing original retains its original key.
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(5,"sm-59607631","Sur ce mannequin d’entraînement, quel détail montre que la personne de droite se sert du poids de son corps plutôt que de fléchir ses bras ?","По какому признаку видно, что во время упражнения человек справа использует вес тела, а не сгибает руки?",[
 ["Ses épaules sont derrière ses poignets et ses coudes sont pliés","Плечи находятся позади запястий, а локти согнуты"],
 ["Ses coudes sont tendus et ses épaules sont au-dessus des mains","Локти выпрямлены, а плечи находятся над ладонями"],
 ["Un coude est posé contre le tapis","Один локоть опирается на коврик"],
 ["Une main est posée au sol pour prendre appui","Одна рука опирается на землю"]
],1,"Les deux bras sont tendus et les épaules sont au-dessus de la zone d’appui. Cette posture permet de comprimer verticalement. La profondeur et le rythme ne se vérifient pas sur une photo.","Обе руки выпрямлены, а плечи находятся над точкой опоры. Такое положение позволяет надавливать вертикально. Глубину и частоту нажатий по фото оценить нельзя."),
q(5,"sm-154490019","Quel repère précis donner au témoin à qui je demande d’aller chercher le défibrillateur près de cette entrée ?","Какой точный ориентир дать очевидцу, которого я прошу принести дефибриллятор у этого входа?",[
 ["À l’intérieur, derrière le fond du hall","Внутри, в глубине холла"],
 ["Sur la porte vitrée, du côté de la poignée","На стеклянной двери, со стороны ручки"],
 ["Dans la petite boîte brune fixée en hauteur","В небольшой коричневой коробке, закреплённой высоко"],
 ["Dans le coffret vert et transparent fixé au mur à droite de la porte","В зелёном прозрачном футляре справа от двери"]
],3,"Le coffret portant le sigle DAE est fixé à l’extérieur, à droite de la porte. La boîte brune est au-dessus, distincte du coffret.","Футляр с обозначением DAE закреплён снаружи справа от двери. Коричневая коробка находится выше и не является футляром дефибриллятора."),
q(5,"sm-185196576","Quel geste l’appareil ouvert indique-t-il sur son écran à l’étape photographiée ?","Какое действие показано на экране открытого прибора в этот момент?",[
 ["Préparer les électrodes et les placer sur le thorax dénudé","Подготовить электроды и разместить их на обнажённой грудной клетке"],
 ["Appuyer tout de suite sur le bouton de choc","Сразу нажать кнопку разряда"],
 ["Placer un masque sur le visage","Надеть маску на лицо"],
 ["Saisir le bras pour mettre un brassard","Взять за руку, чтобы надеть манжету"]
],0,"L’écran montre à gauche l’ouverture de l’emballage et à droite le dessin des électrodes sur le thorax. Le bouton avec un éclair ne remplace pas les consignes données par l’appareil.","Слева на экране показано вскрытие упаковки, справа — размещение электродов на грудной клетке. Кнопка с молнией не заменяет подсказки прибора."),
q(5,"sm-75601578","Je vérifie la trousse de la voiture. Où sont les compresses dont je peux contrôler la date sans les déballer ?","Я проверяю автомобильную аптечку. Где находятся салфетки, срок годности которых можно проверить, не вскрывая упаковку?",[
 ["Sous le livret orange à gauche, sans emballage","Слева под оранжевой памяткой, без упаковки"],
 ["En vrac au milieu, entre les deux compartiments","Россыпью посередине, между двумя отделениями"],
 ["À droite, dans les sachets blancs imprimés","Справа, в белых пакетах с надписями"],
 ["Dans une boîte rigide opaque à l’arrière","В непрозрачной твёрдой коробке сзади"]
],2,"Plusieurs sachets portant les mentions « Compress » et « Sterile » sont visibles à droite. Les mentions d’emballage sont à contrôler avant usage ; cela ne confirme pas que ces articles sont encore à jour.","Справа видны пакеты с надписями Compress и Sterile. Перед использованием нужно проверить маркировку: фото не подтверждает, что срок годности ещё не истёк."),
q(5,"pls","Quelle orientation du tronc montre cette photo de démonstration ?","Как расположено туловище человека на этом демонстрационном фото?",[
 ["Sur le dos, à plat, les épaules orientées vers le plafond","На спине, плечи направлены к потолку"],
 ["Sur le côté, une épaule en appui au sol","На боку, одно плечо опирается на пол"],
 ["À plat ventre, les deux épaules dirigées vers le sol","На животе, оба плеча направлены к полу"],
 ["En position assise, le dos redressé","Сидя, с выпрямленной спиной"]
],1,"La démonstration montre la personne tournée sur le côté, pas à plat sur le dos. Une photo ne permet ni d’évaluer la respiration ni de décider d’un geste sur une vraie victime.","На фото человек лежит на боку, а не на спине. По снимку нельзя оценить дыхание или выбрать действие для реального пострадавшего."),
q(7,"sm-172258658","Où chercher l’extincteur visible sur cette voiture à l’arrêt ?","Где в этом стоящем автомобиле находится огнетушитель, который виден на фото?",[
 ["Dans un logement sous le siège avant","В отсеке под передним сиденьем"],
 ["Dans le vide-poche de la portière","В кармане двери"],
 ["Dans la console entre les sièges","В консоли между сиденьями"],
 ["Au pied du siège arrière","На полу у заднего сиденья"]
],0,"Le cylindre rouge et sa poignée sont visibles dans un logement à l’avant du siège. Selon le véhicule, l’emplacement peut être différent.","Красный баллон с рукояткой виден в отсеке под передней частью сиденья. В другом автомобиле место хранения может отличаться."),
q(7,"sm-200225307","Sur ce tableau de bord, quelle valeur correspond à la distance restante estimée par le véhicule ?","Какое число на этой панели показывает расчётный оставшийся запас хода?",[
 ["50","50"],
 ["86","86"],
 ["355","355"],
 ["55","55"]
],2,"Le petit écran en bas à droite affiche 355 km sous 86 %. Les kilomètres sont l’autonomie estimée, le pourcentage le niveau de charge.","В правом нижнем экране под 86 % указано 355 км. Километры показывают расчётный запас хода, проценты — уровень заряда."),
q(7,"sm-3001","Qu’est-ce qui distingue visiblement la roue de secours posée au sol de celle encore montée sur la voiture ?","Чем запасное колесо на земле отличается от колеса, ещё установленного на машине?",[
 ["La roue au sol ne comporte pas de pneu","На колесе на земле нет шины"],
 ["La roue au sol a un pneu nettement plus étroit","Шина колеса на земле заметно уже"],
 ["Les deux pneus sont manifestement de même largeur","Обе шины явно одинаковой ширины"],
 ["La roue au sol est une roue complète de plus grand gabarit","Колесо на земле имеет больший габарит"]
],1,"La roue noire posée au sol est une roue de secours compacte. Pour un équipement temporaire de ce type, suivez les limites indiquées sur la roue et dans la notice du véhicule.","Чёрное колесо на земле — компактная запаска. Для такого временного колеса соблюдайте ограничения на маркировке и в инструкции автомобиля."),
q(7,"sm-3002","Quel défaut visible conduit à ne pas reprendre la route sur ce pneu ?","Какой видимый дефект означает, что продолжать движение на этой шине нельзя?",[
 ["Une branche superficiellement coincée dans une rainure","Ветка, неглубоко застрявшая в канавке"],
 ["Un bouchon de valve manquant","Отсутствующий колпачок вентиля"],
 ["Une simple rayure sur la peinture de la jante","Лёгкая царапина на краске диска"],
 ["Un lambeau de la bande de roulement se détache du pneu","Часть протектора отслоилась от шины"]
],3,"Une grande bande de gomme se soulève au bord de la bande de roulement. Ce pneu est endommagé : ne pas reprendre la route avec lui.","С края протектора отслоилась большая полоса резины. Шина повреждена, поэтому продолжать движение на ней нельзя."),
q(7,"sm-3003","Quel contrôle est prévu avec la pièce que la main est en train d’extraire ?","Что проверяют с помощью детали, которую вытаскивают рукой?",[
 ["Le niveau d’huile moteur","Уровень моторного масла"],
 ["La pression de la climatisation","Давление в кондиционере"],
 ["Le niveau de liquide de lave-glace","Уровень жидкости стеклоомывателя"],
 ["La tension de la batterie","Напряжение аккумулятора"]
],0,"L’anneau porte l’inscription « ENGINE OIL » et une tige en sort : c’est la jauge d’huile. Le niveau lui-même n’est pas montré ici.","На кольце написано ENGINE OIL, от него вниз идёт стержень: это масляный щуп. Сам уровень масла на фото не показан."),
q(7,"sm-3004","Entre les branches de la jante, quelle pièce est située au bord du grand disque métallique et sert à presser les plaquettes ?","Какой узел у края большого металлического диска, видимый между спицами колеса, прижимает тормозные колодки?",[
 ["Le moyeu au centre de la roue","Ступица в центре колеса"],
 ["Le capuchon de la valve","Колпачок вентиля"],
 ["L’étrier de frein","Тормозной суппорт"],
 ["Le ressort de suspension","Пружина подвески"]
],2,"Le bloc gris clair est visible du côté gauche du disque. C’est l’étrier ; le grand cercle métallique derrière les branches est le disque de frein.","Слева у края диска виден светло-серый узел — суппорт. Большой металлический круг за спицами — тормозной диск."),
q(5,"sm-3006","Je suis déjà en sécurité à proximité d’un accident avec des blessés. Que faire en voyant l’état de cette borne ?","Я нахожусь в безопасном месте рядом с ДТП, в котором есть пострадавшие. Как поступить, учитывая состояние этой стойки связи?",[
 ["Alerter avec le combiné visible et accessible en façade","Вызвать помощь по видимой и доступной трубке на стойке"],
 ["Utiliser mon téléphone pour alerter le 112 et préciser ma localisation","Позвонить по своему телефону на 112 и сообщить местоположение"],
 ["Attendre près de la borne que quelqu’un vienne la remettre en marche","Ждать у стойки, пока её не включат"],
 ["Traverser les voies pour chercher une autre borne","Пересечь проезжие полосы в поисках другой стойки"]
],1,"Le combiné est inaccessible sous la housse : ne comptez pas sur cette borne. Depuis la zone protégée, alertez les secours avec un autre moyen et donnez le lieu précisément.","Трубка недоступна под чехлом: не рассчитывайте на эту стойку. Из защищённого места вызовите помощь другим способом и точно сообщите местоположение."),
q(5,"sm-3009","Pour isoler du froid une personne en attendant les secours, quel équipement est déplié pendant cette démonstration ?","Какое средство разворачивают на тренировке, чтобы защитить человека от холода до прибытия помощи?",[
 ["Un gilet de signalisation","Сигнальный жилет"],
 ["Une housse rigide de brancard","Жёсткий чехол носилок"],
 ["Un pansement compressif","Давящая повязка"],
 ["Une couverture de survie","Термопокрывало"]
],3,"La grande feuille souple à surface métallisée est une couverture de survie, utilisée notamment pour limiter les pertes de chaleur.","Большое гибкое полотно с металлическим блеском — термопокрывало. Оно помогает уменьшить потерю тепла.")
];
