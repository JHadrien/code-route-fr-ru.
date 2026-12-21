/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm1130-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6604','Pendant cette intervention d’exercice, quelle protection se trouve entre les éclats de vitre et le visage du pompier au casque jaune ?','Какая защита находится между осколками стекла и лицом пожарного в жёлтой каске на этих учениях?',[
 ['Une grille fixée à la portière','Решётка, закреплённая на двери'],
 ['Une visière abaissée sur son casque','Опущенный защитный щиток на каске'],
 ['Un écran rigide posé au sol','Жёсткий экран, установленный на земле'],
 ['Une bâche tendue devant la vitre','Полотно, натянутое перед стеклом']
],1,'La visière transparente est abaissée devant son visage tandis que des fragments de vitre se détachent près de la portière. Sans protection, je reste à l’écart.','Перед его лицом опущен прозрачный щиток, а у двери летят осколки стекла. Без защиты я держусь на расстоянии.'),
q(5,'6608','Si je suis témoin près de cette plateforme, quel danger visible m’oblige à rester en retrait de son bord ?','Если я очевидец рядом с этой площадкой, какая видимая опасность требует, чтобы я держался подальше от её края?',[
 ['Une grille instable est encastrée au milieu de la plateforme','Посреди площадки вмонтирована шаткая решётка'],
 ['Un liquide s’écoule sur la plateforme','По поверхности площадки течёт жидкость'],
 ['Une chute vers le niveau inférieur est possible depuis le bord ouvert','С открытого края можно упасть на нижний уровень'],
 ['La fumée masque le sol près des intervenants','Дым скрывает поверхность у спасателей']
],2,'On distingue un étage inférieur sous le bord sans garde-corps. Le fait que l’intervenant en exercice soit encordé ne protège pas un témoin.','Под краем без ограждения виден нижний уровень. Страховка участника учений не защищает очевидца.'),
];
