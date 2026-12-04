/* ============================================================
   Agricultural reference data — Tunisia
   Localized labels are stored as { ar, fr, en } objects.
   ============================================================ */

export const L = (ar, fr, en) => ({ ar, fr, en });

export const REGIONS = {
  capbon: {
    id: 'capbon',
    name: L('الوطن القبلي', 'Cap Bon', 'Cap Bon'),
    climate: 'subhumid',
    rain: 450,
    summer: 29,
    winterMin: 8,
    frost: 0.15,
    salinity: 0.35,
    chill: 250,
    image: 'assets/img/hero-olive-grove.jpg',
    note: L(
      'مناخ ساحلي معتدل ورطوبة صيفية مفيدة للزيتون والحمضيات.',
      'Climat côtier doux et humidité estivale favorable à l’olivier et aux agrumes.',
      'Mild coastal climate with summer humidity that suits olives and citrus.'
    )
  },
  bizerte: {
    id: 'bizerte',
    name: L('بنزرت', 'Bizerte', 'Bizerte'),
    climate: 'humid',
    rain: 650,
    summer: 27,
    winterMin: 6,
    frost: 0.25,
    salinity: 0.2,
    chill: 350,
    image: 'assets/img/nursery-rows.jpg',
    note: L(
      'شمال رطب وأمطار وفيرة؛ راقب الصرف والأمراض الفطرية.',
      'Nord humide et pluies abondantes ; surveillez le drainage et les maladies fongiques.',
      'Humid north with ample rainfall; watch drainage and fungal disease.'
    )
  },
  beja: {
    id: 'beja',
    name: L('باجة', 'Béja', 'Béja'),
    climate: 'subhumid',
    rain: 600,
    summer: 31,
    winterMin: 4,
    frost: 0.45,
    salinity: 0.1,
    chill: 450,
    image: 'assets/img/ancient-olive-tree.jpg',
    note: L(
      'شتاء بارد وأمطار جيدة؛ احمِ الشتلات الصغيرة من الصقيع.',
      'Hiver froid et bonnes pluies ; protégez les jeunes plants du gel.',
      'Cold winter and good rainfall; protect young trees from frost.'
    )
  },
  sousse: {
    id: 'sousse',
    name: L('سوسة', 'Sousse', 'Sousse'),
    climate: 'semiarid',
    rain: 400,
    summer: 31,
    winterMin: 9,
    frost: 0.05,
    salinity: 0.35,
    chill: 200,
    image: 'assets/img/olive-branch.jpg',
    note: L(
      'ساحل وسط معتدل؛ الري التكميلي يحسّن حجم الثمار.',
      'Côte centrale douce ; l’irrigation d’appoint améliore le calibre des fruits.',
      'Mild central coast; supplemental irrigation improves fruit size.'
    )
  },
  kairouan: {
    id: 'kairouan',
    name: L('القيروان', 'Kairouan', 'Kairouan'),
    climate: 'semiarid',
    rain: 300,
    summer: 34,
    winterMin: 7,
    frost: 0.1,
    salinity: 0.4,
    chill: 180,
    image: 'assets/img/olive-grove-backdrop.jpg',
    note: L(
      'شبه جاف وحرارة صيفية عالية؛ المهاد والري بالتنقيط أساسيان.',
      'Semi-aride et forte chaleur estivale ; paillage et goutte-à-goutte essentiels.',
      'Semi-arid with high summer heat; mulching and drip irrigation are essential.'
    )
  },
  sfax: {
    id: 'sfax',
    name: L('صفاقس', 'Sfax', 'Sfax'),
    climate: 'arid',
    rain: 250,
    summer: 32,
    winterMin: 9,
    frost: 0.02,
    salinity: 0.55,
    chill: 150,
    image: 'assets/img/hero-olive-grove.jpg',
    note: L(
      'منطقة زيتون تقليدية؛ الملح والجفاف أبرز التحديات.',
      'Région oléicole historique ; le sel et la sécheresse sont les principaux défis.',
      'Historic olive region; salinity and drought are the main challenges.'
    )
  },
  gafsa: {
    id: 'gafsa',
    name: L('قفصة', 'Gafsa', 'Gafsa'),
    climate: 'arid',
    rain: 180,
    summer: 36,
    winterMin: 5,
    frost: 0.15,
    salinity: 0.6,
    chill: 120,
    image: 'assets/img/young-sapling.jpg',
    note: L(
      'داخل جاف؛ النخيل والرمان والزيتون الملائم للمناخ الأكثر جدوى.',
      'Intérieur aride ; palmier, grenadier et olivier adapté sont les plus viables.',
      'Arid interior; date palm, pomegranate, and adapted olive are the most viable.'
    )
  },
  tozeur: {
    id: 'tozeur',
    name: L('توزر', 'Tozeur', 'Tozeur'),
    climate: 'arid',
    rain: 120,
    summer: 37,
    winterMin: 6,
    frost: 0.05,
    salinity: 0.7,
    chill: 80,
    image: 'assets/img/nursery-trees.jpg',
    note: L(
      'واحة صحراوية؛ النخيل سيد المشهد والملوحة مرتفعة.',
      'Oasis saharienne ; le palmier-dattier domine et la salinité est élevée.',
      'Saharan oasis; date palm dominates and salinity is high.'
    )
  },
  kebili: {
    id: 'kebili',
    name: L('قبلي', 'Kébili', 'Kébili'),
    climate: 'arid',
    rain: 100,
    summer: 38,
    winterMin: 6,
    frost: 0.02,
    salinity: 0.75,
    chill: 60,
    image: 'assets/img/harvest-culture.jpg',
    note: L(
      'قلب واحات دقلة النور؛ الري والملوحة يحتاجان متابعة دقيقة.',
      'Cœur des oasis de Deglet Nour ; irrigation et salinité à suivre de près.',
      'Heart of the Deglet Nour oases; irrigation and salinity need close monitoring.'
    )
  },
  medenine: {
    id: 'medenine',
    name: L('مدنين', 'Médenine', 'Médenine'),
    climate: 'arid',
    rain: 150,
    summer: 33,
    winterMin: 8,
    frost: 0,
    salinity: 0.7,
    chill: 100,
    image: 'assets/img/ancient-olive-tree.jpg',
    note: L(
      'جنوب جاف ورياح؛ الزيتون والرمان والنخيل مع حماية من الريح.',
      'Sud aride et venteux ; olivier, grenadier et palmier avec brise-vent.',
      'Arid and windy south; olive, pomegranate, and date palm with windbreaks.'
    )
  }
};

