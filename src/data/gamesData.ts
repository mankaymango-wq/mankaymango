import { type Difficulty } from '../types';

export interface McqQuestion {
  id: string;
  difficulty: Difficulty;
  isIsmailiaChallenge?: boolean;
  questionEn: string;
  questionAr: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIndex: number;
  explanationEn: string;
  explanationAr: string;
}

export interface TrueFalseQuestion {
  id: string;
  difficulty: Difficulty;
  isIsmailiaChallenge?: boolean;
  statementEn: string;
  statementAr: string;
  answer: boolean;
  explanationEn: string;
  explanationAr: string;
}

export interface GuessVarietyQuestion {
  id: string;
  difficulty: Difficulty;
  varietyId: string;
  promptEn: string;
  promptAr: string;
  options: string[]; // variety ids
  explanationEn: string;
  explanationAr: string;
}

export interface WhoAmIQuestion {
  id: string;
  difficulty: Difficulty;
  isIsmailiaChallenge?: boolean;
  varietyId: string;
  cluesEn: string[];
  cluesAr: string[];
  options: string[]; // variety ids
  explanationEn: string;
  explanationAr: string;
}

export interface MatchSet {
  id: string;
  difficulty: Difficulty;
  pairs: Array<{
    varietyId: string;
    clueEn: string;
    clueAr: string;
  }>;
}

