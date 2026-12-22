import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileBottomNav } from './MobileBottomNav';

export function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas pb-[60px] text-ink transition-colors duration-200 md:pb-0">
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <MobileBottomNav />
    </div>
  );
}

export default MainLayout;