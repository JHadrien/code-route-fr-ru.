/* Nouveaux supports photographiques pour les thèmes 3 et 8. Crédit et licence dans le registre du lot. */
function q(group,photo,fr,ru,answers,correct,clue,clueRu){
 return {group,photo,fr,ru,answers,correct,clue,clueRu};
}
export default [
q(3,"up-shared","Je suis dans le véhicule jaune à gauche et je m’apprête à repartir. Dans quel espace dois-je repérer un usager proche que je risque de couper ?","Я нахожусь в жёлтой машине слева и собираюсь тронуться. Где находится участник движения, которому я могу пересечь путь?",[
 ["Sur le trottoir derrière les potelets","На тротуаре за столбиками"],
 ["Entre le véhicule jaune et la file de voitures","Между жёлтой машиной и рядом автомобилей"],
 ["Sur le trottoir opposé","На противоположном тротуаре"],
 ["Au milieu de l’intersection sous le feu rouge","Посреди перекрёстка под красным светофором"]
],1,"Un cycliste en chemise blanche arrive immédiatement à droite du véhicule jaune, entre ce dernier et la file. Il faut repérer sa trajectoire avant de quitter son emplacement.","Велосипедист в белой рубашке движется прямо справа от жёлтой машины, между ней и рядом автомобилей. Перед выездом нужно заметить его траекторию."),
q(3,"up-marseille","Je veux traverser les rails à pied. Quelle partie de la scène montre que la voie n’est pas dégagée au seul passage de la tête du véhicule ?","Я хочу перейти рельсы пешком. Какая деталь показывает, что путь не освободится сразу после прохода передней части транспортного средства?",[
 ["À droite du véhicule, un deuxième tramway circule en sens inverse","Справа навстречу едет второй трамвай"],
 ["Derrière le véhicule, une remorque est détachée","За транспортным средством стоит отцепленный прицеп"],
 ["Devant le véhicule, la chaussée comporte une voie de bus","Перед транспортным средством есть полоса для автобусов"],
 ["À gauche de la cabine, plusieurs sections sont encore alignées sur la courbe","Слева от кабины несколько секций ещё занимают закругление путей"]
],3,"Le tramway est articulé : ses sections à gauche de la cabine occupent encore la courbe. Il faut attendre que tout le tramway soit passé et vérifier l’autre sens.","У трамвая несколько сочленённых секций: слева от кабины они ещё занимают закругление. Нужно дождаться прохода всего состава и проверить встречное направление."),
q(8,"up-pets","Avant de repartir, quel contrôle correspond à ce qui est installé sur le siège visible ?","Что перед выездом нужно проверить в соответствии с тем, что находится на видимом сиденье?",[
 ["Que le système de retenue de l’animal est fixé comme prévu par sa notice","Что удерживающая система для животного закреплена по инструкции"],
 ["Que la sangle abdominale d’un enfant passe dans les guides d’un rehausseur","Что поясная лямка ремня ребёнка проходит через направляющие бустера"],
 ["Que la poignée d’une valise n’empêche pas de fermer le coffre","Что ручка чемодана не мешает закрыть багажник"],
 ["Que la poignée de réglage du volant est verrouillée","Что рычаг регулировки руля зафиксирован"]
],0,"L’animal porte un harnais. La photo ne permet pas de confirmer le montage complet : il faut vérifier sa fixation avant le départ.","На животном видна шлейка. По снимку нельзя подтвердить, что она закреплена правильно: это нужно проверить до выезда."),
q(8,"up-childseat2","Sur quelle partie du véhicule le dispositif visible est-il installé ? La photo prouve-t-elle qu’il est correctement fixé ?","В какой части автомобиля установлено видимое устройство? Доказывает ли снимок, что крепление выполнено правильно?",[
 ["À l’avant, et la photo permet de vérifier tous les points de fixation","Спереди, и по снимку можно проверить все точки крепления"],
 ["Dans le coffre, et la photo ne montre pas sa fixation","В багажнике, и крепление не видно"],
 ["À l’arrière, mais la photo ne permet pas de vérifier le montage complet","Сзади, но по снимку нельзя проверить всю установку"],
 ["À l’avant, mais la photo ne permet pas de vérifier le montage complet","Спереди, но по снимку нельзя проверить всю установку"]
],2,"On regarde par la portière latérale arrière, derrière le siège avant. Le siège auto est visible, mais les fixations ne sont pas toutes visibles : les vérifier selon la notice.","Съёмка ведётся через заднюю боковую дверь, за передним креслом. Детское кресло видно, но не все крепления видны: их нужно проверить по инструкции."),
q(3,"up-tracks","Quel danger concret cette photo permet-elle d’anticiper quand on roule à vélo ?","Какую конкретную опасность для велосипедиста показывает снимок?",[
 ["La roue peut perdre son adhérence sur une plaque couverte de feuilles","Колесо может потерять сцепление на плите, покрытой листьями"],
 ["Le guidon risque de heurter un rétroviseur stationné","Руль может задеть зеркало припаркованного автомобиля"],
 ["Le pneu peut se coincer dans la gorge d’un rail et déstabiliser le vélo","Шина может попасть в желоб рельса, и велосипед потеряет устойчивость"],
 ["La pédale risque de heurter un potelet","Педаль может задеть столбик"]
],2,"Le pneu suit exactement la gorge étroite du rail. Un croisement selon un angle plus ouvert, si la circulation et l’espace le permettent, réduit ce risque.","Шина идёт прямо вдоль узкого желоба рельса. Когда движение и пространство позволяют, пересечение рельса под более открытым углом снижает риск."),
q(8,"up-isofix","Quel point de contrôle l’encadré agrandi désigne-t-il sur cette installation ?","Какую точку проверки выделяет увеличенная вставка на снимке?",[
 ["La fermeture du harnais sur l’enfant","Застёжку внутренних ремней на ребёнке"],
 ["Le réglage de la hauteur de l’appuie-tête du siège auto","Регулировку высоты подголовника детского кресла"],
 ["Le pied d’appui au contact du plancher","Опорную ножку в месте контакта с полом"],
 ["L’accrochage du dispositif dans la jonction assise-dossier du siège de la voiture","Крепление устройства на стыке подушки и спинки автомобильного сиденья"]
],3,"L’encadré relie le crochet du système ISOFIX et son point d’ancrage, au bas du dossier du véhicule. Vérifier le verrouillage selon la notice.","На вставке показан крюк ISOFIX и его точка крепления у основания спинки автомобильного сиденья. Проверьте фиксацию по инструкции."),
// Règle vérifiée : https://www.service-public.gouv.fr/particuliers/vosdroits/F628
q(8,"up-airbag","Quel montage précis est interdit lorsque le coussin gonflable du passager avant reste actif, d’après ce pictogramme ?","Какой вариант установки запрещён, когда передняя подушка безопасности пассажира включена, согласно этому знаку?",[
 ["Le dispositif pour enfant installé dos à la route sur le siège avant","Детское удерживающее устройство, установленное спиной по ходу движения на переднем сиденье"],
 ["Le réglage du dossier avant avec le siège inoccupé","Регулировка передней спинки, когда сиденье свободно"],
 ["Le siège auto dos à la route de la banquette arrière, éloigné du coussin avant","Детское кресло спиной по ходу движения на заднем ряду, вдали от передней подушки"],
 ["Le port de la ceinture par l’adulte placé à l’avant","Использование ремня безопасности взрослым на переднем сиденье"]
],0,"La vignette barre une coque pour enfant tournée à l’opposé de l’airbag. En France, pour cette installation homologuée à l’avant, l’airbag passager doit être désactivé.","На наклейке перечёркнуто детское кресло, повёрнутое от подушки. Во Франции при такой установке одобренного кресла спереди подушка пассажира должна быть отключена."),
];
