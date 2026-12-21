const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'p0730-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(1,'contrejour-stop','À l’approche du carrefour, quelle partie du champ de vision est la moins lisible à cause de la lumière directe dans cette scène ?','Какая часть поля зрения при подъезде к этому перекрёстку хуже всего различима из-за прямого света?',[
 ['La rue au fond au centre est entièrement noire','Улица вдали по центру полностью чёрная'],
 ['À droite, près du panneau et du prolongement du passage','Справа, рядом со знаком и продолжением перехода'],
 ['Uniquement le côté gauche, derrière la voiture bleue','Только слева за синей машиной'],
 ['La surface directement devant moi, sans rien masquer sur les côtés','Только покрытие прямо передо мной; по сторонам всё видно']
],1,'Le voile lumineux est à droite ; on distingue moins bien les contours sur ce bord, notamment à proximité du passage. Je ne suppose pas que cette zone est libre simplement parce que j’y vois mal.','Световая пелена справа: на этой стороне контуры хуже видны, в том числе у перехода. Плохая видимость не означает, что там никого нет.'),
q(3,'sol-moto','À l’angle, quel groupe d’usagers est désigné par le texte écrit sur le sol dans l’emplacement au premier plan ?','Для какой группы участников предназначено место у угла, судя по надписи на покрытии на переднем плане?',[
 ['Les véhicules de livraison','Машины доставки'],
 ['Les piétons','Пешеходы'],
 ['Les taxis','Такси'],
 ['Les motos','Мотоциклы']
],3,'Le mot « MOTO » est peint près du trottoir, dans un espace marqué à la peinture. C’est l’inscription visible qui renseigne sur l’affectation de cet emplacement.','Рядом с тротуаром внутри разметки написано «MOTO». Именно эта надпись указывает назначение места.'),
q(9,'quai-parking','En passant du stationnement au train, je distingue les niveaux de cet aménagement. Où se situe le quai muni de bancs par rapport aux voitures visibles ?','При пересадке с автомобиля на поезд нужно различить уровни сооружения. Где находится платформа со скамейками относительно видимых машин?',[
 ['Au niveau des rails, en contrebas des étages où l’on aperçoit des voitures','У путей, ниже уровней, на которых видны автомобили'],
 ['Sur le toit, au-dessus du dernier rang de voitures','На крыше над верхним рядом автомобилей'],
 ['Entre les voitures stationnées sur le même avant-plan','Среди автомобилей на том же переднем плане'],
 ['Le quai est souterrain et invisible sur cette photo','Платформа под землёй и на снимке не видна']
],0,'Les bancs sont sur le quai juste au-dessus du niveau des rails visibles au premier plan, tandis qu’on aperçoit des voitures aux étages derrière lui. Je rejoins le quai par les accès prévus, sans traverser les rails.','Скамейки стоят на платформе чуть выше видимых на переднем плане путей, а машины видны на уровнях выше и позади. К платформе нужно идти по предназначенному проходу, не пересекая пути.'),
];
