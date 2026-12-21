/*
 * Bande cyclable : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045650507/2025-07-01
 */
const q=(group,p,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'p0330-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q(3,'entre-ligne-bordure','En suivant le marquage destiné aux vélos sur cette photo, dans quel espace se situe le pictogramme blanc ?','Где находится белый знак для велосипедистов на этом снимке?',[
 ['À gauche de la ligne centrale, sur la partie opposée','Слева от осевой линии, на встречной стороне'],['Sur les dalles du trottoir, contre le mur','На плитах тротуара у стены'],['Sur la bordure elle-même, entre les deux revêtements','На самом бордюре между двумя покрытиями'],['Sur la chaussée, entre les grands tirets blancs et la bordure de droite','На проезжей части между широкими белыми штрихами и правым бордюром']
],3,'Le vélo blanc est peint sur l’asphalte, du côté droit des grands tirets, mais avant la bordure. Le trottoir commence seulement au-delà du rebord de chaussée.','Белый велосипед нарисован на асфальте справа от широких штрихов, но до бордюра. Тротуар начинается только за краем проезжей части.'),
q(1,'velo-inverse','En arrivant sur ces bandes blanches, quel objet masque une partie du trottoir au débouché gauche ?','Какой объект частично закрывает тротуар у левого края перехода на этом снимке?',[
 ['La voiture sombre garée tout près du débouché','Тёмная машина, припаркованная рядом с выходом'],
 ['Un groupe de conteneurs posé sur les bandes','Группа мусорных контейнеров на полосах'],
 ['L’îlot central surélevé','Приподнятый островок посередине'],
 ['Un panneau publicitaire placé en travers du trottoir','Рекламный щит поперёк тротуара']
],0,'La voiture sombre est très proche du passage sur la gauche. En avançant, son volume peut retarder le moment où j’aperçois une personne qui débouche de ce côté.','Тёмная машина стоит совсем рядом с переходом слева. Из-за неё человек, выходящий с этой стороны, может стать заметен позже.'),
q(8,'parking-cote','Je me déplace le long de l’enrobé sombre. Quel risque visible vient du côté des pavés plutôt que du côté planté ?','Я двигаюсь вдоль тёмного асфальта. Какой риск по снимку исходит со стороны брусчатки, а не со стороны насаждений?',[
 ['Un engin de chantier avance à contresens sur l’enrobé','Строительная машина едет навстречу по асфальту'],['Une personne peut sortir de la rangée de voitures garées ou en ouvrir une portière','Кто-то может выйти из ряда припаркованных машин или открыть дверь'],['Un cycliste qui vient en face est déjà visible sur la partie sombre','На тёмном участке уже виден встречный велосипедист'],['Le passage est bloqué par une barrière posée en travers de l’enrobé','Проезд перекрыт оградой поперёк асфальта']
],1,'La file de voitures se trouve juste au-delà de la bande de pavés. Je surveille ce côté en anticipant une porte ou une personne qui débouche entre les véhicules.','Ряд машин расположен сразу за полосой брусчатки. С этой стороны нужно следить за дверями и людьми, которые могут появиться между машинами.'),
q(3,'branches-ilot','Avant de traverser à pied la rue qui file au centre, quel aménagement visible permet de séparer la traversée en deux portions ?','Какой видимый элемент делит переход через улицу, уходящую прямо по центру, на две части?',[
 ['Une grille sur toute la largeur de la chaussée','Ограда на всю ширину проезжей части'],['Le stationnement pour vélos sur le côté droit','Велопарковка справа'],['Un îlot central surélevé muni d’un petit panneau bleu','Приподнятый островок посередине с маленьким синим знаком'],['Une passerelle au-dessus de la rue','Пешеходный мост над улицей']
],2,'L’îlot clair au milieu, matérialisé par un petit panneau bleu, sépare les bandes de traversée. Les vélos attachés se trouvent sur le côté et ne créent pas un refuge milieu.','Светлый островок посередине с небольшим синим знаком разделяет полосы перехода. Припаркованные сбоку велосипеды не образуют островка посередине.'),
];
