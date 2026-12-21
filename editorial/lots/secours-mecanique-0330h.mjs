/* Observations FR/RU ; un indice à relever sur chaque photo d’origine. */
const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'sm0330-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(5,'5601','Quel indice lisible montre que l’appareil rouge est destiné à un exercice ?','Какая читаемая деталь указывает, что красный прибор предназначен для обучения?',[
 ['La mention « Trainer » sur son bord noir','Надпись Trainer на чёрном крае прибора'],
 ['Un code « 112 » sur son écran','Код 112 на экране'],
 ['Une indication de puissance en watts sur le buste','Значение мощности в ваттах на манекене'],
 ['Un voyant rouge qui affiche « panne »','Красный индикатор с надписью «неисправность»']
],0,'Le mot « Trainer » est écrit sur le bord noir de l’appareil. Un modèle d’exercice ne remplace pas un défibrillateur prévu pour une intervention réelle.','На чёрном крае прибора указано Trainer. Учебная модель не заменяет дефибриллятор, предназначенный для реальной ситуации.'),
q(5,'5602','Sur cet exercice à sec, quel dispositif permet d’apporter une aide à distance sans contact direct entre les deux personnes ?','Какое средство на этой тренировке на суше позволяет помочь на расстоянии без прямого контакта между людьми?',[
 ['Un brancard rigide porté à deux','Жёсткие носилки, которые несут вдвоём'],
 ['Un sac de lancer relié à une corde visible en l’air','Бросательный мешок с верёвкой, видимый в воздухе'],
 ['Une longue planche posée par terre entre les deux personnes','Длинная доска, лежащая между людьми'],
 ['Un gilet que les deux participantes tiennent ensemble','Жилет, который обе участницы держат одновременно']
],1,'Le sac jaune et noir est visible en l’air, au bout d’une corde. L’exercice illustre un moyen d’assister à distance sans s’exposer directement.','В воздухе виден жёлто-чёрный мешок на конце верёвки. Упражнение показывает, как можно помочь на расстоянии, не подвергая себя прямой опасности.'),
q(5,'5604','Sur quelle partie du mannequin est placé le pansement dans ce cadrage ?','На какую часть манекена накладывают повязку на этом фото?',[
 ['Sur la tête, au-dessus du front','На голову выше лба'],
 ['Sur un doigt, à l’extrémité de la main','На палец на конце кисти'],
 ['Sur le côté du tronc','На бок туловища'],
 ['Sur le genou d’une jambe fléchie','На колено согнутой ноги']
],2,'Les mains de l’intervenant tiennent le pansement contre la surface du tronc à droite de la photo, loin de la tête du mannequin, visible à gauche.','Руки инструктора держат повязку у поверхности туловища справа на снимке, вдали от головы манекена, видимой слева.'),
q(5,'5605','Quel constat est possible sur le bras soutenu par le tissu de cette démonstration ?','Что можно сказать о руке, которую поддерживает ткань во время этой демонстрации?',[
 ['L’avant-bras est replié devant le buste dans une écharpe','Предплечье согнуто перед туловищем и поддерживается перевязью'],
 ['Le bras soutenu est tendu verticalement au-dessus de la tête','Поддерживаемая рука вытянута вертикально над головой'],
 ['Les deux avant-bras reposent chacun dans une écharpe','Оба предплечья поддерживаются отдельными перевязями'],
 ['Le tissu entoure seulement une jambe, sans toucher de bras','Ткань обёрнута только вокруг ноги и руки не касается']
],0,'Le tissu soutient un avant-bras replié devant le buste ; l’autre bras reste le long du corps. Une photo d’exercice ne dit pas s’il faut déplacer le bras d’une personne blessée.','Ткань поддерживает одно согнутое предплечье перед туловищем, а другая рука опущена вдоль тела. Учебный снимок не позволяет решать, нужно ли перемещать руку пострадавшего.'),
q(5,'5606','Quelle partie visible demande de garder ses mains à distance dans cet exercice ?','От какой видимой части автомобиля при таком упражнении нужно держать руки подальше?',[
 ['Du bord de la vitre latérale ouverte et couverte de fragments','От края разбитого бокового стекла, где остались осколки'],
 ['De la poignée de porte intacte et sans débris','От целой дверной ручки без осколков'],
 ['Du joint de la vitre arrière fermée et intacte','От уплотнителя закрытого и целого заднего стекла'],
 ['De la bande de peinture blanche sous le vitrage','От полосы белой краски под стеклом']
],0,'La vitre latérale est cassée, avec des fragments encore visibles le long de l’ouverture. Il ne faut pas prendre appui sur cette zone ; l’image montre une intervention de professionnels en formation.','Боковое стекло разбито, по краю проёма остаются осколки. Не опирайтесь на эту зону; на фото показана работа специалистов на учениях.'),
q(5,'5612','Où est posée la jambe sur laquelle les deux intervenants travaillent dans cet exercice ?','На что опирается нога, с которой работают два участника этого упражнения?',[
 ['Directement à plat sur le sol','Лежит прямо на полу'],
 ['Sur la surface matelassée noire du banc','Лежит на чёрной мягкой поверхности скамьи'],
 ['Dans le vide, sans surface d’appui','На весу без опоры'],
 ['Sur l’épaule de l’intervenant le plus proche','На плече ближайшего участника']
],1,'Les mains travaillent au-dessus de la partie noire du banc ; c’est là que la jambe travaillée est appuyée. L’autre jambe descend du côté du sol. Le cliché d’exercice ne prescrit pas de repositionner une jambe blessée.','Руки работают над чёрной частью скамьи, на которую опирается нога. Другая нога опущена к полу. Это упражнение, а не указание менять положение травмированной ноги.')
];
