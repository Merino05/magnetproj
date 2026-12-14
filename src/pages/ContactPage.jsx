import { useState } from 'react';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { PageHeader } from '../components/common/PageHeader';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { siteService } from '../services/siteService';
import { parseDrfError } from '../utils/drfErrorParser';
import { validateContactForm } from '../utils/validators';

export default function ContactPage() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ fullName: '', email: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage({ type: '', text: '' });

    const validation = validateContactForm(form);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await siteService.sendContactMessage(form);
      setStatusMessage({
        type: 'success',
        text: 'پیام شما با موفقیت ثبت شد. همکاران ما در کوتاه‌ترین زمان پاسخ خواهند داد.',
      });
      setForm({ fullName: '', email: '', message: '' });
    } catch (error) {
      const parsed = parseDrfError(error);
      setFieldErrors(parsed.fieldErrors);
      setStatusMessage({ type: 'error', text: parsed.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="تماس با ما"
        subtitle="برای مشاوره انتخاب سایز، پیگیری سفارش یا مراجعه حضوری به استودیو گام با ما در ارتباط باشید."
        breadcrumbs={[{ label: 'تماس با ما' }]}
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-5">
            <dl className="space-y-5 border border-line bg-surface p-6 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">تلفن پشتیبانی</dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink" dir="ltr">
                  {settings.contactInfo?.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">ایمیل</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {settings.contactInfo?.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">نشانی گالری و پرو حضوری</dt>
                <dd className="mt-1 leading-6 text-ink">
                  {settings.contactInfo?.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">ساعات پاسخ‌گویی</dt>
                <dd className="mt-1 text-ink-secondary">
                  {settings.contactInfo?.workingHours}
                </dd>
              </div>
            </dl>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-line bg-surface p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink-secondary">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink-secondary">
                    ایمیل
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-ink-secondary">
                    متن پیام
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full border border-line-strong bg-input px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.message}</p>
                  )}
                </div>

                {statusMessage.text && (
                  <div
                    role="status"
                    className={`p-3 text-xs ${
                      statusMessage.type === 'error'
                        ? 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-200'
                        : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] w-full bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60"
                >
                  {submitting ? 'در حال ارسال...' : 'ارسال پیام'}
                </button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
