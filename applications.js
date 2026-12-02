// Fixed numerical exercises. Speeds, times, capacities and distances are data
// for the individual exercise, except where a legal minimum is named.
function addAppliedQuestions(add) {
  function numberQuestion(group, fr, ru, answer, choices, unitFr, unitRu, whyFr, whyRu) {
    const index = choices.indexOf(answer);
    if (new Set(choices).size !== choices.length || index < 0) throw Error(fr);
    const format = (n, unit) => String(n).replace('.', ',') + ' ' + unit;
    add(group, [fr, ru, 1 << index, whyFr, whyRu,
      choices.map(n => format(n, unitFr)), choices.map(n => format(n, unitRu))]);
  }
  for (const [speed, seconds] of [[36,1],[54,2],[72,1.5],[90,2],[108,1],[36,2.5]]) {
    const d = speed / 3.6 * seconds, t = String(seconds).replace('.', ',');
    numberQuestion(1, 'Je roule à '+speed+' km/h. Si je réagis en '+t+' s, combien de mètres est-ce que je parcours avant de commencer à freiner ?',
      'Я еду со скоростью '+speed+' км/ч. Сколько метров я проеду до начала торможения при времени реакции '+t+' с?',
      d,[d+10,d/2,d,d+5],'m','м',speed+' ÷ 3,6 × '+t+' = '+d+' m avant le début du freinage.',
      speed+' ÷ 3,6 × '+t+' = '+d+' м до начала торможения.');
  }
  for (const [reaction, braking] of [[12,18],[18,30],[25,42],[15,26],[28,58],[11,14]]) {
    const total = reaction + braking;
    numberQuestion(2,'Dans cet essai, la voiture parcourt '+reaction+' m pendant la réaction puis '+braking+' m en freinant. Quelle est la distance totale d’arrêt ?',
      'В этом испытании автомобиль проехал '+reaction+' м за время реакции и ещё '+braking+' м при торможении. Каков полный остановочный путь?',
      total,[braking,total,reaction,braking-reaction],'m','м','La distance d’arrêt additionne les deux phases : '+reaction+' + '+braking+' = '+total+' m.',
      'Остановочный путь включает оба этапа: '+reaction+' + '+braking+' = '+total+' м.');
  }
  for (const [tare, limit, load] of [[1420,1900,330],[1260,1700,290],[1580,2100,390],[1120,1600,350],[1800,2500,480]]) {
    const margin=limit-tare-load;
    numberQuestion(4,'La voiture avec ses occupants pèse '+tare+' kg avant les bagages. Son PTAC est de '+limit+' kg. Après ajout de '+load+' kg de bagages, quelle masse peut-on encore ajouter au regard du seul PTAC ?',
      'Машина с пассажирами без багажа весит '+tare+' кг. Разрешённая максимальная масса '+limit+' кг. Какой запас остаётся после загрузки '+load+' кг багажа, если учитывать только этот предел?',
      margin,[margin+load,margin+50,margin+100,margin],'kg','кг',limit+' − '+tare+' − '+load+' = '+margin+' kg de marge.',
      limit+' − '+tare+' − '+load+' = '+margin+' кг запаса.');
  }
  for (const [km, litres] of [[200,12],[300,15],[400,28],[250,20],[500,25]]) {
    const rate=litres*100/km;
    numberQuestion(9,'Après '+km+' km, je remets '+litres+' litres pour retrouver le même niveau de carburant. Quelle a été ma consommation moyenne ?',
      'После '+km+' км я долил '+litres+' л до прежнего уровня топлива. Каков средний расход?',
      rate,[rate+2,rate,rate/2,rate+4],'L/100 km','л/100 км',litres+' ÷ '+km+' × 100 = '+rate+' L/100 km.',
      litres+' ÷ '+km+' × 100 = '+rate+' л/100 км.');
  }
}
const measurementScenes = new Map();

function addMeasurementQuestions(add) {
  const structures = [
    ['portique A', 'portique B', 'портал A', 'портал B'],
    ['entrée A', 'entrée B', 'въезд A', 'въезд B'],
  ];
  for (const [height, a, b] of [[225,210,260],[205,230,190],[245,230,220],[195,220,235],[275,290,250],[235,215,260]]) {
    const [fa,fb,ra,rb]=structures[height % 3 === 0 ? 0 : 1];
    const fr='Mon véhicule chargé mesure '+height+' cm. Les deux passages indiquent respectivement '+a+' et '+b+' cm. Quel itinéraire respecte ces limites de hauteur ?';
    const ru='Высота загруженной машины '+height+' см. Для двух проездов указаны пределы '+a+' и '+b+' см. Какой маршрут подходит по высоте?';
    const routes=[a>height,b>height], key=routes[0]?(routes[1]?2:0):(routes[1]?1:3);
    const id=add(4,[fr,ru,1<<key,'Je compare séparément la hauteur chargée à chaque limite. Un passage trop bas exige un autre itinéraire.',
      'Я отдельно сравниваю высоту машины с каждым пределом. Если проезд слишком низкий, нужен другой маршрут.',
      [fa+' uniquement',fb+' uniquement','Les deux','Aucun des deux'],['Только '+ra,'Только '+rb,'Оба','Ни один']]);
    measurementScenes.set(id,{kind:'clearance',values:[height,a,b]});
  }
  for(const [lead,follow] of [[3,4],[4,7],[5,7],[7,8],[6,10],[2,5]]) {
    const delta=follow-lead;
    const id=add(0,['Sur la même voie, la voiture devant moi passe un repère à '+lead+' s, la mienne à '+follow+' s. L’intervalle atteint-il au moins deux secondes ?',
      'На одной полосе автомобиль впереди проходит ориентир на '+lead+'-й секунде, мой — на '+follow+'-й. Составляет ли интервал не менее двух секунд?',
      Number(delta>=2),'Le temps séparant les passages est de '+follow+' − '+lead+' = '+delta+' s. Je compare cet intervalle à deux secondes.',
      'Интервал между проездами равен '+follow+' − '+lead+' = '+delta+' с. Сравниваю его с двумя секундами.']);
    measurementScenes.set(id,{kind:'clock',values:[lead,follow]});
  }
}

