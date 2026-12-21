/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm1030-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'6502','Quel élément placé au sol doit me faire renoncer à traverser cette zone en voiture pendant l’exercice ?','Из-за какого предмета на земле не следует проезжать через этот участок во время учений?',[
 ['Un tuyau rouge traverse la zone au premier plan','Красный пожарный рукав пересекает участок на переднем плане'],
 ['Une grille a été retirée d’un regard','С люка сняли решётку'],
 ['Une chaîne métallique est tendue entre deux bornes','Между двумя столбиками натянута металлическая цепь'],
 ['Une rampe de chargement barre le passage','Погрузочная рампа перекрывает проезд']
],0,'Le tuyau rouge repose directement sur le sol et rejoint l’équipement des pompiers. Je ne roule pas dessus et je laisse l’espace libre pour les intervenants.','Красный рукав лежит прямо на земле и соединён с оборудованием пожарных. Я не переезжаю через него и оставляю спасателям пространство для работы.'),
];
