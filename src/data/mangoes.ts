export interface MangoVariety {
  id: string;
  category: 'foreign' | 'local';
  nameEn: string;
  nameAr: string;
  imagePath?: string;
  illustrationType:
    | 'naomi'
    | 'keitt'
    | 'crimson'
    | 'kent'
    | 'tommy_atkins'
    | 'palmer'
    | 'heidi'
    | 'owais'
    | 'sokary'
    | 'zebda'
    | 'hindi'
    | 'fons'
    | 'mabrouka';
  shapeEn: string;
  shapeAr: string;
  colorEn: string;
  colorAr: string;
  fleshEn: string;
  fleshAr: string;
  tasteEn: string;
  tasteAr: string;
  usesEn: string;
  usesAr: string;
  advantageEn: string;
  advantageAr: string;
  weightEn: string;
  weightAr: string;
  accentHex: string;
  isVerifiedFull: boolean;
}

export const HERO_ORCHARD_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_5.42.14_PM_6bc0f89b.jpeg';
export const VARIETIES_SHOWCASE_IMAGE = '/src/assets/images/mango_varieties_showcase_1795812436025.jpg';
export const HARVEST_BASKETS_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.50.00_PM_f5ad0c28.jpeg';
export const NAOMI_IMAGE = '/src/assets/images/mango_naomi_fruit_1795812435829.jpg';
export const KEITT_IMAGE = '/src/assets/images/mango_keitt_fruit_1795812436167.jpg';
export const CRIMSON_KENT_IMAGE = '/src/assets/images/mango_crimson_kent_1795812435984.jpg';

export interface FarmPhoto {
  id: string;
  src: string;
  category: 'orchard' | 'hospitality' | 'visit';
  titleEn: string;
  titleAr: string;
  captionEn: string;
  captionAr: string;
}

