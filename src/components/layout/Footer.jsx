import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { useTheme } from '../../context/ThemeContext';
import { staticUiLabels } from '../../data/siteConfig';
import { siteService } from '../../services/siteService';
import { parseDrfError } from '../../utils/drfErrorParser';
import { getSafeUrl, isSafeUrl } from '../../utils/sanitize';
import { isValidEmail } from '../../utils/validators';

export function Footer() {
  const { settings } = useSiteSettings();
  const { isDark, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });

    if (!isValidEmail(email)) {
      setFeedback({
        type: 'error',
        text: 'لطفاً یک نشانی ایمیل معتبر وارد کنید.',
      });
      return;
    }

    setSubmitting(true);
    try {
      await siteService.subscribeNewsletter(email.trim());
      setFeedback({
        type: 'success',
        text: staticUiLabels.newsletterSuccess,
      });
      setEmail('');
    } catch (error) {
      const parsed = parseDrfError(error);
      setFeedback({
        type: 'error',
        text: parsed.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      aria-label="پاورقی فروشگاه"
      className="border-t border-line bg-footer text-ink-secondary transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block text-2xl font-extrabold tracking-tight text-ink"
            >
              {settings.siteName || staticUiLabels.brandFallback}
            </Link>
            {settings.footerDescription && (
              <p className="mt-4 max-w-sm text-sm leading-7 text-ink-muted">
                {settings.footerDescription}
              </p>
            )}

            <ul className="mt-6 space-y-2.5 text-xs text-ink-muted">
              {settings.contactInfo?.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="tabular-nums" dir="ltr">
                    {settings.contactInfo.phone}
                  </span>
                </li>
              )}
              {settings.contactInfo?.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{settings.contactInfo.email}</span>
                </li>
              )}
              {settings.contactInfo?.address && (
                <li className="flex items-start gap-2 leading-6">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{settings.contactInfo.address}</span>
                </li>
              )}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {settings.footerColumns.map((column) => (
              <div key={column.id}>
                <h2 className="text-sm font-bold text-ink">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => {
                    const safeUrl = getSafeUrl(link.url, '/');
                    return (
                      <li key={link.id}>
                        {link.isExternal ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-ink-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            to={safeUrl}
                            className="text-sm text-ink-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-ink">
              {staticUiLabels.newsletterTitle}
            </h2>
            <p className="mt-3 text-xs leading-6 text-ink-muted">
              {staticUiLabels.newsletterSubtitle}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4" noValidate>
              <div className="flex gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  {staticUiLabels.newsletterPlaceholder}
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={staticUiLabels.newsletterPlaceholder}
                  className="min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] shrink-0 bg-btn px-4 py-2 text-xs font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? '...' : staticUiLabels.newsletterSubmit}
                </button>
              </div>
              {feedback.text && (
                <p
                  role="status"
                  className={`mt-2 text-xs ${
                    feedback.type === 'error'
                      ? 'text-red-700 dark:text-red-300'
                      : 'text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>{settings.copyright}</p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>حالت روشن</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>حالت تاریک</span>
                </>
              )}
            </button>

            {settings.contactInfo?.instagramUrl &&
              isSafeUrl(settings.contactInfo.instagramUrl) && (
                <a
                  href={settings.contactInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  اینستاگرام
                </a>
              )}
            {settings.contactInfo?.telegramUrl &&
              isSafeUrl(settings.contactInfo.telegramUrl) && (
                <a
                  href={settings.contactInfo.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  تلگرام
                </a>
              )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
