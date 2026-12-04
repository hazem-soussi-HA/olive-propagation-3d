import { L } from '../reference.js';

export default {
  id: 'almond',
  name: L('اللوز', 'Amandier', 'Almond'),
  latin: 'Prunus dulcis',
  tagline: L(
    'أول شجرة تزهر في السنة، ومحصولها يبدأ مبكرًا مع العناية المناسبة.',
    'Le premier arbre à fleurir de l’année, avec une mise à fruit rapide.',
    'The first tree to bloom each year, with early returns when well managed.'
  ),
  image: 'assets/img/nursery-trees.jpg',
  thumb: 'assets/img/young-sapling.jpg',
  accent: '#b98b63',
  uses: ['nut'],
  climates: { humid: 70, subhumid: 95, semiarid: 90, arid: 60 },
  soils: { clay: 60, sandy: 75, loam: 95, calcareous: 85 },
  idealRain: 450,
  waterBase: 70,
  matureYears: 5,
  firstHarvest: 3,
  matureHeight: 7,
  spacing: 6,
  drought: 4,
  salinity: 2,
  frost: 2,
  chill: 400,
  methods: ['graft', 'seed', 'nursery'],
  defaultMethod: 'nursery',
  methodNote: L(
    'التطعيم على أصل متوافق هو الأفضل. البذور تُستخدم للأصول والتجارب وليست لصنف مطابق.',
    'Le greffage sur porte-greffe compatible est préférable. Le semis sert aux porte-greffes et essais.',
    'Grafting onto a compatible rootstock is best. Seed is for rootstocks and trials.'
  ),
  traits: [
    L('إزهار مبكر', 'Floraison précoce', 'Early bloom'),
    L('مكسرات عالية القيمة', 'Amande à haute valeur', 'High-value nut'),
    L('يحتاج ساعات برودة', 'Besoin de froid hivernal', 'Needs winter chill')
  ],
  varieties: [
    {
      id: 'mazetto',
      name: L('مازيتو', 'Mazetto', 'Mazetto'),
      region: 'north',
      use: 'nut',
      note: L(
        'صنف شمالي متأخر الإزهار، يقلل مخاطر الصقيع ويعطي محصولًا منتظمًا.',
        'Variété du nord à floraison tardive, réduit le risque de gel et régularise la production.',
        'Northern late-blooming variety that reduces frost risk and stabilises yield.'
      )
    },
    {
      id: 'achak',
      name: L('عشاق', 'Achak', 'Achak'),
      region: 'south',
      use: 'nut',
      note: L(
        'صنف وسط وجنوبي مبكر، متحمل للجفاف، مناسب للمناطق الدافئة.',
        'Variété précoce du centre et du sud, tolérante à la sécheresse.',
        'Early central and southern variety, tolerant of drought and warm sites.'
      )
    },
    {
      id: 'fournat',
      name: L('فرناط', 'Fournat', 'Fournat'),
      region: 'north',
      use: 'nut',
      note: L(
        'صنف شمالي متأخر، نواة جيدة ولبّ ممتاز، يحتاج برودة كافية.',
        'Variété tardive du nord, bon noyau et amande excellente, exigeante en froid.',
        'Late northern variety with good kernel quality, needing adequate chill.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار الأصل والغرس', 'Choisir le porte-greffe et planter', 'Choosing the rootstock and planting'),
      desc: L(
        'اختر شتلة مطعمة على أصل متوافق مع تربتك، بساق سليمة وجذور نشطة. احفر حفرة واسعة، أضف السماد العضوي المتخمر، واغرس في نفس عمق المشتل تقريبًا.',
        'Choisissez un plant greffé sur un porte-greffe adapté à votre sol, avec un tronc sain et des racines actives. Crevez un large trou, ajoutez du compost mûr et plantez à la même profondeur qu’en pépinière.',
        'Choose a plant grafted onto a rootstock suited to your soil, with a healthy trunk and active roots. Dig a wide hole, add mature compost, and plant at the nursery depth.'
      ),
      tip: L(
        'الغرس في الخريف أو بداية الشتاء يسمح للجذور بالتثبيت قبل الإزهار الأول.',
        'Plantez en automne ou début d’hiver pour que les racines s’installent avant la première floraison.',
        'Plant in autumn or early winter so roots establish before the first bloom.'
      ),
      needs: [
        L('أصل متوافق', 'Porte-greffe compatible', 'Compatible rootstock'),
        L('تربة جيدة التصريف', 'Sol bien drainé', 'Well-drained soil'),
        L('دعامة', 'Tuteur', 'Stake')
      ]
    },
    {
      at: 0.12,
      name: L('التأسيس', 'L’installation', 'Establishment'),
      desc: L(
        'في السنة الأولى ينمو الجذر ببطء تحت الأرض بينما يثبت النبات فوقها. حافظ على رطوبة معتدلة، وأزل الأعشاب، ولا تسمّد بقوة.',
        'La première année, la racine s’installe lentement. Maintenez une humidité modérée, désherbez et évitez les fortes fertilisations.',
        'In year one the root establishes slowly. Keep moderate moisture, weed, and avoid heavy fertilisation.'
      ),
      tip: L(
        'اللوز حساس للماء الراكد؛ تأكد من تصريف الحفرة قبل الغرس.',
        'L’amandier craint l’eau stagnante ; vérifiez le drainage du trou avant de planter.',
        'Almond dislikes standing water; check hole drainage before planting.'
      ),
      needs: [
        L('ري معتدل', 'Arrosage modéré', 'Moderate watering'),
        L('تصريف جيد', 'Bon drainage', 'Good drainage'),
        L('حماية من الأعشاب', 'Maîtrise des adventices', 'Weed control')
      ]
    },
    {
      at: 0.3,
      name: L('النمو والتكوين', 'Croissance et formation', 'Growth and training'),
      desc: L(
        'كوّن هيكلًا على شكل كأس مفتوح: 3–4 أفرع رئيسية، وسط مفتوح للضوء. احذف الخلفات والأفرع المتقاطعة، واترك النمو الطولي يتوازن مع التاج.',
        'Formez une couronne en gobelet ouvert : 3–4 charpentières, centre dégagé. Supprimez rejets et branches croisées et équilibrez croissance et couronne.',
        'Train an open vase: 3–4 main branches with an open centre. Remove suckers and crossing branches and balance height with canopy.'
      ),
      tip: L(
        'لا تقص القمة بقوة؛ اللوز يثمر على دوابر قصيرة تحتاج ضوءًا لا خشبًا زائدًا.',
        'Ne rabattez pas sévèrement la flèche ; l’amandier fructifie sur des brindilles qui ont besoin de lumière.',
        'Do not cut the leader hard; almond bears on short spurs that need light, not excess wood.'
      ),
      needs: [
        L('تقليم تكويني', 'Taille de formation', 'Formative pruning'),
        L('سماد آزوتي معتدل', 'Azote modéré', 'Moderate nitrogen'),
        L('ري منتظم', 'Irrigation régulière', 'Regular irrigation')
      ]
    },
    {
      at: 0.5,
      name: L('الإزهار', 'La floraison', 'Flowering'),
      desc: L(
        'اللوز يزهر مبكرًا، أحيانًا قبل آخر صقيع. الأزهار البيضاء أو الوردية تحتاج طقسًا هادئًا ونحلًا للتلقيح. راقب توقعات الطقس في هذه الفترة.',
        'L’amandier fleurit tôt, parfois avant les dernières gelées. Les fleurs blanches ou roses ont besoin de temps calme et d’abeilles. Surveillez les prévisions.',
        'Almond blooms early, sometimes before the last frost. White or pink flowers need calm weather and bees. Watch the forecast closely.'
      ),
      tip: L(
        'تجنّب الري بالرشّ أثناء الإزهار، ووفّر مصدات رياح حول القطعة.',
        'Évitez l’aspersion pendant la floraison et prévoyez des brise-vent.',
        'Avoid overhead irrigation during bloom and provide windbreaks.'
      ),
      needs: [
        L('حماية من الصقيع', 'Protection contre le gel', 'Frost protection'),
        L('نحل للتلقيح', 'Abeilles pour la pollinisation', 'Bees for pollination'),
        L('طقس هادئ', 'Temps calme', 'Calm weather')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تنمو الثمار الخضراء وتتشقق القشرة الخارجية عند النضج. اجمع عندما تتفتح القشرة وتجفّ تدريجيًا، ثم جفّف اللوز في الظل وجرّد القشرة.',
        'Les fruits verts grossissent et la coque s’ouvre à maturité. Récoltez quand la coque s’ouvre, séchez à l’ombre et décortiquez.',
        'Green fruits swell and the hull splits at maturity. Harvest as the hull opens, dry in shade, and shell.'
      ),
      tip: L(
        'لا تترك اللوز مكدسًا رطبًا؛ العفن يفسد النواة بسرعة.',
        'Ne laissez pas les amandes en tas humides ; la moisissure abîme vite le noyau.',
        'Do not leave wet almonds in heaps; mould quickly damages the kernel.'
      ),
      needs: [
        L('شبكات قطف', 'Filets de récolte', 'Harvest nets'),
        L('مكان تجفيف مظلل', 'Séchage à l’ombre', 'Shaded drying area'),
        L('متابعة العفن', 'Suivi des moisissures', 'Mould monitoring')
      ]
    },
    {
      at: 0.88,
      name: L('شجرة ناضجة', 'Arbre adulte', 'Mature tree'),
      desc: L(
        'بعد 4–5 سنوات تدخل الشجرة الإنتاج الكامل. حافظ على توازن النمو والمحصول، وقلّم سنويًا، واعتمد على تحليل الأوراق والتربة لضبط التسميد.',
        'Après 4–5 ans, l’arbre produit pleinement. Équilibrez croissance et récolte, taillez chaque année et fertilisez selon les analyses.',
        'After 4–5 years the tree crops fully. Balance growth and yield, prune annually, and fertilise based on leaf and soil tests.'
      ),
      tip: L(
        'المعاومة شائعة في اللوز؛ التخفيف والتسميد المتوازن يقللان تقلبات المحصول.',
        'L’alternance est fréquente ; éclaircissage et fertilisation équilibrée réduisent les variations.',
        'Alternate bearing is common; thinning and balanced nutrition reduce swings.'
      ),
      needs: [
        L('تقليم سنوي', 'Taille annuelle', 'Annual pruning'),
        L('تحليل أوراق', 'Analyse foliaire', 'Leaf analysis'),
        L('حصاد وتجفيف جيد', 'Récolte et séchage soignés', 'Good harvest and drying')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'prune', text: L('قلّم اللوز في الأيام الجافة قبل الإزهار.', 'Taillez l’amandier par temps sec avant la floraison.', 'Prune almond on dry days before bloom.') },
        { cat: 'protect', text: L('جهّز حماية من الصقيع للبراعم والأزهار المبكرة.', 'Préparez une protection antigel pour bourgeons et fleurs précoces.', 'Prepare frost protection for early buds and flowers.') }
      ],
      tip: L(
        'طلاء الساق بالطين الأبيض يقلل تشقق اللحاء وتأثير الشمس الشتوية.',
        'Le badigeon blanc du tronc limite les crevasses et l’échauffement hivernal.',
        'Whitewashing the trunk reduces bark cracking and winter sun damage.'
      )
    },
    {
      tasks: [
        { cat: 'protect', text: L('راقب الصقيع أثناء الإزهار واستخدم الري الخفيف عند الخطر.', 'Surveillez le gel à la floraison et utilisez une aspersion légère en cas de risque.', 'Watch frost at bloom and use light sprinkling when risk is high.') },
        { cat: 'irrigate', text: L('اسقِ إذا كان الشتاء جافًا دون إغراق.', 'Irriguez si l’hiver est sec, sans excès.', 'Irrigate if winter is dry, without waterlogging.') }
      ],
      tip: L(
        'لا ترشّ المبيدات أثناء الإزهار؛ النحل ضروري للتلقيح.',
        'Ne pulvérisez pas d’insecticide pendant la floraison ; les abeilles sont indispensables.',
        'Do not spray insecticides during bloom; bees are essential for pollination.'
      )
    },
    {
      tasks: [
        { cat: 'fertilize', text: L('أضف سمادًا متوازنًا بعد الإزهار حسب تحليل التربة.', 'Apportez un engrais équilibré après floraison selon l’analyse.', 'Apply balanced fertiliser after bloom based on soil tests.') },
        { cat: 'pest', text: L('راقب المن على الأوراق الغضة.', 'Surveillez les pucerons sur les jeunes pousses.', 'Watch aphids on young shoots.') }
      ],
      tip: L(
        'الآزوت الزائد يزيد النمو الخضري ويقلل جودة النواة.',
        'L’excès d’azote favorise le bois au détriment de la qualité du noyau.',
        'Excess nitrogen boosts wood at the expense of kernel quality.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('ابدأ الري المنتظم أثناء نمو الثمار.', 'Commencez l’irrigation régulière pendant le grossissement.', 'Start regular irrigation during fruit swell.') },
        { cat: 'pest', text: L('افحص الثمار بحثًا عن العفن البني والثقوب.', 'Inspectez les fruits pour la pourriture brune et les piqûres.', 'Inspect fruit for brown rot and stings.') }
      ],
      tip: L(
        'الري بالتنقيط يحافظ على جفاف التاج ويقلل أمراض الثمار.',
        'Le goutte-à-goutte garde la couronne sèche et réduit les maladies des fruits.',
        'Drip keeps the canopy dry and reduces fruit disease.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الأصناف المبكرة عند تفتح القشرة.', 'Commencez la récolte des variétés précoces à l’ouverture de la coque.', 'Start picking early varieties as the hull opens.') },
        { cat: 'irrigate', text: L('حافظ على ريّ معتدل قبل الحصاد.', 'Maintenez une irrigation modérée avant récolte.', 'Keep moderate irrigation before harvest.') }
      ],
      tip: L(
        'اجمع على شبكة نظيفة وافصل القشور عن النوى في مكان جاف.',
        'Récoltez sur filet propre et séparez coques et noyaux au sec.',
        'Harvest onto clean nets and separate hulls from kernels in a dry place.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل الحصاد وجفّف اللوز في الظل.', 'Terminez la récolte et séchez les amandes à l’ombre.', 'Finish harvest and dry almonds in shade.') },
        { cat: 'soil', text: L('نظّف البقايا تحت الأشجار وافحص الرطوبة.', 'Nettoyez les résidus sous les arbres et vérifiez l’humidité.', 'Clean residues under trees and check moisture.') }
      ],
      tip: L(
        'التجفيف السريع والمتساوي يحفظ لون النواة وطعمها.',
        'Un séchage rapide et régulier préserve la couleur et le goût du noyau.',
        'Fast, even drying preserves kernel colour and flavour.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('اسقِ بعد الحصاد لدعم تكوين براعم السنة القادمة.', 'Irriguez après récolte pour soutenir les bourgeons de l’an prochain.', 'Irrigate after harvest to support next year’s buds.') },
        { cat: 'pest', text: L('راقب الأوراق بحثًا عن العناكب والأمراض.', 'Surveillez les acariens et maladies sur les feuilles.', 'Watch mites and disease on leaves.') }
      ],
      tip: L(
        'لا تهمل ما بعد الحصاد؛ البراعم تتشكل الآن.',
        'Ne négligez pas l’après-récolte ; les bourgeons se forment maintenant.',
        'Do not neglect post-harvest; buds are forming now.'
      )
    },
    {
      tasks: [
        { cat: 'soil', text: L('غطِّ التربة أو أضف مادة عضوية لتحسين بنيتها.', 'Paillez ou apportez de la matière organique pour améliorer le sol.', 'Mulch or add organic matter to improve soil structure.') },
        { cat: 'irrigate', text: L('قلّل الري تدريجيًا مع انخفاض الحرارة.', 'Réduisez l’irrigation progressivement avec la baisse des températures.', 'Reduce irrigation gradually as temperatures fall.') }
      ],
      tip: L(
        'افحص الملوحة في المناطق الساحلية؛ اللوز حساس نسبيًا لها.',
        'Vérifiez la salinité sur la côte ; l’amandier y est assez sensible.',
        'Check salinity on the coast; almond is fairly sensitive.'
      )
    },
    {
      tasks: [
        { cat: 'soil', text: L('خذ عينة تربة وحدّد احتياجات التسميد للعام القادم.', 'Prélevez un échantillon de sol pour planifier la fertilisation.', 'Take a soil sample to plan next year’s fertilisation.') },
        { cat: 'plant', text: L('اطلب الشتلات المطعمة واحجز الكمية.', 'Commandez les plants greffés et réservez la quantité.', 'Order grafted plants and reserve the quantity.') }
      ],
      tip: L(
        'اختر أصلًا متوافقًا مع تربتك وليس فقط مع الصنف.',
        'Choisissez un porte-greffe adapté à votre sol, pas seulement à la variété.',
        'Choose a rootstock suited to your soil, not just the variety.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس الشتلات في الخريف مع دعامة وحماية.', 'Plantez les jeunes plants en automne avec tuteur et protection.', 'Plant young trees in autumn with a stake and guard.') },
        { cat: 'fertilize', text: L('أضف compostًا متخمرًا حول الحفرة دون لمس الجذور.', 'Ajoutez du compost mûr autour du trou sans toucher aux racines.', 'Add mature compost around the hole without touching roots.') }
      ],
      tip: L(
        'لا تضع السماد الطازج مباشرة تحت الجذور؛ قد يحرقها.',
        'Ne placez pas de fumier frais sous les racines ; il peut les brûler.',
        'Do not put fresh manure directly under roots; it can burn them.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('ابدأ التقليم الشتوي بعد سقوط الأوراق.', 'Commencez la taille d’hiver après la chute des feuilles.', 'Start winter pruning after leaf fall.') },
        { cat: 'protect', text: L('احمِ الشتلات الصغيرة من الرياح الباردة.', 'Protégez les jeunes plants des vents froids.', 'Protect young trees from cold winds.') }
      ],
      tip: L(
        'التقليم في الطقس الجاف يقلل خطر الإصابة بالأمراض الفطرية.',
        'Taillez par temps sec pour réduire le risque fongique.',
        'Prune in dry weather to reduce fungal risk.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم واحذف الخشب الميت والمتقاطع.', 'Terminez la taille et retirez le bois mort et croisé.', 'Finish pruning and remove dead and crossing wood.') },
        { cat: 'protect', text: L('افحص الجذع بعد الصقيع وطلِه إن لزم.', 'Vérifiez le tronc après le gel et badigeonnez si besoin.', 'Check the trunk after frost and whitewash if needed.') }
      ],
      tip: L(
        'سجّل مواعيد الإزهار كل سنة؛ التغير المناخي يغيّر التوقيت.',
        'Notez les dates de floraison chaque année ; le climat évolue.',
        'Record bloom dates each year; the climate is shifting.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'اللوز يحتاج ماءً أكثر من الزيتون، خصوصًا من الإزهار إلى نمو الثمار. اسقِ بعمق واترك السطح يجف قليلًا. تجنّب الري بالرشّ أثناء الإزهار لتقليل أمراض الأزهار.',
      'L’amandier demande plus d’eau que l’olivier, surtout de la floraison au grossissement. Arrosez profondément et laissez la surface sécher. Évitez l’aspersion à la floraison.',
      'Almond needs more water than olive, especially from bloom to fruit swell. Water deeply and let the surface dry slightly. Avoid overhead irrigation at bloom.'
    ),
    fertilizing: L(
      'آزوت معتدل في الربيع، فوسفور وبوتاسيوم حسب التحليل، وزينك في التربة الكلسية. أضف compostًا سنويًا. الإفراط في الآزوت يزيد الخشب ويؤخر النضج.',
      'Azote modéré au printemps, phosphore et potassium selon l’analyse, zinc en sol calcaire. Compost annuel. L’excès d’azote retarde la maturité.',
      'Moderate spring nitrogen, phosphorus and potassium per soil test, and zinc on calcareous soil. Annual compost. Excess nitrogen delays maturity.'
    ),
    pruning: L(
      'كوّن كأسًا مفتوحًا واحذف الخلفات والأفرع المتقاطعة. قلّم سنويًا بعد سقوط الأوراق أو بعد الحصاد، وتجنّب القص الجائر الذي يزيد النمو الخضري.',
      'Formez un gobelet ouvert, supprimez rejets et branches croisées. Taillez chaque année après la chute des feuilles ou la récolte, sans coupe sévère.',
      'Train an open vase and remove suckers and crossing branches. Prune yearly after leaf fall or harvest, avoiding severe cuts.'
    ),
    soil: L(
      'تربة عميقة جيدة التصريف، pH 6.5–8.0. تجنّب الطين الثقيل والماء الراكد. في التربة الكلسية راقب نقص الحديد والزنك.',
      'Sol profond et bien drainé, pH 6,5–8,0. Évitez argile lourde et engorgement. En sol calcaire, surveillez fer et zinc.',
      'Deep, well-drained soil, pH 6.5–8.0. Avoid heavy clay and waterlogging. On calcareous soil watch iron and zinc.'
    ),
    pests: [
      {
        name: L('دودة اللوز', 'Guêpe de l’amande', 'Almond seed wasp'),
        signs: L('ثقب صغير في القشرة، نواة فارغة أو داكنة، وتساقط الثمار.', 'Petit trou dans la coque, noyau vide ou noir, chute des fruits.', 'Small hole in the hull, empty or dark kernel, and fruit drop.'),
        action: L('اجمع الثمار المصابة واحرقها، وراقب الطيران في الربيع، واعتمد على المكافحة المتكاملة.', 'Ramassez et brûlez les fruits atteints, suivez le vol printanier et pratiquez la lutte intégrée.', 'Collect and burn affected fruit, monitor spring flight, and use integrated control.')
      },
      {
        name: L('المن', 'Pucerons', 'Aphids'),
        signs: L('أوراق ملتوية، ندوة عسلية لزجة، ونمل يعتلي الأفرع.', 'Feuilles enroulées, miellat collant et fourmis sur les rameaux.', 'Curled leaves, sticky honeydew, and ants on shoots.'),
        action: L('رشّ الماء، شجّع الأعداء الطبيعية، واستخدم صابونًا زراعيًا عند الضرورة.', 'Lavez à l’eau, favorisez les auxiliaires et utilisez du savon horticole si nécessaire.', 'Wash with water, encourage natural enemies, and use horticultural soap if needed.')
      },
      {
        name: L('العفن البني', 'Pourriture brune', 'Brown rot'),
        signs: L('بقع بنية على الأزهار والثمار، تعفن سريع في الرطوبة.', 'Taches brunes sur fleurs et fruits, pourriture rapide par temps humide.', 'Brown spots on flowers and fruit, rapid rot in wet weather.'),
        action: L('تهوية التاج، إزالة الثمار المصابة، وتجنّب الري بالرشّ.', 'Aérez la couronne, retirez les fruits atteints et évitez l’aspersion.', 'Open the canopy, remove affected fruit, and avoid overhead irrigation.')
      }
    ]
  },
  scene: {
    type: 'almond',
    height: 4.6,
    trunkHeight: 1.35,
    trunkRadius: 0.15,
    branches: 3,
    spread: 0.92,
    leafCount: 820,
    leafSize: 0.19,
    leafColor: '#5f7a44',
    leafColor2: '#7f945c',
    fruitCount: 140,
    fruitColor: '#8aa15f',
    fruitColor2: '#6c8446',
    fruitSize: 0.095,
    fruitShape: 'almond',
    flower: '#f6e7ea',
    flowerCount: 160,
    ground: '#8c8658',
    backdropTint: '#ece3d0'
  }
};
