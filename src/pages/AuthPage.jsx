import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { validateLoginForm, validateSignupForm } from '../utils/validators';

export default function AuthPage({ defaultMode = 'login' }) {
  const { isAuthenticated, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const redirectTarget = location.state?.from?.pathname || '/account';

  const [mode, setMode] = useState(defaultMode);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={redirectTarget} replace />;
  }

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFieldErrors({});
    setFormError('');
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    const validation = validateLoginForm(loginForm);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    const result = await login(loginForm);
    setSubmitting(false);

    if (result.ok) {
      navigate(redirectTarget, { replace: true });
    } else {
      setFieldErrors(result.error?.fieldErrors || {});
      setFormError(result.error?.message || 'ورود ناموفق بود.');
    }
  };

  const handleSignupSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    const validation = validateSignupForm(signupForm);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    const result = await register({
      firstName: signupForm.firstName.trim(),
      lastName: signupForm.lastName.trim(),
      email: signupForm.email.trim(),
      phone: signupForm.phone.trim(),
      password: signupForm.password,
    });
    setSubmitting(false);

    if (result.ok) {
      navigate(redirectTarget, { replace: true });
    } else {
      setFieldErrors(result.error?.fieldErrors || {});
      setFormError(result.error?.message || 'ثبت‌نام ناموفق بود.');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="border border-line bg-surface p-6 sm:p-8">
        <div className="grid grid-cols-2 border border-line bg-surface-muted p-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => switchMode('login')}
            className={`min-h-[40px] text-xs font-semibold transition-colors ${
              mode === 'login' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            ورود به حساب
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => switchMode('signup')}
            className={`min-h-[40px] text-xs font-semibold transition-colors ${
              mode === 'signup' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            ثبت‌نام کاربر جدید
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'login' ? (
            <motion.form
              key="login"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleLoginSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <div>
                <h1 className="text-xl font-bold text-ink">ورود به حساب گام</h1>
                <p className="mt-1 text-xs text-ink-muted">
                  برای پیگیری سفارش‌ها و مدیریت نشانی‌ها وارد شوید.
                </p>
              </div>

              <div>
                <label htmlFor="login-username" className="block text-xs font-semibold text-ink-secondary">
                  ایمیل یا نام کاربری
                </label>
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.username && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.username}</p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold text-ink-secondary">
                  رمز عبور
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full border border-line-strong bg-input px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.password && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.password}</p>
                )}
              </div>

              {formError && (
                <div role="alert" className="bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950/60 dark:text-red-200">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] w-full bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60"
              >
                {submitting ? 'در حال ورود...' : 'ورود به حساب'}
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSignupSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <div>
                <h1 className="text-xl font-bold text-ink">ساخت حساب کاربری</h1>
                <p className="mt-1 text-xs text-ink-muted">
                  عضویت سریع برای ثبت سفارش و استفاده از کدهای تخفیف
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="signup-first" className="block text-xs font-semibold text-ink-secondary">
                    نام
                  </label>
                  <input
                    id="signup-first"
                    type="text"
                    value={signupForm.firstName}
                    onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                    className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {fieldErrors.firstName && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.firstName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="signup-last" className="block text-xs font-semibold text-ink-secondary">
                    نام خانوادگی
                  </label>
                  <input
                    id="signup-last"
                    type="text"
                    value={signupForm.lastName}
                    onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                    className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {fieldErrors.lastName && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="signup-email" className="block text-xs font-semibold text-ink-secondary">
                  ایمیل
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                  className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-phone" className="block text-xs font-semibold text-ink-secondary">
                  شماره موبایل (اختیاری)
                </label>
                <input
                  id="signup-phone"
                  type="tel"
                  dir="ltr"
                  placeholder="09123456789"
                  value={signupForm.phone}
                  onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                  className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-right text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-pass" className="block text-xs font-semibold text-ink-secondary">
                  رمز عبور (حداقل ۸ کاراکتر، شامل حرف و عدد)
                </label>
                <input
                  id="signup-pass"
                  type="password"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                  className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.password && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-confirm" className="block text-xs font-semibold text-ink-secondary">
                  تکرار رمز عبور
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  value={signupForm.confirmPassword}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, confirmPassword: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full border border-line-strong bg-input px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {fieldErrors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErrors.confirmPassword}</p>
                )}
              </div>

              {formError && (
                <div role="alert" className="bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950/60 dark:text-red-200">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] w-full bg-btn px-6 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover disabled:opacity-60"
              >
                {submitting ? 'در حال ثبت‌نام...' : 'ثبت‌نام و ورود'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
