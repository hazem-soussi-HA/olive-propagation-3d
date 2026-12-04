import { L } from '../reference.js';

export default {
  id: 'citrus',
  name: L('الحمضيات', 'Agrumes', 'Citrus'),
  latin: 'Citrus sinensis / C. limon',
  tagline: L(
    'البرتقال والليمون: عطر الأزهار وثمار غنية تحتاج ماءً وعناية.',
    'Orangers et citronniers : fleurs parfumées et fruits généreux, exigeants en eau.',
    'Oranges and lemons: fragrant flowers and generous fruit that need water and care.'
  ),
  image: 'assets/img/young-sapling.jpg',
  thumb: 'assets/img/nursery-rows.jpg',
  accent: '#d98a2b',
  uses: ['fruit', 'juice'],
  climates: { humid: 100, subhumid: 95, semiarid: 70, arid: 35 },
  soils: { clay: 60, sandy: 75, loam: 100, calcareous: 65 },
  idealRain: 700,
  waterBase: 100,
  matureYears: 5,
  firstHarvest: 3,
  matureHeight: 5,
  spacing: 5,
  drought: 2,
  salinity: 2,
  frost: 2,
  chill: 150,
  methods: ['graft', 'nursery'],
  defaultMethod: 'nursery',
  methodNote: L(
    'الشتلة المطعمة على أصل متوافق ضرورية. اختر أصلًا مناسبًا للتربة الكلسية أو المالحة إن لزم.',
    'Un plant greffé sur porte-greffe compatible est indispensable. Choisissez un porte-greffe adapté au calcaire ou au sel.',
    'A grafted plant on a compatible rootstock is essential. Choose a rootstock suited to lime or salinity.'
  ),
  traits: [
    L('عطر الأزهار', 'Fleurs parfumées', 'Fragrant flowers'),
    L('غني بفيتامين C', 'Riche en vitamine C', 'Rich in vitamin C'),
    L('يحتاج ريًا منتظمًا', 'Irrigation régulière', 'Needs steady irrigation')
  ],
  varieties: [
    {
      id: 'maltaise',
      name: L('المالطيزي', 'Maltaise', 'Maltaise'),
      region: 'capbon',
      use: 'fruit',
      note: L(
        'برتقال متأخر مشهور في الوطن القبلي، عصيري وعطري، يحتاج حرارة معتدلة.',
        'Orange tardive du Cap Bon, juteuse et parfumée, apprécie un climat doux.',
        'Late Cap Bon orange, juicy and aromatic, preferring a mild climate.'
      )
    },
    {
      id: 'thomson',
      name: L('طومسون نافيل', 'Thomson Navel', 'Thomson Navel'),
      region: 'capbon',
      use: 'fruit',
      note: L(
        'برتقال مبكر بلا بذور، سهل التقشير، ممتاز للأكل الطازج.',
        'Orange précoce sans pépins, facile à éplucher, excellente fraîche.',
        'Early seedless orange, easy to peel, excellent fresh.'
      )
    },
    {
      id: 'eureka',
      name: L('يوريكا', 'Eureka', 'Eureka'),
      region: 'sousse',
      use: 'fruit',
      note: L(
        'ليمون شبه دائم الإثمار، قوي الحموضة، ينتج على مدار السنة في المناخ الدافئ.',
        'Citron quasi remontant, acidulé, produit toute l’année en climat doux.',
        'Nearly everbearing lemon, sharp and productive year-round in mild climates.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار الشتلة المطعمة والغرس', 'Choisir le plant greffé et planter', 'Choosing the grafted plant and planting'),
      desc: L(
        'اختر شتلة مطعمة على أصل مناسب، بساق نظيفة وجذور نشطة. احفر حفرة واسعة، اخلط compostًا متخمرًا، واغرس دون دفن نقطة التطعيم. الحمضيات حساسة للتصريف السيئ.',
        'Choisissez un plant greffé sur porte-greffe adapté, tronc propre et racines actives. Crevez un large trou, mélangez du compost mûr et plantez sans enterrer le point de greffe.',
        'Choose a grafted plant on a suitable rootstock with a clean trunk and active roots. Dig wide, mix mature compost, and plant without burying the graft union.'
      ),
      tip: L(
        'الغرس في الربيع بعد زوال خطر الصقيع أفضل في الشمال، وفي الخريف في المناطق الدافئة.',
        'Plantez au printemps après les gelées au nord, en automne dans les zones douces.',
        'Plant in spring after frost risk in the north, or in autumn in mild areas.'
      ),
      needs: [
        L('أصل متوافق', 'Porte-greffe compatible', 'Compatible rootstock'),
        L('تربة جيدة التصريف', 'Sol bien drainé', 'Well-drained soil'),
        L('دعامة وحماية', 'Tuteur et protection', 'Stake and guard')
      ]
    },
    {
      at: 0.12,
      name: L('التأسيس', 'L’installation', 'Establishment'),
      desc: L(
        'في السنة الأولى يحافظ على رطوبة معتدلة دون إغراق. الحمضيات لا تتحمل الجفاف ولا الماء الراكد. أزل الأعشاب وغطِّ التربة حول الشتلة.',
        'La première année, maintenez une humidité modérée sans excès. Les agrumes craignent sécheresse et engorgement. Désherbez et paillez.',
        'In year one keep moderate moisture without excess. Citrus dislikes both drought and waterlogging. Weed and mulch around the tree.'
      ),
      tip: L(
        'افحص التصريف بحفرة صغيرة قبل الغرس؛ الماء الراكد يقتل الجذور بسرعة.',
        'Vérifiez le drainage avant plantation ; l’eau stagnante tue vite les racines.',
        'Check drainage before planting; standing water quickly kills citrus roots.'
      ),
      needs: [
        L('ري منتظم', 'Irrigation régulière', 'Regular irrigation'),
        L('تصريف جيد', 'Bon drainage', 'Good drainage'),
        L('مهاد خفيف', 'Paillage léger', 'Light mulch')
      ]
    },
    {
      at: 0.3,
      name: L('النمو والتشكيل', 'Croissance et formation', 'Growth and shaping'),
      desc: L(
        'كوّن تاجًا مفتوحًا بثلاثة أو أربعة أفرع رئيسية. احذف الأفرع المائية القوية من الداخل، واترك الأوراق تعمل. الحمضيات تبني احتياطيًا غذائيًا في الأوراق.',
        'Formez une couronne ouverte à 3–4 charpentières. Supprimez les gourmands vigoureux à l’intérieur et laissez le feuillage travailler.',
        'Train an open canopy with 3–4 main branches. Remove strong water shoots inside and let the leaves work.'
      ),
      tip: L(
        'لا تقص كثيرًا من الأوراق؛ كل ورقة تساهم في تغذية الشجرة والثمار.',
        'Ne taillez pas trop de feuilles ; chaque feuille nourrit l’arbre et les fruits.',
        'Do not remove too many leaves; each leaf feeds the tree and fruit.'
      ),
      needs: [
        L('تقليم تكويني', 'Taille de formation', 'Formative pruning'),
        L('سماد حمضي متوازن', 'Engrais agrumes équilibré', 'Balanced citrus fertiliser'),
        L('مكافحة الأعشاب', 'Maîtrise des adventices', 'Weed management')
      ]
    },
    {
      at: 0.5,
      name: L('الإزهار', 'La floraison', 'Flowering'),
      desc: L(
        'أزهار بيضاء عطرية تظهر على دفعات. الرطوبة المعتدلة والطقس الهادئ يساعدان على عقد الثمار. تجنّب الري بالرشّ أثناء الإزهار.',
        'Des fleurs blanches parfumées apparaissent par vagues. Humidité modérée et temps calme favorisent la nouaison. Évitez l’aspersion.',
        'Fragrant white flowers appear in waves. Moderate moisture and calm weather aid fruit set. Avoid overhead irrigation.'
      ),
      tip: L(
        'لا تفرط في الري أثناء الإزهار؛ التساقط الطبيعي لبعض الأزهار طبيعي.',
        'N’irriguez pas excessivement à la floraison ; une chute partielle de fleurs est normale.',
        'Do not overwater at bloom; some natural flower drop is normal.'
      ),
      needs: [
        L('ري معتدل', 'Irrigation modérée', 'Moderate irrigation'),
        L('نحل وطقس هادئ', 'Abeilles et temps calme', 'Bees and calm weather'),
        L('متابعة المن', 'Suivi des pucerons', 'Aphid monitoring')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تنمو الثمار وتتلون. البرتقال يُقطف عندما يكتسب لونه وحلاوته، والليمون عندما يصل حجمه المناسب. اقطف بمقص واترك عنقًا قصيرًا.',
        'Les fruits grossissent et se colorent. L’orange se cueille à pleine couleur et sucre, le citron à bonne taille. Coupez au sécateur.',
        'Fruit swells and colours. Oranges are picked at full colour and sweetness; lemons at the right size. Cut with pruners.'
      ),
      tip: L(
        'لا تترك الثمار مكدسة تحت الشمس؛ افرغ الصناديق بسرعة.',
        'Ne laissez pas les fruits empilés au soleil ; videz vite les caisses.',
        'Do not leave fruit stacked in the sun; empty crates quickly.'
      ),
      needs: [
        L('مقص قطف', 'Sécateur', 'Picking shears'),
        L('صناديق نظيفة', 'Caisses propres', 'Clean crates'),
        L('تبريد', 'Froid', 'Cooling')
      ]
    },
    {
      at: 0.88,
      name: L('شجرة ناضجة', 'Arbre adulte', 'Mature tree'),
      desc: L(
        'بعد 4–5 سنوات تصل الشجرة لإنتاجها المنتظم. حافظ على توازن الأوراق والثمار، وقلّم سنويًا، وراقب الملوحة والكلس في التربة.',
        'Après 4–5 ans, l’arbre produit régulièrement. Équilibrez feuillage et fruits, taillez chaque année et surveillez sel et calcaire.',
        'After 4–5 years the tree crops regularly. Balance leaves and fruit, prune yearly, and monitor salinity and lime.'
      ),
      tip: L(
        'التسميد المنتظم والري المتوازن يحافظان على حجم الثمر وجودته.',
        'Fertilisation régulière et irrigation équilibrée maintiennent calibre et qualité.',
        'Regular feeding and balanced irrigation maintain fruit size and quality.'
      ),
      needs: [
        L('تقليم سنوي', 'Taille annuelle', 'Annual pruning'),
        L('تسميد متوازن', 'Fertilisation équilibrée', 'Balanced fertilisation'),
        L('مراقبة الملوحة', 'Suivi de la salinité', 'Salinity monitoring')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل قطف البرتقال المتأخر.', 'Terminez la récolte des oranges tardives.', 'Finish harvesting late oranges.') },
        { cat: 'protect', text: L('احمِ الأشجار من الصقيع في الليالي الباردة.', 'Protégez les arbres du gel les nuits froides.', 'Protect trees from frost on cold nights.') }
      ],
      tip: L(
        'لا تقطف الثمار قبل اكتمال الحلاوة؛ اللون وحده لا يكفي.',
        'Ne cueillez pas avant la pleine maturité ; la couleur seule ne suffit pas.',
        'Do not pick before full sweetness; colour alone is not enough.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('قلّم الأشجار واحذف الأفرع الميتة والمتزاحمة.', 'Taillez les arbres et retirez bois mort et branches encombrées.', 'Prune trees and remove dead and crowded branches.') },
        { cat: 'fertilize', text: L('أضف سمادًا متوازنًا للحمضيات بعد التطعيم.', 'Apportez un engrais agrumes équilibré.', 'Apply balanced citrus fertiliser.') }
      ],
      tip: L(
        'التقليم في نهاية الشتاء يقلل خطر الصقيع على الجروح.',
        'Taillez en fin d’hiver pour limiter le risque de gel sur les plaies.',
        'Prune in late winter to reduce frost risk on wounds.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('ابدأ الري المنتظم مع بداية الإزهار.', 'Commencez l’irrigation régulière au début de la floraison.', 'Start regular irrigation as flowering begins.') },
        { cat: 'pest', text: L('راقب المن والأوراق الملتفة.', 'Surveillez pucerons et feuilles enroulées.', 'Watch aphids and curled leaves.') }
      ],
      tip: L(
        'الري بالتنقيط يقلل أمراض الأوراق ويوفر الماء.',
        'Le goutte-à-goutte réduit les maladies foliaires et économise l’eau.',
        'Drip reduces leaf disease and saves water.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم أثناء عقد الثمار.', 'Maintenez une irrigation régulière pendant la nouaison.', 'Keep irrigation steady during fruit set.') },
        { cat: 'pest', text: L('افحص الأوراق الغضة بحثًا عن صانعة الأنفاق.', 'Inspectez les jeunes feuilles pour la mineuse.', 'Inspect young leaves for leafminer.') }
      ],
      tip: L(
        'الإجهاد المائي في هذه المرحلة يسبب تساقط الثمار.',
        'Un stress hydrique à ce stade provoque la chute des fruits.',
        'Water stress at this stage causes fruit drop.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('واصل الري العميق بانتظام.', 'Continuez l’irrigation profonde régulière.', 'Continue deep, regular irrigation.') },
        { cat: 'soil', text: L('غطِّ التربة لتقليل التبخر وحرارة الجذور.', 'Paillez pour réduire évaporation et chaleur du sol.', 'Mulch to reduce evaporation and soil heat.') }
      ],
      tip: L(
        'لا تعطش الحمضيات في الصيف؛ الجفاف يسبب تشقق الثمار.',
        'Ne laissez pas les agrumes manquer d’eau en été ; la sécheresse fissure les fruits.',
        'Do not let citrus go thirsty in summer; drought cracks fruit.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم في الحرارة العالية.', 'Maintenez une irrigation régulière par forte chaleur.', 'Keep irrigation steady in high heat.') },
        { cat: 'protect', text: L('ظلّل الشتلات الصغيرة أو اطلي الساق.', 'Ombragez les jeunes plants ou badigeonnez le tronc.', 'Shade young trees or whitewash the trunk.') }
      ],
      tip: L(
        'اسقِ في الصباح الباكر أو المساء لتقليل الفقد بالتبخر.',
        'Irriguez tôt le matin ou le soir pour limiter l’évaporation.',
        'Irrigate early morning or evening to reduce evaporation.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('استمر في الري دون إغراق.', 'Continuez l’irrigation sans excès.', 'Continue irrigation without excess.') },
        { cat: 'pest', text: L('راقب ذبابة الفاكهة بمصائد.', 'Surveillez la mouche des fruits avec des pièges.', 'Monitor fruit fly with traps.') }
      ],
      tip: L(
        'الري المتوازن يحافظ على حجم الثمرة ويقلل التساقط.',
        'Une irrigation équilibrée maintient le calibre et réduit la chute.',
        'Balanced irrigation maintains fruit size and reduces drop.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('قلّل الري تدريجيًا قبل الحصاد دون تعطيش.', 'Réduisez progressivement l’irrigation avant récolte sans stress.', 'Reduce irrigation gradually before harvest without stress.') },
        { cat: 'harvest', text: L('جهّز صناديق القطف وحصاد الأصناف المبكرة.', 'Préparez les caisses et récoltez les variétés précoces.', 'Prepare crates and harvest early varieties.') }
      ],
      tip: L(
        'افحص الحلاوة قبل القطف؛ المالطيزي يحتاج وقتًا أطول.',
        'Vérifiez le sucre avant cueillette ; la Maltaise demande plus de temps.',
        'Check sweetness before picking; Maltaise needs longer.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الأصناف المبكرة والليمون.', 'Commencez la récolte des variétés précoces et des citrons.', 'Start harvesting early varieties and lemons.') },
        { cat: 'pest', text: L('راقب ذبابة الفاكهة واجمع الثمار الساقطة.', 'Surveillez la mouche et ramassez les fruits tombés.', 'Monitor fruit fly and collect fallen fruit.') }
      ],
      tip: L(
        'القطف بمقص يحفظ الثمرة ويطيل التخزين.',
        'La cueillette au sécateur préserve le fruit et la conservation.',
        'Picking with shears preserves fruit and storage life.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('واصل الحصاد وافصل الثمار التالفة.', 'Continuez la récolte et retirez les fruits abîmés.', 'Continue harvest and remove damaged fruit.') },
        { cat: 'fertilize', text: L('أضف سمادًا بعد الحصاد لدعم الإزهار القادم.', 'Apportez un engrais après récolte pour la prochaine floraison.', 'Apply fertiliser after harvest for the next bloom.') }
      ],
      tip: L(
        'التسميد بعد الحصاد يبني احتياطي الشجرة قبل الشتاء.',
        'La fertilisation post-récolte construit les réserves avant l’hiver.',
        'Post-harvest feeding builds tree reserves before winter.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل قطف المالطيزي والليمون.', 'Terminez la récolte de Maltaise et des citrons.', 'Finish harvesting Maltaise and lemons.') },
        { cat: 'prune', text: L('ابدأ التقليم الخفيف بعد الحصاد.', 'Commencez une taille légère après récolte.', 'Start light pruning after harvest.') }
      ],
      tip: L(
        'لا تقلّم بكثافة قبل موجة برد متوقعة.',
        'N’taillez pas sévèrement avant une vague de froid.',
        'Do not prune heavily before a forecast cold spell.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل الحصاد واحفظ الثمار في مكان بارد.', 'Terminez la récolte et stockez au frais.', 'Finish harvest and store fruit cool.') },
        { cat: 'protect', text: L('جهّز حماية من الصقيع وراقب التصريف.', 'Préparez la protection antigel et vérifiez le drainage.', 'Prepare frost protection and check drainage.') }
      ],
      tip: L(
        'الحمضيات لا تتحمل الصقيع؛ راقب التوقعات مبكرًا.',
        'Les agrumes craignent le gel ; suivez les prévisions tôt.',
        'Citrus is frost-sensitive; watch forecasts early.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'الحمضيات تحتاج ماءً أكثر من الزيتون واللوز. اسقِ بعمق 1–2 مرة أسبوعيًا في الصيف، ولا تترك التربة تجف تمامًا. تجنّب الماء الراكد والري بالرشّ أثناء الإزهار.',
      'Les agrumes demandent plus d’eau que olivier et amandier. Arrosez profondément 1–2 fois par semaine en été, sans laisser le sol sécher complètement. Évitez engorgement et aspersion à la floraison.',
      'Citrus needs more water than olive or almond. Water deeply 1–2 times weekly in summer and never let soil dry completely. Avoid waterlogging and overhead irrigation at bloom.'
    ),
    fertilizing: L(
      'سماد حمضي متوازن على 3–4 دفعات من الربيع إلى الخريف، مع تركيز على البوتاسيوم قبل الإزهار. في التربة الكلسية أضف الحديد المخلبي والزنك.',
      'Engrais agrumes équilibré en 3–4 apports du printemps à l’automne, avec potassium avant floraison. En sol calcaire, ajoutez fer chélaté et zinc.',
      'Balanced citrus fertiliser in 3–4 splits from spring to autumn, with potassium before bloom. On calcareous soil add chelated iron and zinc.'
    ),
    pruning: L(
      'قلّم تقليمًا خفيفًا بعد الحصاد: أزل الخشب الميت والأفرع المتزاحمة والأفرع المائية. لا تفرغ الداخل تمامًا؛ الأوراق هي مصنع الشجرة.',
      'Taillez légèrement après récolte : bois mort, branches encombrées et gourmands. Ne videz pas trop l’intérieur ; les feuilles nourrissent l’arbre.',
      'Prune lightly after harvest: dead wood, crowded branches, and water shoots. Do not empty the interior; leaves feed the tree.'
    ),
    soil: L(
      'تربة جيدة التصريف، pH 6.0–7.5. الحمضيات حساسة للكلس والملح؛ اختر أصلًا مناسبًا وراقب اصفرار الأوراق.',
      'Sol bien drainé, pH 6,0–7,5. Sensibles au calcaire et au sel ; choisissez un porte-greffe adapté et surveillez le jaunissement.',
      'Well-drained soil, pH 6.0–7.5. Citrus is sensitive to lime and salt; choose a suitable rootstock and watch leaf yellowing.'
    ),
    pests: [
      {
        name: L('ذبابة الفاكهة', 'Mouche méditerranéenne', 'Mediterranean fruit fly'),
        signs: L('ثقب صغير، تعفن داخلي، ويرقات في الثمرة.', 'Petite piqûre, pourriture interne et larves dans le fruit.', 'Small sting, internal rot, and larvae in fruit.'),
        action: L('مصائد جاذبة، جمع الثمار الساقطة، ومعالجة موضعية عند الضرورة.', 'Pièges attractifs, ramassage des fruits tombés et traitement localisé si nécessaire.', 'Attractant traps, collect fallen fruit, and spot-treat if needed.')
      },
      {
        name: L('المن', 'Pucerons', 'Aphids'),
        signs: L('أوراق ملتفة، براعم ضعيفة، وندوة عسلية.', 'Feuilles enroulées, pousses faibles et miellat.', 'Curled leaves, weak shoots, and honeydew.'),
        action: L('رشّ الماء، شجّع أسد المن، واستخدم صابونًا زراعيًا عند الضرورة.', 'Lavez à l’eau, favorisez les coccinelles et utilisez du savon horticole.', 'Wash with water, encourage ladybirds, and use horticultural soap if needed.')
      },
      {
        name: L('صانعة أنفاق الحمضيات', 'Mineuse des agrumes', 'Citrus leafminer'),
        signs: L('خطوط فضية متعرجة على الأوراق الغضة، وتشوه الأوراق.', 'Traits argentés sinueux sur jeunes feuilles et déformation.', 'Silvery winding trails on young leaves and distortion.'),
        action: L('قلّم الأجزاء المصابة، شجّع الطفيليات الطبيعية، وتجنّب الرش العشوائي.', 'Taillez les parties atteintes, favorisez les parasitoïdes et évitez les traitements aveugles.', 'Prune affected parts, encourage natural parasitoids, and avoid blind spraying.')
      }
    ]
  },
  scene: {
    type: 'citrus',
    height: 3.8,
    trunkHeight: 1.0,
    trunkRadius: 0.14,
    branches: 3,
    spread: 1.05,
    leafCount: 900,
    leafSize: 0.15,
    leafColor: '#3f6b3a',
    leafColor2: '#5d854b',
    fruitCount: 150,
    fruitColor: '#e39a2f',
    fruitColor2: '#c97a1f',
    fruitSize: 0.11,
    fruitShape: 'citrus',
    flower: '#f7f3e7',
    flowerCount: 130,
    ground: '#8b8254',
    backdropTint: '#eee2c9'
  }
};