export const SOILS = {
  clay: {
    id: 'clay',
    name: L('تربة طينية', 'Sol argileux', 'Clay soil'),
    retention: 0.85,
    drainage: 0.35,
    ph: 7.4,
    organic: 1.6,
    note: L(
      'تحتفظ بالماء لكن تصريفها بطيء؛ تجنب الري الزائد وحرّث التربة.',
      'Retient l’eau mais draine lentement ; évitez l’excès d’eau et travaillez le sol.',
      'Holds water but drains slowly; avoid overwatering and improve structure.'
    )
  },
  sandy: {
    id: 'sandy',
    name: L('تربة رملية', 'Sol sableux', 'Sandy soil'),
    retention: 0.3,
    drainage: 0.9,
    ph: 7.8,
    organic: 0.8,
    note: L(
      'تصريف سريع وفقدان للماء والسماد؛ أكثر من المادة العضوية والري المتكرر.',
      'Drainage rapide et pertes d’eau et d’engrais ; augmentez la matière organique et fractionnez l’irrigation.',
      'Fast drainage and nutrient loss; add organic matter and irrigate more often.'
    )
  },
  loam: {
    id: 'loam',
    name: L('تربة طميية', 'Sol limoneux', 'Loam soil'),
    retention: 0.6,
    drainage: 0.65,
    ph: 7.2,
    organic: 2.2,
    note: L(
      'توازن جيد بين الماء والهواء؛ أفضل قاعدة لمعظم الأشجار المثمرة.',
      'Bon équilibre eau/air ; la meilleure base pour la plupart des fruitiers.',
      'Good balance of water and air; the best base for most fruit trees.'
    )
  },
  calcareous: {
    id: 'calcareous',
    name: L('تربة كلسية', 'Sol calcaire', 'Calcareous soil'),
    retention: 0.45,
    drainage: 0.75,
    ph: 8.2,
    organic: 1.2,
    note: L(
      'قلوية وتُثبّت الحديد والزنك؛ استخدم الأسمدة العضوية والحديد المخلبي.',
      'Alcalin et bloque le fer et le zinc ; utilisez amendements organiques et fer chélaté.',
      'Alkaline and locks up iron and zinc; use organic matter and chelated iron.'
    )
  }
};

