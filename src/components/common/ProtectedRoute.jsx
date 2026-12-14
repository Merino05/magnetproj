import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { PageLoadingSkeleton } from './LoadingSkeleton';

/**
 * محافظت از مسیرهای خصوصی (مانند پروفایل، سفارش‌ها و تسویه حساب)
 * تا پایان بررسی اولیه توکن اسکلت بارگذاری نمایش داده می‌شود و در صورت عدم احراز هویت به صفحه ورود هدایت می‌شود.
 */
export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
