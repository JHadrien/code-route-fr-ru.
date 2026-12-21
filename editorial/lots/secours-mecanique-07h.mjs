/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm07-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6302','Comment le mannequin est-il couvert pendant ce transport d’exercice ?','Как укрыт манекен во время этой учебной транспортировки?',[
 ['Le tronc est couvert, mais le visage reste dégagé','Туловище укрыто, но лицо остаётся открытым'],
 ['Le visage et le tronc sont tous deux recouverts','И лицо, и туловище закрыты'],
 ['Le visage seul est recouvert','Укрыто только лицо'],
 ['Seules les jambes sont couvertes, le tronc est découvert','Укрыты только ноги, туловище открыто']
],0,'Le tissu blanc couvre le tronc ; sur la droite on distingue la tête du mannequin, qui n’est pas recouverte.','Белая ткань закрывает туловище; справа видна открытая голова манекена.'),
q(5,'6308','Alors que les secouristes s’occupent du mannequin au premier plan, quel danger derrière eux justifie que je reste à distance ?','Какую опасность позади спасателей, работающих с манекеном на переднем плане, видно на снимке и почему мне следует держаться на расстоянии?',[
 ['Une seconde équipe arrive à travers la foule','Вторая бригада пробирается сквозь толпу'],
 ['Un arbre penche au-dessus de l’équipe','Дерево наклонилось над бригадой'],
 ['Une porte métallique tombe sur la zone de soins','Металлическая дверь падает на место оказания помощи'],
 ['Des flammes sortent d’une structure pendant l’exercice','Из конструкции во время учений вырываются языки пламени']
],3,'Les flammes orange sont visibles à l’arrière-plan. Le fait que la victime soit déjà prise en charge ne rend pas les alentours sûrs.','На заднем плане видны оранжевые языки пламени. То, что пострадавшему уже помогают, не означает, что вокруг безопасно.'),
q(5,'6310','Parmi les dispositifs de signalement présentés, lequel est déjà en train d’émettre sa propre lumière ?','Какое из показанных сигнальных средств уже само излучает свет?',[
 ['La surface argentée qui repose sur la table','Серебристая поверхность на столе'],
 ['L’élément orange placé sous la surface argentée','Оранжевый предмет под серебристой поверхностью'],
 ['Le petit appareil noir posé au bord de la table','Небольшой чёрный прибор у края стола'],
 ['La lampe tenue dans la main','Фонарь в руке']
],3,'Le point blanc intense se trouve à l’extrémité de la lampe tenue. La feuille argentée, elle, renvoie la lumière qui l’éclaire.','Яркая белая точка видна на конце фонаря в руке. Серебристый лист лишь отражает падающий на него свет.'),
];
