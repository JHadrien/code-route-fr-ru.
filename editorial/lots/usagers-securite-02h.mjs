/* Lot éditorial FR/RU ; photographies créditées dans le manifeste. */
const q=(group,photo,fr,ru,answers,correct,clue,clueRu)=>({group,photo,fr,ru,answers,correct,clue,clueRu});
export default [
// Article R431-1 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842331/
q(8,"up02-chin","Je vérifie la fermeture de cette jugulaire avant de circuler. Que montre le gros plan de la languette et de la boucle ?","Перед поездкой я проверяю подбородочный ремешок. Что видно по положению язычка и застёжки?",[
 ["La languette crantée est encore en dehors du mécanisme","Зубчатый язычок ещё не вставлен в застёжку"],
 ["La languette est enclenchée jusqu’au bout dans la boucle","Язычок до конца вставлен в застёжку"],
 ["La sangle est déjà fixée par deux anneaux métalliques","Ремешок уже закреплён двумя металлическими кольцами"],
 ["La sangle est fermée par deux moitiés d’un bouton-pression","Ремешок застёгнут кнопкой из двух половин"]
],0,"On voit toute la partie crantée à l’extérieur, devant la boucle noire et rouge. La jugulaire n’est pas attachée : il faut la fermer et vérifier son ajustement avant de circuler.","Вся зубчатая часть видна снаружи перед чёрно-красной застёжкой. Ремешок не застёгнут: перед поездкой его нужно застегнуть и проверить прилегание."),
q(8,"up02-ecelabel","Quel marquage de l’étiquette photographiée correspond à l’homologation et non à la taille du casque ?","Какая маркировка на снимке относится к одобрению шлема, а не к его размеру?",[
 ["Une lettre M seule, imprimée dans un carré noir","Только буква M в чёрном квадрате"],
 ["Un tour de tête indiqué en centimètres","Обхват головы, указанный в сантиметрах"],
 ["Les mentions R22 et E13, avec E13 entouré","Надписи R22 и E13, причём E13 в круге"],
 ["Un symbole de lavage portant un chiffre","Значок стирки с цифрой"]
],2,"L’étiquette blanche sur la sangle porte R22 et le marquage E13 dans un cercle. C’est une étiquette d’homologation, pas un repère de pointure ou d’entretien.","На белой этикетке на ремешке видны R22 и E13 в круге. Это маркировка одобрения, а не обозначение размера или ухода."),
q(8,"up02-gants","Sur le gant du dessus, quelle partie est couverte par la grande protection rigide gris métallisé ?","Какую часть верхней перчатки закрывает большая жёсткая накладка металлического цвета?",[
 ["Le creux de la paume, sous les doigts","Углубление на ладони под пальцами"],
 ["Le bord arrière de la manchette, près de son ouverture","Задний край манжеты рядом с её отверстием"],
 ["Le côté intérieur du poignet, à l’emplacement de la fermeture","Внутреннюю сторону запястья у застёжки"],
 ["Les articulations à la base des doigts, sur le dos de la main","Костяшки у основания пальцев с тыльной стороны кисти"]
],3,"La pièce grise épouse les bosses des articulations sur la face du gant qui porte les renforts des doigts. Cette protection est visible, mais ne permet pas à elle seule de vérifier l’homologation.","Серая накладка повторяет форму костяшек на стороне, где видны защитные вставки на пальцах. Наличие накладки само по себе не подтверждает сертификацию."),
q(8,"up02-bussecours","Dans ce véhicule, où les deux équipements rouges de secours sont-ils fixés ?","Где в этом транспортном средстве закреплены два красных аварийных приспособления?",[
 ["Sur la garniture au-dessus de l’ouverture vitrée","На обивке над остеклённым проёмом"],
 ["Sous le siège, tout près du plancher","Под сиденьем у пола"],
 ["Au milieu de l’espace vitré, contre le verre","Посередине остеклённой части, у самого стекла"],
 ["À même le dossier d’un siège, à hauteur des genoux","На спинке сиденья, на уровне колен"]
],0,"Les poignées rouges sont retenues par leurs supports sur la garniture haute, juste au-dessus du bord sombre de la vitre. Ce sont des marteaux de secours ; il est utile de les repérer en montant.","Красные рукоятки закреплены держателями на верхней панели прямо над тёмным краем стекла. Это аварийные молотки: полезно заметить, где они находятся, при посадке."),
q(8,"up02-combine","Quels deux détails visibles montrent que cet outil de secours a deux fonctions distinctes ?","Какие две видимые детали показывают, что у аварийного инструмента есть две разные функции?",[
 ["Deux molettes sur le côté plat du manche","Два колёсика на плоской стороне рукоятки"],
 ["Une pointe métallique et une lame protégée dans une encoche","Металлический наконечник и защищённое лезвие в прорези"],
 ["Un cadran rond et une goupille sur le dessus","Круглый циферблат и чека сверху"],
 ["Un crochet ouvert aux deux bouts d’une sangle","Открытые крюки на обоих концах ремня"]
],1,"La partie conique en métal se distingue à une extrémité. Une lame se voit dans l’ouverture en V. La photo montre un outil d’évacuation combinant brise-vitre et coupe-ceinture, à distinguer d’un simple marteau.","На одном конце виден конический металлический наконечник. В V-образной прорези заметно лезвие. Это комбинированный аварийный инструмент со стеклобоем и резаком для ремня, а не обычный молоток."),
q(8,"up02-bottes","Sur la botte au premier plan, où se situe le grand renfort portant un contour blanc ?","На переднем мотоботе где расположена большая защитная накладка с белым контуром?",[
 ["Sur la semelle, sous le talon","На подошве под пяткой"],
 ["Sur le bout qui recouvre les orteils","На носке над пальцами ноги"],
 ["Au-dessus de la cheville, sur l’avant du bas de la jambe","Выше щиколотки, спереди в нижней части голени"],
 ["Sur le côté intérieur du pied, sous l’axe de la cheville","С внутренней стороны стопы, ниже щиколотки"]
],2,"Le renfort bordé de blanc occupe la partie haute de l’avant de la botte. Il se situe face au tibia : le modèle ne couvre pas seulement le pied et monte au-dessus de la cheville.","Накладка с белой окантовкой находится в верхней передней части мотобота. Она расположена напротив голени: обувь закрывает не только стопу, но и участок выше щиколотки."),
q(8,"up02-vitre","En regardant la voiture de face, où est concentrée la zone qui dégrade le plus fortement la transparence de la grande vitre avant ?","Если смотреть на автомобиль спереди, где находится участок, который сильнее всего ухудшает прозрачность ветрового стекла?",[
 ["Sur la moitié droite de l’image, à hauteur du rétroviseur intérieur","В правой половине снимка, на уровне салонного зеркала"],
 ["Uniquement le long de la bordure supérieure du toit","Только вдоль верхнего края крыши"],
 ["Sur la partie gauche de l’image, où les fissures sont les plus serrées","Слева на снимке, где трещины расположены плотнее всего"],
 ["Dans un petit point isolé juste au milieu du verre","В маленькой отдельной точке ровно посередине стекла"]
],2,"À gauche, le réseau blanchâtre très dense masque une large zone derrière le verre. Une vitre aussi endommagée ne permet pas de retrouver une vision correcte en actionnant simplement l’essuie-glace.","Слева густая белёсая сетка трещин закрывает большую часть обзора за стеклом. На таком повреждённом стекле дворники не восстановят видимость."),
q(8,"up02-tenue","Quel élément de protection complémentaire n’a pas été disposé à côté des équipements visibles avant un trajet à moto ?","Какой дополнительный элемент защиты не разложен рядом с видимой экипировкой для поездки на мотоцикле?",[
 ["Une paire de gants protégeant les mains","Перчатки для защиты кистей"],
 ["Un vêtement de protection couvrant les jambes","Защитная одежда для ног"],
 ["Un équipement couvrant la tête","Экипировка для защиты головы"],
 ["Des chaussures montantes","Высокая обувь"]
],1,"La photo montre un blouson, des gants, un casque et des bottes, mais pas de pantalon ou de surpantalon protecteur. Les bottes ne remplacent pas la protection du reste des jambes.","На снимке есть куртка, перчатки, шлем и высокие ботинки, но нет защитных брюк или защитного слоя поверх брюк. Высокая обувь не заменяет защиту остальной части ног."),
];