export const MCQ_QUESTIONS: McqQuestion[] = [
  // Level 1 (easy) - 8 questions
  {
    id: 'mcq-1',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    questionEn: 'Which school’s Grade 9 (G9) students created the MANKAY🥭MANGO application?',
    questionAr: 'طلاب الصف التاسع (G9) في أي مدرسة قاموا بإنشاء تطبيق MANKAY🥭MANGO؟',
    optionsEn: [
      'Egyptian Japanese School in Ismailia',
      'Alexandria Agricultural Academy',
      'Cairo Technical High School',
      'Aswan Botanical Institute',
    ],
    optionsAr: [
      'المدرسة المصرية اليابانية بالإسماعيلية',
      'أكاديمية الإسكندرية الزراعية',
      'مدرسة القاهرة الفنية الثانوية',
      'معهد أسوان النباتي',
    ],
    correctIndex: 0,
    explanationEn: 'MANKAY🥭MANGO was created by Grade 9 (G9) students at the Egyptian Japanese School in Ismailia.',
    explanationAr: 'أطلق طلاب الصف التاسع G9 بالمدرسة المصرية اليابانية بالإسماعيلية تطبيق MANKAY🥭MANGO.',
  },
  {
    id: 'mcq-2',
    difficulty: 'easy',
    questionEn: 'Where did mango cultivation begin around 4,000 years ago?',
    questionAr: 'أين بدأت زراعة المانجو منذ نحو 4,000 عام؟',
    optionsEn: ['India', 'Brazil', 'Egypt', 'Jamaica'],
    optionsAr: ['الهند', 'البرازيل', 'مصر', 'جامايكا'],
    correctIndex: 0,
    explanationEn: 'Mango cultivation began in India around 4,000 years ago.',
    explanationAr: 'بدأت زراعة المانجو في الهند منذ نحو 4,000 عام.',
  },
  {
    id: 'mcq-3',
    difficulty: 'easy',
    questionEn: 'Which foreign mango variety stays medium or dark green even when ripe?',
    questionAr: 'أي صنف أجنبي من المانجو يحتفظ بلون أخضر متوسط أو داكن حتى عند النضج؟',
    optionsEn: ['Keitt', 'Crimson', 'Naomi', 'Heidi'],
    optionsAr: ['كيت', 'كريمسون', 'نعومي', 'هايدي'],
    correctIndex: 0,
    explanationEn: 'Keitt mangoes stay medium or dark green even when ripe, with dense, fiberless deep yellow flesh.',
    explanationAr: 'يظل لون مانجو كيت أخضر متوسطًا أو داكنًا حتى عند النضج، ولبها أصفر داكن وخالٍ من الألياف.',
  },
  {
    id: 'mcq-4',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    questionEn: 'Approximately how many feddans were cultivated with mango in Ismailia in 2026?',
    questionAr: 'كم تبلغ تقريبًا المساحة المزروعة بالمانجو في الإسماعيلية عام 2026؟',
    optionsEn: ['143,000 feddans', '120,000 feddans', '85,000 feddans', '200,000 feddans'],
    optionsAr: ['143,000 فدان', '120,000 فدان', '85,000 فدان', '200,000 فدان'],
    correctIndex: 0,
    explanationEn: 'According to the August 6, 2026 Mango Festival statement, Ismailia cultivated ~143,000 feddans (up from ~120,000).',
    explanationAr: 'وفقًا للتصريح المنسوب في مؤتمر مهرجان المانجو في 6 أغسطس 2026، بلغت المساحة نحو 143,000 فدان.',
  },
  {
    id: 'mcq-e5',
    difficulty: 'easy',
    questionEn: 'What is the color of Naomi mango flesh?',
    questionAr: 'ما هو لون لب ثمرة مانجو نعومي؟',
    optionsEn: ['Light orange', 'Dark green', 'Bright purple', 'Pure white'],
    optionsAr: ['برتقالي فاتح', 'أخضر داكن', 'بنفسجي ساطع', 'أبيض ناصع'],
    correctIndex: 0,
    explanationEn: 'Naomi mango has light orange, very juicy, fiberless flesh.',
    explanationAr: 'يتميز لب مانجو نعومي بلونه البرتقالي الفاتح وغزارة العصير وخلوه من الألياف.',
  },
  {
    id: 'mcq-e6',
    difficulty: 'easy',
    questionEn: 'How much water is naturally present in 100 g of raw fresh mango?',
    questionAr: 'ما مقدار الماء الموجود طبيعيًا في كل 100 جرام من المانجو الطازجة؟',
    optionsEn: ['83.5 g', '25.0 g', '50.2 g', '98.0 g'],
    optionsAr: ['83.5 جم', '25.0 جم', '50.2 جم', '98.0 جم'],
    correctIndex: 0,
    explanationEn: 'Raw mango contains about 83.5 g of water per 100 g, contributing to daily hydration.',
    explanationAr: 'تحتوي المانجو الطازجة على نحو 83.5 جرام من الماء لكل 100 جرام، مما يساهم في ترطيب الجسم.',
  },
  {
    id: 'mcq-e7',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    questionEn: 'How many total mango varieties (foreign + local) are documented in this application?',
    questionAr: 'كم إجمالي عدد أصناف المانجو (الأجنبية والمحلية) الموثقة في التطبيق؟',
    optionsEn: ['13 varieties', '6 varieties', '9 varieties', '20 varieties'],
    optionsAr: ['13 صنفًا', '6 أصناف', '9 أصناف', '20 صنفًا'],
    correctIndex: 0,
    explanationEn: 'The application documents 13 varieties in total: 7 foreign varieties and 6 Ismailia/Egyptian local varieties.',
    explanationAr: 'يوثق التطبيق 13 صنفًا إجمالًا: 7 أصناف أجنبية و6 أصناف محلية مصرية وإسماعيلاوية.',
  },
  {
    id: 'mcq-e8',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    questionEn: 'Which Egyptian governorate is especially famous for its mango heritage and annual mango festival?',
    questionAr: 'أي محافظة مصرية تشتهر بتراثها في زراعة المانجو ومهرجانها السنوي للمانجو؟',
    optionsEn: ['Ismailia', 'Matrouh', 'Red Sea', 'Port Said'],
    optionsAr: ['الإسماعيلية', 'مطروح', 'البحر الأحمر', 'بورسعيد'],
    correctIndex: 0,
    explanationEn: 'Ismailia Governorate is famous across Egypt for its high-quality mangoes and mango festivals.',
    explanationAr: 'تشتهر محافظة الإسماعيلية بجودة المانجو ومهرجاناتها السنوية التي تجذب الزوار.',
  },

  // Level 2 (medium) - 8 questions
  {
    id: 'mcq-5',
    difficulty: 'medium',
    questionEn: 'Which mango variety is known for a reported sugar level of 13–16 Brix and red-and-yellow skin?',
    questionAr: 'أي صنف يتميز بلون أحمر وأصفر ونسبة سكريات مُعلنة 13–16 بركس؟',
    optionsEn: ['Crimson', 'Tommy Atkins', 'Palmer', 'Keitt'],
    optionsAr: ['كريمسون', 'تومي أتكينز', 'بالمر', 'كيت'],
    correctIndex: 0,
    explanationEn: 'Crimson features red and yellow skin, deep yellow fiberless flesh, and 13–16 Brix sugar level.',
    explanationAr: 'يتميز صنف كريمسون بلونه الأحمر والأصفر ولبه الأصفر الداكن الخالي من الألياف بنسبة سكريات 13–16 بركس.',
  },
  {
    id: 'mcq-6',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    questionEn: 'During whose reign were mango trees introduced to Egypt (1825–1832)?',
    questionAr: 'في عهد من دخلت أشجار المانجو إلى مصر (1825–1832)؟',
    optionsEn: ['Muhammad Ali Pasha', 'Salah al-Din', 'Khedive Ismail', 'Thutmose III'],
    optionsAr: ['محمد علي باشا', 'صلاح الدين الأيوبي', 'الخديوي إسماعيل', 'تحتمس الثالث'],
    correctIndex: 0,
    explanationEn: 'Mango trees were introduced to Egypt during the reign of Muhammad Ali Pasha (1825–1832; historical references differ on the exact year).',
    explanationAr: 'دخلت أشجار المانجو إلى مصر في عهد محمد علي باشا ما بين 1825 و1832، مع اختلاف المراجع حول العام الدقيق.',
  },
  {
    id: 'mcq-7',
    difficulty: 'medium',
    questionEn: 'Which variety is especially valued for export, transportation tolerance, and shelf life?',
    questionAr: 'أي صنف يُستخدم بكثرة في التصدير ويتميز بتحمل النقل وفترة صلاحية جيدة؟',
    optionsEn: ['Tommy Atkins', 'Heidi', 'Naomi', 'Owais'],
    optionsAr: ['تومي أتكينز', 'هايدي', 'نعومي', 'عويس'],
    correctIndex: 0,
    explanationEn: 'Tommy Atkins has firm yellow/orange flesh and good transportation tolerance and shelf life.',
    explanationAr: 'يتميز صنف تومي أتكينز بتحمله الجيد للنقل وفترة صلاحيته المناسبة للتصدير والتخزين.',
  },
  {
    id: 'mcq-8',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    questionEn: 'What is the approximate calculated percentage increase from 120,000 to 143,000 feddans?',
    questionAr: 'ما هي نسبة الزيادة التقريبية المحسوبة بين 120,000 فدان و143,000 فدان؟',
    optionsEn: ['About 19.2%', 'About 8.5%', 'About 35.0%', 'About 12.0%'],
    optionsAr: ['نحو 19.2%', 'نحو 8.5%', 'نحو 35.0%', 'نحو 12.0%'],
    correctIndex: 0,
    explanationEn: '((143,000 - 120,000) / 120,000) × 100 equals approximately 19.2%.',
    explanationAr: 'بحساب ((143000 - 120000) ÷ 120000) × 100 نحصل على نسبة زيادة تقارب 19.2%.',
  },
  {
    id: 'mcq-m5',
    difficulty: 'medium',
    questionEn: 'Which vitamin is present at 36.4 mg per 100 g of raw mango and supports immune function and collagen synthesis?',
    questionAr: 'أي فيتامين يوجد بمقدار 36.4 ملجم لكل 100 جم من المانجو ويدعم المناعة وتكوين الكولاجين؟',
    optionsEn: ['Vitamin C', 'Vitamin D', 'Vitamin B12', 'Vitamin K'],
    optionsAr: ['فيتامين سي (C)', 'فيتامين د (D)', 'فيتامين ب12 (B12)', 'فيتامين ك (K)'],
    correctIndex: 0,
    explanationEn: 'Raw mango provides 36.4 mg of Vitamin C per 100 g, supporting normal immune function and collagen synthesis.',
    explanationAr: 'تحتوي المانجو على 36.4 ملجم من فيتامين C لكل 100 جم لدعم المناعة وتكوين الكولاجين.',
  },
  {
    id: 'mcq-m6',
    difficulty: 'medium',
    questionEn: 'What is the reported average fruit weight range of Naomi mango?',
    questionAr: 'ما هو نطاق متوسط وزن ثمرة مانجو نعومي الموثق؟',
    optionsEn: ['350–700 grams', '50–120 grams', '1,200–1,800 grams', '100–180 grams'],
    optionsAr: ['350–700 جرام', '50–120 جرامًا', '1,200–1,800 جرام', '100–180 جرامًا'],
    correctIndex: 0,
    explanationEn: 'Naomi mangoes have a verified weight range of 350–700 grams.',
    explanationAr: 'يتراوح متوسط وزن ثمرة مانجو نعومي بين 350 و700 جرام.',
  },
  {
    id: 'mcq-m7',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    questionEn: 'Which Egyptian variety is widely known for both fresh eating and traditional Egyptian mango juice?',
    questionAr: 'أي صنف مصري محلي معروف باستخدامه في الأكل الطازج وصناعة عصير المانجو المصري التقليدي؟',
    optionsEn: ['Zebda', 'Palmer', 'Heidi', 'Tommy Atkins'],
    optionsAr: ['زبدية', 'بالمر', 'هايدي', 'تومي أتكينز'],
    correctIndex: 0,
    explanationEn: 'Zebda (زبدية) is a popular local Egyptian cultivar suited to both fresh eating and traditional mango juice.',
    explanationAr: 'تُعد الزبدية من أشهر الأصناف المصرية للأكل الطازج وإعداد عصير المانجو المصري التقليدي.',
  },
  {
    id: 'mcq-m8',
    difficulty: 'medium',
    questionEn: 'Which group of traders helped spread mangoes globally in the 16th century?',
    questionAr: 'أي مجموعة من التجار ساهمت في نشر المانجو عالميًا في القرن السادس عشر؟',
    optionsEn: ['Portuguese traders', 'Viking navigators', 'Inca merchants', 'Siberian caravaners'],
    optionsAr: ['التجار البرتغاليون', 'البحارة الفايكنج', 'تجار الإنكا', 'قوافل سيبيريا'],
    correctIndex: 0,
    explanationEn: 'In the 16th century, Portuguese traders helped spread mangoes to other parts of the world.',
    explanationAr: 'ساهم التجار البرتغاليون في نشر المانجو عبر طرق التجارة العالمية خلال القرن السادس عشر.',
  },

  // Level 3 (hard) - 8 questions
  {
    id: 'mcq-9',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    questionEn: 'In which year did the inaugural edition of the Ismailia Mango Festival launch?',
    questionAr: 'في أي عام انطلقت الدورة الأولى من مهرجان الإسماعيلية للمانجو؟',
    optionsEn: ['2022', '1990', '1965', '2005'],
    optionsAr: ['2022', '1990', '1965', '2005'],
    correctIndex: 0,
    explanationEn: 'The first Ismailia Mango Festival launched in 2022 to highlight the crop, its varieties, and marketing.',
    explanationAr: 'انطلقت الدورة الأولى من مهرجان الإسماعيلية للمانجو عام 2022 لإبراز المحصول والتعريف بأصنافه.',
  },
  {
    id: 'mcq-10',
    difficulty: 'hard',
    questionEn: 'Which variety has a long, relatively rectangular shape and purple-red skin with green areas?',
    questionAr: 'أي صنف له شكل طويل ومستطيل نسبيًا ولون أحمر أرجواني مع مساحات خضراء؟',
    optionsEn: ['Palmer', 'Heidi', 'Kent', 'Keitt'],
    optionsAr: ['بالمر', 'هايدي', 'كنت', 'كيت'],
    correctIndex: 0,
    explanationEn: 'Palmer mangoes are long and relatively rectangular/elongated with purple-red skin and green areas.',
    explanationAr: 'يتميز صنف بالمر بشكله الطويل المستطيل نسبيًا ولونه الأحمر الأرجواني مع مساحات خضراء.',
  },
  {
    id: 'mcq-11',
    difficulty: 'hard',
    questionEn: 'Which of the following is NOT one of the six listed Egyptian/Ismailia local varieties?',
    questionAr: 'أي مما يلي ليس من الأصناف المحلية المصرية الستة المذكورة في التطبيق؟',
    optionsEn: ['Heidi', 'Owais', 'Fons', 'Mabrouka'],
    optionsAr: ['هايدي', 'عويس', 'فونس', 'مبروكة'],
    correctIndex: 0,
    explanationEn: 'Heidi is listed under foreign mango varieties; Owais, Sokary, Zebda, Hindi, Fons, and Mabrouka are local varieties.',
    explanationAr: 'هايدي من الأصناف الأجنبية، بينما عويس وسكري وزبدية وهندي وفونس ومبروكة من الأصناف المحلية.',
  },
  {
    id: 'mcq-12',
    difficulty: 'hard',
    questionEn: 'Which supplied news outlet was cited as the source for the 2026 Ismailia Mango Festival statistics?',
    questionAr: 'ما المصدر الإخباري المذكور لإحصائيات مهرجان المانجو بالإسماعيلية 2026؟',
    optionsEn: ['Al Bawaba News', 'Reuters Agri', 'FAO Monthly', 'Nile Gazette'],
    optionsAr: ['البوابة نيوز', 'رويترز الزراعية', 'نشرة الفاو', 'جريدة النيل'],
    correctIndex: 0,
    explanationEn: 'The supplied source for the 2026 Mango Festival figures is Al Bawaba News (البوابة نيوز).',
    explanationAr: 'المصدر المُقدّم لإحصائيات عام 2026 هو موقع البوابة نيوز (Al Bawaba News).',
  },
  {
    id: 'mcq-h5',
    difficulty: 'hard',
    questionEn: 'How much potassium and dietary fiber are in 100 g of raw mango according to USDA FoodData Central?',
    questionAr: 'كم تبلغ كمية البوتاسيوم والألياف الغذائية في 100 جرام من المانجو الطازجة؟',
    optionsEn: ['168 mg potassium & 1.6 g fiber', '45 mg potassium & 9.5 g fiber', '620 mg potassium & 0.1 g fiber', '12 mg potassium & 4.8 g fiber'],
    optionsAr: ['168 ملجم بوتاسيوم و1.6 جم ألياف', '45 ملجم بوتاسيوم و9.5 جم ألياف', '620 ملجم بوتاسيوم و0.1 جم ألياف', '12 ملجم بوتاسيوم و4.8 جم ألياف'],
    correctIndex: 0,
    explanationEn: 'Per 100 g, raw mango contains 168 mg of potassium and 1.6 g of dietary fiber.',
    explanationAr: 'تحتوي كل 100 جرام من المانجو الطازجة على 168 ملجم من البوتاسيوم و1.6 جم من الألياف الغذائية.',
  },
  {
    id: 'mcq-h6',
    difficulty: 'hard',
    questionEn: 'Which historical period marks mango spreading to Southeast Asia?',
    questionAr: 'ما الفترة التاريخية التي انتشرت فيها المانجو إلى جنوب شرق آسيا؟',
    optionsEn: ['4th–5th century BC', '10th century AD', '16th century AD', '18th century AD'],
    optionsAr: ['القرن الرابع إلى الخامس قبل الميلاد', 'القرن العاشر الميلادي', 'القرن السادس عشر الميلادي', 'القرن الثامن عشر الميلادي'],
    correctIndex: 0,
    explanationEn: 'Around the 4th–5th century BC, mango spread to other regions, especially Southeast Asia.',
    explanationAr: 'انتشرت المانجو إلى جنوب شرق آسيا في القرن الرابع إلى الخامس قبل الميلاد تقريبًا.',
  },
  {
    id: 'mcq-h7',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    questionEn: 'What are the reported production ranges in the 2026 data for local vs. foreign varieties?',
    questionAr: 'ما نطاقا الإنتاج المُعلنان في بيانات 2026 للأصناف المحلية مقابل الأجنبية؟',
    optionsEn: ['3–4 tons (local) vs. 8–12 tons (foreign)', '1–2 tons (local) vs. 15–20 tons (foreign)', '6–8 tons (local) vs. 4–5 tons (foreign)', '10–12 tons (local) vs. 2–3 tons (foreign)'],
    optionsAr: ['3–4 أطنان (محلي) مقابل 8–12 طنًا (أجنبي)', '1–2 طن (محلي) مقابل 15–20 طنًا (أجنبي)', '6–8 أطنان (محلي) مقابل 4–5 أطنان (أجنبي)', '10–12 طنًا (محلي) مقابل 2–3 أطنان (أجنبي)'],
    correctIndex: 0,
    explanationEn: 'The supplied figures state 3–4 tons for local varieties and 8–12 tons for foreign varieties (without specifying per-feddan measurement).',
    explanationAr: 'تذكر البيانات المُقدمة 3–4 أطنان للأصناف المحلية و8–12 طنًا للأصناف الأجنبية دون تحديد وحدة القياس للفدان.',
  },
  {
    id: 'mcq-h8',
    difficulty: 'hard',
    questionEn: 'Which foreign variety is noted for golden yellow, soft, juicy, very low-fiber flesh used for fresh eating, juice, and drying?',
    questionAr: 'أي صنف أجنبي يتميز بلب أصفر ذهبي ناعم وغني بالعصير وقليل الألياف جدًا ويُستخدم للأكل والعصير والتجفيف؟',
    optionsEn: ['Kent', 'Tommy Atkins', 'Heidi', 'Crimson'],
    optionsAr: ['كنت', 'تومي أتكينز', 'هايدي', 'كريمسون'],
    correctIndex: 0,
    explanationEn: 'Kent has golden yellow, soft, juicy flesh with very low fiber and is used fresh, for juice, and for drying.',
    explanationAr: 'يتميز صنف كنت بلب أصفر ذهبي ناعم وقليل الألياف جدًا ويصلح للأكل الطازج والعصير والتجفيف.',
  },
];

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  // Level 1 (easy) - 7 questions
  {
    id: 'tf-1',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    statementEn: 'Mango is considered part of Ismailia Governorate’s identity and agricultural heritage.',
    statementAr: 'تُعد المانجو جزءًا من هوية محافظة الإسماعيلية وتراثها الزراعي.',
    answer: true,
    explanationEn: 'Yes! As stated in the G9 introduction, Ismailia mango represents part of the governorate’s heritage and identity.',
    explanationAr: 'نعم، فالمانجو تمثل جزءًا أصيلًا من هوية محافظة الإسماعيلية وتراثها الزراعي.',
  },
  {
    id: 'tf-2',
    difficulty: 'easy',
    statementEn: 'Naomi mango flesh is light orange, very juicy, and fiberless.',
    statementAr: 'يتميز لب مانجو نعومي بلونه البرتقالي الفاتح وغزارة العصير وخلوه من الألياف.',
    answer: true,
    explanationEn: 'True — Naomi has light orange, very juicy, fiberless flesh and weighs 350–700 grams.',
    explanationAr: 'صحيح — لب مانجو نعومي برتقالي فاتح، غزير العصير، وخالٍ من الألياف، ويتراوح وزن الثمرة بين 350 و700 جرام.',
  },
  {
    id: 'tf-3',
    difficulty: 'easy',
    statementEn: 'Portuguese traders helped spread mangoes to other parts of the world in the 16th century.',
    statementAr: 'ساهم التجار البرتغاليون في نشر المانجو إلى مناطق أخرى من العالم في القرن السادس عشر.',
    answer: true,
    explanationEn: 'True — in the 16th century, Portuguese traders helped carry mangoes along global trade routes.',
    explanationAr: 'صحيح — ساعد التجار البرتغاليون في نشر المانجو عالميًا خلال القرن السادس عشر.',
  },
  {
    id: 'tf-4',
    difficulty: 'easy',
    statementEn: 'Mango cures chronic medical diseases according to nutritional guidelines.',
    statementAr: 'تعالج المانجو الأمراض المزمنة وتشفيها وفقًا للإرشادات الغذائية.',
    answer: false,
    explanationEn: 'False — mango provides vitamins, fiber, and water as part of a balanced diet, and does not treat or cure diseases.',
    explanationAr: 'خطأ — المانجو فاكهة غنية بالفيتامينات والألياف والماء ضمن غذاء متوازن، ولا تعالج الأمراض أو تشفيها.',
  },
  {
    id: 'tf-e5',
    difficulty: 'easy',
    statementEn: 'Mango cultivation requires workers for planting, pruning, harvesting, sorting, and packaging.',
    statementAr: 'تتطلب زراعة المانجو أيدي عاملة في مراحل الزراعة والتقليم والحصاد والفرز والتعبئة.',
    answer: true,
    explanationEn: 'True — providing job opportunities across all cultivation and harvest stages is one of the 5 economic pillars of mango.',
    explanationAr: 'صحيح — توفير فرص العمل في جميع مراحل الزراعة والحصاد والتعبئة من أهم الفوائد الاقتصادية للمانجو.',
  },
  {
    id: 'tf-e6',
    difficulty: 'easy',
    statementEn: 'Raw mango contains Vitamin A and Beta-Carotene, which support normal vision and skin health.',
    statementAr: 'تحتوي المانجو الطازجة على فيتامين أ والبيتا كاروتين الداعمين لصحة البصر والجلد.',
    answer: true,
    explanationEn: 'True — mango provides 54 µg Vitamin A (RAE) & Beta-Carotene per 100 g.',
    explanationAr: 'صحيح — توفر المانجو 54 ميكروجرامًا من فيتامين أ والبيتا كاروتين لكل 100 جرام لدعم البصر والجلد.',
  },
  {
    id: 'tf-e7',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    statementEn: 'Owais, Sokary, Zebda, Hindi, Fons, and Mabrouka are local Egyptian varieties.',
    statementAr: 'تُعد أصناف عويس وسكري وزبدية وهندي وفونس ومبروكة من أصناف المانجو المصرية المحلية.',
    answer: true,
    explanationEn: 'True — all six are recognized Ismailia and Egyptian local cultivars.',
    explanationAr: 'صحيح — جميع هذه الأصناف الستة من الأصناف المحلية المصرية والإسماعيلاوية المعروفة.',
  },

  // Level 2 (medium) - 7 questions
  {
    id: 'tf-5',
    difficulty: 'medium',
    statementEn: 'Keitt mango turns completely bright red when it is ripe.',
    statementAr: 'يتحول لون مانجو كيت إلى الأحمر الساطع بالكامل عند النضج.',
    answer: false,
    explanationEn: 'False — Keitt remains medium or dark green even when ripe.',
    explanationAr: 'خطأ — يحتفظ صنف كيت بلونه الأخضر المتوسط أو الداكن حتى عند النضج.',
  },
  {
    id: 'tf-6',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    statementEn: 'The supplied 2026 production estimates (3–4 tons local, 8–12 tons foreign) were given without specifying tons per feddan.',
    statementAr: 'تقديرات الإنتاج المُقدمة لعام 2026 (3–4 أطنان محلي و8–12 طن أجنبي) لم تحدد وحدة القياس لكل فدان.',
    answer: true,
    explanationEn: 'True — the production figures were supplied without a clearly specified measurement area or farm conditions.',
    explanationAr: 'صحيح — وردت أرقام الإنتاج دون تحديد واضح لمساحة القياس أو ظروف المزرعة، لذا لا تُنسب إلى الفدان دون توثيق.',
  },
  {
    id: 'tf-7',
    difficulty: 'medium',
    statementEn: 'Mango reached East Africa in the 10th century AD.',
    statementAr: 'وصلت المانجو إلى شرق أفريقيا في القرن العاشر الميلادي.',
    answer: true,
    explanationEn: 'True — historical milestones record mango reaching East Africa in the 10th century AD.',
    explanationAr: 'صحيح — وصلت المانجو إلى شرق أفريقيا في القرن العاشر الميلادي.',
  },
  {
    id: 'tf-m4',
    difficulty: 'medium',
    statementEn: 'Crimson mango weighs between 300 and 800 grams and has deep yellow fiberless flesh.',
    statementAr: 'يتراوح وزن مانجو كريمسون بين 300 و800 جرام ولها لب أصفر داكن خالٍ من الألياف.',
    answer: true,
    explanationEn: 'True — Crimson weighs 300–800 grams and features deep yellow fiberless flesh with 13–16 Brix.',
    explanationAr: 'صحيح — تزن مانجو كريمسون 300–800 جرام ولها لب أصفر داكن خالٍ من الألياف.',
  },
  {
    id: 'tf-m5',
    difficulty: 'medium',
    statementEn: 'Tommy Atkins has completely fiberless flesh and cannot tolerate long-distance shipping.',
    statementAr: 'يحتوي لب مانجو تومي أتكينز على صفر ألياف ولا يتحمل النقل لمسافات طويلة.',
    answer: false,
    explanationEn: 'False — Tommy Atkins contains some fibers and is specifically prized for transport tolerance and shelf life.',
    explanationAr: 'خطأ — يحتوي لب تومي أتكينز على بعض الألياف، ويشتهر بتحمله الممتاز للنقل والتصدير.',
  },
  {
    id: 'tf-m6',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    statementEn: 'Mango farms and festivals help attract visitors and promote tourism in Ismailia.',
    statementAr: 'تساهم مزارع المانجو ومهرجاناتها في جذب الزوار وتنشيط السياحة بمحافظة الإسماعيلية.',
    answer: true,
    explanationEn: 'True — supporting tourism is one of the five main economic contributions of mango in Ismailia.',
    explanationAr: 'صحيح — تنشيط السياحة عبر المزارع والمهرجانات من الركائز الخمس للأهمية الاقتصادية للمانجو.',
  },
  {
    id: 'tf-m7',
    difficulty: 'medium',
    statementEn: 'Keitt mango has a very large seed compared to its thin layer of flesh.',
    statementAr: 'تتميز مانجو كيت ببذرة كبيرة جدًا مقارنة بطبقة لحم رقيقة.',
    answer: false,
    explanationEn: 'False — Keitt is prized for its abundant flesh and a relatively small seed.',
    explanationAr: 'خطأ — تشتهر مانجو كيت بوفرة اللحم وصغر حجم البذرة نسبيًا.',
  },

  // Level 3 (hard) - 7 questions
  {
    id: 'tf-8',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    statementEn: 'All historical references agree on a single exact year for mango’s introduction to Egypt.',
    statementAr: 'تتفق جميع المراجع التاريخية على سنة واحدة دقيقة لدخول المانجو إلى مصر.',
    answer: false,
    explanationEn: 'False — mango trees were introduced between 1825 and 1832 under Muhammad Ali Pasha, and historical references differ on the exact year.',
    explanationAr: 'خطأ — دخلت المانجو ما بين 1825 و1832 في عهد محمد علي باشا، وتختلف المراجع حول السنة الدقيقة.',
  },
  {
    id: 'tf-9',
    difficulty: 'hard',
    statementEn: 'Heidi mangoes are medium to large and somewhat heart-shaped.',
    statementAr: 'تتميز ثمرة مانجو هايدي بحجم متوسط إلى كبير وشكل قريب من القلب.',
    answer: true,
    explanationEn: 'True — Heidi is medium to large, somewhat heart-shaped, with yellow skin and a red blush.',
    explanationAr: 'صحيح — مانجو هايدي متوسطة إلى كبيرة الحجم وشكلها قريب من القلب.',
  },
  {
    id: 'tf-10',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    statementEn: 'In the 1960s, Ismailia villages such as Abu Atwa, Ain Ghossein, and Al-Wasfiya became important mango production areas.',
    statementAr: 'في الستينيات من القرن العشرين، أصبحت قرى مثل أبو عطوة وعين غصين والواصفية من مناطق إنتاج المانجو المهمة في الإسماعيلية.',
    answer: true,
    explanationEn: 'True — mango cultivation expanded in the 1960s, making Abu Atwa, Ain Ghossein, and Al-Wasfiya key production centers.',
    explanationAr: 'صحيح — توسعت زراعة المانجو في الستينيات وأصبحت قرى أبو عطوة وعين غصين والواصفية مناطق إنتاج مهمة.',
  },
  {
    id: 'tf-h4',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    statementEn: 'Large-scale commercial mango cultivation in Ismailia began in the 19th century rather than the 20th century.',
    statementAr: 'بدأت زراعة المانجو وانتشارها في الإسماعيلية في القرن التاسع عشر وليس في القرن العشرين.',
    answer: false,
    explanationEn: 'False — mango entered Egypt in the 19th century (1800s), whereas its cultivation in Ismailia started in the 1940s and expanded across the 20th century.',
    explanationAr: 'خطأ — دخلت المانجو مصر في القرن التاسع عشر، بينما بدأت زراعتها في الإسماعيلية في الأربعينيات وانتشرت خلال القرن العشرين.',
  },
  {
    id: 'tf-h5',
    difficulty: 'hard',
    statementEn: 'Palmer mango is round like a sphere and completely bright orange with no green areas.',
    statementAr: 'ثمرة مانجو بالمر كروية الشكل وبرتقالية ساطعة بالكامل دون أي مساحات خضراء.',
    answer: false,
    explanationEn: 'False — Palmer is long and relatively rectangular/elongated with purple-red skin and green areas.',
    explanationAr: 'خطأ — ثمرة بالمر طويلة ومستطيلة نسبيًا ولونها أحمر أرجواني مع مساحات خضراء.',
  },
  {
    id: 'tf-h6',
    difficulty: 'hard',
    statementEn: '100 g of raw mango provides 43 µg of Folate (Vitamin B9) and 0.9 mg of Vitamin E.',
    statementAr: 'تحتوي 100 جرام من المانجو الطازجة على 43 ميكروجرامًا من حمض الفوليك (B9) و0.9 ملجم من فيتامين E.',
    answer: true,
    explanationEn: 'True — USDA data lists 43 µg Folate (B9), 0.12 mg Vitamin B6, and 0.9 mg Vitamin E per 100 g.',
    explanationAr: 'صحيح — توضح بيانات USDA وجود 43 ميكروجرامًا من حمض الفوليك و0.9 ملجم من فيتامين E لكل 100 جرام.',
  },
  {
    id: 'tf-h7',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    statementEn: 'In this app, unconfirmed exact weight metrics for local varieties like Owais and Sokary are guessed using estimates.',
    statementAr: 'في هذا التطبيق، يتم تخمين الأوزان الدقيقة غير المؤكدة للأصناف المحلية مثل عويس وسكري.',
    answer: false,
    explanationEn: 'False — unconfirmed measurements are never guessed; they are explicitly labeled "Information to be confirmed".',
    explanationAr: 'خطأ — لا يتم تخمين أي قياسات غير مؤكدة، بل تُعرض بوضوح بعبارة «معلومات قيد التأكيد».',
  },
];

