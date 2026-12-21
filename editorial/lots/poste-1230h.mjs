const q=(p,fr,ru,answers,correct,clue,clueRu)=>({group:6,photo:'poste1230-'+p,fr,ru,answers,correct,clue,clueRu});
export default [
q('clio','Je m’installe dans un véhicule d’apprentissage. Quel ensemble de commandes est visible du côté passager ?','Я сажусь в учебный автомобиль. Какой набор органов управления виден со стороны пассажира?',[
['Un volant et un levier de vitesses, sans pédales','Руль и рычаг коробки передач, без педалей'],
['Plusieurs pédales au plancher et un boîtier de commandes sous le tableau de bord','Несколько педалей у пола и блок кнопок под приборной панелью'],
['Une pédale unique devant un frein à main vertical','Одна педаль перед вертикальным рычагом ручного тормоза'],
['Une simple prise de recharge sans commandes au sol','Только зарядный разъём, без органов управления у пола']
],1,'On voit les pédales dans l’espace pour les pieds et le boîtier avec des pictogrammes sous la planche de bord. Cette place est équipée de doubles commandes : ce n’est pas un poste de conduite avec volant.', 'В пространстве для ног видны педали, а под панелью — блок с пиктограммами. Здесь установлены дублирующие органы управления, но это не место водителя с рулём.'),
q('parebrise','Pour vérifier ce qui atténue ma vue du côté de cette porte, quel détail montre que je vois à travers un écran rapporté, et non à travers une simple vitre teintée ?', 'Какая деталь на этой двери показывает, что обзор приглушает отдельный экран, а не просто тонированное стекло?',[
['Des traînées d’eau descendent à l’extérieur du vitrage','Снаружи по стеклу стекает вода'],
['La surface est uniformément sombre, sans texture discernable','Поверхность равномерно тёмная, без различимой текстуры'],
['Un grand autocollant blanc recouvre le centre','Центр закрывает большая белая наклейка'],
['Un fin maillage et son propre contour se détachent devant la vitre','Перед стеклом видны мелкая сетка и её отдельная окантовка']
],3,'Le fin maillage traverse la zone visible et s’arrête au contour de l’écran. C’est une pièce distincte de la vitre : j’en tiens compte en contrôlant réellement mon champ de vision avant de partir.', 'Мелкая сетка видна по всей поверхности и заканчивается у края экрана. Это отдельная деталь перед стеклом: перед поездкой проверьте, как она влияет на обзор.')
];
