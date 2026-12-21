/*
 * Questions d’observation FR/RU ; photographies et crédits dans le lot compagnon.
 * Vérifications : arrêté du 24 novembre 1967 sur la signalisation ;
 * https://www.service-public.gouv.fr/particuliers/vosdroits/F35730 (péage).
 */
function q(group,photo,fr,ru,answers,correct,clue,clueRu) {
  return {group,photo:'d04-'+photo,fr,ru,answers,correct,clue,clueRu};
}

export default [
q(4,'towtruck','Je regarde comment la voiture foncée est transportée. Qu’est-ce qui la supporte dans cette scène ?','Я смотрю, как перевозят тёмную машину. На что она опирается на фотографии?',[
  ['Elle repose entièrement sur un plateau porté par le camion','Она целиком стоит на платформе эвакуатора'],
  ['Ses roues arrière roulent au sol et son avant est soulevé','Задние колёса катятся по дороге, а передняя часть приподнята'],
  ['Elle roule sur la chaussée derrière le camion, reliée à lui par un câble','Она едет по дороге за грузовиком на буксировочном тросе'],
  ['Elle est posée sur une remorque séparée du camion','Она стоит на отдельном прицепе за грузовиком']
],0,'Les deux essieux visibles de la voiture sont au-dessus de la chaussée, à la hauteur du même plateau solidaire du camion. Aucun essieu de la voiture ne roule au sol.','Обе видимые оси машины находятся над дорогой, на одной платформе эвакуатора. Ни одна ось машины не катится по дороге.'),
q(4,'pressurepoint','Avant d’utiliser cette borne, quel moyen de paiement est indiqué sur le bandeau rouge ?','Какой способ оплаты указан на красной панели этого устройства?',[
  ['Le paiement par carte bancaire','Оплата банковской картой'],
  ['L’insertion d’une pièce','Оплата монетой'],
  ['Le passage d’un badge de télépéage','Оплата транспондером'],
  ['Le scan d’un ticket de caisse','Сканирование кассового чека']
],1,'On lit « Introduisez une pièce » juste au-dessus de la fente. Le cadran rond sert à visualiser la pression et n’est pas un élément du paiement.','Над щелью написано «Вставьте монету». Круглая шкала показывает давление и не относится к оплате.'),
q(4,'ticket','En revenant à l’aéroport, je vérifie le secteur inscrit sur mon ticket pour retrouver mon véhicule. Quel secteur figure sur cet extrait ?','Вернувшись в аэропорт, я проверяю по талону, в каком секторе оставил машину. Какой сектор указан на фрагменте?',[
  ['P1','P1'],
  ['P3','P3'],
  ['P2','P2'],
  ['P4','P4']
],2,'La ligne sous « Aéroport Toulouse » se termine par « P2 ». C’est le secteur mentionné sur ce ticket ; ce n’est pas une indication de durée de stationnement.','Строка под надписью «Aéroport Toulouse» заканчивается кодом «P2». Это сектор парковки, а не указание продолжительности стоянки.'),
q(4,'receipt','Je vérifie le justificatif ancien de péage. Quel est le montant total toutes taxes comprises imprimé sur l’extrait ?','Я проверяю старую квитанцию за проезд. Какая итоговая сумма с учётом всех налогов напечатана на фрагменте?',[
  ['23,91 €','23,91 €'],
  ['4,69 €','4,69 €'],
  ['19,60 €','19,60 €'],
  ['28,60 €','28,60 €']
],3,'Le montant de 28,60 € est aligné avec « Prix TTC ». Le prix hors taxes et la TVA figurent sur des lignes différentes. Ce reçu ancien ne donne pas un tarif actuel.','Сумма 28,60 € указана напротив «Prix TTC» («цена с налогами»). Цена без налога и НДС стоят в отдельных строках. Это старая квитанция, а не действующий тариф.'),
q(4,'fluxstop','Sur cette aire attenante au péage, pourquoi le panonceau permet-il exceptionnellement de s’arrêter à l’endroit signalé ?','На этой площадке у пункта оплаты в каком случае нижняя табличка разрешает остановиться в обозначенном месте?',[
  ['Pour effectuer le paiement manuel du péage','Чтобы вручную оплатить проезд'],
  ['Pour patienter en attendant un autre véhicule','Чтобы дождаться другой машины'],
  ['Pour vérifier simplement que son badge fonctionne','Чтобы просто проверить работу транспондера'],
  ['Pour déposer un passager, quel que soit le motif','Чтобы высадить пассажира независимо от цели']
],0,'Le panonceau porte « SAUF PAIEMENT MANUEL » sous la croix rouge d’interdiction d’arrêt et de stationnement. L’exception ne s’étend pas à l’attente ou à la dépose.','Под красным крестом, запрещающим остановку и стоянку, написано «кроме оплаты вручную». Исключение не распространяется на ожидание или высадку.'),
q(4,'motorwayportal','En entrant sur cette autoroute, quelle indication donnent ensemble les deux panneaux bleus placés à droite ?','При въезде на эту автомагистраль что в совокупности сообщают два синих знака справа?',[
  ['Retirer un ticket à cet endroit et payer immédiatement','Получить талон в этом месте и сразу оплатить проезд'],
  ['Entrer sans prendre de ticket ; un péage est annoncé à 8 km','Въехать без талона; пункт оплаты обозначен через 8 км'],
  ['Entrer sans payer puisque l’autoroute est gratuite','Въехать без оплаты, потому что автомагистраль бесплатная'],
  ['Rebrousser chemin ; cette entrée est réservée au télépéage','Развернуться: въезд только для машин с транспондером']
],1,'Les panneaux indiquent « entrée sans ticket » puis « péage à 8 km ». L’absence de ticket à l’entrée ne veut pas dire que le trajet est gratuit.','На знаках написано «въезд без талона» и «пункт оплаты через 8 км». Отсутствие въездного талона не означает бесплатный проезд.'),
q(4,'phonepoint','Je veux me diriger vers le service représenté par le combiné. De quel côté le panonceau le situe-t-il ?','Я хочу пройти к службе, обозначенной телефонной трубкой. В какую сторону указывает дополнительная табличка?',[
  ['À droite','Направо'],
  ['Tout droit','Прямо'],
  ['À gauche','Налево'],
  ['La direction n’est pas donnée','Направление не указано']
],2,'Le combiné désigne un poste d’appel d’urgence. La flèche sous le panneau pointe vers la gauche.','Телефонная трубка обозначает пункт экстренной связи. Стрелка под знаком указывает налево.'),
q(4,'bootclamp','Je retrouve mon véhicule et j’observe le dispositif jaune. Puis-je déplacer le véhicule dans l’état montré ?','Я вернулся к машине и заметил жёлтое устройство. Можно ли передвинуть машину в таком состоянии?',[
  ['Oui, en roulant lentement jusqu’à la fin du marquage','Да, если медленно доехать до конца разметки'],
  ['Oui, en braquant les roues dans l’autre sens','Да, если повернуть колёса в другую сторону'],
  ['Oui, le dispositif jaune est un simple marquage peint','Да, жёлтый элемент — это лишь дорожная разметка'],
  ['Non, la roue est immobilisée par un sabot ; je contacte le service indiqué','Нет, колесо заблокировано; нужно связаться с указанной службой']
],3,'Le dispositif jaune entoure la roue et prend appui au sol : c’est un sabot d’immobilisation. Je ne tente pas de déplacer le véhicule avec ce dispositif.','Жёлтое устройство охватывает колесо и упирается в покрытие: это блокиратор колеса. Не пытаюсь передвигать машину с установленным блокиратором.'),
];
