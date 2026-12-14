import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { formatJalaliDate, toPersianDigits } from '../../utils/formatters';
import { SmartImage } from '../common/SmartImage';

export function BlogCard({ post }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col border border-line bg-surface transition-shadow hover:shadow-md dark:hover:shadow-black/30"
    >
      <Link
        to={`/blogs/${post.slug}`}
        className="block aspect-[16/10] w-full overflow-hidden bg-surface-muted"
      >
        <SmartImage
          src={post.coverImageUrl}
          alt={post.title}
          fallbackTitle={post.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-medium text-accent">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{toPersianDigits(post.readingTimeMinutes)} دقیقه مطالعه</span>
            {post.publishedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>{formatJalaliDate(post.publishedAt)}</span>
              </>
            )}
          </div>

          <h2 className="mt-2.5 text-lg font-bold leading-snug text-ink">
            <Link to={`/blogs/${post.slug}`} className="hover:underline underline-offset-4">
              {post.title}
            </Link>
          </h2>

          <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-ink-muted">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
          <span className="text-ink-muted">نویسنده: {post.authorName}</span>
          <Link
            to={`/blogs/${post.slug}`}
            className="font-semibold text-ink hover:text-accent"
          >
            ادامه مطلب
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default BlogCard;
