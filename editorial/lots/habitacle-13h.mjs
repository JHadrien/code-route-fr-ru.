const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'h13-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(1,'manche-air','Quel détail visible invite à anticiper du vent en quittant la portion de route abritée ?','Какая видимая деталь предупреждает о ветре при выезде с защищённого участка дороги?',[
['La manche à air tendue sur le mât derrière le portail','Вытянутый ветроуказатель на мачте за воротами'],['Une flèche réfléchissante fixée sur le portail','Светоотражающая стрелка на воротах'],['Le gyrophare orange du véhicule au fond','Оранжевый проблесковый маячок на дальней машине'],['Une bande peinte sur le chemin','Полоса краски на дороге']],0,
'La manche à air au-dessus du portail est déployée. Le vent peut être plus marqué à découvert que derrière les haies.','Ветроуказатель над воротами вытянут. На открытом месте ветер может быть сильнее, чем за живой изгородью.'),
q(6,'pluie-reflet','Avant de repartir, sur quelle surface dois-je intervenir en priorité pour retrouver un reflet lisible ?','Какую поверхность нужно проверить и очистить первой, чтобы перед выездом снова чётко видеть отражение?',[
['La petite surface bleue au premier plan','Небольшую синюю поверхность на переднем плане'],['La surface réfléchissante à gauche, parsemée de gouttes','Отражающую поверхность слева, покрытую каплями'],['Le bord inférieur de la vitre, sous la garniture','Нижний край стекла под окантовкой'],['La carrosserie jaune déjà visible dans le reflet','Жёлтый кузов, который уже виден в отражении']],1,
'Les gouttes sont visibles sur le miroir du rétroviseur. Il faut retrouver une image nette, puis contrôler le champ visible avant de repartir.','Капли видны на зеркале заднего вида. Перед выездом нужно восстановить чёткость отражения и проверить обзор.')
];
