import { SALAH_HAITHAM_FARM_PHOTOS, type FarmPhoto } from './mangoes';

export interface FarmActivityItem {
  id: string;
  icon: 'picking' | 'orchard' | 'cultivation' | 'varieties' | 'workshops' | 'heritage' | 'photography' | 'activities';
  labelEn: string;
  labelAr: string;
}

export interface FarmContactInfo {
  addressEn: string;
  addressAr: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  isContactVerified: boolean;
}

export interface FarmEducationalVideo {
  videoUrl: string;
  thumbnailUrl?: string;
  durationLabel?: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface IsmailiaFarm {
  id: 'salah_heisam' | 'shagie' | 'ahmed_tolba';
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  subtitleEn: string;
  introAr: string;
  introEn: string;
  accentHex: string;
  badgeTextAr: string;
  badgeTextEn: string;
  photos: FarmPhoto[];
  hasCategoryFilters: boolean;
  educationalVideo?: FarmEducationalVideo;
  activities: FarmActivityItem[];
  activitiesNoteAr?: string;
  activitiesNoteEn?: string;
  contact: FarmContactInfo;
  mapsSearchQueries: string[];
  mapsFallbackQuery: string;
  mapsMatchKeywords: string[];
  storageKey: string;
}

export const SHAGIE_FARM_PHOTOS: FarmPhoto[] = [
  {
    id: 'shagie-1',
    src: '/assets/aistudio/__26d62395.JPG',
    category: 'orchard',
    titleEn: 'Mango Harvest Crates in the Orchard',
    titleAr: 'صناديق حصاد المانجو وسط البستان',
    captionEn: 'Rows of freshly harvested golden mangoes lined across the green farm lawn beside shade tents and orchard trees.',
    captionAr: 'صفوف من صناديق المانجو الطازجة بعد الحصاد على المسطحات الخضراء وسط أشجار المزرعة وخيام الضيافة.',
  },
  {
    id: 'shagie-2',
    src: '/assets/aistudio/__ec6fc7c7.JPG',
    category: 'orchard',
    titleEn: 'Discovering Colorful Mango Varieties',
    titleAr: 'التعرف على أصناف المانجو المتنوعة',
    captionEn: 'Visitors smiling beside neatly sorted rows of red, yellow, and green Ismailia mango varieties under a shaded pergola.',
    captionAr: 'زوار المزرعة أمام صفوف من أصناف المانجو المتنوعة بألوانها الحمراء والصفراء والخضراء تحت العريشة المظللة.',
  },
  {
    id: 'shagie-3',
    src: '/assets/aistudio/__428c1c97.JPG',
    category: 'hospitality',
    titleEn: 'Traditional Egyptian Feteer & Rural Oven',
    titleAr: 'إعداد الفطير المشلتت بالفرن الريفي',
    captionEn: 'Authentic countryside baking experience preparing fresh traditional feteer beside a wood-fired farm oven.',
    captionAr: 'تجربة الريف المصري الأصيل في فرد وخبز الفطير البلدي الطازج أمام الفرن الريفي.',
  },
  {
    id: 'shagie-4',
    src: '/assets/aistudio/________6ea1241e.JPG',
    category: 'visit',
    titleEn: 'Fishing at the Farm Lake',
    titleAr: 'صيد الأسماك في بحيرة المزرعة',
    captionEn: 'A farm visitor holding a freshly caught fish beside the tranquil natural lake at Shagie Farms.',
    captionAr: 'أحد زوار مزارع شجيع بعد صيد سمكة كبيرة من البحيرة الطبيعية داخل المزرعة.',
  },
  {
    id: 'shagie-5',
    src: '/assets/aistudio/__89be454a.JPG',
    category: 'visit',
    titleEn: 'Horseback Riding & Family Photography',
    titleAr: 'ركوب الخيل والتصوير العائلي',
    captionEn: 'Joyful horseback riding and memorable family photography surrounded by date palms and farm tents.',
    captionAr: 'أنشطة ركوب الخيل والتصوير العائلي وسط النخيل وخيام الاستراحة بالمزرعة.',
  },
  {
    id: 'shagie-6',
    src: '/assets/aistudio/_____b65b6844.JPG',
    category: 'visit',
    titleEn: 'Seasonal Strawberry Picking & Farm Crops',
    titleAr: 'قطف الفراولة والأنشطة الزراعية',
    captionEn: 'Visitors harvesting fresh strawberries directly from cultivated field rows as part of seasonal agricultural activities.',
    captionAr: 'تجربة قطف الفراولة الطازجة مباشرة من خطوط الزراعة ضمن الأنشطة الزراعية الموسمية بالمزرعة.',
  },
];

export const ISMAILIA_FARMS: IsmailiaFarm[] = [
  {
    id: 'salah_heisam',
    nameAr: 'مزرعة صلاح هيصم',
    nameEn: 'Salah Heisam Farm (Salah Haisam)',
    subtitleAr: 'جولات تعليمية وبساتين مانجو وضيافة ريفية أصيلة',
    subtitleEn: 'Mango Orchards, Educational Visits & Rural Heritage',
    introAr:
      'إحدى مزارع المانجو بالإسماعيلية التي زارها طلاب الصف التاسع (G9) بالمدرسة المصرية اليابانية لتوثيق صفوف أشجار المانجو وأنظمة الري بالتنقيط والضيافة الريفية الأصيلة بالعريشة والفرن البلدي.',
    introEn:
      'An Ismailia mango orchard documented during the Grade 9 (G9) Egyptian Japanese School field visit, showcasing mature mango trees, drip-irrigated rows, traditional reed pergolas, clay-oven baking, and student agricultural activities.',
    accentHex: '#FFC928',
    badgeTextAr: 'موثقة ميدانيًا · 22 صورة حقيقية',
    badgeTextEn: 'Field-Documented · 22 Real Photos',
    photos: SALAH_HAITHAM_FARM_PHOTOS,
    hasCategoryFilters: true,
    educationalVideo: {
      videoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-23_at_3.47.28_PM_5788dea1.mp4',
      thumbnailUrl: '/assets/salah_farm_video_poster.jpg',
      durationLabel: '02:07',
      titleEn: 'Day in the Mango Farm · Educational Tour',
      titleAr: 'يوم داخل مزرعة صلاح هيصم · جولة تعليمية',
      descriptionEn:
        'Follow Grade 9 students through Salah Heisam Farm in Ismailia as they explore the mango trees, interview the farm hosts, experience traditional clay-oven baking, taste fresh mango juice, and document authentic rural farm activities.',
      descriptionAr:
        'تابع جولة طلاب الصف التاسع داخل مزرعة صلاح هيصم بالإسماعيلية لاستكشاف أشجار المانجو، وإجراء لقاءات مع أصحاب المزرعة، وتجربة الخبز في الفرن البلدي، وتذوق عصير المانجو الطازج، وتوثيق الأنشطة الريفية والزراعية.',
    },
    activities: [
      {
        id: 'sh-orchard',
        icon: 'orchard',
        labelEn: 'Walking through mango orchards',
        labelAr: 'التجول وسط بساتين وأشجار المانجو',
      },
      {
        id: 'sh-cultivation',
        icon: 'cultivation',
        labelEn: 'Learning about mango cultivation & drip irrigation',
        labelAr: 'التعرف على زراعة المانجو والري بالتنقيط ورعاية التربة',
      },
      {
        id: 'sh-workshops',
        icon: 'workshops',
        labelEn: 'Agricultural workshops and educational tours',
        labelAr: 'الجولات الإرشادية والزيارات التعليمية للطلاب',
      },
      {
        id: 'sh-heritage',
        icon: 'heritage',
        labelEn: 'Traditional Egyptian farm experiences (reed pergola, clay oven & feteer)',
        labelAr: 'تجربة الريف المصري الأصيل (عريشة الجريد، الفرن البلدي، والفطير الريفي)',
      },
      {
        id: 'sh-photo',
        icon: 'photography',
        labelEn: 'Photography and family visits',
        labelAr: 'التصوير الفوتوغرافي والزيارات العائلية وسط الطبيعة',
      },
      {
        id: 'sh-agri',
        icon: 'activities',
        labelEn: 'Hands-on farm and agricultural activities',
        labelAr: 'المشاركة العملية في الأنشطة الزراعية والريفية',
      },
    ],
    contact: {
      addressEn: 'Ismailia Governorate, Egypt (Verify exact farm pin via Google Maps below)',
      addressAr: 'محافظة الإسماعيلية، مصر (يمكن التحقق من الموقع الدقيق عبر خرائط جوجل أدناه)',
      phone: '01060423783',
      isContactVerified: true,
    },
    mapsSearchQueries: [
      'مزرعة صلاح هيصم الإسماعيلية مصر',
      'مزارع صلاح هيصم الإسماعيلية',
      'Salah Heisam Farm Ismailia Egypt',
      'Salah Haisam Farm Ismailia Egypt',
    ],
    mapsFallbackQuery: 'مزرعة صلاح هيصم الإسماعيلية مصر',
    mapsMatchKeywords: ['هيصم', 'هيثم', 'صلاح', 'heisam', 'haisam', 'haitham'],
    storageKey: 'mankay_verified_farm_place_id_salah_heisam',
  },
  {
    id: 'shagie',
    nameAr: 'مزارع شجيع',
    nameEn: 'Shagie Farms',
    subtitleAr: 'تجربة سياحة ريفية متكاملة وموسم حصاد المانجو',
    subtitleEn: 'Mango Harvest Festival, Lake Fishing & Agritourism',
    introAr:
      'وجهة زراعية وسياحية ريفية معروفة على طريق الإسماعيلية – فايد الصحراوي، تشتهر بجولات حصاد وقطف المانجو الإسماعيلاوي الطازجة في الصيف، إلى جانب الفطير المشلتت بالفرن الريفي، وركوب الخيل، وصيد الأسماك في البحيرة، والأنشطة الزراعية العائلية.',
    introEn:
      'A well-known Ismailia agritourism farm along the Ismailia–Fayed Desert Road, renowned for summer mango picking and variety showcases alongside wood-fired traditional Egyptian feteer, lake fishing, horseback riding, and seasonal crop picking.',
    accentHex: '#4F8B45',
    badgeTextAr: 'بيانات وصور حقيقية موثقة · 6 صور',
    badgeTextEn: 'Verified Details · 6 Real Photos',
    photos: SHAGIE_FARM_PHOTOS,
    hasCategoryFilters: false,
    activities: [
      {
        id: 'sg-picking',
        icon: 'picking',
        labelEn: 'Mango picking and harvesting',
        labelAr: 'قطف وحصاد المانجو الطازجة في موسمها',
      },
      {
        id: 'sg-orchard',
        icon: 'orchard',
        labelEn: 'Walking through mango orchards',
        labelAr: 'التجول وسط بساتين وأشجار المانجو',
      },
      {
        id: 'sg-varieties',
        icon: 'varieties',
        labelEn: 'Discovering different mango varieties',
        labelAr: 'التعرف على أصناف المانجو المتنوعة وتذوقها',
      },
      {
        id: 'sg-tours',
        icon: 'workshops',
        labelEn: 'Learning about cultivation & agricultural guidance tours',
        labelAr: 'جولات الإرشاد الزراعي والتعرف على الزراعة والحيوانات الريفية',
      },
      {
        id: 'sg-heritage',
        icon: 'heritage',
        labelEn: 'Traditional Egyptian farm experiences (wood-fired feteer & countryside meals)',
        labelAr: 'تجربة الريف المصري الأصيل (الفطير المشلتت والخبز بالفرن الريفي)',
      },
      {
        id: 'sg-family',
        icon: 'photography',
        labelEn: 'Photography, family visits, horseback riding, lake fishing & strawberry picking',
        labelAr: 'التصوير والزيارات العائلية، وركوب الخيل، وصيد الأسماك من البحيرة، وقطف الفراولة',
      },
    ],
    contact: {
      addressEn: 'Km 15, Ismailia–Fayed Desert Road, Al-Karnak District, Ismailia, Egypt',
      addressAr: 'كيلو 15، طريق الإسماعيلية – فايد الصحراوي، حي الكرنك، الإسماعيلية، مصر',
      phone: '+20 103 333 0280',
      whatsapp: 'https://wa.me/201033330280',
      email: 'Shagiefarms@gmail.com',
      website: 'https://shagie.farm',
      isContactVerified: true,
    },
    mapsSearchQueries: [
      'مزارع شجيع الإسماعيلية',
      'مزرعة شجيع طريق الإسماعيلية فايد',
      'Shagie Farm Ismailia Egypt',
      'Shagie Farms Ismailia',
    ],
    mapsFallbackQuery: 'مزارع شجيع كيلو 15 طريق الإسماعيلية فايد الإسماعيلية مصر',
    mapsMatchKeywords: ['شجيع', 'shagie', 'shagie farm'],
    storageKey: 'mankay_verified_farm_place_id_shagie',
  },
  {
    id: 'ahmed_tolba',
    nameAr: 'مزرعة المهندس أحمد طلبة',
    nameEn: 'Engineer Ahmed Tolba Farm',
    subtitleAr: 'مزرعة مانجو في محافظة الإسماعيلية',
    subtitleEn: 'Ismailia Mango Orchard · Details Pending Verification',
    introAr:
      'إحدى مزارع المانجو المدرجة في دليل مزارع المانجو بمحافظة الإسماعيلية. التزامًا بالدقة، لا نعرض أي صور أو أنشطة أو بيانات تواصل غير موثقة حتى يتم تأكيدها مباشرة من إدارة المزرعة.',
    introEn:
      'An Ismailia mango farm featured in our local directory. To stay strictly accurate, we do not display unverified photographs, activities, or contact details until confirmed directly by the farm.',
    accentHex: '#FF9638',
    badgeTextAr: 'بيانات وصور قيد التوثيق',
    badgeTextEn: 'Photos & Details Pending Verification',
    photos: [],
    hasCategoryFilters: false,
    activities: [],
    activitiesNoteAr:
      'قائمة الأنشطة المتاحة للزوار (مثل الجولات الزراعية أو القطف): معلومات قيد التأكيد.',
    activitiesNoteEn:
      'Confirmed visitor activities (such as orchard tours or harvesting): Information to be confirmed.',
    contact: {
      addressEn: 'Ismailia Governorate, Egypt (Exact street address: Information to be confirmed)',
      addressAr: 'محافظة الإسماعيلية، مصر (العنوان التفصيلي: معلومات قيد التأكيد)',
      isContactVerified: false,
    },
    mapsSearchQueries: [
      'مزرعة المهندس أحمد طلبة الإسماعيلية',
      'مزرعة أحمد طلبة الإسماعيلية مصر',
      'Engineer Ahmed Tolba Farm Ismailia Egypt',
      'Ahmed Tolba Farm Ismailia',
    ],
    mapsFallbackQuery: 'مزرعة المهندس أحمد طلبة الإسماعيلية مصر',
    mapsMatchKeywords: ['طلبة', 'أحمد طلبة', 'احمد طلبه', 'tolba', 'ahmed tolba'],
    storageKey: 'mankay_verified_farm_place_id_ahmed_tolba',
  },
];
