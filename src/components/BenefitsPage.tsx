import React from 'react';
import { Droplets, ShieldCheck, BookOpen, Info } from 'lucide-react';
import { type Language } from '../types';
import { MANGO_NUTRITION_FACTS } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';

export function BenefitsPage({ language }: { language: Language }) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="border-b border-[#28543A]/12 pb-6">
        <p className="text-xs font-semibold text-[#4F8B45] mb-1">
          {isAr ? 'معلومات غذائية موثقة لـ 100 جرام من المانجو الطازجة' : 'Verified Nutritional Profile per 100g Raw Mango'}
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.benefitsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-3xl">
          {t.benefitsSubtitle}
        </p>
      </header>

      {/* Clear Educational Disclaimer */}
      <div className="bg-white border border-[#28543A]/15 rounded-2xl p-5 flex items-start gap-3 text-sm text-[#28543A]/90">
        <Info className="w-5 h-5 text-[#FF9638] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-[#28543A]">
            {isAr ? 'التمييز بين الحقائق الغذائية والادعاءات الطبية' : 'Nutritional Facts vs. Medical Claims'}
          </p>
          <p>
            {isAr
              ? 'المانجو فاكهة طبيعية مغذية غنية بالفيتامينات والألياف والماء وتُعد خيارًا ممتازًا ضمن نظام غذائي متوازن، ولكنها غذاء وليست دواءً ولا تعالج أو تشفي الأمراض.'
              : 'Fresh mango is a nutritious fruit rich in vitamins, dietary fiber, and water as part of a balanced daily diet. It is a wholesome food—not a medicine—and does not treat or cure diseases.'}
          </p>
        </div>
      </div>

      {/* Nutrient Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MANGO_NUTRITION_FACTS.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#28543A]/12 rounded-2xl p-6 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h2 className="font-display font-bold text-lg text-[#28543A]">
                  {isAr ? item.nameAr : item.nameEn}
                </h2>
                <span className="font-mono-num font-bold text-base text-[#FF9638]">
                  {item.amountPer100g}
                </span>
              </div>
              <p className="text-sm text-[#1A2B20]/85 leading-relaxed">
                {isAr ? item.roleAr : item.roleEn}
              </p>
            </div>
            <div className="text-xs text-[#28543A]/60 pt-2 border-t border-[#28543A]/8">
              {isAr ? 'لكل 100 جرام من اللب الطازج' : 'Per 100g edible raw portion'}
            </div>
          </article>
        ))}
      </section>

      {/* Balanced Diet & Sources */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#4F8B45]">
            <Droplets className="w-5 h-5" />
            <h2 className="font-display font-bold text-xl text-[#28543A]">
              {isAr ? 'دور الفاكهة في النظام الغذائي المتوازن' : 'Role of Fruit in a Balanced Diet'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1A2B20]/85 leading-relaxed">
            {isAr
              ? 'توصي الإرشادات الغذائية لمنظمة الصحة العالمية ومنظمة الأغذية والزراعة (WHO/FAO) بتناول الفواكه والخضروات يوميًا ضمن نظام غذائي متنوع لدعم الاحتياجات اليومية من الفيتامينات والمعادن والألياف الغذائية.'
              : 'World Health Organization and FAO healthy diet guidelines recommend eating a variety of fresh fruits and vegetables daily to help supply essential vitamins, minerals, water, and dietary fiber.'}
          </p>
          <p className="text-sm text-[#28543A]/75">
            {isAr
              ? 'تحتوي 100 جرام من المانجو الطازجة على نحو 60 سعرة حرارية و15 جرامًا من الكربوهيدرات الطبيعية (منها نحو 13.7 جرام سكريات طبيعية).'
              : 'A 100g portion of raw mango provides approximately 60 kcal and 15g of natural carbohydrates (including ~13.7g natural fruit sugars).'}
          </p>
        </div>

        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-7 space-y-3">
          <div className="flex items-center gap-2.5 text-[#28543A]">
            <BookOpen className="w-5 h-5" />
            <h2 className="font-display font-bold text-xl text-[#28543A]">
              {isAr ? 'المصادر الغذائية الموثوقة' : 'Verified Nutritional References'}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[#1A2B20]/85">
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#4F8B45] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'قاعدة بيانات وزارة الزراعة الأمريكية للغذاء (USDA FoodData Central) – المانجو الطازجة (Mangos, raw).'
                  : 'USDA FoodData Central — Standard Reference for Mangos, raw (Mangifera indica), per 100g.'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#4F8B45] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'منظمة الصحة العالمية (WHO) ومنظمة الأغذية والزراعة (FAO) – إرشادات النظام الغذائي المتوازن وتناول الفاكهة.'
                  : 'World Health Organization (WHO) & FAO — Healthy Diet guidelines on daily fruit and dietary fiber intake.'}
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
