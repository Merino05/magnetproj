import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

export function PageHeader({ title, subtitle, breadcrumbs = [], actions = null }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="مسیر صفحه" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              خانه
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-ink">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink-secondary">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </motion.div>
      </div>
    </div>
  );
}

export default PageHeader;