function measurementScene(id) {
  const diagram=measurementScenes.get(id);
  if (!diagram) return '';
  const [a,b,c]=diagram.values;
  const drawing=diagram.kind==='clock'
    ? '<path d="M40 77H460" stroke="#284b63" stroke-width="4"/>'+[a,b].map((time,i)=>{
        const x=40+time*40;
        return '<circle cx="'+x+'" cy="77" r="8" fill="#14543d"/><text x="'+x+'" y="'+(i?115:50)+'">'+time+' s</text>';
      }).join('')
    : '<path d="M25 112V49H125V112M370 112V49H470V112" fill="none" stroke="#384851" stroke-width="8"/><rect x="198" y="61" width="94" height="44" rx="8" fill="#638e80"/><circle cx="216" cy="106" r="8"/><circle cx="275" cy="106" r="8"/><text x="75" y="30">A · '+b+' cm</text><text x="420" y="30">B · '+c+' cm</text><text x="245" y="45">'+a+' cm</text>';
  return '<svg aria-hidden="true" viewBox="0 0 500 135" style="width:100%;max-height:160px;background:#eff5f0;color:#173b29"><g font-family="system-ui" text-anchor="middle" fill="#173b29" font-size="21">'+drawing+'</g></svg>';
}

const roadPhotos = new Map();
function addPhotoQuestions(add) {
  const cases = [
    [0, 'rencontre', 'Quel usager le marquage au sol désigne-t-il explicitement comme prioritaire ?',
      'Кому надпись на проезжей части прямо указывает приоритет?', 1,
      'On lit « priorité piétons » au-dessus des silhouettes peintes.',
      'Над нарисованными силуэтами написано «priorité piétons» — приоритет у пешеходов.',
      ['Les piétons','Les livreurs','Les motos','Les riverains'],['Пешеходам','Курьерам','Мотоциклистам','Местным жителям']],
    [3, 'cyclistes', 'À vélo, quel obstacle visible devant moi peut me contraindre à quitter ma bande ?',
      'Какое видимое препятствие впереди может вынудить меня съехать с велополосы?', 2,
      'Le fourgon blanc occupe la bande. Avant de me déporter, je vérifie derrière moi et je peux attendre que le passage soit sûr.',
      'Белый фургон занял велополосу. Перед объездом я проверяю обстановку сзади и при необходимости жду.',
      ['Un arbre tombé','Un fourgon à l’arrêt','Une barrière fermée','Un conteneur'],['Упавшее дерево','Остановившийся фургон','Закрытый шлагбаум','Контейнер']],
    [7, 'recharge', 'Quel indice sur le panonceau inférieur explique la présence des bornes au premier plan ?',
      'Какой знак на нижней табличке объясняет назначение устройств на переднем плане?', 4,
      'Le pictogramme de voiture avec prise correspond à la recharge d’un véhicule électrique.',
      'Символ автомобиля с вилкой обозначает зарядку электромобиля.',
      ['Un fauteuil roulant','Une clé de réparation','Une voiture avec prise','Une pompe à carburant'],['Инвалидная коляска','Гаечный ключ','Машина с вилкой','Топливная колонка']],
    [3, 'voie-verte', 'Quels usagers sont représentés sur ce panneau de voie verte ?',
      'Какие участники движения изображены на этом знаке зелёной дорожки?', 9,
      'Le panneau montre une silhouette à pied et une autre sur un vélo.',
      'На знаке изображены пешеход и человек на велосипеде.',
      ['Un piéton','Un conducteur de tracteur','Un motocycliste','Un cycliste'],['Пешеход','Тракторист','Мотоциклист','Велосипедист']],
    [2, 'rail', 'Sur cette vue, quel élément traverse la chaussée et demande une vigilance particulière ?',
      'Что пересекает проезжую часть на фотографии и требует особой внимательности?', 2,
      'Les voies ferrées coupent la route. À l’approche du passage à niveau, je surveille sa signalisation.',
      'Дорогу пересекают железнодорожные пути. Перед переездом я слежу за его сигнализацией.',
      ['Une piste de ski','Une voie ferrée','Une piste d’aéroport','Un canal'],['Лыжная трасса','Железнодорожный путь','Взлётная полоса','Канал']]
  ];
  for (const [group, file, ...question] of cases) roadPhotos.set(add(group, question), file);
}
