import { type Language, type PageId } from '../types';

export const ARABIC_INTRODUCTION_PARAGRAPHS = [
  'تُعد المانجو من أهم المحاصيل الزراعية التي تشتهر بها محافظة الإسماعيلية، فهي ليست مجرد فاكهة محببة للجميع، بل تمثل جزءًا من هوية المحافظة وتراثها الزراعي، كما تتميز المانجو الإسماعيلاوي بجودتها العالية وطعمها المميز وتنوع أصنافها، مما يجعلها من أشهر وأفضل أنواع المانجو في مصر.',
  'وانطلاقًا من أهمية المانجو الإسماعيلاوي وحرصًا منا على إبراز قيمتها ومساعدة كل المهتمين بها، قام طلاب الصف التاسع G9 بالمدرسة المصرية اليابانية بالإسماعيلية بإطلاق تطبيق إلكتروني يهدف إلى خدمة محبي المانجو والمهتمين بزراعتها وشرائها والتعرف على أنواعها المختلفة.',
  'يسعى التطبيق إلى توفير المعلومات التي يحتاجها المستخدمون عن المانجو الإسماعيلاوي، والتعريف بأصنافها ومميزاتها، وتسهيل الوصول إلى المعلومات والخدمات المتعلقة بها، من خلال استخدام التكنولوجيا الحديثة.',
  'ويأتي هذا المشروع إيمانًا منا بأن طلاب اليوم قادرون على تقديم أفكار مبتكرة تخدم مجتمعهم، وتساهم في الحفاظ على تراث محافظتهم والترويج لواحد من أهم منتجاتها المميزة.',
  'نحن طلاب G9، نفخر بمانجو الإسماعيلية، ونسعى من خلال التكنولوجيا إلى جعلها أكثر انتشارًا ووصولًا لكل المهتمين بها.',
];

export const ENGLISH_INTRODUCTION_PARAGRAPHS = [
  'Mango is one of the most important agricultural crops for which Ismailia Governorate is famous. It is not merely a fruit loved by everyone; it represents part of the governorate’s identity and agricultural heritage. Ismailia mango is distinguished by its high quality, signature taste, and rich diversity of varieties, making it among the most famous and finest mangoes in Egypt.',
  'Building on the importance of Ismailia mango and our commitment to highlighting its value and assisting everyone interested in it, Grade 9 (G9) students at the Egyptian Japanese School in Ismailia launched an interactive digital application dedicated to serving mango lovers as well as those interested in cultivating, purchasing, and learning about its different varieties.',
  'The application seeks to provide the information users need about Ismailia mango, introduce its varieties and distinctive characteristics, and make related information and services easier to access through the use of modern technology.',
  'This project comes from our belief that today’s students are capable of presenting innovative ideas that serve their community, contribute to preserving their governorate’s heritage, and promote one of its most prized signature products.',
  'We, the G9 students, are proud of Ismailia’s mangoes and strive through technology to make them more widely known and accessible to everyone who appreciates them.',
];

