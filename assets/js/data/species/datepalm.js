import { L } from '../reference.js';

export default {
  id: 'datepalm',
  name: L('النخيل', 'Palmier-dattier', 'Date palm'),
  latin: 'Phoenix dactylifera',
  tagline: L(
    'شجرة الواحات وسيدة الصحراء، عطاء طويل وعمر أطول.',
    'L’arbre des oasis, généreux et pluricentenaire.',
    'The oasis tree: generous and extremely long-lived.'
  ),
  image: 'assets/img/ancient-olive-tree.jpg',
  thumb: 'assets/img/nursery-trees.jpg',
  accent: '#b8843f',
  uses: ['fruit', 'dry'],
  climates: { humid: 20, subhumid: 40, semiarid: 80, arid: 100 },
  soils: { clay: 70, sandy: 90, loam: 85, calcareous: 80 },
  idealRain: 150,
  waterBase: 120,
  matureYears: 7,
  firstHarvest: 4,
  matureHeight: 15,
  spacing: 8,
  drought: 5,
  salinity: 5,
  frost: 2,
  chill: 50,
  methods: ['sucker', 'seed', 'nursery'],
  defaultMethod: 'sucker',
  methodNote: L(
    'الفسيلة هي الطريقة العملية لضمان صنف مطابق. البذور تعطي نخيلًا مختلفًا وغير مضمون.',
    'Le rejet (fsila) garantit la variété. Le semis donne des palmiers différents et aléatoires.',
    'An offshoot (fsila) guarantees the variety. Seed produces variable, uncertain palms.'
  ),
  traits: [
    L('مقاوم للملوحة', 'Tolérant au sel', 'Salt tolerant'),
    L('مقاوم للجفاف', 'Résistant à la sécheresse', 'Drought tolerant'),
    L('عمر طويل جدًا', 'Très longue vie', 'Very long-lived')
  ],
  varieties: [
    {
      id: 'deglet-nour',
      name: L('دقلة النور', 'Deglet Nour', 'Deglet Nour'),
      region: 'south',
      use: 'fruit',
      note: L(
        'أشهر تمر تونسي، طري وشبه شفاف وحلو، يحتاج حرارة واحة وريًا منتظمًا.',
        'La datte tunisienne la plus célèbre, molle, translucide et sucrée, exige chaleur et irrigation.',
        'Tunisia’s most famous date: soft, translucent, and sweet, needing oasis heat and steady irrigation.'
      )
    },
    {
      id: 'alig',
      name: L('العليق', 'Alig', 'Alig'),
      region: 'south',
      use: 'fruit',
      note: L(
        'صنف مبكر شبه جاف، يتحمل الحرارة، مناسب للأكل والتخزين.',
        'Variété précoce semi-sèche, résistante à la chaleur, bonne fraîche et conservation.',
        'Early semi-dry variety, heat-tolerant, good fresh and for storage.'
      )
    },
    {
      id: 'kentichi',
      name: L('الكنتيشي', 'Kentichi', 'Kentichi'),
      region: 'south',
      use: 'dry',
      note: L(
        'صنف جاف غني بالسكر، ممتاز للتخزين الطويل وللتصدير.',
        'Variété sèche riche en sucre, excellente pour longue conservation et export.',
        'Dry, sugar-rich variety, excellent for long storage and export.'
      )
    }
  ],
  stages: [
    {
      at: 0,
      name: L('اختيار الفسيلة والغرس', 'Choisir le rejet et planter', 'Choosing the offshoot and planting'),
      desc: L(
        'اختر فسيلة من نخلة أم سليمة، وزنها 10–20 كغ، بجذور نشطة وقاعدة نظيفة. احفر حفرة واسعة، ضع رملًا وcompostًا، واغرس الفسيلة بحيث تكون قاعدة السعف فوق سطح التربة.',
        'Choisissez un rejet de 10–20 kg, prélevé sur un palmier sain, avec racines actives et base propre. Crevez un large trou, mélangez sable et compost et plantez la base des palmes au-dessus du sol.',
        'Choose a 10–20 kg offshoot from a healthy mother palm, with active roots and a clean base. Dig wide, mix sand and compost, and keep the frond base above soil.'
      ),
      tip: L(
        'الغرس في الربيع أو الخريف. ثبّت الفسيلة جيدًا واسقِ بانتظام حتى تتجذر.',
        'Plantez au printemps ou en automne. Tuteurez fermement et arrosez régulièrement jusqu’à l’enracinement.',
        'Plant in spring or autumn. Stake firmly and water regularly until rooted.'
      ),
      needs: [
        L('فسيلة سليمة', 'Rejet sain', 'Healthy offshoot'),
        L('حفرة واسعة ورمل', 'Trou large et sable', 'Wide hole and sand'),
        L('دعامة قوية', 'Tuteur solide', 'Strong support')
      ]
    },
    {
      at: 0.12,
      name: L('التأسيس', 'L’installation', 'Establishment'),
      desc: L(
        'في السنة الأولى تتكون الجذور قبل نمو السعف. حافظ على رطوبة التربة دون غمر القاعدة، ووفّر ظلًا خفيفًا في المناطق الحارة جدًا.',
        'La première année, les racines s’installent avant les palmes. Gardez le sol humide sans noyer la base et ombragez légèrement en zone très chaude.',
        'In year one roots establish before fronds. Keep soil moist without drowning the base and provide light shade in very hot areas.'
      ),
      tip: L(
        'لا تدفن قاعدة السعف؛ التعفن يبدأ من الرطوبة المحتجزة.',
        'N’enterrez pas la base des palmes ; la pourriture commence par l’humidité piégée.',
        'Do not bury the frond base; rot starts with trapped moisture.'
      ),
      needs: [
        L('ري منتظم', 'Irrigation régulière', 'Regular irrigation'),
        L('تصريف جيد', 'Bon drainage', 'Good drainage'),
        L('ظل خفيف', 'Ombrage léger', 'Light shade')
      ]
    },
    {
      at: 0.3,
      name: L('نمو الساق والسعف', 'Croissance du tronc et des palmes', 'Trunk and frond growth'),
      desc: L(
        'تبدأ الساق بالارتفاع ويتشكل التاج. احذف السعف الجاف والفسائل الزائدة، واترك 20–25 سعفة خضراء قوية. لا تقص السعف الأخضر إلا عند الضرورة.',
        'Le tronc monte et la couronne se forme. Retirez les palmes sèches et les rejets excédentaires, en gardant 20–25 palmes vertes. Ne coupez pas les palmes saines sans raison.',
        'The trunk rises and the crown forms. Remove dry fronds and excess offshoots, keeping 20–25 healthy green fronds. Do not cut healthy fronds without reason.'
      ),
      tip: L(
        'احذف الفسائل الزائدة مبكرًا حتى لا تنافس النخلة الأم على الماء والغذاء.',
        'Retirez tôt les rejets excédentaires pour éviter la concurrence avec le palmier mère.',
        'Remove excess offshoots early so they do not compete with the mother palm.'
      ),
      needs: [
        L('إزالة السعف الجاف', 'Retrait des palmes sèches', 'Dry frond removal'),
        L('إزالة الفسائل الزائدة', 'Retrait des rejets', 'Excess offshoot removal'),
        L('ري عميق', 'Irrigation profonde', 'Deep irrigation')
      ]
    },
    {
      at: 0.5,
      name: L('الإزهار والتلقيح', 'Floraison et pollinisation', 'Flowering and pollination'),
      desc: L(
        'تظهر النورات الذكرية والأنثوية. في الواحات يُلقّح النخيل يدويًا: تُقطع النورة الذكرية وتُوضع بين سعف النورة الأنثوية في الصباح الباكر.',
        'Les inflorescences mâles et femelles apparaissent. Dans les oasis, la pollinisation est manuelle : on place les épis mâles dans la couronne femelle tôt le matin.',
        'Male and female inflorescences appear. In oases, pollination is manual: male spikes are placed in the female crown early in the morning.'
      ),
      tip: L(
        'التلقيح في الصباح الباكر وبعد يومين من تفتح النورة الأنثوية يعطي أفضل عقد.',
        'Pollinisez tôt le matin, deux jours après l’ouverture de l’inflorescence femelle.',
        'Pollinate early in the morning, about two days after the female inflorescence opens.'
      ),
      needs: [
        L('نورات ذكرية', 'Épis mâles', 'Male spikes'),
        L('تلقيح يدوي', 'Pollinisation manuelle', 'Hand pollination'),
        L('طقس هادئ', 'Temps calme', 'Calm weather')
      ]
    },
    {
      at: 0.68,
      name: L('أول محصول', 'Première récolte', 'First harvest'),
      desc: L(
        'تنمو العراجين وتتلون التمور. تُحزم العراجين أو تُغطى لحمايتها، وتُقطف الأصناف المبكرة عند اكتمال اللون. التمر الجاف يُترك على النخلة حتى يجف.',
        'Les régimes grossissent et les dattes se colorent. Les régimes sont attachés ou protégés ; les variétés précoces se cueillent à pleine couleur. Les dattes sèches restent sur le palmier.',
        'Bunches swell and dates colour. Bunches are tied or protected; early varieties are picked at full colour. Dry dates are left on the palm to dry.'
      ),
      tip: L(
        'اقطف برفق ولا تُسقط العراجين؛ التمر المجروح يتلف بسرعة.',
        'Cueillez doucement sans faire tomber les régimes ; les dattes meurtries s’abîment vite.',
        'Pick gently and do not drop bunches; bruised dates spoil quickly.'
      ),
      needs: [
        L('حبال وأكياس حماية', 'Liens et filets', 'Ties and protective bags'),
        L('سلالم آمنة', 'Échelles sûres', 'Safe ladders'),
        L('صناديق تهوية', 'Caisses aérées', 'Ventilated crates')
      ]
    },
    {
      at: 0.88,
      name: L('نخلة ناضجة', 'Palmier adulte', 'Mature palm'),
      desc: L(
        'بعد 5–7 سنوات تبدأ النخلة إنتاجها المنتظم. حافظ على تاج نظيف، ووازن الري والتسميد، واحذف الفسائل إلا ما تريد به تجديد الواحة.',
        'Après 5–7 ans, la production devient régulière. Gardez une couronne propre, équilibrez eau et engrais et retirez les rejets sauf pour renouveler l’oasis.',
        'After 5–7 years production becomes regular. Keep a clean crown, balance water and fertiliser, and remove offshoots except for renewing the oasis.'
      ),
      tip: L(
        'النخيل يثمر لعقود؛ الاستثمار في الري والتلقيح والصحة أفضل من التوسع السريع.',
        'Le palmier produit pendant des décennies ; investissez dans l’eau, la pollinisation et la santé.',
        'Date palms crop for decades; invest in water, pollination, and health.'
      ),
      needs: [
        L('تقليم السعف الجاف', 'Taille des palmes sèches', 'Dry frond pruning'),
        L('تلقيح سنوي', 'Pollinisation annuelle', 'Annual pollination'),
        L('حصاد وتجفيف', 'Récolte et séchage', 'Harvest and drying')
      ]
    }
  ],
  calendar: [
    {
      tasks: [
        { cat: 'prune', text: L('احذف السعف الجاف والعراجين القديمة.', 'Retirez les palmes sèches et anciens régimes.', 'Remove dry fronds and old bunches.') },
        { cat: 'protect', text: L('احمِ الفسائل الصغيرة من البرد في الواحات الشمالية.', 'Protégez les jeunes rejets du froid dans les oasis du nord.', 'Protect young offshoots from cold in northern oases.') }
      ],
      tip: L(
        'نظّف قاعدة النخلة ولا تترك بقايا عضوية رطبة.',
        'Nettoyez la base du palmier et évitez les débris organiques humides.',
        'Clean the palm base and avoid wet organic debris.'
      )
    },
    {
      tasks: [
        { cat: 'fertilize', text: L('أضف compostًا وسمادًا بوتاسيًا حول النخلة.', 'Apportez compost et engrais potassique autour du palmier.', 'Apply compost and potassium fertiliser around the palm.') },
        { cat: 'irrigate', text: L('ابدأ الري العميق قبل موسم النمو.', 'Commencez l’irrigation profonde avant la croissance.', 'Start deep irrigation before the growing season.') }
      ],
      tip: L(
        'النخيل يحتاج ماءً أكثر مما يبدو؛ الري السطحي لا يكفي.',
        'Le palmier demande plus d’eau qu’il n’y paraît ; l’arrosage superficiel ne suffit pas.',
        'Date palm needs more water than it seems; surface watering is not enough.'
      )
    },
    {
      tasks: [
        { cat: 'plant', text: L('اغرس الفسائل الجديدة في بداية الربيع.', 'Plantez les nouveaux rejets au début du printemps.', 'Plant new offshoots in early spring.') },
        { cat: 'pest', text: L('راقب سوسة النخيل الحمراء عند قاعدة الساق.', 'Surveillez le charançon rouge à la base du tronc.', 'Watch for red palm weevil at the trunk base.') }
      ],
      tip: L(
        'افحص الفسائل قبل الغرس؛ لا تنقل إصابة إلى واحتك.',
        'Inspectez les rejets avant plantation ; ne transportez pas d’infestation.',
        'Inspect offshoots before planting; do not carry infestation into your oasis.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('واصل الري العميق بانتظام.', 'Continuez l’irrigation profonde régulière.', 'Continue deep, regular irrigation.') },
        { cat: 'pest', text: L('علّق مصائد سوسة النخيل وراقب النورات.', 'Posez des pièges à charançon et surveillez les inflorescences.', 'Hang weevil traps and monitor inflorescences.') }
      ],
      tip: L(
        'الملوحة العالية تتحملها النخلة لكنها تقلل الإنتاج؛ راقب تصريف التربة.',
        'Le palmier tolère le sel mais moins bien l’excès ; surveillez le drainage.',
        'Date palm tolerates salt but excess reduces yield; monitor drainage.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على ريّ منتظم أثناء نمو العراجين.', 'Maintenez une irrigation régulière pendant le grossissement.', 'Keep irrigation steady during bunch swell.') },
        { cat: 'protect', text: L('اربط العراجين واحمها من الرياح.', 'Attachez les régimes et protégez-les du vent.', 'Tie bunches and protect them from wind.') }
      ],
      tip: L(
        'الري المتذبذب يسبب تساقط التمر قبل النضج.',
        'Une irrigation irrégulière fait chuter les dattes avant maturité.',
        'Irregular irrigation causes dates to drop before ripening.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('واصل الري في الحرارة العالية.', 'Continuez l’irrigation par forte chaleur.', 'Continue irrigation in high heat.') },
        { cat: 'pest', text: L('راقب البوفروة والحشرات على السعف.', 'Surveillez la cochenille blanche et les insectes sur les palmes.', 'Watch white scale and insects on fronds.') }
      ],
      tip: L(
        'الري في الصباح الباكر يقلل التبخر والإجهاد الحراري.',
        'Irriguez tôt le matin pour réduire évaporation et stress thermique.',
        'Irrigate early morning to reduce evaporation and heat stress.'
      )
    },
    {
      tasks: [
        { cat: 'irrigate', text: L('حافظ على الري دون إغراق القاعدة.', 'Maintenez l’irrigation sans noyer la base.', 'Keep irrigation without drowning the base.') },
        { cat: 'harvest', text: L('جهّز الحصاد وافحص نضج الأصناف المبكرة.', 'Préparez la récolte et vérifiez la maturité des variétés précoces.', 'Prepare harvest and check early variety maturity.') }
      ],
      tip: L(
        'احجز عمال الحصاد والسلالم مسبقًا؛ التمر لا ينتظر.',
        'Réservez main-d’œuvre et échelles ; les dattes n’attendent pas.',
        'Book harvest labour and ladders early; dates do not wait.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ قطف الأصناف المبكرة.', 'Commencez la récolte des variétés précoces.', 'Start picking early varieties.') },
        { cat: 'irrigate', text: L('قلّل الري قليلًا مع بداية النضج.', 'Réduisez légèrement l’irrigation au début de la maturation.', 'Reduce irrigation slightly as ripening begins.') }
      ],
      tip: L(
        'اقطف في الصباح الباكر وضع التمر في الظل فورًا.',
        'Cueillez tôt le matin et mettez les dattes à l’ombre aussitôt.',
        'Pick early morning and shade dates immediately.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('ابدأ حصاد دقلة النور عند اكتمال النضج.', 'Commencez la récolte de Deglet Nour à pleine maturité.', 'Start Deglet Nour harvest at full maturity.') },
        { cat: 'soil', text: L('نظّف الأرض تحت النخيل استعدادًا للتجفيف.', 'Nettoyez le sol sous les palmiers avant séchage.', 'Clean the ground under palms before drying.') }
      ],
      tip: L(
        'دقلة النور تحتاج عناية خاصة؛ لا تكدسها وهي رطبة.',
        'Deglet Nour demande des soins particuliers ; ne l’empilez pas humide.',
        'Deglet Nour needs special care; do not stack it wet.'
      )
    },
    {
      tasks: [
        { cat: 'harvest', text: L('أكمل الحصاد وجفّف التمر في الظل.', 'Terminez la récolte et séchez les dattes à l’ombre.', 'Finish harvest and dry dates in shade.') },
        { cat: 'irrigate', text: L('اسقِ بعد الحصاد لدعم النخلة.', 'Irriguez après récolte pour soutenir le palmier.', 'Irrigate after harvest to support the palm.') }
      ],
      tip: L(
        'التجفيف المتساوي يحفظ اللون والطعم ويقلل التلف.',
        'Un séchage régulier préserve couleur et goût et limite les pertes.',
        'Even drying preserves colour and flavour and reduces loss.'
      )
    },
    {
      tasks: [
        { cat: 'prune', text: L('احذف السعف الجاف والفسائل غير المرغوبة.', 'Retirez palmes sèches et rejets indésirables.', 'Remove dry fronds and unwanted offshoots.') },
        { cat: 'fertilize', text: L('أضف المادة العضوية والسماد البوتاسي.', 'Apportez matière organique et engrais potassique.', 'Apply organic matter and potassium fertiliser.') }
      ],
      tip: L(
        'احتفظ بسجل لكل نخلة: الصنف، التلقيح، المحصول.',
        'Tenez un registre par palmier : variété, pollinisation, récolte.',
        'Keep a record per palm: variety, pollination, yield.'
      )
    },
    {
      tasks: [
        { cat: 'protect', text: L('احمِ الفسائل من البرد والرياح.', 'Protégez les rejets du froid et du vent.', 'Protect offshoots from cold and wind.') },
        { cat: 'soil', text: L('افحص التصريف والملوحة قبل الشتاء.', 'Vérifiez drainage et salinité avant l’hiver.', 'Check drainage and salinity before winter.') }
      ],
      tip: L(
        'النخيل طويل العمر؛ استثمر في صحة التربة لا في المعالجات السريعة.',
        'Le palmier vit longtemps ; investissez dans la santé du sol.',
        'Date palms live long; invest in soil health, not quick fixes.'
      )
    }
  ],
  guidance: {
    irrigation: L(
      'النخيل يحتاج ريًا عميقًا ومنتظمًا، خصوصًا أثناء نمو العراجين. في الواحات يُستخدم الري بالغمر أو الأحواض، والتنقيط ممكن مع تصميم مناسب. راقب الملوحة والصرف.',
      'Le palmier exige une irrigation profonde et régulière, surtout pendant le grossissement. Dans les oasis, on utilise submersion ou cuvettes ; le goutte-à-goutte est possible avec un bon design.',
      'Date palm needs deep, regular irrigation, especially during bunch swell. Oases use flooding or basins; drip is possible with good design.'
    ),
    fertilizing: L(
      'compost سنوي، بوتاسيوم مهم لجودة التمر، وآزوت معتدل في الربيع. في التربة الرملية قسّم الكميات على دفعات.',
      'Compost annuel, potassium essentiel à la qualité des dattes et azote modéré au printemps. En sol sableux, fractionnez les apports.',
      'Annual compost, potassium for date quality, and moderate spring nitrogen. On sandy soil, split applications.'
    ),
    pruning: L(
      'احذف السعف الجاف والعراجين القديمة، واترك 20–25 سعفة خضراء. أزل الفسائل غير المرغوبة. لا تقص السعف الأخضر إلا للضرورة.',
      'Retirez palmes sèches et anciens régimes, gardez 20–25 palmes vertes. Supprimez les rejets indésirables. Ne coupez pas les palmes saines sans nécessité.',
      'Remove dry fronds and old bunches, keeping 20–25 green fronds. Remove unwanted offshoots. Do not cut healthy fronds unnecessarily.'
    ),
    soil: L(
      'تربة عميقة جيدة التصريف، تتحمل الملوحة لكن الإنتاج يقل مع الملح الزائد. الرمل والطين الرملي مناسبان. راقب مستوى الماء الأرضي.',
      'Sol profond et drainé, tolérant au sel mais production réduite en excès. Sable et argile sableuse conviennent. Surveillez la nappe.',
      'Deep, drained soil; tolerates salt but excess reduces yield. Sand and sandy clay suit. Watch the water table.'
    ),
    pests: [
      {
        name: L('سوسة النخيل الحمراء', 'Charançon rouge', 'Red palm weevil'),
        signs: L('ثقوب في الساق، سائل بني، سعف ذابل، وصوت أكل داخل الجذع.', 'Trous dans le tronc, liquide brun, palmes flétries et bruit de forage.', 'Holes in the trunk, brown liquid, wilting fronds, and feeding noise inside.'),
        action: L('افحص شهريًا، استخدم مصائد فرمونية، واحذف النخلة المصابة واحرقها بعيدًا.', 'Inspectez chaque mois, utilisez des pièges à phéromones et détruisez les palmiers atteints.', 'Inspect monthly, use pheromone traps, and destroy affected palms away from the oasis.')
      },
      {
        name: L('البوفروة', 'Cochenille blanche', 'White scale'),
        signs: L('طبقة بيضاء على السعف، اصفرار، وضعف النمو.', 'Pellicule blanche sur les palmes, jaunissement et croissance faible.', 'White coating on fronds, yellowing, and weak growth.'),
        action: L('قلّم السعف المصاب، حسّن التهوية، واستخدم زيتًا معدنيًا عند الضرورة.', 'Taillez les palmes atteintes, aérez et utilisez une huile minérale si nécessaire.', 'Prune affected fronds, improve airflow, and use mineral oil if needed.')
      },
      {
        name: L('عثة التمر', 'Ver de la datte', 'Date moth'),
        signs: L('ثقوب في التمر، خيوط حريرية، ويرقات داخل العرجون.', 'Trous dans les dattes, fils soyeux et larves dans le régime.', 'Holes in dates, silk threads, and larvae in the bunch.'),
        action: L('اغلق العراجين، اجمع التمر المصاب، ونظّف مخزن التمر جيدًا.', 'Protégez les régimes, ramassez les dattes atteintes et nettoyez le stockage.', 'Protect bunches, collect affected dates, and clean storage thoroughly.')
      }
    ]
  },
  scene: {
    type: 'palm',
    height: 5.2,
    trunkHeight: 4.1,
    trunkRadius: 0.24,
    branches: 22,
    spread: 1.15,
    leafCount: 22,
    leafSize: 1.75,
    leafColor: '#4f7438',
    leafColor2: '#6f8f45',
    fruitCount: 150,
    fruitColor: '#c98a35',
    fruitColor2: '#a8641f',
    fruitSize: 0.1,
    fruitShape: 'date',
    flower: null,
    ground: '#b39b68',
    backdropTint: '#f0d9b3'
  }
};
