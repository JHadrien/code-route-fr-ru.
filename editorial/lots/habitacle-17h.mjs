const q=(group,key,fr,ru,answers,correct,clue,clueRu)=>({group,photo:'h17-'+key,fr,ru,answers,correct,clue,clueRu});
export default [
q(6,'tapis','Où est visible la fixation à vérifier pour que ce tapis ne glisse pas vers les pédales ?','Где видна точка крепления, которую нужно проверить, чтобы коврик не сдвинулся к педалям?',[
['Au fond à droite, juste sous la pédale','Справа в глубине, сразу под педалью'],
['Près du bord inférieur du tapis, vers le siège','У нижнего края коврика, ближе к сиденью'],
['Au milieu, à la place du logo moulé','Посередине, на месте отлитого логотипа'],
['Sur le seuil de la porte, à côté du tapis','На пороге двери рядом с ковриком']],1,
'La pièce ronde de fixation se distingue au bas de la photo, près du siège. Le tapis doit rester fixé et laisser les pédales bouger librement.','Круглое крепление видно внизу фотографии у сиденья. Коврик должен быть закреплён и не мешать свободному ходу педалей.'),
q(6,'boite-basse','En préparant la place avant droite pour le passager, qu’est-ce qui empiète visiblement sur son espace pour les jambes ?','Что заметно выступает в пространство для ног переднего пассажира?',[
['Un plateau pliant accroché au pare-brise','Откидной столик на ветровом стекле'],
['Un accoudoir sorti de la console','Подлокотник, выдвинутый из консоли'],
['Le couvercle abaissé du rangement sous le tableau de bord','Опущенная крышка отсека под приборной панелью'],
['Une poignée de porte relevée au-dessus du seuil','Дверная ручка, поднятая над порогом']],2,
'Le couvercle du rangement inférieur est ouvert et dépasse vers le passager. Le remettre en place libère l’espace devant ses jambes.','Крышка нижнего отсека открыта и выступает в сторону пассажира. Когда её закрывают, место перед ногами освобождается.')
];