export const IRRIGATIONS = {
  rainfed: {
    id: 'rainfed',
    name: L('بعلية — بدون ري', 'Pluvial — sans irrigation', 'Rainfed — no irrigation'),
    efficiency: 0.55,
    supplement: 0,
    note: L(
      'تعتمد على الأمطار؛ راقب الجفاف الطويل وخطط لري إنقاذي عند الحاجة.',
      'Dépend de la pluie ; surveillez les sécheresses longues et prévoyez un secours.',
      'Relies on rainfall; watch long droughts and plan emergency irrigation.'
    )
  },
  drip: {
    id: 'drip',
    name: L('ري بالتنقيط', 'Goutte-à-goutte', 'Drip irrigation'),
    efficiency: 0.9,
    supplement: 320,
    note: L(
      'أفضل كفاءة للماء؛ نظّف المرشحات وافحص النقاطات بانتظام.',
      'Meilleure efficacité de l’eau ; nettoyez les filtres et vérifiez les goutteurs.',
      'Best water efficiency; clean filters and check emitters regularly.'
    )
  },
  furrow: {
    id: 'furrow',
    name: L('ري بالأحواض', 'Irrigation gravitaire', 'Furrow / basin'),
    efficiency: 0.65,
    supplement: 220,
    note: L(
      'مناسب للأشجار الكبيرة لكنه يستهلك ماءً أكثر؛ اضبط الأحواض جيدًا.',
      'Adapté aux grands arbres mais plus gourmand en eau ; soignez les cuvettes.',
      'Suits mature trees but uses more water; maintain the basins well.'
    )
  }
};

export const METHODS = {
  cutting: {
    id: 'cutting',
    name: L('عقل', 'Bouturage', 'Cuttings'),
    factor: 0.95,
    note: L(
      'عقل من خشب عمره سنة، بطول 20–25 سم، تُغرس في تربة خفيفة وتحت رشّ خفيف.',
      'Boutures d’un an, 20–25 cm, en substrat léger sous brumisation.',
      'One-year wood cuttings, 20–25 cm, in a light medium under mist.'
    )
  },
  graft: {
    id: 'graft',
    name: L('تطعيم', 'Greffage', 'Grafting'),
    factor: 1.0,
    note: L(
      'تطعيم الصنف المطلوب على أصل متوافق؛ نجاح التطعيم يتطلب أداة نظيفة وربطًا محكمًا.',
      'Greffage de la variété sur un porte-greffe compatible ; outil propre et ligature ferme.',
      'Graft the chosen variety onto a compatible rootstock; clean tools and firm tying.'
    )
  },
  sucker: {
    id: 'sucker',
    name: L('فسائل / خلفات', 'Rejets / drageons', 'Suckers / offshoots'),
    factor: 0.95,
    note: L(
      'افصل الفسيلة أو الخلفة مع جذورها، واغرسها في المكان النهائي مع الري الفوري.',
      'Séparez le rejet avec ses racines et plantez-le à sa place finale avec arrosage immédiat.',
      'Separate the sucker with its roots and plant it in its final spot with immediate watering.'
    )
  },
  seed: {
    id: 'seed',
    name: L('بذور', 'Semis', 'Seed'),
    factor: 0.8,
    note: L(
      'البذور أبطأ وتُنتج نباتًا غير مطابق للأم؛ استخدمها للتجارب أو الأصول.',
      'Le semis est plus lent et non conforme à la mère ; réservez-le aux essais ou porte-greffes.',
      'Seed is slower and not true-to-type; use it for trials or rootstocks.'
    )
  },
  nursery: {
    id: 'nursery',
    name: L('شتلة مشتل جاهزة', 'Plant de pépinière', 'Nursery plant'),
    factor: 1.05,
    note: L(
      'أسرع بداية وأقل مخاطرة؛ اختر شتلة مطعمة وسليمة الجذور من مشتل موثوق.',
      'Démarrage plus rapide et moins risqué ; choisissez un plant greffé sain en pépinière agréée.',
      'Fastest, lowest-risk start; choose a healthy grafted plant from a trusted nursery.'
    )
  }
};

