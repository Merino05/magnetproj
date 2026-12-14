import { useMemo, useState } from 'react';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { PageHeader } from '../components/common/PageHeader';
import { careGuides, shoeSizeChart } from '../data/sizeGuideData';
import { toEnglishDigits, toPersianDigits } from '../utils/formatters';

export default function GuidePage() {
  const [footLengthCm, setFootLengthCm] = useState('26');

  const recommendedRow = useMemo(() => {
    const parsed = Number(toEnglishDigits(footLengthCm));
    if (!Number.isFinite(parsed) || parsed < 22 || parsed > 31) return null;

    return (
      shoeSizeChart.find((row) => Number(toEnglishDigits(row.cm)) >= parsed) ||
      shoeSizeChart[shoeSizeChart.length - 1]
    );
  }, [footLengthCm]);

  return (
    <div>
      <PageHeader
        title="راهنمای سایز و نگهداری کفش"
        subtitle="محاسبه دقیق سایز پا بر حسب سانتی‌متر و دستورالعمل مراقبت از چرم، جیر و کتانی"
        breadcrumbs={[{ label: 'راهنمای سایز' }]}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid grid-cols-1 gap-8 border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-lg font-bold text-ink">
                تبدیل طول پا به سایز استاندارد
              </h2>
              <p className="mt-2 text-xs leading-6 text-ink-muted">
                طول پای خود را از نوک بلندترین انگشت تا پشت پاشنه بر حسب سانتی‌متر وارد کنید تا سایز پیشنهادی محاسبه شود.
              </p>

              <div className="mt-5">
                <label htmlFor="foot-cm" className="block text-xs font-semibold text-ink-secondary">
                  طول پا (سانتی‌متر — بین ۲۲ تا ۳۰)
                </label>
                <input
                  id="foot-cm"
                  type="number"
                  step="0.1"
                  min="22"
                  max="31"
                  dir="ltr"
                  value={footLengthCm}
                  onChange={(e) => setFootLengthCm(e.target.value)}
                  className="mt-2 min-h-[44px] w-full border border-line-strong bg-input px-3.5 text-right font-mono text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              {recommendedRow ? (
                <div className="mt-5 border border-line-strong bg-accent-soft p-4">
                  <p className="text-xs text-ink-secondary">سایز پیشنهادی برای طول پای شما:</p>
                  <div className="mt-2 flex items-baseline gap-4">
                    <span className="text-2xl font-extrabold tabular-nums text-ink">
                      EU {recommendedRow.eu}
                    </span>
                    <span className="text-xs tabular-nums text-ink-muted">
                      UK {recommendedRow.uk} · US {recommendedRow.usMen}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs text-ink-muted">
                  عددی بین ۲۲ تا ۳۰ سانتی‌متر وارد کنید.
                </p>
              )}
            </div>

            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full border-collapse text-right text-xs">
                <thead>
                  <tr className="border-b border-line bg-surface-muted text-ink-muted">
                    <th className="px-3 py-3 font-semibold">سایز اروپا (EU)</th>
                    <th className="px-3 py-3 font-semibold">سانتی‌متر</th>
                    <th className="px-3 py-3 font-semibold">انگلیس (UK)</th>
                    <th className="px-3 py-3 font-semibold">آمریکا مردانه</th>
                    <th className="px-3 py-3 font-semibold">آمریکا زنانه</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line tabular-nums">
                  {shoeSizeChart.map((row) => {
                    const isHighlighted = recommendedRow?.eu === row.eu;
                    return (
                      <tr
                        key={row.eu}
                        className={isHighlighted ? 'bg-accent-soft font-bold text-ink' : 'text-ink-secondary'}
                      >
                        <td className="px-3 py-2.5">{row.eu}</td>
                        <td className="px-3 py-2.5">{row.cm}</td>
                        <td className="px-3 py-2.5">{row.uk}</td>
                        <td className="px-3 py-2.5">{row.usMen}</td>
                        <td className="px-3 py-2.5">{row.usWomen}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="text-xl font-bold text-ink">اصول نگهداری بر اساس جنس کفش</h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {careGuides.map((guide, index) => (
              <div key={guide.id} className="border border-line bg-surface p-6">
                <p className="text-xs font-medium tabular-nums text-accent">
                  ۰{toPersianDigits(index + 1)}. راهنمای مراقبت
                </p>
                <h3 className="mt-2 text-base font-bold text-ink">{guide.title}</h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-6 text-ink-muted">
                  {guide.steps.map((step, i) => (
                    <li key={i}>• {step}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
