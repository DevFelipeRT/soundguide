import { Menu } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import navItems from './navItems.js'

/**
 * App-owned mobile navigation disclosure, built on design-foundation's
 * `sheet` primitive (no bespoke panel/focus-trap/Escape handling — the
 * primitive owns all of that). Local, ephemeral open/closed state (design.md
 * Component Decision 1) — a shared hook or global store would be
 * over-engineering for a toggle used in exactly one place. Renders below the
 * `lg` breakpoint; the desktop `<nav>` in `AppLayout` handles `lg` and up.
 */
function MobileNav() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const [lastPathname, setLastPathname] = useState(location.pathname)

  // Never linger on the page the user just navigated to. Adjusting state
  // during render (rather than in an Effect) avoids the extra commit an
  // Effect-based reset would cause — see "Adjusting some state when a prop
  // changes" in the React docs.
  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname)
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 lg:hidden"
            aria-label={t('nav.openMenu')}>
            <Menu aria-hidden="true" />
          </Button>
        } />

      <SheetContent side="top" className="lg:hidden">
        <SheetHeader>
          <SheetTitle>{t('nav.mainNavigation')}</SheetTitle>
        </SheetHeader>

        <ul className="flex flex-col gap-1 px-4 pb-4">
          {navItems.map(({ to, labelKey, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center rounded-md px-3 text-base',
                    isActive
                      ? 'font-medium text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )
                }>
                {t(labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNav
