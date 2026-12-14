import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Header } from './Header';

export function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200">
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export default MainLayout;