export const GUESS_VARIETY_QUESTIONS: GuessVarietyQuestion[] = [
  // Level 1 (easy) - 5 questions
  {
    id: 'gv-1',
    difficulty: 'easy',
    varietyId: 'naomi',
    promptEn: 'Identify this large, smooth, oval mango with red-orange ripe skin and juicy light-orange fiberless flesh:',
    promptAr: 'تعرّف على هذا الصنف الكبير الأملس البيضاوي ذي القشرة الحمراء البرتقالية واللب الخالي من الألياف:',
    options: ['naomi', 'keitt', 'palmer', 'heidi'],
    explanationEn: 'This is Naomi (نعومي), weighing 350–700 grams with light orange, very juicy, fiberless flesh.',
    explanationAr: 'هذا هو صنف نعومي (Naomi) الذي يتراوح وزنه بين 350 و700 جرام.',
  },
  {
    id: 'gv-2',
    difficulty: 'easy',
    varietyId: 'keitt',
    promptEn: 'Identify this large full oval mango that remains medium or dark green even when ripe:',
    promptAr: 'تعرّف على هذه الثمرة الكبيرة البيضاوية التي تحتفظ باللون الأخضر المتوسط أو الداكن حتى عند النضج:',
    options: ['keitt', 'crimson', 'naomi', 'tommy_atkins'],
    explanationEn: 'This is Keitt (كيت), prized for abundant deep yellow fiberless flesh and a relatively small seed.',
    explanationAr: 'هذا هو صنف كيت (Keitt) المعروف بوفرة لبه الأصفر الداكن وصغر بذرته نسبيًا.',
  },
  {
    id: 'gv-e3',
    difficulty: 'easy',
    varietyId: 'owais',
    promptEn: 'Identify this iconic Ismailia and Egyptian heritage cultivar prized for its sweet, aromatic flavor:',
    promptAr: 'تعرّف على هذا الصنف المصري والإسماعيلاوي التراثي الشهير بمذاقه الحلو ورائحته العطرية:',
    options: ['owais', 'keitt', 'palmer', 'tommy_atkins'],
    explanationEn: 'This is Owais (عويس), one of the most beloved Ismailia and Egyptian heritage mangoes.',
    explanationAr: 'هذا هو صنف عويس (Owais) أحد أشهر الأصناف التراثية في الإسماعيلية ومصر.',
  },
  {
    id: 'gv-e4',
    difficulty: 'easy',
    varietyId: 'sokary',
    promptEn: 'Identify this traditional local Egyptian mango recognized across Ismailia markets for its sweet taste:',
    promptAr: 'تعرّف على هذا الصنف المصري التقليدي المفضل في أسواق الإسماعيلية بمذاقه السكري:',
    options: ['sokary', 'crimson', 'kent', 'heidi'],
    explanationEn: 'This is Sokary (سكري), a traditional local favorite across Ismailia markets.',
    explanationAr: 'هذا هو صنف سكري (Sokary) المفضل في أسواق الإسماعيلية.',
  },
  {
    id: 'gv-e5',
    difficulty: 'easy',
    varietyId: 'zebda',
    promptEn: 'Identify this popular local Egyptian variety widely used for both fresh eating and traditional Egyptian mango juice:',
    promptAr: 'تعرّف على هذا الصنف المصري المحلي المعروف للأكل الطازج وصناعة عصير المانجو المصري التقليدي:',
    options: ['zebda', 'naomi', 'palmer', 'heidi'],
    explanationEn: 'This is Zebda (زبدية), suited to both fresh eating and traditional Egyptian mango juice.',
    explanationAr: 'هذا هو صنف زبدية (Zebda) الشهير للأكل الطازج وعصير المانجو المصري.',
  },

  // Level 2 (medium) - 5 questions
  {
    id: 'gv-3',
    difficulty: 'medium',
    varietyId: 'crimson',
    promptEn: 'Identify this large red-and-yellow mango known for 13–16 Brix sweetness:',
    promptAr: 'تعرّف على هذا الصنف الكبير ذي اللون الأحمر والأصفر ونسبة السكريات 13–16 بركس:',
    options: ['crimson', 'kent', 'palmer', 'zebda'],
    explanationEn: 'This is Crimson (كريمسون), weighing 300–800 grams with deep yellow fiberless flesh.',
    explanationAr: 'هذا هو صنف كريمسون (Crimson) الذي يزن من 300 إلى 800 جرام.',
  },
  {
    id: 'gv-4',
    difficulty: 'medium',
    varietyId: 'palmer',
    promptEn: 'Identify this long, rectangular/elongated variety with purple-red skin and green areas:',
    promptAr: 'تعرّف على هذا الصنف الطويل المستطيل نسبيًا ذي اللون الأحمر الأرجواني والمساحات الخضراء:',
    options: ['palmer', 'heidi', 'naomi', 'keitt'],
    explanationEn: 'This is Palmer (بالمر), recognized by its elongated shape and smooth yellow-orange flesh.',
    explanationAr: 'هذا هو صنف بالمر (Palmer) المميز بشكله الطويل ولونه الأحمر الأرجواني.',
  },
  {
    id: 'gv-m3',
    difficulty: 'medium',
    varietyId: 'kent',
    promptEn: 'Identify this large full oval dark-green mango with a slight red blush and golden-yellow low-fiber flesh:',
    promptAr: 'تعرّف على هذه الثمرة البيضاوية الممتلئة ذات اللون الأخضر الداكن والمسحة الحمراء واللب الذهبي قليل الألياف:',
    options: ['kent', 'keitt', 'crimson', 'owais'],
    explanationEn: 'This is Kent (كنت), used for fresh consumption, juice, and drying.',
    explanationAr: 'هذا هو صنف كنت (Kent) المناسب للأكل الطازج والعصير والتجفيف.',
  },
  {
    id: 'gv-m4',
    difficulty: 'medium',
    varietyId: 'hindi',
    promptEn: 'Identify this locally cultivated Egyptian variety that forms part of Egypt’s long-standing cultivation heritage:',
    promptAr: 'تعرّف على هذا الصنف المصري المحلي الذي يمثل جزءًا من التراث المصري العريق في زراعة المانجو:',
    options: ['hindi', 'tommy_atkins', 'palmer', 'naomi'],
    explanationEn: 'This is Hindi (هندي), one of Egypt’s long-standing local cultivars.',
    explanationAr: 'هذا هو صنف هندي (Hindi) أحد الأصناف المصرية التراثية العريقة.',
  },
  {
    id: 'gv-m5',
    difficulty: 'medium',
    varietyId: 'fons',
    promptEn: 'Identify this traditional heritage Egyptian cultivar cultivated in Ismailia orchards:',
    promptAr: 'تعرّف على هذا الصنف التراثي المصري التقليدي الذي يُزرع في مزارع الإسماعيلية:',
    options: ['fons', 'heidi', 'crimson', 'keitt'],
    explanationEn: 'This is Fons (فونس), a recognized heritage cultivar in Ismailia orchards.',
    explanationAr: 'هذا هو صنف فونس (Fons) التراثي المزروع في بساتين الإسماعيلية.',
  },

  // Level 3 (hard) - 5 questions
  {
    id: 'gv-5',
    difficulty: 'hard',
    varietyId: 'heidi',
    promptEn: 'Identify this somewhat heart-shaped yellow mango with a red blush and distinctive aroma:',
    promptAr: 'تعرّف على هذا الصنف الأصفر ذي الحمرة الخفيفة والشكل القريب من القلب والرائحة المميزة:',
    options: ['heidi', 'tommy_atkins', 'kent', 'palmer'],
    explanationEn: 'This is Heidi (هايدي), medium to large and somewhat heart-shaped with a distinctive mango aroma.',
    explanationAr: 'هذا هو صنف هايدي (Heidi) المعروف بشكله القريب من القلب ورائحته المميزة.',
  },
  {
    id: 'gv-6',
    difficulty: 'hard',
    varietyId: 'tommy_atkins',
    promptEn: 'Identify this clear red mango with green and orange-yellow areas, firm flesh, and high transport tolerance:',
    promptAr: 'تعرّف على هذا الصنف الأحمر الواضح ذي المساحات الخضراء والبرتقالية المصفرة واللب المتماسك المناسب للتصدير:',
    options: ['tommy_atkins', 'crimson', 'kent', 'naomi'],
    explanationEn: 'This is Tommy Atkins (تومي أتكينز), widely used for export, transportation, and storage.',
    explanationAr: 'هذا هو صنف تومي أتكينز (Tommy Atkins) المناسب للنقل والتخزين والتصدير.',
  },
  {
    id: 'gv-h3',
    difficulty: 'hard',
    varietyId: 'mabrouka',
    promptEn: 'Identify this known traditional local Egyptian cultivar included in Ismailia’s agricultural diversity:',
    promptAr: 'تعرّف على هذا الصنف المصري التقليدي المعروف ضمن التنوع الزراعي في الإسماعيلية:',
    options: ['mabrouka', 'palmer', 'heidi', 'crimson'],
    explanationEn: 'This is Mabrouka (مبروكة), one of the six local Egyptian varieties highlighted in the app.',
    explanationAr: 'هذا هو صنف مبروكة (Mabrouka) أحد الأصناف المصرية الستة المحلية في التطبيق.',
  },
  {
    id: 'gv-h4',
    difficulty: 'hard',
    varietyId: 'keitt',
    promptEn: 'Identify this 250–800 g foreign cultivar prized by restaurants and food processors for its small seed and dense deep yellow flesh:',
    promptAr: 'تعرّف على هذا الصنف الأجنبي بوزن 250–800 جم المفضل للمطاعم والتصنيع الغذائي لصغر بذرته ووفرة لحمه:',
    options: ['keitt', 'kent', 'naomi', 'tommy_atkins'],
    explanationEn: 'This is Keitt (كيت), weighing 250–800 grams with a relatively small seed and dense deep yellow flesh.',
    explanationAr: 'هذا هو صنف كيت (Keitt) الذي يزن 250–800 جم ويتميز ببذرة صغيرة نسبيًا.',
  },
  {
    id: 'gv-h5',
    difficulty: 'hard',
    varietyId: 'crimson',
    promptEn: 'Identify this 300–800 g premium-market cultivar celebrated for attractive red-and-yellow skin and 13–16 Brix sweetness:',
    promptAr: 'تعرّف على هذا الصنف الفاخر بوزن 300–800 جم ذي اللون الأحمر والأصفر الجذاب ونسبة سكريات 13–16 بركس:',
    options: ['crimson', 'naomi', 'heidi', 'palmer'],
    explanationEn: 'This is Crimson (كريمسون), known for its 300–800 g weight and 13–16 Brix sugar level.',
    explanationAr: 'هذا هو صنف كريمسون (Crimson) المعروف بنسبة سكريات 13–16 بركس.',
  },
];

