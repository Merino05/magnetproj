import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SmartImage } from '../common/SmartImage';
import { getSafeUrl } from '../../utils/sanitize';

const FADE_IN_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 },
  },
};

export function AnimatedMarqueeHero({
  tagline,
  title,
  description,
  ctaText,
  ctaUrl = '/products',
  secondaryCtaText = 'تخفیف‌ها و پرفروش‌ها',
  secondaryCtaUrl = '/offers',
  images = [],
  className,
}) {
  const prefersReduced = useReducedMotion();

  // برای حلقه یکنواخت، آرایه را دو برابر می‌کنیم
  const duplicatedImages = images.length > 0 ? [...images, ...images] : [];

  return (
    <section
      className={cn(
        'relative flex min-h-[660px] w-full flex-col items-center justify-between overflow-hidden border border-line bg-surface px-4 pt-12 pb-6 text-center sm:min-h-[720px] sm:pt-16',
        className
      )}
    >
      {/* محتوای متنی هیرو */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {tagline && (
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            animate="show"
            variants={FADE_IN_ANIMATION_VARIANTS}
            className="mb-5 inline-block rounded-full border border-line bg-canvas/80 px-4 py-1.5 text-xs font-semibold text-accent backdrop-blur-sm sm:text-sm"
          >
            {tagline}
          </motion.div>
        )}

        <motion.h1
          initial={prefersReduced ? false : 'hidden'}
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.06 },
            },
          }}
          className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {typeof title === 'string'
            ? title.split(' ').map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={FADE_IN_ANIMATION_VARIANTS}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))
            : title}
        </motion.h1>

        {description && (
          <motion.p
            initial={prefersReduced ? false : 'hidden'}
            animate="show"
            variants={FADE_IN_ANIMATION_VARIANTS}
            transition={{ delay: 0.25 }}
            className="mt-5 max-w-xl text-sm leading-7 text-ink-muted sm:text-base"
          >
            {description}
          </motion.p>
        )}

        <motion.div
          initial={prefersReduced ? false : 'hidden'}
          animate="show"
          variants={FADE_IN_ANIMATION_VARIANTS}
          transition={{ delay: 0.35 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to={getSafeUrl(ctaUrl, '/products')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-btn px-7 py-3 text-sm font-semibold text-btn-fg shadow-md transition-transform hover:scale-[1.03] hover:bg-btn-hover active:scale-[0.98] whitespace-nowrap"
          >
            <span>{ctaText}</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>

          {secondaryCtaText && (
            <Link
              to={getSafeUrl(secondaryCtaUrl, '/offers')}
              className="inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-canvas px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink whitespace-nowrap"
            >
              {secondaryCtaText}
            </Link>
          )}
        </motion.div>
      </div>

      {/* مارکی انیمیشنی تصاویر کفش */}
      {duplicatedImages.length > 0 && (
        <div
          dir="ltr"
          className="relative mt-10 w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <motion.div
            className="flex w-max gap-4 sm:gap-5"
            animate={
              prefersReduced
                ? undefined
                : {
                    x: ['0%', '-50%'],
                    transition: {
                      ease: 'linear',
                      duration: 38,
                      repeat: Infinity,
                    },
                  }
            }
          >
            {duplicatedImages.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative aspect-[3/4] h-48 shrink-0 sm:h-56 md:h-64"
                style={{
                  transform: `rotate(${index % 2 === 0 ? -2.5 : 4}deg)`,
                }}
              >
                <SmartImage
                  src={src}
                  alt={`نمای کلکسیون گام ${index + 1}`}
                  loading="eager"
                  className="h-full w-full rounded-2xl border border-line object-cover shadow-md"
                />
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default AnimatedMarqueeHero;