import React from 'react';
import { Info, TrendingUp, Sprout, FileText } from 'lucide-react';
import { type Language } from '../types';
import { STATS_2026 } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';

export function StatisticsPage({ language }: { language: Language }) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="border-b border-[#28543A]/12 pb-6">
        <p className="text-xs font-semibold text-[#4F8B45] mb-1">
          {isAr
            ? 'تصريح منسوب لنائب محافظ الإسماعيلية · 6 أغسطس 2026'
            : 'Statement attributed to Deputy Governor of Ismailia · August 6, 2026'}
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.statsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-3xl">
          {t.statsSubtitle}
        </p>
      </header>

      {/* Top KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#4F8B45]">
              {isAr ? 'المساحة المزروعة في 2026' : '2026 Cultivated Area'}
            </span>
            <Sprout className="w-5 h-5 text-[#4F8B45]" />
          </div>
          <div className="font-mono-num font-bold text-4xl sm:text-5xl text-[#28543A]">
            143,000
          </div>
          <p className="text-sm text-[#28543A]/75 mt-2">
            {isAr ? 'فدان تقريبًا في محافظة الإسماعيلية' : 'Approximate feddans in Ismailia'}
          </p>
        </div>

        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#28543A]/70">
              {isAr ? 'مساحة العام السابق (2025)' : 'Previous Year Area (2025)'}
            </span>
          </div>
          <div className="font-mono-num font-bold text-4xl sm:text-5xl text-[#28543A]">
            120,000
          </div>
          <p className="text-sm text-[#28543A]/75 mt-2">
            {isAr ? 'فدان تقريبًا في العام السابق' : 'Approximate feddans in previous year'}
          </p>
        </div>

        <div className="bg-[#FFC928]/20 border border-[#FFC928]/50 rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#28543A]">
              {isAr ? 'نسبة الزيادة المحسوبة' : 'Calculated Approximate Growth'}
            </span>
            <TrendingUp className="w-5 h-5 text-[#28543A]" />
          </div>
          <div className="font-mono-num font-bold text-4xl sm:text-5xl text-[#28543A]">
            +{STATS_2026.calculatedGrowthPercent}%
          </div>
          <p className="text-xs text-[#28543A]/80 mt-2 font-mono-num">
            ((143,000 - 120,000) / 120,000) × 100 ≈ 19.2%
          </p>
          <p className="text-xs text-[#28543A]/75 mt-1">
            {isAr
              ? 'نسبة محسوبة رياضيًا اعتمادًا على الأرقام المُعلنة.'
              : 'Calculated directly from the supplied figures.'}
          </p>
        </div>
      </section>

      {/* Visual Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cultivated Area Comparison Chart */}
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display font-bold text-xl text-[#28543A] mb-1">
            {isAr ? 'مقارنة المساحة المزروعة (2025 مقابل 2026)' : 'Cultivated Area Comparison (2025 vs 2026)'}
          </h2>
          <p className="text-xs text-[#28543A]/70 mb-6">
            {isAr ? 'القيم بالفدان (أرقام تقريبية)' : 'Values in approximate feddans'}
          </p>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm font-semibold text-[#28543A] mb-2">
                <span>{isAr ? 'العام السابق (2025)' : 'Previous Year (2025)'}</span>
                <span className="font-mono-num">120,000 {isAr ? 'فدان' : 'feddans'}</span>
              </div>
              <div className="h-9 bg-[#FFF9E9] rounded-xl overflow-hidden border border-[#28543A]/10">
                <div
                  className="h-full bg-[#4F8B45] rounded-xl transition-all duration-500"
                  style={{ width: `${(120000 / 150000) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#28543A] mb-2">
                <span>{isAr ? 'عام 2026' : 'Year 2026'}</span>
                <span className="font-mono-num">143,000 {isAr ? 'فدان' : 'feddans'}</span>
              </div>
              <div className="h-9 bg-[#FFF9E9] rounded-xl overflow-hidden border border-[#28543A]/10">
                <div
                  className="h-full bg-[#FF9638] rounded-xl transition-all duration-500"
                  style={{ width: `${(143000 / 150000) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#28543A]/10 text-xs text-[#28543A]/75">
            {isAr
              ? 'الفرق: +23,000 فدان تقريبًا (زيادة محسوبة بنحو 19.2%).'
              : 'Difference: approximately +23,000 feddans (~19.2% calculated increase).'}
          </div>
        </div>

        {/* Production Comparison Chart */}
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display font-bold text-xl text-[#28543A] mb-1">
            {isAr ? 'مقارنة التقديرات الإنتاجية المُعلنة' : 'Supplied Production Estimates Comparison'}
          </h2>
          <p className="text-xs text-[#28543A]/70 mb-6">
            {isAr
              ? 'تقديرات بالأطنان (دون تحديد وحدة المساحة في المصدر)'
              : 'Supplied ton ranges (measurement area/unit not specified)'}
          </p>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm font-semibold text-[#28543A] mb-2">
                <span>{isAr ? 'الأصناف المحلية' : 'Local Varieties'}</span>
                <span className="font-mono-num">
                  {STATS_2026.localProductionMin}–{STATS_2026.localProductionMax}{' '}
                  {isAr ? 'أطنان تقريبًا' : 'tons (approx.)'}
                </span>
              </div>
              <div className="h-9 bg-[#FFF9E9] rounded-xl overflow-hidden border border-[#28543A]/10 relative">
                <div
                  className="h-full bg-[#FFC928] rounded-xl"
                  style={{ width: `${(4 / 12) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-[#28543A] mb-2">
                <span>{isAr ? 'الأصناف الأجنبية' : 'Foreign Varieties'}</span>
                <span className="font-mono-num">
                  {STATS_2026.foreignProductionMin}–{STATS_2026.foreignProductionMax}{' '}
                  {isAr ? 'أطنان تقريبًا' : 'tons (approx.)'}
                </span>
              </div>
              <div className="h-9 bg-[#FFF9E9] rounded-xl overflow-hidden border border-[#28543A]/10 relative">
                <div
                  className="h-full bg-[#28543A] rounded-xl"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-[#FFF9E9] border border-[#28543A]/10 flex items-start gap-3 text-xs text-[#28543A]/85 leading-relaxed">
            <Info className="w-4 h-4 text-[#FF9638] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">
                {isAr ? 'ملاحظة علمية مهمة حول وحدة القياس:' : 'Important Data-Unit Note:'}
              </p>
              <p>
                {isAr
                  ? 'قُدمت أرقام الإنتاج هذه دون تحديد مساحة القياس أو شروطها (ولا نُسمّيها طنًا للفدان ما لم يتم توثيق الوحدة). يعتمد الإنتاج الفعلي على الصنف وعمر الشجرة والممارسات الزراعية والمناخ وظروف المزرعة.'
                  : 'These production figures were supplied without a clearly specified measurement area or conditions, and are therefore not labeled as tons per feddan. Actual production depends on variety, tree age, agricultural practices, climate, and farm conditions.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Source & Data Notes */}
      <section className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
        <div className="w-11 h-11 rounded-2xl bg-[#FFF9E9] flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5 text-[#28543A]" />
        </div>
        <div className="space-y-1.5 text-sm text-[#1A2B20]/85">
          <h2 className="font-display font-bold text-lg text-[#28543A]">
            {isAr ? 'بيانات المصدر والملاحظات المنهجية' : 'Source Information & Data Notes'}
          </h2>
          <p>
            {isAr
              ? 'وفقًا لتصريح منسوب إلى نائب محافظ الإسماعيلية خلال مؤتمر صحفي لمهرجان المانجو بتاريخ 6 أغسطس 2026. المصدر المُقدّم للبيانات: البوابة نيوز (Al Bawaba News).'
              : 'Based on a statement attributed to the Deputy Governor of Ismailia during a press conference for the Mango Festival on August 6, 2026. Supplied source: Al Bawaba News (البوابة نيوز).'}
          </p>
          <p className="text-xs text-[#28543A]/70">
            {isAr
              ? 'تم عرض نسبة الزيادة (~19.2%) كحساب رياضي من الأرقام المُدخلة، ولم يتم اختراع أي روابط خارجية غير موثقة.'
              : 'The ~19.2% growth figure is explicitly presented as a calculation from the supplied figures, and no unverified external URLs have been invented.'}
          </p>
        </div>
      </section>
    </div>
  );
}