export const WHO_AM_I_QUESTIONS: WhoAmIQuestion[] = [
  // Level 1 (easy) - 5 questions
  {
    id: 'wai-1',
    difficulty: 'easy',
    varietyId: 'naomi',
    cluesEn: [
      'I am a large, smooth, oval foreign mango.',
      'My skin is red with green areas and turns red-orange when ripe.',
      'My flesh is light orange, very juicy, and fiberless (350–700 g).',
    ],
    cluesAr: [
      'أنا صنف أجنبي ثماره كبيرة وملساء وبيضاوية الشكل.',
      'لوني أحمر مع مساحات خضراء ويتحول إلى أحمر برتقالي عند النضج.',
      'لبي برتقالي فاتح غزير العصير وخالٍ من الألياف (350–700 جم).',
    ],
    options: ['naomi', 'kent', 'heidi', 'palmer'],
    explanationEn: 'Naomi combines smoothness, strong tropical aroma, and fiberless juicy flesh.',
    explanationAr: 'صنف نعومي يجمع بين النعومة والرائحة الاستوائية القوية واللب الخالي من الألياف.',
  },
  {
    id: 'wai-2',
    difficulty: 'easy',
    varietyId: 'keitt',
    cluesEn: [
      'Even when I am completely ripe, my skin stays medium or dark green.',
      'My seed is relatively small while my deep yellow flesh is abundant and dense.',
      'I am popular in restaurants, slicing, and food processing (250–800 g).',
    ],
    cluesAr: [
      'حتى عند اكتمال نضجي يظل لوني أخضر متوسطًا أو داكنًا.',
      'بذرتي صغيرة نسبيًا ولبي الأصفر الداكن وفير ومتماسك.',
      'أُستخدم في المطاعم والتقطيع والتصنيع الغذائي (250–800 جم).',
    ],
    options: ['keitt', 'crimson', 'tommy_atkins', 'naomi'],
    explanationEn: 'Keitt is famous for staying green when ripe and yielding abundant fiberless flesh.',
    explanationAr: 'يشتهر صنف كيت ببقائه أخضر عند النضج ووفرة لحمه الخالي من الألياف.',
  },
  {
    id: 'wai-e3',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    varietyId: 'sokary',
    cluesEn: [
      'I am a traditional local Egyptian mango variety.',
      'My name itself highlights my signature sweet taste.',
      'I am a favorite across Ismailia markets for fresh eating and juice.',
    ],
    cluesAr: [
      'أنا صنف مانجو مصري محلي تقليدي.',
      'اسمي يدل مباشرةً على مذاقي السكري الحلو.',
      'أنا من الأصناف المفضلة في أسواق الإسماعيلية للأكل الطازج والعصير.',
    ],
    options: ['sokary', 'palmer', 'tommy_atkins', 'kent'],
    explanationEn: 'Sokary (سكري) is a beloved local Egyptian cultivar celebrated for its sweet flavor.',
    explanationAr: 'سكري (Sokary) صنف مصري محلي شهير بمذاقه السكري المحبب.',
  },
  {
    id: 'wai-e4',
    difficulty: 'easy',
    isIsmailiaChallenge: true,
    varietyId: 'zebda',
    cluesEn: [
      'I am one of the six local Egyptian varieties listed in the app.',
      'I am known for my rich flavor.',
      'I am a top choice for fresh eating and traditional Egyptian mango juice.',
    ],
    cluesAr: [
      'أنا أحد الأصناف المصرية المحلية الستة في التطبيق.',
      'أشتهر بنكهتي الغنية المحبوبة.',
      'أُعد خيارًا رئيسيًا للأكل الطازج وصناعة عصير المانجو المصري التقليدي.',
    ],
    options: ['zebda', 'heidi', 'naomi', 'crimson'],
    explanationEn: 'Zebda (زبدية) is famous across Egypt for both fresh eating and classic mango juice.',
    explanationAr: 'زبدية (Zebda) من أشهر الأصناف المصرية للأكل الطازج والعصير التقليدي.',
  },
  {
    id: 'wai-e5',
    difficulty: 'easy',
    varietyId: 'crimson',
    cluesEn: [
      'I am a large foreign mango with red and yellow skin.',
      'My flesh is deep yellow and fiberless (300–800 g).',
      'My reported sugar level reaches 13–16 Brix.',
    ],
    cluesAr: [
      'أنا ثمرة أجنبية كبيرة بلون أحمر وأصفر.',
      'لبي أصفر داكن وخالٍ من الألياف (300–800 جم).',
      'تصل نسبة السكريات المُعلنة لدي إلى 13–16 بركس.',
    ],
    options: ['crimson', 'keitt', 'palmer', 'kent'],
    explanationEn: 'Crimson stands out with its red-and-yellow skin and 13–16 Brix sweetness.',
    explanationAr: 'يتميز صنف كريمسون بلونه الأحمر والأصفر ونسبة سكريات 13–16 بركس.',
  },

  // Level 2 (medium) - 5 questions
  {
    id: 'wai-3',
    difficulty: 'medium',
    varietyId: 'kent',
    cluesEn: [
      'I am a large, full oval fruit with dark green skin and a slight red blush.',
      'My golden yellow flesh is soft, juicy, and very low in fibers.',
      'I am used for fresh consumption, juice, and drying.',
    ],
    cluesAr: [
      'أنا ثمرة كبيرة وممتلئة بيضاوية بلون أخضر داكن ومسحة حمراء خفيفة.',
      'لبي أصفر ذهبي ناعم وغني بالعصير وقليل الألياف جدًا.',
      'أُستخدم للأكل الطازج والعصير والتجفيف.',
    ],
    options: ['kent', 'keitt', 'palmer', 'crimson'],
    explanationEn: 'Kent is prized for high flesh quality, golden yellow color, and suitability for juice and drying.',
    explanationAr: 'يتميز صنف كنت بجودة لحمه العالية وملاءمته للأكل الطازج والعصير والتجفيف.',
  },
  {
    id: 'wai-4',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    varietyId: 'owais',
    cluesEn: [
      'I am one of Egypt’s most iconic local heritage mango varieties.',
      'Mango lovers in Ismailia prize my sweet, aromatic flavor.',
      'My unverified exact weight statistics are marked "Information to be confirmed" in MANKAY🥭MANGO.',
    ],
    cluesAr: [
      'أنا من أشهر أصناف المانجو المصرية التراثية في الإسماعيلية.',
      'يعشقني محبو المانجو لنكهتي الحلوة ورائحتي العطرية.',
      'أوزاني الدقيقة غير الموثقة معروضة بعبارة «معلومات قيد التأكيد» في التطبيق.',
    ],
    options: ['owais', 'naomi', 'palmer', 'tommy_atkins'],
    explanationEn: 'Owais (عويس) is a beloved Egyptian and Ismailia heritage cultivar.',
    explanationAr: 'عويس (Owais) من أشهر الأصناف المصرية والإسماعيلاوية التراثية.',
  },
  {
    id: 'wai-m3',
    difficulty: 'medium',
    varietyId: 'palmer',
    cluesEn: [
      'My shape is long and relatively rectangular or elongated.',
      'My skin is purple-red with green areas.',
      'My smooth yellow-orange flesh is low in fibers and suits eating, slicing, and juice.',
    ],
    cluesAr: [
      'شكلي طويل ومستطيل نسبيًا أو ممتد.',
      'لوني أحمر أرجواني مع مساحات خضراء.',
      'لبي أصفر برتقالي ناعم وقليل الألياف، مناسب للأكل والتقطيع والعصير.',
    ],
    options: ['palmer', 'heidi', 'naomi', 'kent'],
    explanationEn: 'Palmer is easily spotted by its elongated rectangular shape and purple-red skin.',
    explanationAr: 'يتميز صنف بالمر بشكله الطويل المستطيل نسبيًا ولونه الأحمر الأرجواني.',
  },
  {
    id: 'wai-m4',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    varietyId: 'hindi',
    cluesEn: [
      'I am a locally cultivated Egyptian variety.',
      'I form part of Egypt’s long-standing local mango cultivation heritage.',
      'My unverified exact measurements are marked "Information to be confirmed".',
    ],
    cluesAr: [
      'أنا صنف مصري يُزرع محليًا.',
      'أُعد جزءًا من التراث المصري العريق في زراعة المانجو.',
      'القياسات غير الموثقة لي تُعرض بعبارة «معلومات قيد التأكيد».',
    ],
    options: ['hindi', 'crimson', 'keitt', 'tommy_atkins'],
    explanationEn: 'Hindi (هندي) is one of Egypt’s classic local mango heritage varieties.',
    explanationAr: 'هندي (Hindi) جزء أصيل من تراث زراعة المانجو المحلية في مصر.',
  },
  {
    id: 'wai-m5',
    difficulty: 'medium',
    isIsmailiaChallenge: true,
    varietyId: 'fons',
    cluesEn: [
      'I am a traditional local Egyptian cultivar.',
      'I am grown as a recognized heritage variety in Ismailia orchards.',
      'Detailed industrial figures for me await confirmation.',
    ],
    cluesAr: [
      'أنا صنف مصري محلي تقليدي.',
      'أُزرع كصنف تراثي معروف في مزارع الإسماعيلية.',
      'التفاصيل الرقمية الدقيقة عني معروضة بعبارة «معلومات قيد التأكيد».',
    ],
    options: ['fons', 'naomi', 'heidi', 'palmer'],
    explanationEn: 'Fons (فونس) is a recognized heritage variety grown in Ismailia.',
    explanationAr: 'فونس (Fons) من الأصناف التراثية المعروفة في مزارع الإسماعيلية.',
  },

  // Level 3 (hard) - 5 questions
  {
    id: 'wai-5',
    difficulty: 'hard',
    varietyId: 'tommy_atkins',
    cluesEn: [
      'My flesh is firm and contains some fibers, with a mildly sweet taste and slight acidity.',
      'My skin is clear red with green and orange-yellow areas.',
      'My greatest strength is transportation tolerance and long shelf life for export.',
    ],
    cluesAr: [
      'لبي متماسك ويحتوي على بعض الألياف بمذاق معتدل الحلاوة وحموضة خفيفة.',
      'لوني أحمر واضح مع مساحات خضراء وبرتقالية مصفرة.',
      'أهم ميزاتي تحمل النقل وفترة الصلاحية الطويلة للتصدير.',
    ],
    options: ['tommy_atkins', 'heidi', 'kent', 'crimson'],
    explanationEn: 'Tommy Atkins is the classic export-tolerant variety.',
    explanationAr: 'تومي أتكينز هو الصنف المعروف بقدرته العالية على تحمل النقل والتصدير.',
  },
  {
    id: 'wai-6',
    difficulty: 'hard',
    varietyId: 'heidi',
    cluesEn: [
      'My shape is medium to large and somewhat heart-shaped.',
      'I am yellow with a red blush depending on ripeness.',
      'My flesh is yellow and relatively firm, with a rich, distinctive mango aroma.',
    ],
    cluesAr: [
      'حجمي متوسط إلى كبير وشكلي قريب من شكل القلب.',
      'لوني أصفر مع حمرة خفيفة حسب درجة النضج.',
      'لبي أصفر متماسك نسبيًا ونكهتي غنية برائحة المانجو المميزة.',
    ],
    options: ['heidi', 'palmer', 'crimson', 'zebda'],
    explanationEn: 'Heidi stands out for its heart-like silhouette and distinctive aroma.',
    explanationAr: 'يتميز صنف هايدي بشكله القريب من القلب ورائحته المميزة.',
  },
  {
    id: 'wai-h3',
    difficulty: 'hard',
    isIsmailiaChallenge: true,
    varietyId: 'mabrouka',
    cluesEn: [
      'I am a traditional Egyptian mango variety.',
      'I contribute to Ismailia’s rich agricultural variety diversity.',
      'My detailed numeric measurements are labeled "Information to be confirmed".',
    ],
    cluesAr: [
      'أنا صنف مانجو مصري تقليدي.',
      'أساهم في التنوع الزراعي الغني لمحافظة الإسماعيلية.',
      'قياسات وزني التفصيلية معروضة بعبارة «معلومات قيد التأكيد».',
    ],
    options: ['mabrouka', 'kent', 'crimson', 'naomi'],
    explanationEn: 'Mabrouka (مبروكة) is a local Egyptian cultivar included in Ismailia’s agricultural diversity.',
    explanationAr: 'مبروكة (Mabrouka) صنف مصري محلي ضمن التنوع الزراعي في الإسماعيلية.',
  },
  {
    id: 'wai-h4',
    difficulty: 'hard',
    varietyId: 'naomi',
    cluesEn: [
      'I am sold in premium markets and enjoyed fresh.',
      'My tropical aroma is strong, and my flesh contains zero fibers.',
      'My fruit weight ranges from 350 to 700 grams.',
    ],
    cluesAr: [
      'أُباع في الأسواق الفاخرة وأُفضل للأكل الطازج.',
      'رائحتي الاستوائية قوية ولبي خالٍ تمامًا من الألياف.',
      'يتراوح وزن ثمرتي بين 350 و700 جرام.',
    ],
    options: ['naomi', 'crimson', 'keitt', 'kent'],
    explanationEn: 'Naomi (350–700 g) is prized in premium markets for its fiberless sweetness and tropical aroma.',
    explanationAr: 'صنف نعومي (350–700 جم) مفضل في الأسواق الفاخرة لحلاوته ورائحته الاستوائية.',
  },
  {
    id: 'wai-h5',
    difficulty: 'hard',
    varietyId: 'kent',
    cluesEn: [
      'Unlike Keitt, my dark green skin often shows a slight red blush.',
      'Unlike Tommy Atkins, my golden yellow flesh is soft and very low in fibers.',
      'I am used not only fresh and for juice, but also for drying.',
    ],
    cluesAr: [
      'على عكس كيت، تظهر على قشرتي الخضراء الداكنة مسحة حمراء خفيفة.',
      'على عكس تومي أتكينز، لبي الأصفر الذهبي ناعم وقليل الألياف جدًا.',
      'أُستخدم للأكل الطازج والعصير وكذلك في التجفيف.',
    ],
    options: ['kent', 'keitt', 'tommy_atkins', 'palmer'],
    explanationEn: 'Kent combines dark green skin with a slight red blush and soft, low-fiber golden yellow flesh ideal for drying too.',
    explanationAr: 'يجمع كنت بين القشرة الخضراء الداكنة ذات المسحة الحمراء واللب الذهبي الناعم المناسب للتجفيف أيضًا.',
  },
];