/* Extra tasks generated by climate, salinity and irrigation. */
export const EXTRA_TASKS = [
  {
    id: 'frost-protect',
    month: 11,
    cat: 'protect',
    when: ctx => ctx.region.frost >= 0.2,
    text: L(
      'جهّز حماية من الصقيع للشتلات الصغيرة: أكياس أو قش حول الساق.',
      'Préparez la protection contre le gel des jeunes plants : voiles ou paille au pied.',
      'Prepare frost protection for young trees: covers or straw around the trunk.'
    )
  },
  {
    id: 'frost-check',
    month: 0,
    cat: 'protect',
    when: ctx => ctx.region.frost >= 0.2,
    text: L(
      'افحص أضرار الصقيع بعد الليالي الباردة وقلّم الأفرع المتضررة.',
      'Vérifiez les dégâts de gel après les nuits froides et taillez le bois atteint.',
      'Check frost damage after cold nights and prune damaged wood.'
    )
  },
  {
    id: 'salt-leach',
    month: 6,
    cat: 'irrigate',
    when: ctx => ctx.region.salinity >= 0.5,
    text: L(
      'اغسل الأملاح بري إضافي في الصباح الباكر، مع تصريف جيد.',
      'Lessivez les sels par un arrosage supplémentaire tôt le matin, avec bon drainage.',
      'Leach salts with extra early-morning irrigation and good drainage.'
    )
  },
  {
    id: 'salt-mulch',
    month: 5,
    cat: 'soil',
    when: ctx => ctx.region.salinity >= 0.5,
    text: L(
      'غطِّ التربة بالمهاد لتقليل تبخر الماء وتراكم الملح حول الجذور.',
      'Paillez pour réduire l’évaporation et l’accumulation de sel autour des racines.',
      'Mulch to reduce evaporation and salt accumulation around the roots.'
    )
  },
  {
    id: 'drip-flush',
    month: 2,
    cat: 'irrigate',
    when: ctx => ctx.irrigation.id === 'drip',
    text: L(
      'اغسل خطوط التنقيط والمرشحات وأصلح النقاطات المسدودة.',
      'Rincez les lignes et filtres du goutte-à-goutte et remplacez les goutteurs bouchés.',
      'Flush drip lines and filters and replace clogged emitters.'
    )
  },
  {
    id: 'drip-check',
    month: 5,
    cat: 'irrigate',
    when: ctx => ctx.irrigation.id === 'drip',
    text: L(
      'افحص ضغط الشبكة قبل ذروة الصيف ونظّف المرشح الرئيسي.',
      'Vérifiez la pression du réseau avant le pic estival et nettoyez le filtre principal.',
      'Check network pressure before peak summer and clean the main filter.'
    )
  },
  {
    id: 'rainfed-plan',
    month: 4,
    cat: 'irrigate',
    when: ctx => ctx.irrigation.id === 'rainfed' && ctx.region.rain < 300,
    text: L(
      'خطط لري إنقاذي محدود في الصيف، وابدأ بجمع مياه الأمطار إن أمكن.',
      'Prévoyez un arrosage de secours limité en été et collectez l’eau de pluie si possible.',
      'Plan limited emergency summer irrigation and harvest rainwater if possible.'
    )
  },
  {
    id: 'windbreak',
    month: 9,
    cat: 'plant',
    when: ctx => ctx.region.rain < 200,
    text: L(
      'ازرع مصدات رياح حول القطعة لحماية الأزهار والثمار من الرياح الجافة.',
      'Plantez des brise-vent autour de la parcelle contre les vents secs.',
      'Plant windbreaks around the plot against dry winds.'
    )
  },
  {
    id: 'heat-shade',
    month: 6,
    cat: 'protect',
    when: ctx => ctx.region.summer >= 35,
    text: L(
      'ظلّل الشتلات الصغيرة أو اطلي الساق بالطين الأبيض لتقليل حرارة الشمس.',
      'Ombragez les jeunes plants ou badigeonnez le tronc de blanc pour limiter la chaleur.',
      'Shade young trees or whitewash the trunk to reduce sun heat.'
    )
  }
];

export const SEASON_FACTOR = { winter: 0.25, spring: 0.6, summer: 1, autumn: 0.5 };
export const SEASON_KEYS = ['winter', 'spring', 'summer', 'autumn'];
export const MONTH_SEASONS = [
  'winter', 'winter', 'spring', 'spring', 'spring', 'summer',
  'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'
];