export const SALAH_HAITHAM_FARM_PHOTOS: FarmPhoto[] = [
  {
    id: 'farm-1',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_5.42.14_PM_6bc0f89b.jpeg',
    category: 'orchard',
    titleEn: 'Cultivated Rows & Drip Irrigation',
    titleAr: 'صفوف الزراعة والري بالتنقيط',
    captionEn: 'Young pruned mango trees arranged beside drip-irrigated green crop rows and reed fencing.',
    captionAr: 'أشجار مانجو مقلّمة تصطف مع خطوط الري بالتنقيط والمحاصيل البينية وسياج البوص التقليدي.',
  },
  {
    id: 'farm-2',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_5.42.12_PM_faf24662.jpeg',
    category: 'orchard',
    titleEn: 'Mature Mango Canopy',
    titleAr: 'ظلال أشجار المانجو المعمرة',
    captionEn: 'Tall, mature mango trees casting dappled sunlight across the orchard floor.',
    captionAr: 'أشجار مانجو طويلة كثيفة الأوراق تظلل أرض المزرعة بأشعة الشمس الدافئة.',
  },
  {
    id: 'farm-3',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_5.42.11_PM_c8520f75.jpeg',
    category: 'orchard',
    titleEn: 'Sunlight Above the Orchard',
    titleAr: 'أشعة الشمس فوق قمم المانجو',
    captionEn: 'Bright sunlight sparkling through fresh green mango foliage against blue Ismailia skies.',
    captionAr: 'أشعة الشمس تتلألأ بين أغصان المانجو الخضراء تحت سماء الإسماعيلية الصافية.',
  },
  {
    id: 'farm-4',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_5.42.09_PM_0fdbab9f.jpeg',
    category: 'orchard',
    titleEn: 'Orchard Beds & Palm Horizon',
    titleAr: 'أحواض المزرعة والنخيل',
    captionEn: 'Green planted beds stretching between mango trees with tall palm trees on the horizon.',
    captionAr: 'خطوط زراعة خضراء تمتد بين أشجار المانجو مع أشجار النخيل في الخلفية.',
  },
  {
    id: 'farm-5',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.50.00_PM__1__b5924bb1.jpeg',
    category: 'hospitality',
    titleEn: 'Shaded Orchard Seating Area',
    titleAr: 'جلسة عربية مظللة بين الأشجار',
    captionEn: 'Colorful woven mats and cushions arranged under mango trees to welcome farm guests.',
    captionAr: 'مفروشات تقليدية ووسائد مبهجة تحت ظلال أشجار المانجو لاستقبال الزوار.',
  },
  {
    id: 'farm-6',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.50.00_PM_f5ad0c28.jpeg',
    category: 'hospitality',
    titleEn: 'Countryside Hospitality Lounge',
    titleAr: 'استراحة المزرعة الريفية',
    captionEn: 'Open-air canopy lounge surrounded by mango trees and natural wooden stools.',
    captionAr: 'مجلس ريفي مفتوح مظلل وسط بساتين المانجو مع مقاعد من جذوع الأشجار.',
  },
  {
    id: 'farm-7',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.59_PM__3__84a5c1dd.jpeg',
    category: 'hospitality',
    titleEn: 'Traditional Clay Bread Oven',
    titleAr: 'الفرن البلدي وإعداد الشاي',
    captionEn: 'Traditional rural clay oven and tea kettles warming over wood embers.',
    captionAr: 'الفرن الفلاحي التقليدي وإبريق الشاي على الحطب في أجواء ريفية أصيلة.',
  },
  {
    id: 'farm-8',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.59_PM__2__e01567c2.jpeg',
    category: 'hospitality',
    titleEn: 'Woven Reed Pergola',
    titleAr: 'عريشة الجريد التقليدية',
    captionEn: 'Hand-woven palm-rib pergola shading mats, cushions, and palm baskets.',
    captionAr: 'عريشة مصنوعة من الجريد والسعف تحيط بجلسة ريفية دافئة وسلال خوص تراثية.',
  },
  {
    id: 'farm-9',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.59_PM__1__a6ea6e2f.jpeg',
    category: 'hospitality',
    titleEn: 'Wood-Fired Tea & Harvest Crates',
    titleAr: 'الشاي على الحطب وأقفاص الجريد',
    captionEn: 'Traditional brass and enamel kettles over firewood beside classic palm-rib crates.',
    captionAr: 'أباريق الشاي التقليدية على موقد الحطب وبجانبها أقفاص الجريد المخصصة للمحصول.',
  },
  {
    id: 'farm-10',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.59_PM_7f1aa9cf.jpeg',
    category: 'visit',
    titleEn: 'Hands-On Soil Care',
    titleAr: 'العمل الزراعي والعناية بالتربة',
    captionEn: 'Tending the irrigated rows between mango trees during the field experience.',
    captionAr: 'تجربة ميدانية في تقليب التربة والعناية بخطوط الزراعة بين أشجار المانجو.',
  },
  {
    id: 'farm-11',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.56_PM_025c0516.jpeg',
    category: 'visit',
    titleEn: 'Guided Farm Tour',
    titleAr: 'شرح ميداني داخل المزرعة',
    captionEn: 'Host explaining orchard care and diverse fruiting plants to visiting students.',
    captionAr: 'جولة إرشادية وشرح مباشر من صاحب المزرعة حول رعاية الأشجار وتنوع النباتات.',
  },
  {
    id: 'farm-12',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.46_PM_e59ddc14.jpeg',
    category: 'visit',
    titleEn: 'Students Making Traditional Feteer',
    titleAr: 'مشاركة الطلاب في تجهيز الفطير الريفي',
    captionEn: 'G9 students collaborating around the wooden table to prepare traditional dough outdoors.',
    captionAr: 'طلاب الصف التاسع يتشاركون في تجهيز عجين الفطير البلدي وسط الطبيعة.',
  },
  {
    id: 'farm-13',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.49_PM__1__0a5bf6c8.jpeg',
    category: 'orchard',
    titleEn: 'Orchard Skyward Canopy',
    titleAr: 'تشابك أغصان المانجو نحو السماء',
    captionEn: 'Upward view through dense mango branches framing bright clouds overhead.',
    captionAr: 'منظر للأعلى من قلب المزرعة حيث تتشابك أوراق المانجو تحت السحب البيضاء.',
  },
  {
    id: 'farm-14',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.49_PM_d9a663b0.jpeg',
    category: 'hospitality',
    titleEn: 'Authentic Countryside Breakfast',
    titleAr: 'المائدة الريفية والفطير المشلتت',
    captionEn: 'Freshly baked feteer meshaltet served with honey, molasses, local cheeses, and salad.',
    captionAr: 'فطير مشلتت طازج مع العسل الأبيض والأسود والجبن الفلاحي والمش والسلطة الطازجة.',
  },
  {
    id: 'farm-15',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.50_PM__1__572bf815.jpeg',
    category: 'orchard',
    titleEn: 'Canopy Leaf Frame',
    titleAr: 'إطار طبيعي من أوراق المانجو',
    captionEn: 'Crisp blue skies and passing clouds framed by tall mango branches.',
    captionAr: 'السماء الزرقاء والسحب تحيط بها أوراق المانجو العالية في مشهد هادئ.',
  },
  {
    id: 'farm-16',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.50_PM_df967389.jpeg',
    category: 'orchard',
    titleEn: 'Branch Silhouettes Against Clouds',
    titleAr: 'ظلال الأغصان مع السحب',
    captionEn: 'High mango leaves silhouetted against drifting afternoon clouds.',
    captionAr: 'تداخل ظلال أوراق المانجو مع سحب الظهيرة في هواء المزرعة النقي.',
  },
  {
    id: 'farm-17',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.52_PM_c1b09da9.jpeg',
    category: 'orchard',
    titleEn: 'Date Palm Among Mango Trees',
    titleAr: 'نخلة شامخة وسط بساتين المانجو',
    captionEn: 'A tall date palm rising gracefully through the surrounding mango canopy.',
    captionAr: 'نخلة باسقة تتوسط أشجار المانجو في مشهد يجمع أصالة الريف الإسماعيلاوي.',
  },
  {
    id: 'farm-18',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.54_PM_832e40c0.jpeg',
    category: 'visit',
    titleEn: 'Quiet Grove Clearing',
    titleAr: 'فسحة خضراء هادئة داخل البستان',
    captionEn: 'Sunlit grassy clearing under tall mango trees during the afternoon visit.',
    captionAr: 'مساحة خضراء ظليلة وسط أشجار المانجو للاستراحة والتأمل خلال الزيارة.',
  },
  {
    id: 'farm-19',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.55_PM__1__9ccae312.jpeg',
    category: 'orchard',
    titleEn: 'Sunlit Mango Foliage',
    titleAr: 'أوراق المانجو المشرقة تحت السماء',
    captionEn: 'Dense healthy green mango leaves glistening beneath bright Ismailia clouds.',
    captionAr: 'أوراق مانجو خضراء نضرة تلامسها الشمس تحت سماء الإسماعيلية.',
  },
  {
    id: 'farm-20',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.55_PM__2__9d743b9d.jpeg',
    category: 'hospitality',
    titleEn: 'Traditional Clay Zeer & Qullah',
    titleAr: 'الزير والقلل الفخارية التقليدية',
    captionEn: 'Earthenware water vessels garnished with fresh citrus beneath a mango trunk.',
    captionAr: 'زير وقلل فخارية لتبريد المياه بشكل طبيعي مزينة بثمار الليمون تحت شجرة مانجو.',
  },
  {
    id: 'farm-21',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.55_PM__3__c9660ee6.jpeg',
    category: 'orchard',
    titleEn: 'Shaded Orchard Carpet',
    titleAr: 'بساط أخضر تحت أشجار المانجو',
    captionEn: 'Lush green groundcover thriving across the shaded soil under mango trees.',
    captionAr: 'غطاء نباتي أخضر يكسو الأرض الظليلة بين صفوف أشجار المانجو.',
  },
  {
    id: 'farm-22',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_4.49.55_PM_37a74bba.jpeg',
    category: 'orchard',
    titleEn: 'Bright Horizon Above the Grove',
    titleAr: 'ضياء الشمس خلف السحب فوق البستان',
    captionEn: 'Warm sunlight emerging behind soft clouds above the orchard canopy.',
    captionAr: 'أشعة الشمس تطل من خلف السحب فوق قمم أشجار المانجو في المزرعة.',
  },
];

