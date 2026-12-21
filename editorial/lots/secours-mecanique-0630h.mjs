/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0630-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6201','Quel matériel de la trousse se trouve dans l’emballage au premier plan ?','Какой предмет аптечки находится в упаковке на переднем плане?',[
 ['Une bande de maintien en rouleau','Фиксирующий бинт в рулоне'],
 ['Une couverture de survie pliée','Сложенное изотермическое одеяло'],
 ['Des lingettes nettoyantes en sachet','Очищающие салфетки в пакетике'],
 ['Une paire de gants à usage unique','Пара одноразовых перчаток']
],0,'L’emballage transparent laisse voir une bande textile beige enroulée.','Через прозрачную упаковку видна свёрнутая в рулон бежевая тканевая лента.'),
q(5,'6203','Quel danger reste visible à l’ouverture avant de cette voiture d’exercice ?','Какая опасность видна у переднего проёма учебного автомобиля?',[
 ['Un airbag masque encore toute l’ouverture','Подушка безопасности по-прежнему закрывает весь проём'],
 ['Des éclats de pare-brise bordent le passage','Края проёма усеяны осколками лобового стекла'],
 ['La fumée ne laisse plus voir l’intérieur','Из-за дыма салон уже не виден'],
 ['La porte ouverte barre l’ouverture avant','Открытая дверь перекрывает передний проём']
],1,'Des morceaux de verre verdâtres sont visibles sur les bords et en bas de l’ouverture. Ils peuvent couper : je laisse les secours gérer cet accès.','По краям и внизу проёма видны зеленоватые осколки. О них можно порезаться: доступ через этот проём оставляю спасателям.'),
q(5,'6209','Quel élément visible indique que le pompier porte un appareil respiratoire autonome pendant cet exercice ?','Какая видимая деталь указывает, что у пожарного на этих учениях есть автономный дыхательный аппарат?',[
 ['Les bandes réfléchissantes sur la veste','Светоотражающие полосы на куртке'],
 ['La radio accrochée au vêtement','Рация, закреплённая на одежде'],
 ['La bouteille d’air et son tuyau, sur le dos','Баллон с воздухом и шланг на спине'],
 ['Le casque et ses bandes jaunes','Каска с жёлтыми полосами']
],2,'La bouteille d’air est fixée au harnais du pompier. Ce matériel ne signifie pas qu’un témoin non équipé peut l’accompagner dans une zone enfumée.','Баллон с воздухом закреплён на подвесной системе пожарного. Наличие этого оборудования не означает, что очевидец без защиты может войти вслед за ним в задымлённую зону.'),
];
