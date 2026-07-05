import { NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/utils';

import { LanguageSwitcher } from './LanguageSwitcher.jsx';
import MobileNav from './MobileNav.jsx';
import navItems from './navItems.js';

/**
 * Persistent root layout: header (brand + desktop nav + mobile nav toggle),
 * the routed `<Outlet>`, and a footer. Chrome landmarks are styled with
 * design-foundation's token utilities only (design.md Component Decision 6)
 * — no new color, spacing, or type value is introduced here, and `Section`
 * is intentionally not used for the chrome since it is layout landmark, not
 * page content.
 */
function AppLayout() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="relative border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" end className="min-h-11 text-lg font-semibold text-foreground">
            SoundGuide
          </NavLink>

          <nav aria-label={t('nav.mainNavigation')} className="hidden lg:flex">
            <ul className="flex items-center gap-6">
              {navItems.map(({ to, labelKey, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-11 items-center border-b-2 border-transparent px-1 text-sm',
                        isActive
                          ? 'border-primary font-medium text-primary'
                          : 'text-muted-foreground hover:text-foreground',
                      )
                    }
                  >
                    {t(labelKey)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <MobileNav />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-border px-4 py-6 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
        SoundGuide
      </footer>
    </div>
  );
}

export default AppLayout;