const TBC_EN = 'Information to be confirmed';
const TBC_AR = 'معلومات قيد التأكيد';

export const MANGO_VARIETIES: MangoVariety[] = [
  // Foreign Mango Varieties (7)
  {
    id: 'naomi',
    category: 'foreign',
    nameEn: 'Naomi',
    nameAr: 'نعومي',
    imagePath: NAOMI_IMAGE,
    illustrationType: 'naomi',
    shapeEn: 'Large, smooth, oval fruit.',
    shapeAr: 'ثمرة كبيرة وملساء وبيضاوية الشكل.',
    colorEn: 'Red with green areas, turning red-orange when ripe.',
    colorAr: 'أحمر مع مساحات خضراء، ويتحول إلى أحمر برتقالي عند النضج.',
    fleshEn: 'Light orange, very juicy, and fiberless.',
    fleshAr: 'برتقالي فاتح، غزير العصير، وخالٍ من الألياف.',
    tasteEn: 'Sweet with a strong tropical aroma.',
    tasteAr: 'حلو المذاق مع رائحة استوائية قوية.',
    usesEn: 'Fresh consumption and premium markets.',
    usesAr: 'الأكل الطازج والأسواق الفاخرة.',
    advantageEn: 'Sweetness and juiciness without fibers.',
    advantageAr: 'الحلاوة وغزارة العصير بدون ألياف.',
    weightEn: '350–700 grams',
    weightAr: '350–700 جرام',
    accentHex: '#E85D3F',
    isVerifiedFull: true,
  },
  {
    id: 'keitt',
    category: 'foreign',
    nameEn: 'Keitt',
    nameAr: 'كيت',
    imagePath: KEITT_IMAGE,
    illustrationType: 'keitt',
    shapeEn: 'Large, full oval fruit.',
    shapeAr: 'ثمرة كبيرة وممتلئة وبيضاوية الشكل.',
    colorEn: 'Medium or dark green, even when ripe.',
    colorAr: 'أخضر متوسط أو داكن حتى عند النضج.',
    fleshEn: 'Deep yellow, dense, and fiberless.',
    fleshAr: 'أصفر داكن، متماسك الكثافة، وخالٍ من الألياف.',
    tasteEn: 'Very sweet and rich.',
    tasteAr: 'حلو جدًا وغني النكهة.',
    usesEn: 'Fresh consumption, slicing, restaurants, and food processing.',
    usesAr: 'الأكل الطازج، التقطيع، المطاعم، والتصنيع الغذائي.',
    advantageEn: 'Abundant flesh, high sweetness, and a relatively small seed.',
    advantageAr: 'وفرة اللحم، الحلاوة العالية، وصغر حجم البذرة نسبيًا.',
    weightEn: '250–800 grams',
    weightAr: '250–800 جرام',
    accentHex: '#4F8B45',
    isVerifiedFull: true,
  },
  {
    id: 'crimson',
    category: 'foreign',
    nameEn: 'Crimson',
    nameAr: 'كريمسون',
    imagePath: CRIMSON_KENT_IMAGE,
    illustrationType: 'crimson',
    shapeEn: 'Large fruit.',
    shapeAr: 'ثمرة كبيرة الحجم.',
    colorEn: 'Red and yellow.',
    colorAr: 'أحمر وأصفر.',
    fleshEn: 'Deep yellow and fiberless.',
    fleshAr: 'أصفر داكن وخالٍ من الألياف.',
    tasteEn: 'Sweet, with a reported sugar level of 13–16 Brix.',
    tasteAr: 'حلو المذاق، بنسبة سكريات مُعلنة تتراوح بين 13–16 بركس.',
    usesEn: 'Fresh consumption and premium markets.',
    usesAr: 'الأكل الطازج والأسواق الفاخرة.',
    advantageEn: 'Attractive color and fiberless flesh.',
    advantageAr: 'اللون الجذاب واللحم الخالي من الألياف.',
    weightEn: '300–800 grams',
    weightAr: '300–800 جرام',
    accentHex: '#D94336',
    isVerifiedFull: true,
  },
  {
    id: 'kent',
    category: 'foreign',
    nameEn: 'Kent',
    nameAr: 'كنت',
    imagePath: '/assets/aistudio/______69d8ebf3.jpg',
    illustrationType: 'kent',
    shapeEn: 'Large, full oval fruit.',
    shapeAr: 'ثمرة كبيرة وممتلئة وبيضاوية الشكل.',
    colorEn: 'Dark green with a slight red blush.',
    colorAr: 'أخضر داكن مع مسحة حمراء خفيفة.',
    fleshEn: 'Golden yellow, soft, juicy, and very low in fibers.',
    fleshAr: 'أصفر ذهبي، ناعم، غني بالعصير، وقليل الألياف جدًا.',
    tasteEn: 'Sweet and rich.',
    tasteAr: 'حلو وغني المذاق.',
    usesEn: 'Fresh consumption, juice, and drying.',
    usesAr: 'الأكل الطازج، العصير، والتجفيف.',
    advantageEn: 'High flesh quality and low fiber content.',
    advantageAr: 'جودة اللحم العالية وانخفاض نسبة الألياف.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#3D7A47',
    isVerifiedFull: true,
  },
  {
    id: 'tommy_atkins',
    category: 'foreign',
    nameEn: 'Tommy Atkins',
    nameAr: 'تومي أتكينز',
    imagePath: '/assets/aistudio/____________cc021dcf.jpg',
    illustrationType: 'tommy_atkins',
    shapeEn: 'Oval or slightly elongated.',
    shapeAr: 'بيضاوية أو مستطيلة قليلًا.',
    colorEn: 'Clear red with green and orange-yellow areas.',
    colorAr: 'أحمر واضح مع مساحات خضراء وبرتقالية مصفرة.',
    fleshEn: 'Yellow or orange, firm, and contains some fibers.',
    fleshAr: 'أصفر أو برتقالي، متماسك، ويحتوي على بعض الألياف.',
    tasteEn: 'Mildly sweet with slight acidity.',
    tasteAr: 'حلاوة معتدلة مع حموضة خفيفة.',
    usesEn: 'Export, transportation, storage, and slicing.',
    usesAr: 'التصدير، النقل، التخزين، والتقطيع.',
    advantageEn: 'Good transportation tolerance and shelf life.',
    advantageAr: 'تحمل جيد للنقل وفترة صلاحية ممتازة.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#DF5A2B',
    isVerifiedFull: true,
  },
  {
    id: 'palmer',
    category: 'foreign',
    nameEn: 'Palmer',
    nameAr: 'بالمر',
    imagePath: '/assets/aistudio/_____28033695.jpg',
    illustrationType: 'palmer',
    shapeEn: 'Long and relatively rectangular or elongated.',
    shapeAr: 'طويلة ومستطيلة نسبيًا أو ممتدة الشكل.',
    colorEn: 'Purple-red with green areas.',
    colorAr: 'أحمر أرجواني مع مساحات خضراء.',
    fleshEn: 'Yellow-orange, smooth, and low in fibers.',
    fleshAr: 'أصفر برتقالي، ناعم، وقليل الألياف.',
    tasteEn: 'Sweet and rich.',
    tasteAr: 'حلو وغني النكهة.',
    usesEn: 'Fresh consumption, slicing, and juice.',
    usesAr: 'الأكل الطازج، التقطيع، والعصير.',
    advantageEn: 'Distinctive shape and good flesh quality.',
    advantageAr: 'الشكل المميز وجودة اللحم الجيدة.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#9C3B56',
    isVerifiedFull: true,
  },
  {
    id: 'heidi',
    category: 'foreign',
    nameEn: 'Heidi',
    nameAr: 'هايدي',
    imagePath: '/assets/aistudio/______fc27b8c4.jpg',
    illustrationType: 'heidi',
    shapeEn: 'Medium to large, somewhat heart-shaped.',
    shapeAr: 'متوسطة إلى كبيرة الحجم، تشبه شكل القلب إلى حد ما.',
    colorEn: 'Yellow with a red blush depending on ripeness.',
    colorAr: 'أصفر مع حمرة خفيفة حسب درجة النضج.',
    fleshEn: 'Yellow and relatively firm.',
    fleshAr: 'أصفر ومتماسك نسبيًا.',
    tasteEn: 'Rich with a distinctive mango aroma.',
    tasteAr: 'غني المذاق مع رائحة مانجو مميزة.',
    usesEn: 'Fresh consumption.',
    usesAr: 'الأكل الطازج.',
    advantageEn: 'Distinctive mango aroma and flavor.',
    advantageAr: 'نكهة ورائحة المانجو المميزة.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#E69F22',
    isVerifiedFull: true,
  },

  // Ismailia and Egyptian Mango Varieties (6)
  // Verified recognition + explicit "Information to be confirmed" where specs are unverified
  {
    id: 'owais',
    category: 'local',
    nameEn: 'Owais',
    nameAr: 'عويس',
    imagePath: '/assets/aistudio/_____496b1685.jpg',
    illustrationType: 'owais',
    shapeEn: 'Classic local Egyptian cultivar grown in Ismailia (exact standard measurements: Information to be confirmed).',
    shapeAr: 'صنف مصري محلي معروف في الإسماعيلية (المقاسات القياسية الدقيقة: معلومات قيد التأكيد).',
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: 'Widely prized in Egypt for its sweet, aromatic flavor (detailed Brix metrics: Information to be confirmed).',
    tasteAr: 'يشتهر في مصر بمذاقه الحلو ورائحته العطرية المميزة (نسبة السكريات الدقيقة: معلومات قيد التأكيد).',
    usesEn: 'Fresh consumption.',
    usesAr: 'الأكل الطازج.',
    advantageEn: 'Iconic Ismailia and Egyptian heritage cultivar prized by mango lovers.',
    advantageAr: 'من أشهر الأصناف التراثية المصرية والإسماعيلاوية المحبوبة لدى عشاق المانجو.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#E5A91A',
    isVerifiedFull: false,
  },
  {
    id: 'sokary',
    category: 'local',
    nameEn: 'Sokary',
    nameAr: 'سكري',
    imagePath: '/assets/aistudio/_____08fbbe95.jpg',
    illustrationType: 'sokary',
    shapeEn: TBC_EN,
    shapeAr: TBC_AR,
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: 'Recognized traditional Egyptian sweet mango variety (exact sugar figures: Information to be confirmed).',
    tasteAr: 'صنف مصري تقليدي معروف بمذاقه السكري (القياسات الدقيقة للسكر: معلومات قيد التأكيد).',
    usesEn: 'Fresh consumption and juice (additional commercial uses: Information to be confirmed).',
    usesAr: 'الأكل الطازج والعصير (الاستخدامات التجارية الإضافية: معلومات قيد التأكيد).',
    advantageEn: 'Traditional local favorite across Ismailia markets.',
    advantageAr: 'صنف محلي تقليدي مفضل في أسواق الإسماعيلية.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#F3B72B',
    isVerifiedFull: false,
  },
  {
    id: 'zebda',
    category: 'local',
    nameEn: 'Zebda',
    nameAr: 'زبدية',
    imagePath: '/assets/aistudio/______e4a021b3.jpg',
    illustrationType: 'zebda',
    shapeEn: TBC_EN,
    shapeAr: TBC_AR,
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: 'Popular local Egyptian variety known for rich flavor (quantitative profile: Information to be confirmed).',
    tasteAr: 'صنف مصري محلي معروف بنكهته الغنية (التفاصيل الرقمية: معلومات قيد التأكيد).',
    usesEn: 'Fresh consumption and traditional Egyptian mango juice.',
    usesAr: 'الأكل الطازج وصناعة عصير المانجو المصري التقليدي.',
    advantageEn: 'Well-known Egyptian cultivar suited to both fresh eating and juicing.',
    advantageAr: 'صنف مصري معروف يجمع بين الأكل الطازج وإعداد العصير.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#4F8B45',
    isVerifiedFull: false,
  },
  {
    id: 'hindi',
    category: 'local',
    nameEn: 'Hindi',
    nameAr: 'هندي',
    imagePath: '/assets/aistudio/_____364576bf.jpg',
    illustrationType: 'hindi',
    shapeEn: TBC_EN,
    shapeAr: TBC_AR,
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: TBC_EN,
    tasteAr: TBC_AR,
    usesEn: 'Locally cultivated Egyptian variety (specific industrial uses: Information to be confirmed).',
    usesAr: 'صنف مصري يُزرع محليًا (الاستخدامات التصنيعية المحددة: معلومات قيد التأكيد).',
    advantageEn: 'Part of Egypt’s long-standing local mango cultivation heritage.',
    advantageAr: 'جزء من التراث المصري العريق في زراعة المانجو المحلية.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#D88A29',
    isVerifiedFull: false,
  },
  {
    id: 'fons',
    category: 'local',
    nameEn: 'Fons',
    nameAr: 'فونس',
    imagePath: '/assets/aistudio/_____79280f6e.jpg',
    illustrationType: 'fons',
    shapeEn: TBC_EN,
    shapeAr: TBC_AR,
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: TBC_EN,
    tasteAr: TBC_AR,
    usesEn: 'Traditional local Egyptian variety (specific uses: Information to be confirmed).',
    usesAr: 'صنف مصري محلي تقليدي (الاستخدامات التفصيلية: معلومات قيد التأكيد).',
    advantageEn: 'Recognized heritage cultivar cultivated in Ismailia orchards.',
    advantageAr: 'صنف تراثي معروف يُزرع في مزارع الإسماعيلية.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#C77A28',
    isVerifiedFull: false,
  },
  {
    id: 'mabrouka',
    category: 'local',
    nameEn: 'Mabrouka',
    nameAr: 'مبروكة',
    imagePath: '/assets/aistudio/_______48d17f41.jpg',
    illustrationType: 'mabrouka',
    shapeEn: TBC_EN,
    shapeAr: TBC_AR,
    colorEn: TBC_EN,
    colorAr: TBC_AR,
    fleshEn: TBC_EN,
    fleshAr: TBC_AR,
    tasteEn: TBC_EN,
    tasteAr: TBC_AR,
    usesEn: 'Traditional Egyptian mango variety (detailed uses: Information to be confirmed).',
    usesAr: 'صنف مانجو مصري تقليدي (الاستخدامات التفصيلية: معلومات قيد التأكيد).',
    advantageEn: 'Known local Egyptian cultivar included in Ismailia’s agricultural diversity.',
    advantageAr: 'صنف مصري محلي معروف ضمن التنوع الزراعي في الإسماعيلية.',
    weightEn: TBC_EN,
    weightAr: TBC_AR,
    accentHex: '#6E9A3B',
    isVerifiedFull: false,
  },
];

