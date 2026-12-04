import { L } from '../reference.js';

export default {
  id: 'olive',
  name: L('الزيتون', 'Olivier', 'Olive'),
  latin: 'Olea europaea',
  tagline: L(
    'شجرة البحر الأبيض المتوسط، تتحمل الجفاف وتعمّر قرونًا.',
    'L’arbre méditerranéen, résistant à la sécheresse et pluricentenaire.',
    'The Mediterranean tree, drought-tolerant and long-lived.'
  ),
  image: 'assets/img/hero-olive-grove.jpg',
  thumb: 'assets/img/olive-branch.jpg',
  accent: '#6b7a45',
  uses: ['oil', 'table'],
  climates: { humid: 70, subhumid: 95, semiarid: 100, arid: 80 },
  soils: { clay: 55, sandy: 85, loam: 95, calcareous: 90 },
  idealRain: 400,
  waterBase: 60,
  matureYears: 8,
  firstHarvest: 4,
  matureHeight: 8,
  spacing: 7,
  drought: 5,
  salinity: 4,
  frost: 3,
  chill: 250,
  methods: ['cutting', 'graft', 'nursery'],
  defaultMethod: 'nursery',
  methodNote: L(
    'الشتلة المطعمة من مشتل موثوق هي الأسرع والأكثر أمانًا. العقل مناسبة للأصناف سهلة التجذير.',
    'Le plant greffé de pépinière est le plus rapide et le plus sûr. Le bouturage convient aux variétés faciles à enraciner.',
    'A grafted nursery plant is fastest and safest. Cuttings suit easy-to-root varieties.'
  ),
  traits: [
    L('مقاوم للجفاف', 'Résistant à la sécheresse', 'Drought tolerant'),
    L('طويل العمر', 'Très longévif', 'Very long-lived'),
    L('زيت ومائدة', 'Huile et table', 'Oil and table')
  ],
  varieties: [
    {
      id: 'chemlali',
      name: L('الشملالي', 'Chemlali', 'Chemlali'),
      region: 'center',
      use: 'oil',
      note: L(
        'صنف وطني واسع الانتشار في الوسط والجنوب، قوي ومتحمل للجفاف وزيت غزير.',
        'Variété nationale du centre et du sud, vigoureuse, tolérante à la sécheresse et riche en huile.',
        'National variety of the centre and south: vigorous, drought-tolerant, and high oil.'
      )
    },
    {
      id: 'chetoui',
      name: L('الشتوي', 'Chetoui', 'Chetoui'),
      region: 'north',
      use: 'oil',
      note: L(
        'صنف الشمال بزيت عطري مميز، يحتاج ماءً وعناية أكثر من الشملالي.',
        'Variété du nord à huile fruitée, plus exigeante en eau que Chemlali.',
        'Northern variety with fruity oil, more demanding in water than Chemlali.'
      )
    },
    {
      id: 'zalmati',
      name: L('الزلماطي', 'Zalmati', 'Zalmati'),
      region: 'south',
      use: 'oil',
      note: L(
        'صنف جنوبي متأخر النضج، متحمل للحرارة والملح، زيت ثابت الجودة.',
        'Variété tardive du sud, tolérante à la chaleur et au sel, huile stable.',
        'Late southern variety, tolerant of heat and salt, with stable oil quality.'
      )
    },
    {
      id: 'meski',
      name: L('المسكي', 'Meski', 'Meski'),
      region: 'north',
      use: 'table',
      note: L(
        'زيتونة مائدة كبيرة الثمرة، تُستهلك خضراء أو سوداء، حساسة أكثر للجفاف.',
        'Olive de table à gros fruit, verte ou noire, plus sensible à la sécheresse.',
        'Large-fruited table olive, green or black, more sensitive to drought.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار الشتلة والغرس', 'Choisir le plant et planter', 'Choosing the plant and planting'),
      desc: L(
        'ابدأ بشتلة مطعمة سليمة، جذورها بيضاء ونشطة وساقها مستقيمة. احفر حفرة أوسع من الجذور، ضع السماد العضوي المتخمر في القاع واخلطه بالتربة، ثم اغرس دون دفن نقطة التطعيم.',
        'Choisissez un plant greffé sain, aux racines blanches et actives. Crevez un trou plus large que les racines, mélangez du compost mûr à la terre et plantez sans enterrer le point de greffe.',
        'Start with a healthy grafted plant with white, active roots. Dig a hole wider than the roots, mix mature compost into the soil, and plant without burying the graft union.'
      ),
      tip: L(
        'الغرس في الخريف أو بداية الشتاء يمنح الجذور وقتًا قبل حرارة الصيف. اسقِ فورًا وثبّت الشتلة بدعامة.',
        'Plantez en automne ou début d’hiver pour que les racines s’installent avant la chaleur. Arrosez aussitôt et tuteurez.',
        'Plant in autumn or early winter so roots establish before summer heat. Water immediately and stake the tree.'
      ),
      needs: [
        L('شتلة مطعمة سليمة', 'Plant greffé sain', 'Healthy grafted plant'),
        L('حفرة واسعة وتربة جيدة', 'Trou large et bonne terre', 'Wide hole and good soil'),
        L('دعامة ورباط', 'Tuteur et lien', 'Stake and tie')
      ]
    },
    {
      at: 0.12,
      name: L('التأسيس', 'L’installation', 'Establishment'),
      desc: L(
        'في السنة الأولى يبني الجذر قبل أن يبني التاج. حافظ على رطوبة التربة دون إغراق، وأزل الأعشاب حول الساق، ولا تسمّد بقوة في هذه المرحلة.',
        'La première année, la racine se construit avant la couronne. Gardez le sol humide sans excès, désherbez autour du tronc et évitez les fortes fertilisations.',
        'In the first year the root grows before the canopy. Keep soil moist without waterlogging, weed around the trunk, and avoid heavy fertilisation.'
      ),
      tip: L(
        'الري العميق مرة إلى مرتين أسبوعيًا أفضل من رشّات خفيفة يومية. راقب الماء الراكد بعد المطر.',
        'Un arrosage profond une à deux fois par semaine vaut mieux que des petites pluies quotidiennes. Surveillez l’eau stagnante après la pluie.',
        'Deep watering once or twice a week beats daily light sprinkling. Watch for standing water after rain.'
      ),
      needs: [
        L('ري منتظم', 'Arrosage régulier', 'Regular watering'),
        L('مهاد حول الساق', 'Paillage autour du tronc', 'Mulch around the trunk'),
        L('إزالة الأعشاب', 'Désherbage', 'Weed control')
      ]
    },
    {
      at: 0.3,
      name: L('النمو الخضري', 'Croissance végétative', 'Vegetative growth'),
      desc: L(
        'تبدأ الشجرة ببناء هيكلها. اختر 3–4 أفرع رئيسية موزعة جيدًا، واحذف الخلفات والأفرع المتزاحمة. النمو المتوازن الآن يعني تاجًا مفتوحًا وإنتاجًا أسهل لاحقًا.',
        'L’arbre construit sa charpente. Gardez 3–4 charpentières bien réparties, supprimez les rejets et le bois encombré. Un croissance équilibrée donne une couronne ouverte et une récolte plus facile.',
        'The tree builds its frame. Keep 3–4 well-spaced main branches and remove suckers and crowded wood. Balanced growth now means an open canopy and easier harvest later.'
      ),
      tip: L(
        'التقليم الخفيف في السنة الثانية والثالثة أفضل من القص الجائر. لا تترك الشجرة تحمل محصولًا ثقيلًا قبل الأوان.',
        'Une taille légère en années 2 et 3 vaut mieux qu’une coupe sévère. Ne laissez pas l’arbre porter une lourde récolte trop tôt.',
        'Light pruning in years 2–3 is better than severe cutting. Do not let the tree carry a heavy crop too early.'
      ),
      needs: [
        L('تقليم تكويني خفيف', 'Taille de formation légère', 'Light formative pruning'),
        L('سماد متوازن', 'Engrais équilibré', 'Balanced fertiliser'),
        L('مكافحة الأعشاب', 'Maîtrise des adventices', 'Weed management')
      ]
    },
    {
      at: 0.5,
      name: L('أول إزهار', 'Première floraison', 'First flowering'),
      desc: L(
        'تظهر النورات الصغيرة في الربيع. الزيتون يلقّح بالرياح، لذا الطقس الهادئ والجاف أثناء الإزهار مهم. بعض الأصناف تستفيد من صنف ملقّح قريب.',
        'Les petites inflorescences apparaissent au printemps. L’olivier est pollinisé par le vent : un temps calme et sec pendant la floraison est important. Certaines variétés profitent d’un pollinisateur proche.',
        'Small flower clusters appear in spring. Olives are wind-pollinated, so calm, dry weather during bloom matters. Some varieties benefit from a nearby pollinator.'
      ),
      tip: L(
        'لا تفرط في الري أثناء الإزهار، وتجنب المبيدات العشوائية التي تضرّ النحل والحيوانات المفيدة.',
        'N’irriguez pas excessivement pendant la floraison et évitez les insecticides à large spectre qui nuisent aux pollinisateurs.',
        'Avoid over-irrigation during bloom and broad-spectrum insecticides that harm pollinators.'
      ),
      needs: [
        L('طقس هادئ أثناء الإزهار', 'Temps calme à la floraison', 'Calm weather at bloom'),
        L('صنف ملقّح عند الحاجة', 'Pollinisateur si nécessaire', 'Pollinator if needed'),
        L('ري معتدل', 'Irrigation modérée', 'Moderate irrigation')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تبدأ الثمار بالظهور وتكبر خلال الصيف. محصول السنة الأولى عادةً خفيف؛ لا تحمّله أكثر من طاقته. راقب ذبابة الزيتون واجمع الثمار المائدة عند بدء تغيّر اللون.',
        'Les fruits se forment et grossissent en été. La première récolte est généralement légère ; ne surchargez pas l’arbre. Surveillez la mouche de l’olive et cueillez les olives de table au virage de couleur.',
        'Fruits set and swell through summer. The first crop is usually light; do not overload the tree. Watch the olive fly and pick table olives as colour turns.'
      ),
      tip: L(
        'احجز المعصرة مسبقًا. الزيتون المخصص للزيت يُجمع عند اكتمال النضج، ويُعصر خلال 24 ساعة للحصول على زيت أفضل.',
        'Réservez le moulin à l’avance. Les olives à huile se cueillent à maturité et se pressent dans les 24 heures pour une meilleure huile.',
        'Book the mill early. Oil olives are picked at full maturity and pressed within 24 hours for better oil.'
      ),
      needs: [
        L('شبكات قطف', 'Filets de récolte', 'Harvest nets'),
        L('صناديق نظيفة', 'Caisses propres', 'Clean crates'),
        L('متابعة ذبابة الزيتون', 'Suivi de la mouche', 'Olive fly monitoring')
      ]
    },
    {
      at: 0.88,
      name: L('شجرة ناضجة', 'Arbre adulte', 'Mature tree'),
      desc: L(
        'بعد سنوات قليلة تدخل الشجرة مرحلة الإنتاج المنتظم. حافظ على تاج مفتوح، ووازن بين النمو والمحصول، واعتمد على تحليل التربة قبل التسميد. المعاومة طبيعية، لكن التقليم الجيد يخففها.',
        'Après quelques années, l’arbre entre en production régulière. Gardez une couronne ouverte, équilibrez croissance et récolte et fertilisez selon l’analyse du sol. L’alternance est naturelle, mais une bonne taille l’atténue.',
        'After a few years the tree reaches regular production. Keep the canopy open, balance growth and crop, and fertilise based on soil tests. Alternate bearing is natural, but good pruning reduces it.'
      ),
      tip: L(
        'التقليم السنوي بعد الجني، والتسميد المتوازن، والري المعتدل هي مفاتيح عمر إنتاجي طويل.',
        'Taille annuelle après récolte, fertilisation équilibrée et irrigation modérée sont les clés d’une longue vie productive.',
        'Annual post-harvest pruning, balanced fertilisation, and moderate irrigation are the keys to a long productive life.'
      ),
      needs: [
        L('تقليم سنوي', 'Taille annuelle', 'Annual pruning'),
        L('تحليل تربة', 'Analyse de sol', 'Soil test'),
        L('حصاد وتخزين جيد', 'Récolte et stockage soignés', 'Good harvest and storage')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'prune', text: L('قلّم الأشجار الكبيرة بعد الجني وافتح وسط التاج.', 'Taillez les grands arbres après récolte et ouvrez le centre de la couronne.', 'Prune mature trees after harvest and open the canopy centre.') },
        { cat: 'protect', text: L('احمِ الشتلات الصغيرة من الصقيع في الليالي الباردة.', 'Protégez les jeunes plants du gel les nuits froides.', 'Protect young trees from frost on cold nights.') }
      ],
      tip: L(
        'قلّم في يوم جاف ونظّف أدواتك بين الأشجار لتفادي نقل الأمراض.',
        'Taillez par temps sec et désinfectez les outils entre les arbres.',
        'Prune on a dry day and clean tools between trees to avoid spreading disease.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم قبل بداية النمو الربيعي.', 'Terminez la taille avant le départ de la végétation.', 'Finish pruning before spring growth starts.') },
        { cat: 'fertilize', text: L('أضف سمادًا عضويًا متخمرًا حول محيط التاج.', 'Apportez du compost mûr au pourtour de la couronne.', 'Apply mature compost around the canopy edge.') }
      ],
      tip: L(
        'لا تفرط في الآزوت قبل الأمطار؛ التسميد المتوازن أفضل من الجرعات الكبيرة.',
        'N’abusez pas de l’azote avant les pluies ; une fertilisation équilibrée vaut mieux que de fortes doses.',
        'Do not overdo nitrogen before rain; balanced feeding beats heavy doses.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس الشتلات الجديدة قبل اشتداد الحرارة.', 'Plantez les nouveaux plants avant les fortes chaleurs.', 'Plant new trees before the heat intensifies.') },
        { cat: 'irrigate', text: L('افحص شبكة الري بالتنقيط وأصلح النقاطات.', 'Vérifiez le goutte-à-goutte et remplacez les goutteurs.', 'Check the drip system and replace clogged emitters.') }
      ],
      tip: L(
        'اترك نقطة التطعيم فوق سطح التربة، واسقِ بعد الغرس دون إغراق.',
        'Laissez le point de greffe au-dessus du sol et arrosez sans détremper.',
        'Keep the graft union above soil level and water without waterlogging.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('ابدأ ري الشتلات الصغيرة بانتظام.', 'Commencez l’arrosage régulier des jeunes plants.', 'Start regular watering for young trees.') },
        { cat: 'pest', text: L('راقب عين الطاووس والمن على الأوراق الغضة.', 'Surveillez l’œil de paon et les pucerons sur les jeunes pousses.', 'Watch for peacock spot and aphids on young growth.') }
      ],
      tip: L(
        'الري العميق أقل تكرارًا أفضل من الري السطحي اليومي.',
        'Un arrosage profond et moins fréquent vaut mieux qu’un arrosage superficiel quotidien.',
        'Deep, less frequent watering beats daily shallow watering.'
      )
    },
    {
      tasks: [
        { cat: 'soil', text: L('غطِّ التربة بالمهاد حول الأشجار واتركه بعيدًا عن الساق.', 'Paillez autour des arbres en laissant un vide autour du tronc.', 'Mulch around trees, keeping it away from the trunk.') },
        { cat: 'prune', text: L('احذف الخلفات والأفرع المائية غير المرغوبة.', 'Supprimez les rejets et gourmands indésirables.', 'Remove unwanted suckers and water shoots.') }
      ],
      tip: L(
        'المهاد يحفظ الرطوبة ويقلل الأعشاب؛ سمكه 8–10 سم دون ملامسة الساق.',
        'Le paillage garde l’humidité et limite les adventices ; 8–10 cm sans toucher le tronc.',
        'Mulch holds moisture and suppresses weeds; 8–10 cm deep, away from the trunk.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('انتظم في ري الصيف في الصباح الباكر.', 'Irriguez régulièrement en été, tôt le matin.', 'Keep up summer irrigation early in the morning.') },
        { cat: 'pest', text: L('علّق مصائد ذبابة الزيتون وراقب العدد.', 'Posez des pièges à mouche de l’olive et suivez les captures.', 'Hang olive fly traps and monitor catches.') }
      ],
      tip: L(
        'تجنّب الري وقت الظهيرة وافحص رطوبة التربة قبل الإضافة.',
        'Évitez d’irriguer à midi et vérifiez l’humidité du sol avant d’ajouter de l’eau.',
        'Avoid midday irrigation and check soil moisture before adding water.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم دون إغراق أثناء نمو الثمار.', 'Maintenez une irrigation régulière sans excès pendant le grossissement.', 'Keep steady irrigation without excess during fruit swell.') },
        { cat: 'pest', text: L('افحص الثمار بحثًا عن ثقوب ذبابة الزيتون.', 'Inspectez les fruits pour les piqûres de mouche.', 'Inspect fruit for olive fly stings.') }
      ],
      tip: L(
        'لا تقلّم الآن؛ الجروح والحرارة يزيدان الإجهاد على الشجرة.',
        'Ne taillez pas maintenant ; blessures et chaleur stressent l’arbre.',
        'Do not prune now; wounds and heat stress the tree.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('استمر في ري الأشجار الصغيرة والكبيرة حسب الحاجة.', 'Continuez l’irrigation selon les besoins des jeunes et des adultes.', 'Continue irrigation as needed for young and mature trees.') },
        { cat: 'harvest', text: L('جهّز الشبكات والصناديق واحجز المعصرة.', 'Préparez filets et caisses et réservez le moulin.', 'Prepare nets and crates and book the mill.') }
      ],
      tip: L(
        'احجز موعد العصر مبكرًا؛ تأخير العصر يرفع حموضة الزيت.',
        'Réservez tôt le pressage ; un retard augmente l’acidité de l’huile.',
        'Book pressing early; delays raise oil acidity.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الزيتون المائدة عند تغيّر اللون.', 'Commencez la cueillette des olives de table au virage.', 'Start picking table olives as colour turns.') },
        { cat: 'pest', text: L('راقب الذبابة قبل القطف واجمع الثمار الساقطة.', 'Surveillez la mouche avant la cueillette et ramassez les fruits tombés.', 'Monitor fly before harvest and collect fallen fruit.') }
      ],
      tip: L(
        'لا تخلط الثمار الساقطة مع المحصول؛ الجودة تبدأ من القطف.',
        'Ne mélangez pas les fruits tombés à la récolte ; la qualité commence à la cueillette.',
        'Do not mix fallen fruit with the harvest; quality starts at picking.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ جني الزيتون للزيت وانقل للمعصرة بسرعة.', 'Commencez la récolte à huile et transportez rapidement au moulin.', 'Start oil harvest and get fruit to the mill quickly.') },
        { cat: 'soil', text: L('نظّف حول الأشجار وأضف المادة العضوية بعد الجني.', 'Nettoyez autour des arbres et apportez de la matière organique après récolte.', 'Clean around trees and add organic matter after harvest.') }
      ],
      tip: L(
        'اعصر خلال 24 ساعة إن أمكن، وخزّن الزيت في مكان بارد ومظلم.',
        'Pressez dans les 24 heures si possible et stockez l’huile au frais et à l’abri de la lumière.',
        'Press within 24 hours if possible and store oil cool and dark.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل الجني وافصل ثمار المائدة عن ثمار الزيت.', 'Terminez la récolte et séparez olives de table et à huile.', 'Finish harvest and separate table olives from oil olives.') },
        { cat: 'prune', text: L('ابدأ التقليم بعد انتهاء الجني.', 'Commencez la taille après la récolte.', 'Begin pruning after harvest.') }
      ],
      tip: L(
        'قلّم تدريجيًا ولا تحذف أكثر من ثلث الخشب في سنة واحدة.',
        'Taillez progressivement et ne retirez pas plus d’un tiers du bois en une année.',
        'Prune gradually and remove no more than a third of the wood in one year.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('أكمل التقليم في الأيام الجافة.', 'Terminez la taille par temps sec.', 'Finish pruning on dry days.') },
        { cat: 'protect', text: L('احمِ الشتلات من الصقيع وراقب التصريف.', 'Protégez les jeunes plants du gel et vérifiez le drainage.', 'Protect young trees from frost and check drainage.') }
      ],
      tip: L(
        'احفظ سجلًا للأشجار والمحصول؛ القرارات تأتي من الملاحظة لا من العادة.',
        'Tenez un carnet des arbres et des récoltes ; les décisions viennent de l’observation.',
        'Keep a record of trees and harvests; decisions come from observation, not habit.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'الزيتون يتحمل الجفاف لكن الري يحسّن حجم الثمر ومردود الزيت. اسقِ بعمق ثم اترك التربة تجف قليلًا. الأشجار الصغيرة تحتاج انتظامًا أكثر من الكبيرة، وتجنّب الري الغزير بعد جفاف طويل.',
      'L’olivier tolère la sécheresse, mais l’irrigation améliore le calibre et le rendement en huile. Arrosez profondément puis laissez le sol sécher un peu. Les jeunes plants sont plus exigeants que les adultes ; évitez les excès après une longue sécheresse.',
      'Olive tolerates drought, but irrigation improves fruit size and oil yield. Water deeply, then let the soil dry slightly. Young trees need more regularity than mature ones; avoid heavy watering after a long dry spell.'
    ),
    fertilizing: L(
      'اعتمد على تحليل التربة. compost في الشتاء، آزوت معتدل في الربيع، وبوتاسيوم قبل نمو الثمار. لا تفرط في الآزوت لأنه يزيد الخشب على حساب الزيت.',
      'Basez-vous sur l’analyse du sol : compost en hiver, azote modéré au printemps et potassium avant le grossissement. L’excès d’azote favorise le bois au détriment de l’huile.',
      'Base applications on a soil test: compost in winter, moderate nitrogen in spring, potassium before fruit swell. Excess nitrogen favours wood over oil.'
    ),
    pruning: L(
      'اقصِ التاج المفتوح من الداخل، واحذف الخلفات والأفرع المتزاحمة والميتة. التقليم السنوي بعد الجني يحافظ على الضوء والهواء ويقلل المعاومة. لا تقص أكثر من الثلث.',
      'Ouvrez la couronne, supprimez rejets, bois mort et branches encombrées. Une taille annuelle après récolte maintient lumière et air et réduit l’alternance. Ne coupez pas plus du tiers.',
      'Open the canopy, remove suckers, dead and crowded branches. Annual post-harvest pruning maintains light and air and reduces alternate bearing. Do not cut more than a third.'
    ),
    soil: L(
      'التربة جيدة التصريف أساسية. تجنّب الغرين الثقيل والماء الراكد. درجة حموضة مناسبة 6.5–8.0. أضف المادة العضوية سنويًا وافحص الملوحة في المناطق الساحلية والجنوبية.',
      'Un sol bien drainé est essentiel. Évitez l’engorgement. pH favorable 6,5–8,0. Apportez de la matière organique chaque année et surveillez la salinité au sud et sur la côte.',
      'Well-drained soil is essential. Avoid waterlogging. Favourable pH is 6.5–8.0. Add organic matter yearly and monitor salinity in coastal and southern areas.'
    ),
    pests: [
      {
        name: L('ذبابة الزيتون', 'Mouche de l’olive', 'Olive fruit fly'),
        signs: L('ثقب صغير في الثمرة، بقع بنية، تساقط مبكر، ويرقات داخل الثمرة.', 'Petite piqûre, taches brunes, chute précoce et larves dans le fruit.', 'Small sting mark, brown spots, early drop, and larvae inside the fruit.'),
        action: L('مصائد صفراء للمراقبة، جمع الثمار الساقطة، ومعالجة موضعية عند تجاوز العتبة.', 'Pièges jaunes pour le suivi, ramassage des fruits tombés et traitement localisé au-delà du seuil.', 'Yellow traps for monitoring, collect fallen fruit, and spot-treat only above threshold.')
      },
      {
        name: L('عين الطاووس', 'Œil de paon', 'Peacock spot'),
        signs: L('بقع دائرية داكنة على الأوراق مع هالة صفراء، ثم تساقط الأوراق.', 'Taches rondes sombres sur les feuilles avec halo jaune, puis défoliation.', 'Dark round leaf spots with a yellow halo, followed by leaf drop.'),
        action: L('تهوية التاج، إزالة الأوراق المصابة، ونحاس في الخريف عند الضرورة.', 'Aérez la couronne, retirez les feuilles atteintes et appliquez du cuivre en automne si nécessaire.', 'Open the canopy, remove infected leaves, and apply copper in autumn if needed.')
      },
      {
        name: L('عثة الزيتون', 'Teigne de l’olivier', 'Olive moth'),
        signs: L('أوراق ملتصقة بخيوط، براعم متضررة، ويرقات صغيرة.', 'Feuilles collées par des fils, bourgeons abîmés et petites chenilles.', 'Leaves tied with silk, damaged buds, and small caterpillars.'),
        action: L('مراقبة البراعم في الربيع، إزالة الأجزاء المصابة، وتجنب الرش العشوائي.', 'Surveillez les bourgeons au printemps, retirez les parties atteintes et évitez les traitements aveugles.', 'Monitor buds in spring, remove affected parts, and avoid blind spraying.')
      }
    ]
  },
  scene: {
    type: 'olive',
    height: 4.4,
    trunkHeight: 1.15,
    trunkRadius: 0.17,
    branches: 4,
    spread: 1.12,
    leafCount: 950,
    leafSize: 0.16,
    leafColor: '#6d7f50',
    leafColor2: '#8d9c6b',
    fruitCount: 180,
    fruitColor: '#4d5829',
    fruitColor2: '#2f3818',
    fruitSize: 0.085,
    fruitShape: 'olive',
    flower: null,
    ground: '#8a8456',
    backdropTint: '#e7e4d2'
  }
};
