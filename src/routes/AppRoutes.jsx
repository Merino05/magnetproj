import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PageLoadingSkeleton } from '../components/common/LoadingSkeleton';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { MainLayout } from '../components/layout/MainLayout';

const HomePage = lazy(() => import('../pages/HomePage'));
const ProductsPage = lazy(() => import('../pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage'));
const DiscountsBestSellsPage = lazy(() => import('../pages/DiscountsBestSellsPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const AuthPage = lazy(() => import('../pages/AuthPage'));
const CartPage = lazy(() => import('../pages/CartPage'));
const DeliveryPage = lazy(() => import('../pages/DeliveryPage'));
const GuidePage = lazy(() => import('../pages/GuidePage'));
const BlogsPage = lazy(() => import('../pages/BlogsPage'));
const BlogDetailPage = lazy(() => import('../pages/BlogDetailPage'));
const AccountPage = lazy(() => import('../pages/AccountPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

/**
 * مسیریابی کامل تمام ۱۳ صفحه فروشگاه کفش گام با بارگذاری تنبل (React.lazy) و Suspense
 */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<PageLoadingSkeleton />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/offers" element={<DiscountsBestSellsPage />} />
            <Route path="/discounts" element={<Navigate to="/offers" replace />} />
            <Route path="/best-sellers" element={<Navigate to="/offers" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<AuthPage defaultMode="login" />} />
            <Route path="/signup" element={<AuthPage defaultMode="signup" />} />
            <Route path="/register" element={<Navigate to="/signup" replace />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage />} />

            {/* مسیرهای خصوصی نیازمند احراز هویت SimpleJWT */}
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />
            <Route path="/profile" element={<Navigate to="/account" replace />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </>
  );
}

export default AppRoutes;