export interface HistoryMilestone {
  id: string;
  dateEn: string;
  dateAr: string;
  regionEn: string;
  regionAr: string;
  descriptionEn: string;
  descriptionAr: string;
  noteEn?: string;
  noteAr?: string;
  isApproximate: boolean;
  accountsDiffer?: boolean;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'egypt_1800s',
    dateEn: '19th Century (1800s)',
    dateAr: 'القرن التاسع عشر (1800s)',
    regionEn: 'Introduction of Mango to Egypt',
    regionAr: 'بداية دخول المانجو إلى مصر',
    descriptionEn:
      'Mango was introduced to Egypt during the reign of Muhammad Ali Pasha, and cultivation began in a number of Egyptian gardens.',
    descriptionAr:
      'دخلت المانجو إلى مصر في عهد محمد علي باشا، وبدأت زراعتها في بعض الحدائق المصرية.',
    isApproximate: true,
    accountsDiffer: true,
  },
  {
    id: 'ismailia_1940s',
    dateEn: '1940s',
    dateAr: 'الأربعينيات من القرن العشرين (1940s)',
    regionEn: 'Beginning of Mango Cultivation in Ismailia',
    regionAr: 'بداية زراعة المانجو في الإسماعيلية',
    descriptionEn:
      'Mango seedlings arrived in Ismailia and were initially planted in the gardens of Pashas and British residents as limited agricultural experiments.',
    descriptionAr:
      'وصلت شتلات المانجو إلى الإسماعيلية، وبدأت زراعتها في حدائق الباشوات والإنجليز كتجارب زراعية محدودة.',
    isApproximate: false,
  },
  {
    id: 'expansion_1960s',
    dateEn: '1960s',
    dateAr: 'الستينيات من القرن العشرين (1960s)',
    regionEn: 'Expansion of Mango Cultivation',
    regionAr: 'انتشار زراعة المانجو',
    descriptionEn:
      'Mango cultivation began to spread and expand, and villages such as Abu Atwa, Ain Ghossein, and Al-Wasfiya became important production areas.',
    descriptionAr:
      'بدأت زراعة المانجو في الانتشار والتوسع، وأصبحت قرى مثل أبو عطوة وعين غصين والواصفية من مناطق الإنتاج المهمة.',
    isApproximate: false,
  },
  {
    id: 'diversity_1980s',
    dateEn: '1980s',
    dateAr: 'الثمانينيات من القرن العشرين (1980s)',
    regionEn: 'Diversification of Mango Varieties',
    regionAr: 'تنوع أصناف المانجو',
    descriptionEn:
      'Ismailia orchards expanded in cultivating a wider range of mango varieties, combining beloved local cultivars with newly introduced varieties.',
    descriptionAr:
      'توسعت مزارع الإسماعيلية في تنويع أصناف المانجو المزروعة بين الأصناف المحلية المتوارثة والأصناف الجديدة.',
    isApproximate: false,
  },
  {
    id: 'fame_1990s',
    dateEn: '1990s',
    dateAr: 'التسعينيات من القرن العشرين (1990s)',
    regionEn: 'Gaining Nationwide Fame',
    regionAr: 'اكتساب الشهرة',
    descriptionEn:
      'Ismailia mango became well known across Egyptian markets, growing in renown thanks to its rich variety diversity and high quality.',
    descriptionAr:
      'أصبحت مانجو الإسماعيلية معروفة في الأسواق المصرية، وازدادت شهرتها بسبب تنوع أصنافها وجودتها.',
    isApproximate: false,
  },
  {
    id: 'festival_2022',
    dateEn: '2022',
    dateAr: 'عام 2022',
    regionEn: 'Launch of the Ismailia Mango Festival',
    regionAr: 'انطلاق مهرجان الإسماعيلية للمانجو',
    descriptionEn:
      'The inaugural edition of the Ismailia Mango Festival was launched to spotlight the crop, showcase its diverse varieties, and promote its marketing.',
    descriptionAr:
      'انطلقت الدورة الأولى من مهرجان الإسماعيلية للمانجو، بهدف إبراز المحصول والتعريف بأصنافه المختلفة وتشجيع تسويقه.',
    isApproximate: false,
  },
  {
    id: 'present_symbol',
    dateEn: 'Present Day',
    dateAr: 'الوقت الحاضر',
    regionEn: 'Mango as a Symbol of Ismailia Governorate',
    regionAr: 'المانجو رمز لمحافظة الإسماعيلية',
    descriptionEn:
      'Mango has become part of the governorate’s agricultural identity and folk heritage, an important source of income and jobs, and a draw for visitors and tourism.',
    descriptionAr:
      'أصبحت المانجو جزءًا من الهوية الزراعية والتراث الشعبي للمحافظة، ومصدرًا مهمًا للدخل وفرص العمل، كما ساهمت في جذب الزوار وتنشيط السياحة.',
    isApproximate: false,
  },
];

