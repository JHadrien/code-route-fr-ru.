const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:1,photo:'repc1430-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('miss','À l’approche du carrefour, quel indice m’empêche de conclure que seuls les deux gros véhicules sont à surveiller de ce côté ?','Какая деталь на этом перекрёстке показывает, что с этой стороны нужно следить не только за двумя крупными машинами?',[
['Un piéton sort juste devant le camion bleu','Прямо перед синим грузовиком выходит пешеход'],
['Un feu tricolore est caché par la camionnette','Автофургон закрывает светофор'],
['Une partie d’une voiture rouge dépasse à gauche de la camionnette blanche, au pied de la façade sombre','Слева от белого фургона у тёмной стены видна часть красной машины'],
['Un deux-roues dépasse derrière la benne, à droite','За кузовом самосвала справа виден мотоцикл']
],2,'On distingue un morceau de la voiture rouge entre le bord de la façade sombre et le côté gauche du véhicule blanc. Je ne présume pas de son intention ni du sens de circulation à partir d’un seul instantané.','Фрагмент красной машины виден у тёмной стены слева от белого фургона. По одному кадру не следует делать вывод о её намерениях или направлении движения.'),
q('bend','Ma vue passe de l’avant-plan éclairé à une zone plus sombre. Où dois-je chercher en priorité un usager qui peut surgir du tronçon que je ne vois pas ?','Ближний участок освещён, а дальше темнее. Где прежде всего искать участника движения, который может появиться с невидимого участка?',[
['Dans l’ouverture vers la gauche, au-delà de la zone d’ombre sous les arbres','В просвете слева, за тенью под деревьями'],
['Dans une intersection éclairée qui s’ouvre nettement à droite','На хорошо освещённом перекрёстке справа'],
['Sur une ligne droite dégagée jusqu’à l’horizon','На открытой прямой, просматриваемой до горизонта'],
['Sur un pont visible au-dessus de la chaussée','На мосту, видимом над дорогой']
],0,'La chaussée traverse l’ombre puis rejoint un petit secteur clair sur la gauche ; on ne voit pas le prolongement de la route. Le petit secteur éclairé ne signifie pas que tout le virage est dégagé.','Дорога проходит через тень, затем слева виден небольшой светлый участок; продолжение дороги скрыто. Светлый просвет не означает, что весь поворот свободен.')
];
