import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SilkPageTransition } from '../components/SilkPageTransition';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { useLenisScroll } from '../hooks/useLenisScroll';

export function MainLayout({ children }) {
  useLenisScroll();

  return (
    <div className="min-h-screen flex flex-col bg-surface-white text-ink-muted">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-azure-royal focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <SilkPageTransition>{children}</SilkPageTransition>
      </main>

      <Footer />

      {/* Mobile bottom thumb-zone navigation dock */}
      <MobileBottomNav />
    </div>
  );
}
