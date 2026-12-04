import { L } from '../reference.js';

export default {
  id: 'pomegranate',
  name: L('الرمان', 'Grenadier', 'Pomegranate'),
  latin: 'Punica granatum',
  tagline: L(
    'شجيرة كثيفة الأزهار والثمار، تتحمل الحرارة وتزين البستان.',
    'Un arbuste généreux en fleurs et en fruits, résistant à la chaleur.',
    'A generous shrub of flowers and fruit, tolerant of heat.'
  ),
  image: 'assets/img/nursery-trees.jpg',
  thumb: 'assets/img/nursery-rows.jpg',
  accent: '#a63f34',
  uses: ['fruit', 'juice'],
  climates: { humid: 70, subhumid: 85, semiarid: 100, arid: 85 },
  soils: { clay: 80, sandy: 70, loam: 95, calcareous: 85 },
  idealRain: 400,
  waterBase: 50,
  matureYears: 4,
  firstHarvest: 3,
  matureHeight: 4,
  spacing: 4,
  drought: 4,
  salinity: 3,
  frost: 2,
  chill: 150,
  methods: ['cutting', 'sucker', 'nursery'],
  defaultMethod: 'cutting',
  methodNote: L(
    'العقل أو الخلفات هي الطريقة المعتادة. اختر خشبًا عمره سنة من شجيرة سليمة عالية الإنتاج.',
    'Boutures ou rejets sont la méthode habituelle. Prenez du bois d’un an sur un arbuste sain et productif.',
    'Cuttings or suckers are usual. Take one-year wood from a healthy, productive shrub.'
  ),
  traits: [
    L('مقاوم للحرارة', 'Résistant à la chaleur', 'Heat tolerant'),
    L('ثمار غنية بمضادات الأكسدة', 'Riche en antioxydants', 'Rich in antioxidants'),
    L('مناسب للحدائق', 'Idéal pour les jardins', 'Good for gardens')
  ],
  varieties: [
    {
      id: 'gabsi',
      name: L('القابسي', 'Gabsi', 'Gabsi'),
      region: 'center',
      use: 'fruit',
      note: L(
        'صنف تونسي مشهور بحلاوة متوازنة وحبوب وردية، ممتاز للأكل والعصير.',
        'Variété tunisienne réputée pour sa douceur équilibrée et ses arilles roses.',
        'Famous Tunisian variety with balanced sweetness and pink arils, good for fresh juice.'
      )
    },
    {
      id: 'zehri',
      name: L('الزهري', 'Zehri', 'Zehri'),
      region: 'south',
      use: 'fruit',
      note: L(
        'صنف جنوبي أحمر قوي، يتحمل الحرارة والجفاف، مناسب للعصير.',
        'Variété rouge du sud, résistante à la chaleur et à la sécheresse, idéale en jus.',
        'Strong red southern variety, heat- and drought-tolerant, ideal for juice.'
      )
    },
    {
      id: 'tounsi',
      name: L('التونسي', 'Tounsi', 'Tounsi'),
      region: 'north',
      use: 'fruit',
      note: L(
        'صنف متوازن في الشمال والوسط، قشرة رقيقة وحبوب حلوة.',
        'Variété équilibrée du nord et du centre, peau fine et arilles sucrées.',
        'Balanced northern and central variety with thin skin and sweet arils.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار الخلفة والغرس', 'Choisir le rejet et planter', 'Choosing the sucker and planting'),
      desc: L(
        'اختر خلفة أو عقلة من شجيرة سليمة، بطول 25–30 سم، مع 3–4 براعم. اغرس في حفرة واسعة مع compost متخمر، واترك نقطة التطعيم — إن وجدت — فوق التربة.',
        'Choisissez un rejet ou une bouture de 25–30 cm avec 3–4 bourgeons, sur un arbuste sain. Plantez dans un large trou avec compost mûr.',
        'Choose a 25–30 cm sucker or cutting with 3–4 buds from a healthy shrub. Plant in a wide hole with mature compost.'
      ),
      tip: L(
        'الرمان ينجح في الخريف أو أواخر الشتاء. اسقِ فورًا وقلّم الساق إلى 30 سم لتشجيع التفرع.',
        'Plantez en automne ou fin d’hiver. Arrosez aussitôt et rabattez la tige à 30 cm pour stimuler la ramification.',
        'Plant in autumn or late winter. Water at once and cut the stem to 30 cm to encourage branching.'
      ),
      needs: [
        L('خلفة أو عقلة سليمة', 'Rejet ou bouture sain', 'Healthy sucker or cutting'),
        L('حفرة واسعة', 'Trou large', 'Wide hole'),
        L('compost متخمر', 'Compost mûr', 'Mature compost')
      ]
    },
    {
      at: 0.12,
      name: L('التأسيس', 'L’installation', 'Establishment'),
      desc: L(
        'تظهر الأفرع الجديدة من القاعدة. حافظ على رطوبة معتدلة، وأزل الأعشاب، واختر 3–5 أفرع قوية لبناء الشجيرة.',
        'De nouvelles pousses partent de la base. Gardez une humidité modérée, désherbez et gardez 3–5 pousses vigoureuses.',
        'New shoots emerge from the base. Keep moderate moisture, weed, and keep 3–5 strong shoots.'
      ),
      tip: L(
        'لا تترك كل الأفرع؛ 3–5 سواقٍ تكفي لتاج قوي ومفتوح.',
        'Ne gardez pas toutes les pousses ; 3–5 suffisent pour un arbuste fort et ouvert.',
        'Do not keep every shoot; 3–5 are enough for a strong, open shrub.'
      ),
      needs: [
        L('ري معتدل', 'Arrosage modéré', 'Moderate watering'),
        L('اختيار السواقي', 'Sélection des tiges', 'Shoot selection'),
        L('إزالة الأعشاب', 'Désherbage', 'Weed control')
      ]
    },
    {
      at: 0.3,
      name: L('النمو والتشكيل', 'Croissance et formation', 'Growth and shaping'),
      desc: L(
        'ينمو الرمان كشجيرة متعددة السواقي. احذف الخلفات الزائدة والأفرع المتزاحمة، واترك مركزًا مفتوحًا. التقليم المعتدل يحافظ على قوة الشجيرة.',
        'Le grenadier pousse en arbuste multi-tiges. Supprimez les rejets excédentaires et le bois encombré, en gardant un centre ouvert.',
        'Pomegranate grows as a multi-stemmed shrub. Remove excess suckers and crowded wood, keeping an open centre.'
      ),
      tip: L(
        'الرمان يثمر على أطراف الأفرع، فلا تقص كل الأطراف في نفس السنة.',
        'Le grenadier fructifie sur les extrémités ; ne coupez pas toutes les pousses la même année.',
        'Pomegranate bears at branch tips; do not cut every shoot in the same year.'
      ),
      needs: [
        L('تقليم خفيف', 'Taille légère', 'Light pruning'),
        L('سماد متوازن', 'Engrais équilibré', 'Balanced fertiliser'),
        L('ري منتظم', 'Irrigation régulière', 'Regular irrigation')
      ]
    },
    {
      at: 0.5,
      name: L('الإزهار', 'La floraison', 'Flowering'),
      desc: L(
        'تظهر أزهار برتقالية حمراء زاهية. الأزهار الأنثوية هي التي تعطي الثمار، وبعض الأزهار الذكرية تتساقط طبيعيًا. النحل يساعد في التلقيح.',
        'Des fleurs orange-rouge apparaissent. Les fleurs femelles donnent les fruits ; une chute de fleurs mâles est normale. Les abeilles aident à la pollinisation.',
        'Bright orange-red flowers appear. Female flowers set fruit; some male flowers drop naturally. Bees help pollination.'
      ),
      tip: L(
        'تجنّب الري بالرشّ أثناء الإزهار، ووفّر نحلًا ومصدات رياح.',
        'Évitez l’aspersion à la floraison et favorisez abeilles et brise-vent.',
        'Avoid overhead irrigation at bloom and provide bees and windbreaks.'
      ),
      needs: [
        L('نحل للتلقيح', 'Abeilles', 'Bees'),
        L('ري معتدل', 'Irrigation modérée', 'Moderate irrigation'),
        L('تهوية التاج', 'Couronne aérée', 'Open canopy')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تكبر الثمار وتتلون. اجمع عندما تصبح القشرة لامعة وصلبة قليلًا وصوتها أجوف عند الطرق. الثمار المتشققة تُستهلك فورًا ولا تُخزّن.',
        'Les fruits grossissent et se colorent. Récoltez quand la peau est brillante, ferme et sonne creux. Les fruits fendus se consomment aussitôt.',
        'Fruits swell and colour. Pick when the skin is glossy, firm, and sounds hollow. Split fruit should be used immediately.'
      ),
      tip: L(
        'اقطف بمقص واترك جزءًا من العنق؛ لا تسقط الثمار على الأرض.',
        'Coupez au sécateur en laissant un peu de pédoncule ; ne laissez pas tomber les fruits.',
        'Cut with pruners and leave a little stem; do not let fruit fall to the ground.'
      ),
      needs: [
        L('مقص تقليم', 'Sécateur', 'Pruning shears'),
        L('صناديق نظيفة', 'Caisses propres', 'Clean crates'),
        L('تخزين بارد', 'Stockage frais', 'Cool storage')
      ]
    },
    {
      at: 0.88,
      name: L('شجيرة ناضجة', 'Arbuste adulte', 'Mature shrub'),
      desc: L(
        'بعد 3–4 سنوات تصل الشجيرة لإنتاجها الكامل. جدّد السواقي القديمة تدريجيًا، واحتفظ بـ 4–6 سواقٍ قوية، ووازن التسميد والري.',
        'Après 3–4 ans, l’arbuste produit pleinement. Renouvelez les vieilles tiges progressivement, gardez 4–6 tiges fortes et équilibrez eau et engrais.',
        'After 3–4 years the shrub crops fully. Renew old stems gradually, keep 4–6 strong stems, and balance water and fertiliser.'
      ),
      tip: L(
        'الرمان يعيش طويلًا إذا جُددت سواقيه؛ لا تترك الشجيرة تتخشب كلها.',
        'Le grenadier vit longtemps si les tiges sont renouvelées ; évitez le vieillissement complet.',
        'Pomegranate lives long if stems are renewed; do not let the whole shrub become old wood.'
      ),
      needs: [
        L('تجديد السواقي', 'Renouvellement des tiges', 'Stem renewal'),
        L('تقليم سنوي', 'Taille annuelle', 'Annual pruning'),
        L('حصاد منتظم', 'Récolte régulière', 'Regular harvest')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'prune', text: L('قلّم الرمان واحذف السواقي الضعيفة والمتزاحمة.', 'Taillez le grenadier et retirez tiges faibles et encombrées.', 'Prune pomegranate and remove weak, crowded stems.') },
        { cat: 'protect', text: L('احمِ الشجيرات الصغيرة من الصقيع.', 'Protégez les jeunes arbustes du gel.', 'Protect young shrubs from frost.') }
      ],
      tip: L(
        'اترك 4–6 سواقٍ قوية موزعة حول المركز.',
        'Gardez 4–6 tiges fortes réparties autour du centre.',
        'Keep 4–6 strong stems spaced around the centre.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم قبل بداية النمو.', 'Terminez la taille avant le départ.', 'Finish pruning before growth starts.') },
        { cat: 'fertilize', text: L('أضف compostًا وسمادًا متوازنًا.', 'Apportez compost et engrais équilibré.', 'Apply compost and balanced fertiliser.') }
      ],
      tip: L(
        'لا تفرط في الآزوت؛ الرمان يحتاج بوتاسيومًا أكثر لثمار حلوة.',
        'N’abusez pas de l’azote ; le grenadier a besoin de potassium pour des fruits sucrés.',
        'Do not overdo nitrogen; pomegranate needs more potassium for sweet fruit.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس الشتلات أو الخلفات الجديدة.', 'Plantez les nouveaux plants ou rejets.', 'Plant new trees or suckers.') },
        { cat: 'irrigate', text: L('ابدأ الري المنتظم بعد الغرس.', 'Commencez l’arrosage régulier après plantation.', 'Start regular watering after planting.') }
      ],
      tip: L(
        'الرمان يتحمل الحرارة لكنه يحتاج ماءً في سنة الغرس.',
        'Le grenadier tolère la chaleur mais a besoin d’eau l’année de plantation.',
        'Pomegranate tolerates heat but needs water in its planting year.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ معتدل أثناء الإزهار.', 'Maintenez une irrigation modérée à la floraison.', 'Keep moderate irrigation during bloom.') },
        { cat: 'pest', text: L('راقب المن على الأطراف الغضة.', 'Surveillez les pucerons sur les jeunes pousses.', 'Watch aphids on young shoots.') }
      ],
      tip: L(
        'الري المنتظم يقلل تساقط الأزهار وتشقق الثمار لاحقًا.',
        'Une irrigation régulière réduit la chute des fleurs et l’éclatement des fruits.',
        'Steady irrigation reduces flower drop and later fruit splitting.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('واصل الري بانتظام وغطِّ التربة.', 'Continuez l’irrigation régulière et paillez.', 'Keep irrigation regular and mulch.') },
        { cat: 'pest', text: L('افحص الثمار الصغيرة بحثًا عن ثقوب الحفار.', 'Inspectez les jeunes fruits pour les trous de la pyrale.', 'Inspect young fruit for borer holes.') }
      ],
      tip: L(
        'المهاد يقلل تشقق الثمار الناتج عن تقلب الرطوبة.',
        'Le paillage réduit l’éclatement lié aux variations d’humidité.',
        'Mulch reduces splitting caused by moisture swings.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم في الصيف الحار.', 'Maintenez une irrigation régulière par forte chaleur.', 'Keep irrigation steady in the hot summer.') },
        { cat: 'protect', text: L('ظلّل الثمار المكشوفة أو اطلي الساق لتقليل لسعة الشمس.', 'Ombragez les fruits exposés ou badigeonnez le tronc.', 'Shade exposed fruit or whitewash the trunk to reduce sunburn.') }
      ],
      tip: L(
        'تجنّب الري الغزير بعد جفاف طويل؛ الثمار تتشقق.',
        'Évitez les gros arrosages après une longue sécheresse ; les fruits éclatent.',
        'Avoid heavy watering after a long dry spell; fruit splits.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الأصناف المبكرة عند اكتمال اللون.', 'Commencez la récolte des variétés précoces à pleine couleur.', 'Start picking early varieties at full colour.') },
        { cat: 'irrigate', text: L('قلّل الري قليلًا قبل الحصاد لتحسين الطعم.', 'Réduisez légèrement l’irrigation avant récolte pour le goût.', 'Reduce irrigation slightly before harvest for flavour.') }
      ],
      tip: L(
        'الثمرة الجاهزة صلبة ولامعة وصوتها أجوف عند الطرق الخفيف.',
        'Un fruit prêt est ferme, brillant et sonne creux.',
        'A ripe fruit is firm, glossy, and sounds hollow when tapped.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل الحصاد وافصل الثمار المتشققة للاستهلاك الفوري.', 'Terminez la récolte et mettez les fruits fendus de côté.', 'Finish harvest and set split fruit aside for immediate use.') },
        { cat: 'prune', text: L('احذف الأفرع الميتة والمكسورة بعد الحصاد.', 'Retirez le bois mort et cassé après récolte.', 'Remove dead and broken wood after harvest.') }
      ],
      tip: L(
        'خزّن الثمار في مكان بارد وجاف دون تكديس.',
        'Stockez les fruits au frais et au sec sans les empiler.',
        'Store fruit cool and dry without stacking.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('واصل قطف الأصناف المتأخرة.', 'Continuez la récolte des variétés tardives.', 'Continue picking late varieties.') },
        { cat: 'soil', text: L('أضف مادة عضوية وحسّن تصريف التربة.', 'Apportez de la matière organique et améliorez le drainage.', 'Add organic matter and improve drainage.') }
      ],
      tip: L(
        'لا تترك الثمار المتشققة على الأرض؛ تجذب الحشرات.',
        'Ne laissez pas les fruits fendus au sol ; ils attirent les insectes.',
        'Do not leave split fruit on the ground; it attracts insects.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس شتلات جديدة في الخريف.', 'Plantez de nouveaux arbustes en automne.', 'Plant new shrubs in autumn.') },
        { cat: 'irrigate', text: L('اسقِ بعد الغرس حتى تثبت الجذور.', 'Arrosez après plantation jusqu’à l’installation des racines.', 'Water after planting until roots establish.') }
      ],
      tip: L(
        'اختر مكانًا مشمسًا وجيد التصريف.',
        'Choisissez un emplacement ensoleillé et bien drainé.',
        'Choose a sunny, well-drained spot.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('ابدأ التقليم الشتوي واحذف السواقي الزائدة.', 'Commencez la taille d’hiver et retirez les tiges excédentaires.', 'Start winter pruning and remove excess stems.') },
        { cat: 'protect', text: L('احمِ الشجيرات الصغيرة من الصقيع والرياح.', 'Protégez les jeunes arbustes du gel et du vent.', 'Protect young shrubs from frost and wind.') }
      ],
      tip: L(
        'التقليم في الطقس الجاف يقلل أمراض الجروح.',
        'Taillez par temps sec pour limiter les maladies des plaies.',
        'Prune in dry weather to limit wound disease.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم ونظّف بقايا الأفرع.', 'Terminez la taille et nettoyez les débris.', 'Finish pruning and clean branch debris.') },
        { cat: 'soil', text: L('غطِّ التربة حول الشجيرات بالمهاد.', 'Paillez autour des arbustes.', 'Mulch around the shrubs.') }
      ],
      tip: L(
        'سجّل كمية المحصول وتاريخ القطف لضبط السنة القادمة.',
        'Notez rendement et date de récolte pour ajuster l’an prochain.',
        'Record yield and harvest date to adjust next year.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'الرمان يتحمل الحرارة لكن الثمار تحتاج رطوبة منتظمة. اسقِ بعمق كل 7–10 أيام في الصيف، وقلّل قبل الحصاد. تجنّب التذبذب الشديد الذي يشق الثمار.',
      'Le grenadier tolère la chaleur mais les fruits exigent une humidité régulière. Arrosez profondément tous les 7–10 jours en été, moins avant récolte. Évitez les variations brusques.',
      'Pomegranate tolerates heat but fruit needs steady moisture. Water deeply every 7–10 days in summer, less before harvest. Avoid sharp swings.'
    ),
    fertilizing: L(
      'compost سنوي في الشتاء، آزوت معتدل في الربيع، وبوتاسيوم قبل الإزهار. الرمان يستجيب جيدًا للمادة العضوية ولا يحتاج جرعات كبيرة.',
      'Compost annuel en hiver, azote modéré au printemps et potassium avant floraison. Le grenadier répond bien à la matière organique.',
      'Annual winter compost, moderate spring nitrogen, and potassium before bloom. Pomegranate responds well to organic matter.'
    ),
    pruning: L(
      'كوّن شجيرة بـ 4–6 سواقٍ قوية، واحذف الخلفات والأفرع الميتة. قلّم سنويًا في السكون، وجدّد السواقي القديمة على 3 سنوات.',
      'Formez un arbuste à 4–6 tiges fortes, supprimez rejets et bois mort. Taillez chaque hiver et renouvelez les vieilles tiges sur 3 ans.',
      'Form a shrub with 4–6 strong stems and remove suckers and dead wood. Prune yearly at dormancy and renew old stems over 3 years.'
    ),
    soil: L(
      'تربة جيدة التصريف، pH 6.5–8.0. يتحمل الكلس لكنه يستجيب للمادة العضوية. تجنّب الماء الراكد والرياح الجافة القوية.',
      'Sol bien drainé, pH 6,5–8,0. Tolère le calcaire mais répond à la matière organique. Évitez engorgement et vents secs.',
      'Well-drained soil, pH 6.5–8.0. Tolerates lime but responds to organic matter. Avoid waterlogging and strong dry winds.'
    ),
    pests: [
      {
        name: L('فراشة الرمان', 'Pyrale du grenadier', 'Pomegranate butterfly'),
        signs: L('ثقب في الثمرة، تعفن داخلي، وفضلات داكنة عند الفتحة.', 'Trou dans le fruit, pourriture interne et déjections sombres.', 'Hole in the fruit, internal rot, and dark frass at the opening.'),
        action: L('اغلق الثمار بشبك أو أكياس ورقية، واجمع المصاب واحرقه، وراقب الطيران.', 'Protégez les fruits avec filet ou sachets, ramassez et brûlez les fruits atteints.', 'Protect fruit with mesh or paper bags, collect and burn affected fruit, and monitor flight.')
      },
      {
        name: L('المن', 'Pucerons', 'Aphids'),
        signs: L('أوراق ملتوية، براعم ضعيفة، وندوة عسلية.', 'Feuilles enroulées, pousses faibles et miellat.', 'Curled leaves, weak shoots, and honeydew.'),
        action: L('رشّ الماء، شجّع أسد المن، واستخدم صابونًا زراعيًا عند الحاجة.', 'Lavez à l’eau, favorisez les coccinelles et utilisez du savon horticole.', 'Wash with water, encourage ladybirds, and use horticultural soap if needed.')
      },
      {
        name: L('عفن الثمار', 'Pourriture des fruits', 'Fruit rot'),
        signs: L('بقع بنية طرية، تعفن سريع في الرطوبة، ورائحة كريهة.', 'Taches brunes molles, pourriture rapide et odeur désagréable.', 'Soft brown spots, rapid rot in humidity, and bad smell.'),
        action: L('قلّل الرطوبة حول الثمار، أزل المصاب، واحصد في الوقت المناسب.', 'Réduisez l’humidité autour des fruits, retirez les atteints et récoltez à temps.', 'Reduce humidity around fruit, remove affected ones, and harvest on time.')
      }
    ]
  },
  scene: {
    type: 'pomegranate',
    height: 3.2,
    trunkHeight: 0.55,
    trunkRadius: 0.09,
    branches: 5,
    spread: 1.0,
    leafCount: 640,
    leafSize: 0.14,
    leafColor: '#5d7d43',
    leafColor2: '#7f9958',
    fruitCount: 95,
    fruitColor: '#b84a36',
    fruitColor2: '#8f2f25',
    fruitSize: 0.13,
    fruitShape: 'pomegranate',
    flower: '#d65a3a',
    flowerCount: 110,
    ground: '#8b8153',
    backdropTint: '#ecdcc4'
  }
};
