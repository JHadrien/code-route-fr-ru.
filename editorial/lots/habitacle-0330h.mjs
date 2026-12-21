const q = (group,key,fr,ru,answers,correct,clue,clueRu) => ({
  group,photo:'h0330-'+key,fr,ru,answers,correct,clue,clueRu
});
export default [
q(6,'seat-adj','Après avoir déplacé ce siège, à quel endroit se trouvent les points de fixation visibles à contrôler ?','После перемещения сиденья где нужно проверить показанные точки крепления?',[
 ['Au niveau des ouvertures dans le plancher, sous les pieds métalliques','В отверстиях в полу под металлическими ножками'],
 ['Au bord de la vitre latérale','У края бокового стекла'],
 ['Sur la boucle rouge, au-dessus du pied de siège','На красном замке над ножкой сиденья'],
 ['Dans l’accoudoir supérieur','В подлокотнике сверху']
],0,'Les pieds métalliques entrent dans des ouvertures bordées de métal dans le plancher. La boucle rouge est celle de la ceinture. La photo ne suffit pas à confirmer le verrouillage du siège : je le vérifie selon la notice.','Металлические ножки входят в отверстия с металлической окантовкой в полу. Красная деталь — замок ремня. По фото нельзя подтвердить фиксацию, поэтому её проверяют по инструкции.'),
q(6,'seat-heat','Quel réglage peut-on identifier sur cette molette à partir du pictogramme placé en dessous ?','Какую регулировку можно опознать по значку под этим колёсиком?',[
 ['L’orientation du faisceau des projecteurs','Регулировку направления света фар'],
 ['L’intensité du chauffage du siège','Интенсивность подогрева сиденья'],
 ['La fréquence du balayage des essuie-glaces','Частоту работы стеклоочистителей'],
 ['La hauteur du dossier','Высоту спинки сиденья']
],1,'Le pictogramme représente un siège et des lignes ondulées indiquant la chaleur. Les chiffres sur la roue sont des niveaux de réglage, pas une position du siège.','На значке изображено сиденье с волнистыми линиями, обозначающими тепло. Цифры на колёсике — уровни подогрева, а не положения сиденья.'),
q(6,'park-sens','Dans ce parking, où se trouvent les petits signaux lumineux qui renseignent sur la rangée de places ?','Где на этой парковке расположены небольшие световые индикаторы ряда мест?',[
 ['À la hauteur des poignées des voitures','На высоте дверных ручек машин'],
 ['Dans les numéros peints au sol','В номерах, нанесённых на пол'],
 ['Au plafond, le long des conduites','На потолке вдоль труб'],
 ['Sur la vitre du véhicule au premier plan','На стекле машины на переднем плане']
],2,'On distingue plusieurs points rouges au plafond au-dessus de la rangée. Ils sont distincts des numéros au sol et des feux des voitures ; avant de manœuvrer, j’observe aussi concrètement la place.','Над рядом машин на потолке видно несколько красных индикаторов. Это не номера на полу и не фонари автомобилей; перед манёвром нужно также осмотреть само место.'),
q(6,'rear-dirt','Quel indice montre que la perte de transparence vient surtout de l’état de la surface de cette vitre ?','По какому признаку видно, что прозрачность ухудшилась прежде всего из-за состояния поверхности стекла?',[
 ['Le vitrage porte une grande fissure ramifiée','На стекле видна большая разветвлённая трещина'],
 ['Un rideau est tendu devant le vitrage','Перед стеклом натянута шторка'],
 ['Un objet rigide recouvre entièrement la vitre','Твёрдый предмет полностью закрывает стекло'],
 ['Le mot tracé découvre des zones plus transparentes dans le dépôt','На месте написанных букв в налёте остались более прозрачные участки']
],3,'Le mot a été tracé en retirant de la poussière sur certaines zones. Les filaments orangés traversent aussi les parties sales. Un dégivrage ne retire pas ce dépôt : je nettoie la vitre.','Буквы написаны по пыли, снятой на отдельных участках. Оранжевые нити видны и на загрязнённых участках. Обогрев не удалит пыль: стекло нужно очистить.'),
q(6,'rear-glass','Sur la voiture rouge, où est fixé le bras de l’essuie-glace arrière ?','Где на красной машине закреплён рычаг заднего стеклоочистителя?',[
 ['Vers le bord inférieur gauche de la lunette, dans la photo','В нижней левой части заднего стекла на фото'],
 ['En haut, près du toit','Вверху, рядом с крышей'],
 ['Au niveau de la plaque, sous la poignée','На уровне номера, под ручкой'],
 ['Dans le feu arrière déporté à droite','В заднем фонаре справа']
],0,'Le point de fixation noir est visible en bas de la lunette, du côté gauche de l’image, et le bras rejoint le balai. Avant de partir, je vérifie qu’il n’est pas bloqué par le gel.','Чёрное крепление видно внизу стекла слева на фото; от него рычаг идёт к щётке. Перед выездом нужно проверить, не примерзла ли щётка.'),
q(6,'rear-seat','À combien de places correspondent les appuie-tête et les boutons de boucle visibles sur cette banquette ?','Скольким местам соответствуют видимые подголовники и кнопки замков на этом заднем сиденье?',[
 ['Une place','Одному месту'],['Deux places','Двум местам'],['Trois places','Трём местам'],['Quatre places','Четырём местам']
],2,'On voit trois appuie-tête et trois boutons de boucle rouges sur l’assise. La photo montre les équipements visibles ; pour le nombre de places homologuées, je vérifie les documents du véhicule.','Видны три подголовника и три красные кнопки замков. По фото можно увидеть оснащение, но разрешённое число мест нужно сверять с документами машины.'),
q(6,'rear-door','Sur cette portière, où se trouve l’entrée de la clé mécanique par rapport à la poignée ?','Где относительно ручки находится прорезь для механического ключа на этой двери?',[
 ['Dans le milieu de la poignée verte','Посередине зелёной ручки'],
 ['À gauche, dans une petite pièce ronde argentée','Слева, в небольшой круглой серебристой детали'],
 ['Dans le joint sous la vitre','В уплотнителе под стеклом'],
 ['À droite, dans un cache sombre','Справа, под тёмной крышкой']
],1,'La serrure ronde argentée est distincte de la poignée et se trouve à sa gauche. C’est propre à la portière photographiée : d’autres véhicules dissimulent le barillet sous un cache.','Круглый серебристый замок расположен отдельно от ручки, слева от неё. Так устроена именно эта дверь; на других машинах личинка может быть скрыта под крышкой.'),
q(6,'door-dent','Quel obstacle visible gênerait notamment l’observation vers la droite depuis le siège avant ?','Что на снимке в первую очередь мешало бы обзору вправо с переднего сиденья?',[
 ['Une couverture tendue sur le capot','Чехол, натянутый на капот'],
 ['Une portière arrière grande ouverte','Широко открытая задняя дверь'],
 ['Un store opaque derrière la lunette arrière','Непрозрачная шторка за задним стеклом'],
 ['Un film plissé et fixé sur l’ouverture de la vitre avant droite','Смятая плёнка, закреплённая в проёме переднего правого окна']
],3,'L’ouverture de la vitre avant droite est recouverte d’un film déformant, fixé par des bandes noires. L’aspect de cette portière ne permet pas de confirmer que la visibilité, le miroir et la fermeture restent sûrs.','Проём переднего правого окна закрыт искажающей изображение плёнкой на чёрной ленте. По виду двери нельзя подтвердить, что обзор, зеркало и механизм закрывания остаются безопасными.'),
q(6,'door-modern','Sur ce bloc, où est située la petite touche destinée à neutraliser les commandes arrière des vitres ?','Где на этом блоке расположена небольшая кнопка блокировки управления задними стёклами?',[
 ['Dans la poignée argentée en bas','В серебристой ручке снизу'],
 ['Entre les deux paires de grandes touches de vitre','Между двумя парами больших клавиш стеклоподъёмников'],
 ['À l’extrémité haute, sur un des symboles de serrure','В самом верху, на одном из значков замка'],
 ['Dans le coin inférieur, sous la dernière touche','В нижнем углу под последней клавишей']
],1,'La petite touche horizontale avec le pictogramme de vitre barrée sépare les deux paires de bascules. Les touches de verrouillage des portes sont au-dessus de la première paire.','Небольшая горизонтальная кнопка со значком перечёркнутого стекла разделяет две пары клавиш. Кнопки замков дверей находятся выше первой пары.')
];
