const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h0230-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'neige-souffle','De ce côté de la voiture, quelles deux zones visibles méritent un nettoyage avant de prendre la route ?','Какие два видимых участка с этой стороны машины нужно очистить перед выездом?',[
 ['Le pare-brise et les phares avant','Лобовое стекло и передние фары'],
 ['Le bord de la lunette arrière et le dessus du feu arrière','Край заднего стекла и верхнюю часть заднего фонаря'],
 ['Le centre d’une jante et l’intérieur de la poignée','Центр колёсного диска и внутреннюю часть дверной ручки'],
 ['La caméra avant et le feu antibrouillard avant','Переднюю камеру и переднюю противотуманную фару']
],1,'Des plaques de neige ou de glace sont visibles sur le bas du vitrage et au-dessus du feu rouge. Je dégage le champ de vision et je vérifie que les feux ne sont pas masqués.','Кусочки снега или льда видны у нижнего края стекла и на верхней части красного фонаря. Нужно очистить зону обзора и убедиться, что фонари не закрыты.'),
q(1,'devant-pluie','Malgré la visibilité réduite, quel repère dois-je surveiller au-delà du vitrage ?','За каким ориентиром за стеклом следует наблюдать, несмотря на плохую видимость?',[
 ['Le contour et les deux feux arrière d’un véhicule orangé','Контур и два задних фонаря оранжевой машины'],
 ['Une rangée de cônes blancs sur la chaussée','Ряд белых конусов на дороге'],
 ['Un cycliste en gilet jaune, exactement face à moi','Велосипедист в жёлтом жилете прямо передо мной'],
 ['Un véhicule clair qui arrive de face avec deux projecteurs blancs','Светлая встречная машина с двумя белыми фарами']
],0,'La silhouette orangée et deux points lumineux rouges se distinguent au-delà des gouttes, sans permettre de bien lire les détails. Je garde de la marge et rétablis la visibilité.','За каплями различимы оранжевый силуэт и две красные световые точки, но детали видны плохо. Нужно увеличить запас дистанции и восстановить обзор.'),
q(1,'auto-avertit','Quel danger l’écran de démonstration signale-t-il avec le texte affiché et les pictogrammes ?','О какой опасности предупреждает демонстрационный экран с помощью текста и значков?',[
 ['Une perte de pression d’un pneu','Падение давления в шине'],
 ['Un risque de circulation à contresens','Риск движения в противоположном направлении'],
 ['Une ceinture arrière non bouclée','Непристёгнутый задний ремень безопасности'],
 ['La présence de brouillard à la prochaine sortie','Туман на ближайшем съезде']
],1,'L’écran montre notamment « WRONG WAY » et un disque rouge traversé par une barre blanche. Une aide de ce type alerte ; elle ne remplace pas l’observation des panneaux et de la chaussée.','На экране видны надпись «WRONG WAY» и красный круг с белой полосой. Такая система предупреждает, но не заменяет наблюдение за знаками и дорогой.'),
q(1,'autoroute-abords','Je prépare une pause. À quelle distance l’aire visible sur le panneau est-elle annoncée ?','Я планирую остановку для отдыха. На каком расстоянии находится площадка, указанная на знаке?',[
 ['100 m','100 м'],['500 m','500 м'],['1 000 m','1 000 м'],['10 km','10 км']
],2,'Le panneau bleu sous le nom de l’aire affiche « 1000 m ». Cette information permet d’anticiper la sortie sans changer de voie au dernier moment.','На синем знаке под названием площадки написано «1000 m». Это позволяет заранее подготовиться к съезду, не перестраиваясь в последний момент.'),
q(1,'frein-enseigne','De quel côté de la remorque une personne est-elle visible dans la zone qui attire mon attention ?','С какой стороны от прицепа виден человек, на которого нужно обратить внимание?',[
 ['À droite, sur l’accotement en herbe','Справа на травяной обочине'],
 ['À gauche, au milieu de la voie','Слева посередине полосы'],
 ['Entre les deux portes arrière','Между двумя задними дверями'],
 ['Aucune personne n’est visible','В кадре не видно людей']
],0,'La personne se trouve à droite du camion, juste au bord de la route. Je garde de la marge : le camion peut masquer d’autres personnes et celle-ci pourrait se déplacer.','Человек находится справа от грузовика, у края дороги. Нужно оставить запас: грузовик может скрывать других людей, а видимый человек может переместиться.'),
q(1,'simulation','Pendant cette démonstration de distraction au volant, quel matériel enlève à la personne la vue directe de ce qui l’entoure ?','Что во время этой демонстрации отвлечения за рулём закрывает участнице прямой обзор окружающего?',[
 ['Le casque porté seulement sur les oreilles','Наушники, закрывающие только уши'],
 ['Le panneau fixé devant son siège','Стенд, установленный перед её креслом'],
 ['Le boîtier porté devant les yeux','Устройство, надетое на глаза'],
 ['Le câble qui pend vers le sol','Кабель, свисающий к земле']
],2,'Le boîtier couvre les yeux et tient par une sangle. La personne est assise à un stand pour une simulation ; au volant, la vue directe de l’environnement ne doit pas être remplacée par un écran.','Устройство закрывает глаза и удерживается ремешком. Участница сидит у стенда на демонстрации; за рулём экран не должен заменять прямой обзор окружающего.')

];
