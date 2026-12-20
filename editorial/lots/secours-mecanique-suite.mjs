/* One verified original photograph per bilingual question. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sms-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(7,'4001','Quelle fonction est associée à la petite pièce noire photographiée sur le capot ?','Для чего служит маленькая чёрная деталь на капоте?',[
 ['Éclairer les bords de la chaussée','Освещать края дороги'],
 ['Projeter du liquide sur le pare-brise','Подавать жидкость на лобовое стекло'],
 ['Faire pivoter le bras d’essuie-glace','Приводить в движение рычаг стеклоочистителя'],
 ['Détecter l’espace avant un obstacle de stationnement','Измерять расстояние до препятствия при парковке']
],1,'Les deux petits orifices sont les sorties du gicleur de lave-glace. Le gicleur projette le liquide ; le balai l’étale et balaie le verre.','Два маленьких отверстия — сопла стеклоомывателя. Через них подаётся жидкость, а щётка распределяет её и очищает стекло.'),
q(7,'4002','Le verre de cette ampoule est encore en place. Quel défaut voit-on à l’intérieur ?','Стеклянная колба лампы на месте. Какой дефект виден внутри?',[
 ['Le filament forme encore une boucle continue entre les supports','Нить накала по-прежнему непрерывно соединяет опоры'],
 ['Le verre est fendu en deux au milieu','Стекло треснуло пополам'],
 ['Les contacts extérieurs de la douille sont tordus','Наружные контакты цоколя погнуты'],
 ['Le filament est rompu entre ses supports','Нить накала оборвана между опорами']
],3,'Les deux extrémités métalliques qui devraient être reliées par le filament sont séparées. Cette rupture peut expliquer pourquoi cette ampoule ne s’allume plus.','Металлические концы, которые должна соединять нить накала, разъединены. Разрыв может объяснить, почему лампа больше не загорается.'),
q(7,'4003','Quel équipement antidérapant est effectivement monté sur la roue visible ?','Какое противоскользящее устройство действительно установлено на видимом колесе?',[
 ['Des chaînes à câbles dont les traverses passent sur la bande de roulement','Тросовые цепи с поперечинами на протекторе'],
 ['Une chaussette textile couvrant toute la bande de roulement','Тканевый чехол, закрывающий весь протектор'],
 ['Des crampons implantés individuellement dans le pneu','Отдельные шипы, вставленные в шину'],
 ['Aucun équipement rapporté, seulement le dessin du pneu','Никакого дополнительного устройства, только рисунок протектора']
],0,'Les traverses métalliques entourées de câbles passent par-dessus la bande de roulement. Une seule roue est bien visible : le montage de l’autre côté n’est pas vérifiable.','Металлические поперечины, соединённые тросами, проходят поверх протектора. Хорошо видно только одно колесо, поэтому проверить другую сторону нельзя.'),
q(5,'4006','Où les électrodes ont-elles été posées sur ce mannequin pendant l’exercice ? Les côtés sont ceux du mannequin.','Куда на манекен наклеили электроды во время упражнения? Стороны указаны относительно самого манекена.',[
 ['Toutes les deux sous les clavicules','Оба под ключицами'],
 ['Au centre du sternum et sur le ventre','По центру грудины и на животе'],
 ['L’une en haut à droite du thorax, l’autre plus bas à gauche','Один в верхней правой части грудной клетки, другой ниже слева'],
 ['L’une à chaque extrémité de l’avant-bras','По одному на каждом конце предплечья']
],2,'On voit une électrode haute sous la clavicule droite et l’autre basse vers le côté gauche. Dans une situation réelle, suivre les schémas et les instructions du défibrillateur.','Один электрод виден высоко под правой ключицей, другой — ниже на левой стороне. В реальной ситуации следуйте схемам и указаниям дефибриллятора.'),
q(5,'4009','Qu’est-ce qui est interposé entre le visage du participant et le mannequin pendant cet exercice ?','Что находится между лицом участника и манекеном во время упражнения?',[
 ['Un écran souple transparent pour l’exercice de ventilation','Прозрачная гибкая плёнка для отработки искусственного дыхания'],
 ['Un pansement opaque qui couvre les yeux','Непрозрачная повязка, закрывающая глаза'],
 ['Un masque rigide relié à un ballon bien visible','Жёсткая маска с хорошо видимым дыхательным мешком'],
 ['Rien : son visage est directement sur le mannequin','Ничего: его лицо непосредственно касается манекена']
],0,'Un film transparent recouvre la zone de la bouche du mannequin. L’image montre un dispositif de protection utilisé dans cet exercice, pas une condition qui devrait retarder l’alerte ou le massage.','Область рта манекена закрыта прозрачной плёнкой. На фото показано защитное средство для упражнения; его отсутствие не должно задерживать вызов помощи или компрессии.'),
q(5,'3008','Dans ce tunnel, quel repère visible désigne réellement le passage à prendre pour quitter la chaussée en cas d’évacuation ?','Какой видимый ориентир в этом тоннеле обозначает проход для выхода с проезжей части при эвакуации?',[
 ['Le symbole bleu du combiné téléphonique','Синий знак с телефонной трубкой'],
 ['Le symbole de l’extincteur sous le combiné','Знак огнетушителя под телефонной трубкой'],
 ['La balise rouge et blanche posée entre les voies','Красно-белый столбик между полосами'],
 ['La porte encadrée de vert sous le pictogramme du piéton qui court','Дверь с зелёной подсветкой под знаком бегущего человека']
],3,'Le pictogramme du piéton signale l’issue, au-dessus de la porte éclairée de vert. Le combiné et l’extincteur désignent des moyens de secours, pas le passage de sortie.','Бегущий человек над дверью с зелёной подсветкой обозначает выход. Телефон и огнетушитель указывают на средства помощи, а не на проход для эвакуации.'),
q(7,'4004','Quel montage particulier voit-on partir de la pièce centrale sur cette roue de véhicule lourd ?','Какое дополнительное устройство выходит от центральной детали этого колеса грузового транспорта?',[
 ['Deux chaînes à maillons qui rejoignent le sol','Две цепи со звеньями, которые доходят до земли'],
 ['Une jauge graduée montée sur chaque écrou','Шкалы для измерений на каждой гайке'],
 ['Deux conduites qui repartent vers les ouvertures de la jante','Две трубки, идущие к отверстиям колёсного диска'],
 ['Un câble électrique allant vers l’intérieur de la cabine','Электрический кабель, уходящий в кабину']
],2,'On distingue deux petites conduites qui partent du boîtier du système de régulation de pression et passent dans des ouvertures de la jante. La photo ne permet pas de lire la pression.','Две небольшие трубки выходят от блока системы регулирования давления и проходят через отверстия диска. Показания давления на фото не видны.'),
q(5,'44337692','Où trouver l’outil pour couper une bande dans cette trousse déballée ?','Где среди разложенных принадлежностей находится инструмент для разрезания бинта?',[
 ['Au-dessus du rouleau bleu','Над синим рулоном'],
 ['À droite de la boîte de sparadrap','Справа от коробки с пластырем'],
 ['En bas à droite, sous les pansements','Внизу справа, под повязками'],
 ['Juste à gauche du crayon rouge','Сразу слева от красного карандаша']
],3,'Le crayon rouge longe les lames des ciseaux, dont les anneaux verts sont au-dessus. La pince métallique, plus fine, est encore plus à gauche.','Красный карандаш лежит рядом с лезвиями ножниц с зелёными кольцами. Более тонкий металлический пинцет лежит ещё левее.'),
q(5,'4007','Si l’appareil d’entraînement annonce « Ne touchez pas la victime » à l’instant photographié, quelle correction reste nécessaire ?','Если учебный прибор в этот момент объявляет «Не прикасайтесь к пострадавшему», что ещё нужно исправить?',[
 ['La participante de gauche doit retirer ses mains du mannequin','Участница слева должна убрать руки с манекена'],
 ['La participante de droite doit cesser de toucher le mannequin des deux mains','Участница справа должна убрать обе руки с манекена'],
 ['Il faut écarter le mannequin de la personne allongée à côté','Нужно отодвинуть манекен от лежащего рядом человека'],
 ['Aucune : les deux participantes sont déjà sans contact','Ничего: обе участницы уже не касаются манекена']
],0,'La participante de gauche a encore une main en appui près du cou du mannequin ; celle de droite les a sur les cuisses. Il faut suivre les consignes du DAE et s’assurer que personne ne touche la victime quand l’appareil le demande.','Рука участницы слева всё ещё касается манекена у шеи, а у участницы справа руки лежат на бёдрах. Следуйте указаниям дефибриллятора: когда он просит не прикасаться к пострадавшему, никто не должен его касаться.'),
{
 group:7,photo:'mirror',
 fr:'Quel contrôle ne peut pas être effectué à partir de cette vue du rétroviseur ?',
 ru:'Что нельзя проверить, глядя на зеркало заднего вида с этого ракурса?',
 answers:[
  ['La présence d’une coque extérieure','Наличие наружного корпуса'],
  ['Le champ réellement visible dans le miroir depuis le siège du conducteur','Поле обзора в зеркале с места водителя'],
  ['La fixation à la base de la vitre latérale','Расположение крепления у нижнего края бокового стекла'],
  ['L’emplacement du rétroviseur hors de l’habitacle','Расположение зеркала снаружи салона']
 ],
 correct:1,
 clue:'On voit l’arrière brillant de la coque et sa fixation, pas la glace vue depuis le siège. Le champ se vérifie après s’être installé au poste de conduite.',
 clueRu:'В кадре видны блестящий корпус с обратной стороны и крепление, а не само зеркало с места водителя. Обзор проверяют после посадки за руль.'
}
];