export const NAV_ITEMS: Array<{ id: PageId; labelEn: string; labelAr: string; group: 'main' | 'guide' | 'user' }> = [
  { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية', group: 'main' },
  { id: 'varieties', labelEn: 'Mango Varieties', labelAr: 'أصناف المانجو', group: 'guide' },
  { id: 'history', labelEn: 'Mango History', labelAr: 'تاريخ المانجو', group: 'guide' },
  { id: 'ismailia', labelEn: 'Ismailia Mango', labelAr: 'مانجو الإسماعيلية', group: 'guide' },
  { id: 'farm', labelEn: 'Explore Mango Farms', labelAr: 'مزارع المانجو بالإسماعيلية', group: 'guide' },
  { id: 'economy', labelEn: 'Economic Importance', labelAr: 'الأهمية الاقتصادية', group: 'guide' },
  { id: 'statistics', labelEn: 'Cultivation Statistics', labelAr: 'إحصائيات الزراعة', group: 'guide' },
  { id: 'benefits', labelEn: 'Mango Benefits', labelAr: 'فوائد المانجو', group: 'guide' },
  { id: 'games', labelEn: 'Games & Quizzes', labelAr: 'الألعاب والاختبارات', group: 'main' },
  { id: 'rewards', labelEn: 'My Rewards', labelAr: 'مكافآتي', group: 'main' },
  { id: 'account', labelEn: 'My Account', labelAr: 'حسابي', group: 'user' },
  { id: 'support', labelEn: 'Technical Support', labelAr: 'الدعم الفني', group: 'main' },
];

export const UI_TEXT: Record<
  Language,
  {
    brandTitle: string;
    brandSubtitle: string;
    credits: string;
    exploreCta: string;
    discoverMenu: string;
    allSections: string;
    supportButton: string;
    heroTag: string;
    heroHeadline: string;
    heroSummary: string;
    introHeading: string;
    galleryHeading: string;
    gallerySubtitle: string;
    directoryHeading: string;
    directorySubtitle: string;
    varietiesTitle: string;
    varietiesSubtitle: string;
    filterAll: string;
    filterForeign: string;
    filterLocal: string;
    searchPlaceholder: string;
    foreignSectionTitle: string;
    localSectionTitle: string;
    localNotice: string;
    shapeLabel: string;
    colorLabel: string;
    fleshLabel: string;
    tasteLabel: string;
    usesLabel: string;
    advantageLabel: string;
    weightLabel: string;
    viewDetails: string;
    closeModal: string;
    historyTitle: string;
    historySubtitle: string;
    ismailiaTitle: string;
    ismailiaSubtitle: string;
    farmTitle: string;
    farmSubtitle: string;
    economyTitle: string;
    economySubtitle: string;
    statsTitle: string;
    statsSubtitle: string;
    benefitsTitle: string;
    benefitsSubtitle: string;
    gamesTitle: string;
    gamesSubtitle: string;
    rewardsTitle: string;
    rewardsSubtitle: string;
    accountTitle: string;
    accountSubtitle: string;
    supportTitle: string;
    supportSubtitle: string;
    signInWithGoogle: string;
    pointsUnit: string;
    loading: string;
  }
> = {
  en: {
    brandTitle: 'MANKAY🥭MANGO',
    brandSubtitle: 'An interactive bilingual guide to Ismailia mangoes, varieties, history, statistics, nutrition, and learning games.',
    credits: 'Prepared by Grade 9 (G9) students, Egyptian Japanese School – Ismailia',
    exploreCta: 'Explore MANKAY🥭MANGO',
    discoverMenu: 'Mango Guide',
    allSections: 'All Sections',
    supportButton: 'Support',
    heroTag: 'Ismailia Heritage · Grade 9 Student Project',
    heroHeadline: 'Discover the Golden Harvest of Ismailia',
    heroSummary:
      'Explore foreign and Egyptian mango varieties, trace 4,000 years of history, inspect 2026 Ismailia cultivation figures, and earn your Mango Master certificate through interactive games.',
    introHeading: 'Welcome to MANKAY🥭MANGO',
    galleryHeading: 'From Ismailia Orchards to Your Screen',
    gallerySubtitle: 'Fresh harvests, woven palm baskets, and renowned varieties grown across Ismailia.',
    directoryHeading: 'Explore Every Chapter',
    directorySubtitle: 'Jump directly into any section of the MANKAY🥭MANGO educational platform.',
    varietiesTitle: 'Mango Varieties',
    varietiesSubtitle: 'Compare imported cultivars grown in modern orchards with classic Ismailia and Egyptian varieties.',
    filterAll: 'All Varieties',
    filterForeign: 'Foreign Varieties',
    filterLocal: 'Ismailia & Egyptian',
    searchPlaceholder: 'Search varieties by name or flavor...',
    foreignSectionTitle: 'Foreign Mango Varieties',
    localSectionTitle: 'Ismailia & Egyptian Mango Varieties',
    localNotice:
      'Only verified facts are presented below. Unconfirmed measurements or technical figures are explicitly labeled "Information to be confirmed" rather than guessed.',
    shapeLabel: 'Shape',
    colorLabel: 'Color',
    fleshLabel: 'Flesh',
    tasteLabel: 'Taste',
    usesLabel: 'Uses',
    advantageLabel: 'Main Advantage',
    weightLabel: 'Average Fruit Weight',
    viewDetails: 'View Full Details',
    closeModal: 'Close',
    historyTitle: 'Historical Stages of Mango Cultivation in Ismailia',
    historySubtitle: 'Trace mango’s introduction to Egypt in the 19th century through its expansion and festival heritage in Ismailia.',
    ismailiaTitle: 'Ismailia Mango',
    ismailiaSubtitle: 'Why Ismailia Governorate is Egypt’s heartland for mango heritage, festivals, and agricultural pride.',
    farmTitle: 'Explore Mango Farms in Ismailia',
    farmSubtitle: 'Discover Salah Heisam Farm, Shagie Farms, and Engineer Ahmed Tolba Farm with verified activities, photo galleries, and interactive Google Maps.',
    economyTitle: 'Economic Importance of Mango',
    economySubtitle: 'Five ways mango cultivation strengthens livelihoods, trade, exports, and tourism in Ismailia.',
    statsTitle: 'Ismailia Mango Cultivation Statistics – 2026',
    statsSubtitle: 'Area expansion, calculated growth, and production ranges based on supplied 2026 Mango Festival figures.',
    benefitsTitle: 'Mango Nutritional Benefits',
    benefitsSubtitle: 'Verified nutritional profile and balanced-diet role of fresh mango for students and families.',
    gamesTitle: 'Games & Quizzes',
    gamesSubtitle: 'Advance through 3 progressive levels across five interactive games and earn points toward your certificates.',
    rewardsTitle: 'My Rewards & Certificate',
    rewardsSubtitle: 'Track your points, unlock all five personalized badge certificates in your name, and claim your Mango Master certificate at 500 points.',
    accountTitle: 'My Account',
    accountSubtitle: 'Sign in with Google or email to save your progress, points, badges, language, and certificate across sessions.',
    supportTitle: 'Technical Support',
    supportSubtitle: 'Reach out to the Grade 9 MANKAY🥭MANGO project team with questions, feedback, or technical issues.',
    signInWithGoogle: 'Sign in with Google',
    pointsUnit: 'pts',
    loading: 'Loading...',
  },
  ar: {
    brandTitle: 'MANKAY🥭MANGO',
    brandSubtitle: 'دليل تفاعلي ثنائي اللغة للتعريف بمانجو الإسماعيلية وأصنافها وتاريخها وإحصائياتها وفوائدها مع ألعاب تعليمية.',
    credits: 'إعداد طلاب الصف التاسع (G9) – المدرسة المصرية اليابانية بالإسماعيلية',
    exploreCta: 'استكشف MANKAY🥭MANGO',
    discoverMenu: 'دليل المانجو',
    allSections: 'جميع الأقسام',
    supportButton: 'الدعم الفني',
    heroTag: 'تراث الإسماعيلية · مشروع طلاب الصف التاسع',
    heroHeadline: 'اكتشف الحصاد الذهبي لمانجو الإسماعيلية',
    heroSummary:
      'تعرّف على الأصناف الأجنبية والمصرية، وتتبّع رحلة المانجو عبر 4,000 عام، واستعرض إحصائيات زراعة 2026، واجمع النقاط لتحصل على شهادة خبير المانجو.',
    introHeading: 'مرحبًا بكم في MANKAY🥭MANGO',
    galleryHeading: 'من مزارع الإسماعيلية إلى شاشتك',
    gallerySubtitle: 'مشاهد حية من موسم الحصاد وأقفاص المانجو وأشهر الأصناف المزروعة في الإسماعيلية.',
    directoryHeading: 'استكشف أقسام التطبيق',
    directorySubtitle: 'انتقل مباشرةً إلى أي قسم من أقسام منصة MANKAY🥭MANGO التعليمية.',
    varietiesTitle: 'أصناف المانجو',
    varietiesSubtitle: 'قارن بين الأصناف الأجنبية الحديثة والأصناف المصرية والإسماعيلاوية الأصيلة.',
    filterAll: 'جميع الأصناف',
    filterForeign: 'الأصناف الأجنبية',
    filterLocal: 'أصناف الإسماعيلية ومصر',
    searchPlaceholder: 'ابحث باسم الصنف أو الطعم...',
    foreignSectionTitle: 'أصناف المانجو الأجنبية',
    localSectionTitle: 'أصناف المانجو الإسماعيلاوية والمصرية',
    localNotice:
      'نلتزم بعرض المعلومات المؤكدة فقط؛ وأي تفاصيل كمية أو مواصفات غير مؤكدة تُعرض بوضوح بعبارة «معلومات قيد التأكيد» دون تخمين.',
    shapeLabel: 'الشكل',
    colorLabel: 'اللون',
    fleshLabel: 'خصائص اللب',
    tasteLabel: 'الطعم',
    usesLabel: 'الاستخدامات',
    advantageLabel: 'أهم المميزات',
    weightLabel: 'متوسط وزن الثمرة',
    viewDetails: 'عرض التفاصيل الكاملة',
    closeModal: 'إغلاق',
    historyTitle: 'المراحل التاريخية لتطور زراعة المانجو في الإسماعيلية',
    historySubtitle: 'تتبّع مراحل دخول المانجو إلى مصر في القرن التاسع عشر وتطور زراعتها وانتشارها في الإسماعيلية حتى أصبحت رمزًا للمحافظة.',
    ismailiaTitle: 'مانجو الإسماعيلية',
    ismailiaSubtitle: 'لماذا تُعد محافظة الإسماعيلية عاصمة المانجو في مصر وموطن مهرجانها السنوي.',
    farmTitle: 'اكتشف مزارع المانجو في الإسماعيلية',
    farmSubtitle: 'تعرّف على مزرعة صلاح هيصم ومزارع شجيع ومزرعة المهندس أحمد طلبة مع الأنشطة الموثقة ومعارض الصور وخرائط جوجل التفاعلية لكل مزرعة.',
    economyTitle: 'الأهمية الاقتصادية للمانجو',
    economySubtitle: 'خمس ركائز توضح دور زراعة المانجو في دعم الدخل وفرص العمل والتجارة والتصدير والسياحة.',
    statsTitle: 'إحصائيات زراعة المانجو بالإسماعيلية – 2026',
    statsSubtitle: 'المساحات المزروعة ونسبة الزيادة المحسوبة ومقارنة الإنتاج وفق البيانات المُعلنة لعام 2026.',
    benefitsTitle: 'فوائد المانجو وقيمتها الغذائية',
    benefitsSubtitle: 'حقائق غذائية موثقة حول الفيتامينات والألياف والماء ودور الفاكهة في النظام الغذائي المتوازن.',
    gamesTitle: 'الألعاب والاختبارات التفاعلية',
    gamesSubtitle: 'تقدّم عبر 3 مستويات متدرجة في خمس ألعاب تفاعلية، واجمع النقاط لفتح الشهادات.',
    rewardsTitle: 'مكافآتي والشهادات',
    rewardsSubtitle: 'تابع مجموع نقاطك وافتح شهادات الأوسمة الخمس باسمك، واحصل على شهادة خبير المانجو عند الوصول إلى 500 نقطة.',
    accountTitle: 'حسابي',
    accountSubtitle: 'سجّل الدخول بحساب جوجل أو البريد الإلكتروني لحفظ نقاطك وشاراتك ولغتك المفضلة وشهادتك.',
    supportTitle: 'الدعم الفني',
    supportSubtitle: 'تواصل مع فريق مشروع MANKAY🥭MANGO لطلاب الصف التاسع للإجابة عن استفساراتك أو استقبال ملاحظاتك.',
    signInWithGoogle: 'تسجيل الدخول باستخدام Google',
    pointsUnit: 'نقطة',
    loading: 'جارٍ التحميل...',
  },
};