export const MATCH_SETS: MatchSet[] = [
  {
    id: 'match-easy',
    difficulty: 'easy',
    pairs: [
      {
        varietyId: 'naomi',
        clueEn: 'Red-orange ripe skin · 350–700g · Fiberless light orange flesh',
        clueAr: 'لون أحمر برتقالي عند النضج · 350–700 جم · لب برتقالي فاتح بدون ألياف',
      },
      {
        varietyId: 'keitt',
        clueEn: 'Stays medium/dark green when ripe · Small seed · 250–800g',
        clueAr: 'أخضر متوسط أو داكن حتى عند النضج · بذرة صغيرة · 250–800 جم',
      },
      {
        varietyId: 'crimson',
        clueEn: 'Red and yellow · 13–16 Brix sugar · 300–800g',
        clueAr: 'أحمر وأصفر · 13–16 بركس · 300–800 جم',
      },
      {
        varietyId: 'owais',
        clueEn: 'Classic Egyptian & Ismailia heritage variety with aromatic taste',
        clueAr: 'صنف مصري وإسماعيلاوي تراثي شهير بمذاقه العطري',
      },
      {
        varietyId: 'sokary',
        clueEn: 'Traditional sweet Egyptian cultivar popular in Ismailia markets',
        clueAr: 'صنف سكري مصري تقليدي مفضل في أسواق الإسماعيلية',
      },
      {
        varietyId: 'zebda',
        clueEn: 'Egyptian cultivar suited to fresh eating & traditional mango juice',
        clueAr: 'صنف مصري معروف للأكل الطازج وعصير المانجو التقليدي',
      },
    ],
  },
  {
    id: 'match-medium',
    difficulty: 'medium',
    pairs: [
      {
        varietyId: 'kent',
        clueEn: 'Dark green with slight red blush · Used fresh, juice & drying',
        clueAr: 'أخضر داكن بمسحة حمراء · للأكل الطازج والعصير والتجفيف',
      },
      {
        varietyId: 'tommy_atkins',
        clueEn: 'Mildly sweet with slight acidity · High export & transport tolerance',
        clueAr: 'حلاوة معتدلة وحموضة خفيفة · يتحمل النقل والتصدير',
      },
      {
        varietyId: 'palmer',
        clueEn: 'Long rectangular/elongated · Purple-red with green areas',
        clueAr: 'طويل مستطيل نسبيًا · أحمر أرجواني مع مساحات خضراء',
      },
      {
        varietyId: 'heidi',
        clueEn: 'Somewhat heart-shaped · Yellow with red blush & rich aroma',
        clueAr: 'قريب من شكل القلب · أصفر بحمرة خفيفة ورائحة مميزة',
      },
      {
        varietyId: 'hindi',
        clueEn: 'Part of Egypt’s long-standing local cultivation heritage',
        clueAr: 'جزء من التراث المصري العريق في زراعة المانجو المحلية',
      },
      {
        varietyId: 'fons',
        clueEn: 'Recognized heritage cultivar grown in Ismailia orchards',
        clueAr: 'صنف تراثي معروف يُزرع في بساتين الإسماعيلية',
      },
    ],
  },
  {
    id: 'match-hard',
    difficulty: 'hard',
    pairs: [
      {
        varietyId: 'mabrouka',
        clueEn: 'Traditional local Egyptian variety in Ismailia’s agricultural diversity',
        clueAr: 'صنف مصري تقليدي ضمن التنوع الزراعي بالإسماعيلية',
      },
      {
        varietyId: 'naomi',
        clueEn: 'Strong tropical aroma · Smooth large oval · Premium markets',
        clueAr: 'رائحة استوائية قوية · ثمرة كبيرة ملساء · الأسواق الفاخرة',
      },
      {
        varietyId: 'palmer',
        clueEn: 'Smooth yellow-orange flesh · Low fibers · Elongated shape',
        clueAr: 'لب أصفر برتقالي ناعم · قليل الألياف · شكل ممتد مستطيل',
      },
      {
        varietyId: 'keitt',
        clueEn: 'Dense deep yellow flesh · Restaurants, slicing & food processing',
        clueAr: 'لب أصفر داكن متماسك · للمطاعم والتقطيع والتصنيع الغذائي',
      },
      {
        varietyId: 'kent',
        clueEn: 'Golden yellow soft juicy flesh · Very low fiber content',
        clueAr: 'لب أصفر ذهبي ناعم غني بالعصير · قليل الألياف جدًا',
      },
      {
        varietyId: 'tommy_atkins',
        clueEn: 'Clear red with orange-yellow & green · Firm flesh with some fibers',
        clueAr: 'أحمر واضح بمساحات خضراء وبرتقالية · لب متماسك ببعض الألياف',
      },
    ],
  },
];