export interface EconomicPoint {
  id: 'income' | 'jobs' | 'trade' | 'exports' | 'tourism';
  number: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export const ECONOMIC_POINTS: EconomicPoint[] = [
  {
    id: 'income',
    number: '01',
    titleEn: "Increasing Farmers' Income",
    titleAr: 'زيادة دخل المزارعين',
    descriptionEn: 'Mango represents an important source of income for many farm owners.',
    descriptionAr: 'تُعد المانجو مصدر دخل مهمًا للعديد من أصحاب المزارع.',
  },
  {
    id: 'jobs',
    number: '02',
    titleEn: 'Providing Job Opportunities',
    titleAr: 'توفير فرص العمل',
    descriptionEn:
      'Mango cultivation requires workers for planting, pruning, harvesting, sorting, and packaging.',
    descriptionAr:
      'تتطلب زراعة المانجو أيدي عاملة في مراحل الزراعة والتقليم والحصاد والفرز والتعبئة.',
  },
  {
    id: 'trade',
    number: '03',
    titleEn: 'Supporting Trade',
    titleAr: 'دعم حركة التجارة',
    descriptionEn: 'Buying and selling activities increase during the mango harvest season.',
    descriptionAr: 'تزداد حركة البيع والشراء والنشاط التجاري خلال موسم حصاد المانجو.',
  },
  {
    id: 'exports',
    number: '04',
    titleEn: 'Supporting Exports',
    titleAr: 'دعم الصادرات',
    descriptionEn:
      'Mango contributes to Egyptian agricultural exports and helps introduce Egyptian products to international markets.',
    descriptionAr:
      'تساهم المانجو في الصادرات الزراعية المصرية وتساعد على تعريف الأسواق العالمية بالمنتج المصري.',
  },
  {
    id: 'tourism',
    number: '05',
    titleEn: 'Supporting Tourism',
    titleAr: 'تنشيط السياحة',
    descriptionEn:
      'Mango farms and mango festivals attract visitors to Ismailia and help promote the governorate.',
    descriptionAr:
      'تجذب مزارع المانجو ومهرجاناتها الزوار إلى محافظة الإسماعيلية وتساعد في الترويج لها.',
  },
];

export const STATS_2026 = {
  area2026: 143000,
  areaPrev: 120000,
  calculatedGrowthPercent: Number((((143000 - 120000) / 120000) * 100).toFixed(1)), // 19.2
  localProductionMin: 3,
  localProductionMax: 4,
  foreignProductionMin: 8,
  foreignProductionMax: 12,
};

export interface NutrientFact {
  id: string;
  nameEn: string;
  nameAr: string;
  amountPer100g: string;
  roleEn: string;
  roleAr: string;
}

// Verified standard nutritional composition from USDA FoodData Central (Mangos, raw, per 100g)
export const MANGO_NUTRITION_FACTS: NutrientFact[] = [
  {
    id: 'water',
    nameEn: 'Water Content',
    nameAr: 'نسبة الماء',
    amountPer100g: '83.5 g',
    roleEn: 'Contributes to daily hydration as part of fresh fruit intake.',
    roleAr: 'يساهم في ترطيب الجسم كجزء من تناول الفاكهة الطازجة يوميًا.',
  },
  {
    id: 'vit_c',
    nameEn: 'Vitamin C',
    nameAr: 'فيتامين سي (C)',
    amountPer100g: '36.4 mg',
    roleEn: 'An essential water-soluble vitamin supporting normal immune function and collagen synthesis.',
    roleAr: 'فيتامين أساسي قابل للذوبان في الماء يدعم الوظائف الطبيعية للجهاز المناعي وتكوين الكولاجين.',
  },
  {
    id: 'vit_a',
    nameEn: 'Vitamin A (RAE) & Beta-Carotene',
    nameAr: 'فيتامين أ (A) والبيتا كاروتين',
    amountPer100g: '54 µg',
    roleEn: 'Provides carotenoids that the body converts into Vitamin A, supporting normal vision and skin health.',
    roleAr: 'يوفر الكاروتينات التي يحولها الجسم إلى فيتامين أ الداعم لصحة البصر والجلد.',
  },
  {
    id: 'fiber',
    nameEn: 'Dietary Fiber',
    nameAr: 'الألياف الغذائية',
    amountPer100g: '1.6 g',
    roleEn: 'Supports normal digestive function as part of a balanced, fiber-rich diet.',
    roleAr: 'يدعم الوظائف الطبيعية للجهاز الهضمي ضمن نظام غذائي متوازن غني بالألياف.',
  },
  {
    id: 'folate',
    nameEn: 'Folate (Vitamin B9)',
    nameAr: 'حمض الفوليك (فيتامين B9)',
    amountPer100g: '43 µg',
    roleEn: 'Important B-vitamin involved in normal cell division and energy metabolism.',
    roleAr: 'أحد فيتامينات ب المهمة التي تشارك في النمو الطبيعي للخلايا واستقلاب الطاقة.',
  },
  {
    id: 'potassium',
    nameEn: 'Potassium',
    nameAr: 'البوتاسيوم',
    amountPer100g: '168 mg',
    roleEn: 'An essential mineral supporting normal fluid balance and muscle function.',
    roleAr: 'معدن أساسي يساهم في توازن السوائل والوظائف الطبيعية للعضلات.',
  },
  {
    id: 'vit_b6',
    nameEn: 'Vitamin B6 & Vitamin E',
    nameAr: 'فيتامين B6 وفيتامين E',
    amountPer100g: '0.12 mg / 0.9 mg',
    roleEn: 'Provide micronutrients and dietary antioxidants naturally found in ripe fruit.',
    roleAr: 'يوفران مغذيات دقيقة ومضادات أكسدة غذائية موجودة طبيعيًا في الفاكهة الناضجة.',
  },
];
