import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet, useNavigate } from '@tanstack/react-router';
import { Home, Settings as SettingsIcon, Shield, Crown } from 'lucide-react';
import PrayerTimesDisplay from './components/PrayerTimesDisplay';
import MosqueInfo from './components/MosqueInfo';
import MosqueList from './components/MosqueList';
import AdminPanel from './components/AdminPanel';
import SuperAdminPanel from './components/SuperAdminPanel';
import Settings from './components/Settings';
import LoginButton from './components/LoginButton';
import BismillahHeader from './components/BismillahHeader';
import LanguageSelector from './components/LanguageSelector';
import { SelectedMosqueProvider } from './contexts/SelectedMosqueContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { useNotificationScheduler } from './hooks/useNotificationScheduler';
import { useGetAllPrayerTimes } from './hooks/useQueries';
import { useSelectedMosque } from './contexts/SelectedMosqueContext';
import { getTranslation } from './translations/translations';

function LayoutContent() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950 dark:via-slate-900 dark:to-sky-950">
      <header className="border-b border-emerald-200/50 dark:border-emerald-800/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 flex items-center justify-center">
                <span className="text-white text-xl font-bold">🕌</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-sky-400 bg-clip-text text-transparent">
                HIDAYAH
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <nav className="flex items-center gap-2">
                <button
                  onClick={() => navigate({ to: '/' })}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                >
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">{getTranslation('home', language)}</span>
                </button>
                <button
                  onClick={() => navigate({ to: '/settings' })}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                >
                  <SettingsIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{getTranslation('settings', language)}</span>
                </button>
                <button
                  onClick={() => navigate({ to: '/admin' })}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">{getTranslation('imam', language)}</span>
                </button>
                <button
                  onClick={() => navigate({ to: '/super-admin' })}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                >
                  <Crown className="w-4 h-4" />
                  <span className="hidden sm:inline">{getTranslation('superAdmin', language)}</span>
                </button>
              </nav>
              <LoginButton />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <BismillahHeader />
        <Outlet />
      </main>

      <footer className="border-t border-emerald-200/50 dark:border-emerald-800/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© {new Date().getFullYear()} HIDAYAH. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Layout() {
  return (
    <LanguageProvider>
      <LayoutContent />
    </LanguageProvider>
  );
}

function HomePage() {
  const { selectedMosqueId } = useSelectedMosque();
  const mosqueIdOrUndefined = selectedMosqueId ?? undefined;
  const { data: prayerTimes } = useGetAllPrayerTimes(mosqueIdOrUndefined);
  
  // Initialize notification scheduler with current prayer times
  useNotificationScheduler(prayerTimes || [], mosqueIdOrUndefined);

  return (
    <div className="space-y-8">
      <MosqueList />
      {selectedMosqueId && (
        <>
          <PrayerTimesDisplay mosqueId={selectedMosqueId} />
          <MosqueInfo mosqueId={selectedMosqueId} />
        </>
      )}
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: Settings,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPanel,
});

const superAdminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/super-admin',
  component: SuperAdminPanel,
});

const routeTree = rootRoute.addChildren([indexRoute, settingsRoute, adminRoute, superAdminRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <SelectedMosqueProvider>
      <RouterProvider router={router} />
    </SelectedMosqueProvider>
  );
}
