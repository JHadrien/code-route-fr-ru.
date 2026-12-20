/* Observations visuelles bilingues sur photographies réelles distinctes. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'smn-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5001','Quel signe l’enfant mime-t-il dans cet exercice d’étouffement ?','Какой признак удушья изображает ребёнок во время этого упражнения?',[
 ['Il appuie des deux mains sur le milieu de sa poitrine','Он прижимает обе руки к середине груди'],
 ['Il pose une main sur son front','Он кладёт одну руку на лоб'],
 ['Il porte les mains à sa gorge','Он подносит руки к горлу'],
 ['Il se tient le ventre des deux mains','Он держится обеими руками за живот']
],2,'On voit les mains de l’enfant remontées sous le menton. Le signe aide à suspecter un étouffement ; une image fixe ne dit pas si la personne peut parler, tousser ou respirer.','Руки ребёнка подняты к горлу, прямо под подбородком. Этот признак может указывать на удушье, но по снимку нельзя определить, может ли человек говорить, кашлять или дышать.'),
q(5,'5002','À quel âge correspond le mannequin d’exercice photographié ?','На какой возраст рассчитан учебный манекен на фото?',[
 ['Nourrisson','Младенец'],
 ['Enfant d’âge scolaire','Ребёнок школьного возраста'],
 ['Adolescent','Подросток'],
 ['Adulte','Взрослый']
],0,'La tête est grande par rapport au corps, les membres sont courts et le mannequin porte une couche. La formation distingue les gestes adaptés au nourrisson de ceux destinés à un adulte.','Голова крупная относительно туловища, конечности короткие, на манекене подгузник. Приёмы первой помощи для младенцев отличаются от приёмов для взрослых.'),
q(7,'4011','Sur ce modèle, où se trouve le point lumineux du feu de brouillard arrière, distinct des feux situés près du coffre ?','Где у этой модели находится отдельный задний противотуманный фонарь, не входящий в блок фонарей рядом с багажником?',[
 ['Au-dessus de la vitre arrière','Над задним стеклом'],
 ['Au centre de l’éclairage de plaque','В центре подсветки номера'],
 ['À droite de la plaque, à hauteur du coffre','Справа от номера на уровне багажника'],
 ['En bas à gauche, dans le pare-chocs','Внизу слева в бампере']
],3,'Le feu de brouillard allumé est le point lumineux isolé dans la partie basse gauche du cadrage. En France, les feux arrière de brouillard ne s’utilisent qu’en cas de brouillard ou de chute de neige.','Включённый противотуманный фонарь — отдельная яркая точка внизу слева. Во Франции задние противотуманные фонари разрешены только при тумане или снегопаде.'),
q(7,'4012','Quels points lumineux de cette photo correspondent à l’éclairage de la plaque arrière ?','Какие светящиеся элементы на фото подсвечивают задний номер?',[
 ['Les deux grands points rouges éloignés de la plaque','Две большие красные точки по бокам вдали от номера'],
 ['Les petits points clairs immédiatement au-dessus de la plaque','Небольшие светлые точки непосредственно над номером'],
 ['Les deux feux au bas des blocs latéraux','Два фонаря внизу боковых блоков'],
 ['Une rangée de points tout en haut de la vitre arrière','Ряд точек у верхнего края заднего окна']
],1,'On distingue de petits éclairages au bord supérieur de la plaque. Ils ne servent pas à avertir du freinage : ils rendent la plaque lisible de nuit.','Над верхним краем номера видны небольшие источники света. Они не предупреждают о торможении, а подсвечивают номер в темноте.'),
q(7,'4013','Quelle indication d’usage se lit sur le flanc de cette roue ?','Какое ограничение по использованию указано на боковине этой шины?',[
 ['Utilisation temporaire uniquement','Только временное использование'],
 ['Utilisation sur neige uniquement','Только для движения по снегу'],
 ['Uniquement pour l’essieu avant','Только для передней оси'],
 ['Utilisation normale sans restriction','Обычное использование без ограничений']
],0,'La mention en relief « TEMPORARY USE ONLY » indique un usage temporaire. Elle ne donne pas ici la vitesse à respecter : vérifier le marquage complet et la notice.','Рельефная надпись TEMPORARY USE ONLY означает «только временное использование». Допустимая скорость здесь не указана: проверьте полную маркировку и руководство автомобиля.'),
q(7,'5004','Sur le cadran de ce contrôle de pneu, quelle pression approximative indique l’aiguille en bars ?','Какое примерное давление в барах показывает стрелка этого прибора?',[
 ['4 bars','4 бара'],
 ['6 bars','6 бар'],
 ['2 bars','2 бара'],
 ['8 bars','8 бар']
],2,'La pointe fine de l’aiguille est près du 2 sur l’échelle extérieure en bars. L’échelle intérieure utilise une autre unité. Cela indique une pression mesurée, pas la valeur recommandée pour ce véhicule.','Тонкий конец стрелки находится около отметки 2 на внешней шкале в барах. Внутренняя шкала использует другую единицу. Это измеренное давление, а не рекомендованное для данной машины.'),
q(7,'5005','Quelle indication sur le bouchon identifie le carburant prévu pour le véhicule photographié ?','Какая надпись на крышке указывает, какое топливо предусмотрено для автомобиля на фото?',[
 ['Diesel seulement','Только дизельное топливо'],
 ['AdBlue uniquement','Только AdBlue'],
 ['E10 seulement','Только E10'],
 ['E85 ou essence','E85 или бензин']
],3,'Le bouchon porte « E85 / Gasoline ». Cette indication concerne ce véhicule : ne pas se fier à la couleur d’un bouchon pour un autre véhicule ; lire son étiquette et sa notice.','На крышке написано E85 / Gasoline. Это указание для данного автомобиля. На другой машине не полагайтесь на цвет крышки: проверьте надпись и руководство.'),
{
 group:5,photo:'work',
 fr:'Sur le panneau lumineux au-dessus du matériel, quelle consigne est effectivement affichée à cet instant ?',
 ru:'Какое указание в этот момент действительно показывает световое табло над оборудованием?',
 answers:[
  ['Aucune flèche lumineuse n’est allumée','Ни одна световая стрелка не горит'],
  ['Une flèche lumineuse impose de passer à gauche','Горит стрелка объезда слева'],
  ['Une flèche lumineuse impose de passer à droite','Горит стрелка объезда справа'],
  ['Une croix lumineuse indique que les deux voies sont fermées','Световой крест показывает, что обе полосы закрыты']
 ],
 correct:0,
 clue:'Les optiques du grand panneau noir ne sont pas allumées sur le cliché. Les cônes encore posés sur le camion ne dessinent pas un chemin au sol.',
 clueRu:'На снимке лампы большого чёрного табло не горят. Конусы ещё находятся на грузовике и не обозначают путь по дороге.'
}
];
