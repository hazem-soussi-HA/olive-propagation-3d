import { L } from '../reference.js';

export default {
  id: 'fig',
  name: L('التين', 'Figuier', 'Fig'),
  latin: 'Ficus carica',
  tagline: L(
    'شجرة البساتين المتواضعة، سريعة النمو وسخية في موسمها.',
    'L’arbre des jardins, à croissance rapide et généreux en saison.',
    'The garden tree: fast-growing and generous in season.'
  ),
  image: 'assets/img/nursery-rows.jpg',
  thumb: 'assets/img/young-sapling.jpg',
  accent: '#7c6a4f',
  uses: ['fruit', 'dry'],
  climates: { humid: 90, subhumid: 100, semiarid: 95, arid: 80 },
  soils: { clay: 75, sandy: 80, loam: 95, calcareous: 80 },
  idealRain: 400,
  waterBase: 55,
  matureYears: 4,
  firstHarvest: 2,
  matureHeight: 6,
  spacing: 5,
  drought: 4,
  salinity: 3,
  frost: 2,
  chill: 150,
  methods: ['cutting', 'sucker', 'nursery'],
  defaultMethod: 'cutting',
  methodNote: L(
    'العقل الخشبية هي الطريقة التقليدية والأكثر انتشارًا. الخلفات أسرع لكنها قد تحمل أمراضًا من الأم.',
    'Le bouturage est la méthode traditionnelle. Les rejets sont plus rapides mais peuvent transmettre des maladies.',
    'Cuttings are the traditional method. Suckers are faster but may carry mother-tree disease.'
  ),
  traits: [
    L('سريع النمو', 'Croissance rapide', 'Fast growing'),
    L('محصول مزدوج', 'Deux récoltes', 'Two crops'),
    L('مناسب للبساتين الصغيرة', 'Idéal petits jardins', 'Suits small gardens')
  ],
  varieties: [
    {
      id: 'bouhouli',
      name: L('بوحولي', 'Bouhouli', 'Bouhouli'),
      region: 'north',
      use: 'fruit',
      note: L(
        'صنف مبكر في الشمال والوسط، ثمرة خضراء كبيرة حلوة للأكل الطازج.',
        'Variété précoce du nord et du centre, gros fruit vert sucré pour le frais.',
        'Early northern and central variety with large, sweet green fruit for fresh eating.'
      )
    },
    {
      id: 'zidi',
      name: L('الزيدي', 'Zidi', 'Zidi'),
      region: 'center',
      use: 'dry',
      note: L(
        'صنف وسط وجنوبي، ثمار صغيرة حلوة ممتازة للتجفيف والتخزين.',
        'Variété du centre et du sud, petits fruits sucrés excellents pour le séchage.',
        'Central and southern variety with small sweet fruit, excellent for drying.'
      )
    },
    {
      id: 'bither-abiadh',
      name: L('بثر أبيض', 'Bither Abiadh', 'Bither Abiadh'),
      region: 'north',
      use: 'fruit',
      note: L(
        'صنف شمالي بقشرة فاتحة ولبّ عسلي، حساس للرطوبة الزائدة.',
        'Variété du nord à peau claire et chair mielleuse, sensible à l’excès d’humidité.',
        'Northern variety with pale skin and honeyed flesh, sensitive to excess humidity.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار العقل والغرس', 'Choisir les boutures et planter', 'Choosing cuttings and planting'),
      desc: L(
        'اختر عقلًا من خشب عمره سنة، بطول 20–25 سم، بسماكة إصبع وبراعم سليمة. اغرسها في تربة خفيفة جيدة التصريف، واترك برعمين فوق سطح التربة.',
        'Choisissez des boutures d’un an, de 20–25 cm, avec des bourgeons sains. Plantez-les dans un substrat léger et drainé en laissant deux bourgeons hors du sol.',
        'Choose one-year cuttings, 20–25 cm long, with healthy buds. Plant in a light, well-drained medium with two buds above the soil.'
      ),
      tip: L(
        'العقل تُغرس في أواخر الشتاء قبل بداية النمو. اسقِ دون إغراق حتى ظهور الأوراق.',
        'Plantez les boutures en fin d’hiver avant le départ. Arrosez sans excès jusqu’aux premières feuilles.',
        'Plant cuttings in late winter before growth starts. Water without excess until leaves appear.'
      ),
      needs: [
        L('عقل سليمة', 'Boutures saines', 'Healthy cuttings'),
        L('تربة خفيفة', 'Substrat léger', 'Light medium'),
        L('ري خفيف', 'Arrosage léger', 'Light watering')
      ]
    },
    {
      at: 0.12,
      name: L('التجذير والتأسيس', 'Enracinement et installation', 'Rooting and establishment'),
      desc: L(
        'تظهر الأوراق قبل أن يكتمل الجذر. حافظ على رطوبة معتدلة وظلّ خفيف في الأسابيع الأولى، ثم اكشف النبات تدريجيًا.',
        'Les feuilles apparaissent avant que les racines soient complètes. Maintenez une humidité modérée et un léger ombrage, puis découvrez progressivement.',
        'Leaves appear before roots are complete. Keep moderate moisture and light shade, then expose the plant gradually.'
      ),
      tip: L(
        'التين حساس للماء الراكد في مرحلة التجذير؛ التصريف أهم من كثرة الماء.',
        'Le figuier craint l’eau stagnante au bouturage ; le drainage prime sur la quantité d’eau.',
        'Fig hates standing water while rooting; drainage matters more than water volume.'
      ),
      needs: [
        L('تصريف جيد', 'Bon drainage', 'Good drainage'),
        L('ظل خفيف', 'Ombrage léger', 'Light shade'),
        L('ري معتدل', 'Arrosage modéré', 'Moderate watering')
      ]
    },
    {
      at: 0.3,
      name: L('النمو والتشكيل', 'Croissance et formation', 'Growth and shaping'),
      desc: L(
        'ينمو التين بسرعة. اختر 3–4 أفرع رئيسية وكوّن تاجًا مفتوحًا. احذف الخلفات باستمرار، واترك مساحة للضوء داخل الشجرة.',
        'Le figuier pousse vite. Gardez 3–4 charpentières et formez une couronne ouverte. Supprimez les rejets et laissez entrer la lumière.',
        'Fig grows fast. Keep 3–4 main branches and form an open canopy. Remove suckers and let light into the tree.'
      ),
      tip: L(
        'لا تقص في الصيف بكثرة؛ عصارة التين تسبب تهيّج الجلد وتُضعف الشجرة.',
        'Évitez les grosses coupes en été ; le latex irrite la peau et affaiblit l’arbre.',
        'Avoid heavy summer cuts; fig latex irritates skin and weakens the tree.'
      ),
      needs: [
        L('تقليم تكويني', 'Taille de formation', 'Formative pruning'),
        L('إزالة الخلفات', 'Suppression des rejets', 'Sucker removal'),
        L('سماد عضوي', 'Compost', 'Compost')
      ]
    },
    {
      at: 0.5,
      name: L('أول ثمار', 'Premiers fruits', 'First fruits'),
      desc: L(
        'تظهر الثمار الصغيرة في آباط الأوراق. التين لا يُرى زهره؛ التلقيح يتم داخليًا بواسطة زنبور التين في بعض الأصناف. اسقِ بانتظام أثناء نمو الثمار.',
        'Les petits fruits apparaissent à l’aisselle des feuilles. La floraison est interne ; certaines variétés dépendent du blastophage. Irriguez régulièrement pendant le grossissement.',
        'Small fruits appear in leaf axils. Fig flowers are hidden inside; some varieties depend on the fig wasp. Irrigate steadily during fruit swell.'
      ),
      tip: L(
        'التغير المفاجئ في الري يشق الثمار؛ حافظ على انتظام الرطوبة.',
        'Un changement brusque d’arrosage fait éclater les fruits ; gardez une humidité régulière.',
        'Sudden watering changes split the fruit; keep moisture steady.'
      ),
      needs: [
        L('ري منتظم', 'Irrigation régulière', 'Steady irrigation'),
        L('مهاد', 'Paillage', 'Mulch'),
        L('مراقبة ذبابة التين', 'Suivi de la mouche du figuier', 'Fig fly monitoring')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تنضج الثمار على دفعات. اجمع عندما تلين وتتدلى العنق قليلًا. الأصناف المبكرة تعطي محصولًا صيفيًا، وبعضها محصولًا خريفيًا أيضًا.',
        'Les fruits mûrissent par vagues. Récoltez quand ils mollissent et que le pédoncule s’incline. Les variétés précoces donnent une récolte d’été, parfois une d’automne.',
        'Fruits ripen in waves. Pick when soft and the neck bends slightly. Early varieties crop in summer, sometimes again in autumn.'
      ),
      tip: L(
        'اقطف في الصباح الباكر، وضع الثمار في طبقة واحدة لتجنب العصر.',
        'Cueillez tôt le matin et disposez les fruits en une seule couche.',
        'Pick early in the morning and keep fruit in a single layer to avoid crushing.'
      ),
      needs: [
        L('قطف يومي', 'Cueillette quotidienne', 'Daily picking'),
        L('سلال مسطحة', 'Paniers plats', 'Shallow baskets'),
        L('تبريد أو تجفيف سريع', 'Froid ou séchage rapide', 'Cooling or quick drying')
      ]
    },
    {
      at: 0.88,
      name: L('شجرة ناضجة', 'Arbre adulte', 'Mature tree'),
      desc: L(
        'شجرة التين الناضجة قوية وسريعة التجديد. قلّم سنويًا، وحدّد عدد الأفرع، واحتفظ بطبقة مهاد. عمرها الإنتاجي طويل إذا حُميت من الماء الراكد.',
        'Le figuier adulte est vigoureux et régénère vite. Taillez chaque année, limitez les branches et maintenez un paillage. Sa vie productive est longue si l’eau stagnante est évitée.',
        'A mature fig is vigorous and regenerates quickly. Prune yearly, limit branches, and maintain mulch. It stays productive for years if waterlogging is avoided.'
      ),
      tip: L(
        'جدّد الأفرع القديمة تدريجيًا على 3 سنوات بدل قطع الشجرة دفعة واحدة.',
        'Renouvelez les vieilles branches sur 3 ans plutôt que de rabattre l’arbre d’un coup.',
        'Renew old branches over 3 years instead of cutting the tree back all at once.'
      ),
      needs: [
        L('تقليم تجديدي', 'Taille de renouvellement', 'Renewal pruning'),
        L('مهاد سنوي', 'Paillage annuel', 'Annual mulch'),
        L('حصاد وتجفيف', 'Récolte et séchage', 'Harvest and drying')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'prune', text: L('قلّم التين في نهاية السكون وافتح وسط التاج.', 'Taillez le figuier en fin de repos et ouvrez le centre.', 'Prune fig at the end of dormancy and open the centre.') },
        { cat: 'soil', text: L('حضّر عقلًا سليمة من أفرع عمرها سنة.', 'Préparez des boutures saines sur bois d’un an.', 'Prepare healthy cuttings from one-year wood.') }
      ],
      tip: L(
        'قلّم في يوم جاف واترك 3–4 أفرع رئيسية قوية.',
        'Taillez par temps sec et gardez 3–4 charpentières vigoureuses.',
        'Prune on a dry day and keep 3–4 strong main branches.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس العقل أو الشتلات قبل بداية النمو.', 'Plantez boutures ou plants avant le départ.', 'Plant cuttings or young trees before growth starts.') },
        { cat: 'fertilize', text: L('أضف compostًا متخمرًا حول الأشجار.', 'Apportez du compost mûr autour des arbres.', 'Apply mature compost around the trees.') }
      ],
      tip: L(
        'لا تضع السماد الطازج ملامسًا للجذور.',
        'Ne mettez pas de fumier frais au contact des racines.',
        'Do not place fresh manure against the roots.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('أكمل الغرس قبل ارتفاع الحرارة.', 'Terminez les plantations avant la chaleur.', 'Finish planting before the heat rises.') },
        { cat: 'irrigate', text: L('ابدأ الري المنتظم للشتلات الجديدة.', 'Commencez l’arrosage régulier des nouveaux plants.', 'Start regular watering for new plants.') }
      ],
      tip: L(
        'التين يتحمل الجفاف لكنه يعطي أكثر مع ري منتظم.',
        'Le figuier tolère la sécheresse mais donne plus avec une irrigation régulière.',
        'Fig tolerates drought but yields more with regular irrigation.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('احذف الخلفات والأفرع المتزاحمة.', 'Supprimez rejets et branches encombrées.', 'Remove suckers and crowded branches.') },
        { cat: 'pest', text: L('راقب المن والصدأ على الأوراق.', 'Surveillez pucerons et rouille sur les feuilles.', 'Watch aphids and rust on leaves.') }
      ],
      tip: L(
        'تهوية التاج تقلل الصدأ والأمراض الفطرية.',
        'Une couronne aérée réduit la rouille et les maladies fongiques.',
        'An open canopy reduces rust and fungal disease.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم أثناء نمو الثمار.', 'Maintenez une irrigation régulière pendant le grossissement.', 'Keep irrigation steady during fruit swell.') },
        { cat: 'soil', text: L('غطِّ التربة بالمهاد لتقليل التبخر.', 'Paillez pour réduire l’évaporation.', 'Mulch to reduce evaporation.') }
      ],
      tip: L(
        'الرطوبة المنتظمة تمنع تشقق الثمار.',
        'Une humidité régulière évite l’éclatement des fruits.',
        'Steady moisture prevents fruit splitting.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الأصناف المبكرة يوميًا.', 'Commencez la cueillette quotidienne des variétés précoces.', 'Start daily picking of early varieties.') },
        { cat: 'pest', text: L('علّق مصائد ذبابة التين وراقب الثمار.', 'Posez des pièges à mouche du figuier et inspectez les fruits.', 'Hang fig fly traps and inspect fruit.') }
      ],
      tip: L(
        'لا تترك الثمار الناضجة على الشجرة؛ تجذب الذباب وتفسد.',
        'Ne laissez pas les fruits mûrs sur l’arbre ; ils attirent les mouches.',
        'Do not leave ripe fruit on the tree; it attracts flies and spoils.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('واصل القطف وجفّف الفائض في الظل.', 'Continuez la cueillette et séchez le surplus à l’ombre.', 'Continue picking and dry the surplus in shade.') },
        { cat: 'irrigate', text: L('اسقِ بعد الحصاد لدعم النمو الجديد.', 'Irriguez après récolte pour soutenir la nouvelle croissance.', 'Irrigate after harvest to support new growth.') }
      ],
      tip: L(
        'التجفيف على شبكة نظيفة يحفظ اللون والطعم.',
        'Un séchage sur claie propre préserve couleur et goût.',
        'Drying on a clean rack preserves colour and flavour.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('اقطف المحصول الخريفي عند النضج.', 'Récoltez la production d’automne à maturité.', 'Pick the autumn crop at maturity.') },
        { cat: 'prune', text: L('احذف الأفرع الميتة بعد الحصاد.', 'Retirez le bois mort après récolte.', 'Remove dead wood after harvest.') }
      ],
      tip: L(
        'لا تقص الأفرع السميكة في الحرارة العالية.',
        'Ne coupez pas les grosses branches par forte chaleur.',
        'Do not cut thick branches in high heat.'
      )
    },
    {
      tasks: [
        { cat: 'soil', text: L('أضف مادة عضوية وحسّن تصريف التربة.', 'Apportez de la matière organique et améliorez le drainage.', 'Add organic matter and improve drainage.') },
        { cat: 'plant', text: L('حضّر عقلًا جديدة للغرس في الشتاء.', 'Préparez de nouvelles boutures pour l’hiver.', 'Prepare new cuttings for winter planting.') }
      ],
      tip: L(
        'التين ينجح في تربة فقيرة لكنه يفضل تربة غنية جيدة التصريف.',
        'Le figuier pousse en sol pauvre mais préfère un sol riche et drainé.',
        'Fig grows in poor soil but prefers rich, well-drained ground.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس الشتلات الجديدة في الخريف.', 'Plantez les nouveaux plants en automne.', 'Plant new trees in autumn.') },
        { cat: 'irrigate', text: L('اسقِ بعد الغرس وانتظم في الأسابيع الأولى.', 'Arrosez après plantation et régulièrement les premières semaines.', 'Water after planting and regularly for the first weeks.') }
      ],
      tip: L(
        'اختر مكانًا مشمسًا محميًا من الرياح الباردة.',
        'Choisissez un emplacement ensoleillé et abrité des vents froids.',
        'Choose a sunny spot sheltered from cold winds.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('ابدأ التقليم الشتوي بعد سقوط الأوراق.', 'Commencez la taille d’hiver après la chute des feuilles.', 'Start winter pruning after leaf fall.') },
        { cat: 'protect', text: L('احمِ الشتلات الصغيرة من الصقيع.', 'Protégez les jeunes plants du gel.', 'Protect young trees from frost.') }
      ],
      tip: L(
        'لا تقلّم أثناء الصقيع؛ الجروح تتشقق.',
        'Ne taillez pas pendant le gel ; les plaies se fissurent.',
        'Do not prune during frost; wounds crack.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم واحذف الخشب الميت.', 'Terminez la taille et retirez le bois mort.', 'Finish pruning and remove dead wood.') },
        { cat: 'soil', text: L('نظّف حول الأشجار وأضف الرماد أو الكمبوست باعتدال.', 'Nettoyez autour des arbres et ajoutez cendre ou compost avec modération.', 'Clean around trees and add ash or compost in moderation.') }
      ],
      tip: L(
        'سجّل مواعيد نضج كل صنف لتنظيم القطف والتجفيف.',
        'Notez la maturité de chaque variété pour organiser cueillette et séchage.',
        'Record each variety’s ripening date to plan picking and drying.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'التين يتحمل الجفاف لكن جودة الثمار تحتاج رطوبة منتظمة. اسقِ بعمق أسبوعيًا في الصيف، وقلّل في الشتاء. تجنّب الماء الراكد حول الجذور.',
      'Le figuier tolère la sécheresse mais la qualité exige une humidité régulière. Arrosez profondément chaque semaine en été, moins en hiver. Évitez l’eau stagnante.',
      'Fig tolerates drought but fruit quality needs steady moisture. Water deeply weekly in summer, less in winter. Avoid standing water around roots.'
    ),
    fertilizing: L(
      'compost سنوي، وآزوت معتدل في الربيع، وبوتاسيوم قبل نمو الثمار. لا تفرط في الآزوت لأنه يزيد الأوراق ويقلل الثمار.',
      'Compost annuel, azote modéré au printemps et potassium avant le grossissement. L’excès d’azote favorise les feuilles au détriment des fruits.',
      'Annual compost, moderate spring nitrogen, and potassium before fruit swell. Excess nitrogen favours leaves over fruit.'
    ),
    pruning: L(
      'قلّم في السكون، وافتح التاج، واحذف الخلفات. التين يثمر على خشب السنة، لذا القص الجائر يقلل المحصول. جدّد الأفرع القديمة تدريجيًا.',
      'Taillez au repos, ouvrez la couronne et supprimez les rejets. Le figuier fructifie sur le bois de l’année ; une taille sévère réduit la récolte.',
      'Prune at dormancy, open the canopy, and remove suckers. Fig bears on the current year’s wood; severe pruning cuts the crop.'
    ),
    soil: L(
      'تربة جيدة التصريف، pH 6.0–8.0. يتحمل الفقر لكنه يستجيب للمادة العضوية. تجنّب الطين الثقيل والماء الراكد.',
      'Sol bien drainé, pH 6,0–8,0. Tolère la pauvreté mais répond à la matière organique. Évitez argile lourde et engorgement.',
      'Well-drained soil, pH 6.0–8.0. Tolerates poor soil but responds to organic matter. Avoid heavy clay and waterlogging.'
    ),
    pests: [
      {
        name: L('ذبابة التين', 'Mouche du figuier', 'Fig fly'),
        signs: L('ثقوب صغيرة، تعفن داخلي، ويرقات في الثمار الناضجة.', 'Petits trous, pourriture interne et larves dans les fruits mûrs.', 'Small holes, internal rot, and larvae in ripe fruit.'),
        action: L('اجمع الثمار المصابة يوميًا، استخدم مصائد، ونظّف الأرض تحت الشجرة.', 'Ramassez les fruits atteints chaque jour, utilisez des pièges et nettoyez le sol.', 'Collect affected fruit daily, use traps, and clean the ground under the tree.')
      },
      {
        name: L('صدأ التين', 'Rouille du figuier', 'Fig rust'),
        signs: L('بقع صفراء على السطح العلوي ومسحوق برتقالي على السفلي.', 'Taches jaunes dessus et poudre orange dessous.', 'Yellow spots above and orange powder beneath the leaf.'),
        action: L('تهوية التاج، إزالة الأوراق المصابة، وتجنّب البلل المستمر على الأوراق.', 'Aérez la couronne, retirez les feuilles atteintes et évitez l’humidité foliaire prolongée.', 'Open the canopy, remove affected leaves, and avoid prolonged leaf wetness.')
      },
      {
        name: L('حفار الساق', 'Scolyte du figuier', 'Fig stem borer'),
        signs: L('ثقوب في الجذع، نشارة خشب، وأفرع تذبل فجأة.', 'Trous dans le tronc, sciure et branches qui flétrissent soudainement.', 'Holes in the trunk, sawdust, and branches wilting suddenly.'),
        action: L('قلّم الأفرع المصابة واحرقها، واحفظ الشجرة قوية بالري والتسميد المتوازن.', 'Taillez et brûlez les branches atteintes et gardez l’arbre vigoureux.', 'Prune and burn affected branches and keep the tree vigorous.')
      }
    ]
  },
  scene: {
    type: 'fig',
    height: 4.0,
    trunkHeight: 0.9,
    trunkRadius: 0.16,
    branches: 4,
    spread: 1.2,
    leafCount: 620,
    leafSize: 0.29,
    leafColor: '#4e6d3d',
    leafColor2: '#6d8a50',
    fruitCount: 120,
    fruitColor: '#6f5a6d',
    fruitColor2: '#8c7a58',
    fruitSize: 0.12,
    fruitShape: 'fig',
    flower: null,
    ground: '#8a8052',
    backdropTint: '#e9e3cf'
  }
};
