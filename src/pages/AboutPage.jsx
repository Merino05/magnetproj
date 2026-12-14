import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { PageHeader } from '../components/common/PageHeader';
import { SafeHtml } from '../components/common/SafeHtml';
import { SmartImage } from '../components/common/SmartImage';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function AboutPage() {
  const { settings } = useSiteSettings();
  const { aboutContent } = settings;

  return (
    <div>
      <PageHeader
        title={aboutContent.title}
        subtitle={aboutContent.lead}
        breadcrumbs={[{ label: 'درباره ما' }]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-6">
            <SafeHtml
              html={aboutContent.bodyHtml}
              className="space-y-4 text-base leading-8 text-ink-secondary"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover"
              >
                مشاهده کلکسیون کفش‌ها
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center border border-line-strong bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                تماس با استودیو
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-line bg-surface-muted">
              <SmartImage
                src={
                  aboutContent.imageUrl ||
                  '/src/assets/images/blog_shoe_craftsmanship_1797235971014.jpg'
                }
                alt={aboutContent.title}
                className="h-full w-full object-cover"
              />
            </div>
          </AnimatedSection>
        </div>

        {aboutContent.storyHighlights?.length > 0 && (
          <AnimatedSection delay={0.15} className="mt-14">
            <div className="grid grid-cols-1 gap-6 border-t border-line pt-10 sm:grid-cols-3">
              {aboutContent.storyHighlights.map((item) => (
                <div key={item.id} className="border border-line bg-surface p-6">
                  <p className="text-xs font-medium text-accent">{item.title}</p>
                  <p className="mt-2 text-base font-bold text-ink">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
