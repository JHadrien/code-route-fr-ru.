const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h0530-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'barriere-garage','Pour obtenir le ticket sans s’approcher trop près de la barrière, où faut-il repérer la borne ?','Где находится терминал выдачи билета, к которому нужно подъехать, не приближаясь вплотную к шлагбауму?',[
 ['Sur la gauche, avant le bras abaissé','Слева перед опущенным шлагбаумом'],
 ['Suspendue au-dessus du bras','Над шлагбаумом'],
 ['À droite, au-delà de la rangée de cônes','Справа за рядом конусов'],
 ['La borne n’est pas visible','Терминал не виден']
],0,'La borne « TAKE TICKET » se trouve sur le rebord à gauche, en amont du bras abaissé. Je garde de la marge contre la bordure et j’attends la levée de la barrière.','Терминал «TAKE TICKET» находится на левом выступе до опущенного шлагбаума. Нужно оставить зазор до бордюра и дождаться подъёма шлагбаума.'),
q(1,'eboulement','Quel danger est déjà visible au sol, au-delà de la simple présence des cônes ?','Какая опасность видна на покрытии, помимо самих конусов?',[
 ['Une couche uniforme de sable sur un revêtement intact','Равномерный слой песка на неповреждённом покрытии'],
 ['Un affaissement avec des fissures qui traversent la zone de passage','Просадка с трещинами, пересекающими участок проезда'],
 ['Un tapis d’eau de faible profondeur sur une surface lisse','Тонкий слой воды на ровной поверхности'],
 ['Une grille métallique normalement alignée avec le revêtement','Металлическая решётка на одном уровне с дорогой']
],1,'Le revêtement est abaissé et brisé en plusieurs endroits. On ne peut pas savoir depuis la photo si le sol resté en place porte encore le poids d’un véhicule, donc je n’avance pas dans la zone endommagée.','Покрытие просело и раскололось в нескольких местах. По фото нельзя узнать, выдержит ли оставшаяся часть вес машины, поэтому на повреждённый участок я не заезжаю.'),
q(1,'eau-route','À cet endroit, que révèle l’étendue de l’eau sur la possibilité de poursuivre par un bord sec ?','Что по площади затопления можно сказать о возможности проехать по сухому краю?',[
 ['Un filet d’eau longe seulement le côté gauche','Вода идёт узкой полосой только слева'],
 ['La bande de droite reste sèche jusqu’au pont','Правая полоса остаётся сухой до моста'],
 ['L’eau couvre toute la largeur dans le point bas','В низине вода покрывает всю ширину дороги'],
 ['La chaussée est mouillée uniquement au tout premier plan','Дорога мокрая только на переднем плане']
],2,'L’eau rejoint les deux bords dans le passage bas. Aucune trajectoire sèche ne traverse la zone visible et la profondeur est inconnue. Je ne m’engage pas dans l’inondation.','В низине вода доходит до обоих краёв. Видимого сухого пути через участок нет, а глубина неизвестна. В затопленный участок я не въезжаю.'),
q(6,'trottoir-voie','En manœuvrant de la rue vers le portail, quel espace continu dois-je traverser avant d’atteindre la propriété ?','Какое пространство нужно пересечь, въезжая с улицы в ворота?',[
 ['Le trottoir qui suit la rue, même là où son revêtement change','Тротуар вдоль улицы, даже там, где меняется покрытие'],
 ['Une piste cyclable matérialisée par des vélos peints au sol','Велодорожку со значками велосипедов на покрытии'],
 ['Une voie de tramway entre deux rails','Трамвайную полосу между рельсами'],
 ['Un terre-plein qui sépare deux chaussées','Разделительную полосу между двумя дорогами']
],0,'La partie lisse au droit du portail interrompt les dalles, mais le trottoir continue de chaque côté. En entrant ou sortant, je contrôle les arrivées des piétons des deux côtés.','Гладкий участок у ворот прерывает плитку, но тротуар продолжается с обеих сторон. При въезде и выезде нужно проверять, нет ли пешеходов с обеих сторон.'),
q(1,'eau-projections','Dans cette scène, quel phénomène peut masquer brièvement ce qui se trouve à proximité du véhicule le plus proche ?','Что на снимке способно на короткое время скрыть обстановку возле ближайшей машины?',[
 ['Le reflet d’un feu rouge derrière la voiture','Отражение красного сигнала позади машины'],
 ['Une gerbe d’eau projetée par le passage des roues','Брызги воды, разлетающиеся от колёс'],
 ['Un nuage de poussière sèche soulevé devant le capot','Облако сухой пыли перед капотом'],
 ['Une déformation du cadre liée seulement au mouvement de la caméra','Искажение кадра только из-за движения камеры']
],1,'Deux grandes gerbes d’eau se forment autour du véhicule clair. La scène montre les projections et l’eau sur la chaussée, mais ne permet pas à elle seule de confirmer une perte de contrôle.','Вокруг светлой машины поднимаются большие брызги. На снимке видны вода на дороге и брызги, но по нему нельзя подтвердить потерю управления.'),
q(6,'protection-sol','Quel obstacle bas est à anticiper en plus des bras de contrôle d’accès dans ce parking ?','Какое низкое препятствие нужно учитывать помимо шлагбаумов при въезде на парковку?',[
 ['Un fossé étroit en travers de la voie','Узкую канаву поперёк проезда'],
 ['Une bordure continue qui interdit le passage au niveau des caisses','Сплошной бордюр, перекрывающий проезд у терминалов'],
 ['Une bosse transversale marquée de bandes jaunes','Поперечную выпуклость с жёлтыми полосами'],
 ['Des marches descendantes immédiatement après la barrière','Спускающиеся ступени сразу после шлагбаума']
],2,'Un ralentisseur à bandes jaunes est visible au premier plan. Je l’aborde à faible allure, indépendamment de la position de la barrière plus loin.','На переднем плане виден искусственный порог с жёлтыми полосами. К нему нужно подъезжать медленно независимо от положения шлагбаума дальше.'),
q(6,'bordure-voirie','Quel détail au sol, avec l’inscription orientée dans l’autre sens, confirme que cette direction n’est pas l’entrée du parking ?','Какая деталь на земле, вместе с надписью в обратном направлении, показывает, что с этой стороны нет въезда на парковку?',[
 ['Une grande flèche orientée vers le photographe','Большая стрелка, направленная к фотографу'],
 ['Deux plots fixes au milieu du passage','Два неподвижных столбика посередине проезда'],
 ['Une chaîne tendue entre les deux bordures','Цепь, натянутая между двумя бордюрами'],
 ['Un dispositif à pointes à travers le passage','Устройство с шипами поперёк проезда']
],3,'Le mot « EXIT » se lit dans l’autre sens ; le sol est équipé de pointes et le panneau avertit d’un contresens. Je cherche l’entrée plutôt que d’essayer ce passage.','Слово «EXIT» читается с другой стороны; поперёк проезда установлены шипы, а знак предупреждает о движении не в том направлении. Нужно найти настоящий въезд.')
];
