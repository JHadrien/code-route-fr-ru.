const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'acces14-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'vichy','Pour décrire le point d’accès déjà occupé par l’engin des secours, où est stationné le camion qui porte la grande échelle ?', 'Как описать место, уже занятое спасателями? Где стоит машина, на которой установлена большая лестница?',[
['Sur le chemin de berge au premier plan','На дорожке вдоль берега на переднем плане'],
['Sur le pont qui enjambe l’eau, au niveau des bâtiments','На мосту через воду, на уровне зданий'],
['Sur le toit plat de l’immeuble','На плоской крыше здания'],
['Sous la première arche, au bord de l’eau','Под первой аркой у самой воды']
],1,'Le véhicule rouge est au niveau du tablier du pont. L’échelle part de ce niveau et rejoint la toiture. C’est le pont, et non le chemin en contrebas, qu’il faut citer pour situer l’engin.','Красная машина стоит на уровне проезжей части моста; оттуда лестница поднимается к крыше. Чтобы указать место машины, назовите мост, а не дорожку внизу.'),
q(4,'acacias','Sur cet aménagement après un accident, quel élément ne faut-il pas prendre pour une ligne permanente qui organise les voies ?', 'Какой видимый элемент после аварии не следует принимать за постоянную разметку полос?',[
['Les inscriptions et les contours vert clair sur l’asphalte','Светло-зелёные надписи и контуры на асфальте'],
['La bande blanche transversale en haut à droite','Поперечную белую полосу вверху справа'],
['La bordure maçonnée qui circonscrit l’îlot','Каменный бордюр вокруг островка'],
['Le revêtement pavé au pied de la bordure','Мощёное покрытие у бордюра']
],0,'Les marques vert clair dessinent des contours et des inscriptions à même la chaussée, à côté du marquage ordinaire. Elles correspondent ici au relevé des positions après un accident, pas à une voie à suivre.','Светло-зелёные контуры и надписи нанесены рядом с обычной разметкой. На снимке ими отмечены положения после аварии: это не указание, по какой полосе ехать.'),
q(5,'rochelle','Pendant cet exercice, quelle zone visible autour du camion sert déjà à sortir et déposer du matériel ?', 'Какую зону рядом с машиной во время учений уже используют для извлечения и размещения оборудования?',[
['Uniquement la place du conducteur derrière la porte de cabine','Только водительское место за дверью кабины'],
['La zone devant les roues avant, au-delà du véhicule','Зону перед передними колёсами, за пределами машины'],
['Le côté où sont ouverts les coffres et la zone arrière où du matériel est posé au sol','Сторону с открытыми отсеками и участок сзади, где оборудование лежит на земле'],
['Exclusivement le dessus du véhicule, sans matériel visible au sol','Только крышу машины, на земле оборудования не видно']
],2,'Les coffres latéraux sont ouverts ; sacs et matériel occupent déjà le côté et l’arrière. Je garde ce passage libre pour les intervenants.','Боковые отсеки открыты; сбоку и сзади уже стоят сумки и лежит оборудование. Оставляйте проход свободным для спасателей.'),
q(5,'velizy','Depuis le premier plan, que faut-il signaler au téléphone pour ne pas envoyer les secours sur la mauvaise chaussée ?', 'Что нужно сообщить по телефону, чтобы спасатели не приехали на другую проезжую часть?',[
['Les voitures sont sur la même chaussée que le photographe, sans séparation','Машины находятся на той же проезжей части, что и фотограф, без разделения'],
['Les voitures sont sur une bretelle qui descend dans un tunnel','Машины стоят на съезде, уходящем в тоннель'],
['Les voitures sont au-dessus de la circulation, sur un pont','Машины стоят над проезжей частью, на мосту'],
['Les voitures sont de l’autre côté du terre-plein et des glissières','Машины находятся по другую сторону разделительной полосы и отбойников']
],3,'Le premier plan et les véhicules sont séparés par un terre-plein et des glissières. Je précise le sens et le côté de la chaussée d’après les repères dont je dispose, sans traverser pour aller vérifier.','Передний план и машины разделены полосой и отбойниками. Назовите направление и сторону по имеющимся ориентирам, не переходя дорогу для проверки.')
];
