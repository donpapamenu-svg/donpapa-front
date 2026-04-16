import Header from './Header';
import BottomNav from './BottomNav';

/**
 * Layout – shell that wraps every page with Header + BottomNav.
 * Inject page content via the `children` prop.
 */
export default function Layout({ children }) {
  return (
    <div className="dark bg-background text-on-surface font-body selection:bg-primary-container selection:text-white min-h-screen">
      <Header />
      <main className="pt-20 pb-32 px-6 max-w-7xl mx-auto">{children}</main>
      <BottomNav />
    </div>
  );
}
