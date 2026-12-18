import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BookOpen, Clapperboard, Flame, House, MessageSquareText, UserRound } from 'lucide-react'
import { useEffect, type ComponentType } from 'react'
import { useDerived } from '../stores/derived'
import { cn } from '../ui/cn'
import { ProgressBar } from '../ui/Progress'

interface NavItem {
  to: string
  label: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  match: (path: string) => boolean
}

const NAV: NavItem[] = [
  { to: '/', label: 'Bugun', icon: House, match: (p) => p === '/' },
  { to: '/learn', label: 'O‘rganish', icon: BookOpen, match: (p) => p.startsWith('/learn') },
  { to: '/patterns', label: 'Gaplar', icon: MessageSquareText, match: (p) => p.startsWith('/patterns') || p.startsWith('/studio') || p.startsWith('/notebook') },
  { to: '/kino', label: 'Kino', icon: Clapperboard, match: (p) => p.startsWith('/kino') },
  { to: '/me', label: 'Men', icon: UserRound, match: (p) => p.startsWith('/me') || p.startsWith('/settings') },
]

export function AppShell() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh-full">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:shadow-lg">
        Asosiy qismga o‘tish
      </a>
      <Sidebar pathname={pathname} />
      <Rail pathname={pathname} />
      <main
        id="main"
        className="min-h-dvh-full pb-[calc(4.75rem+env(safe-area-inset-bottom))] pt-safe sm:pb-0 sm:pl-[5.5rem] lg:pl-64"
      >
        <Outlet />
      </main>
      <BottomBar pathname={pathname} />
    </div>
  )
}

function BottomBar({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Asosiy navigatsiya" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-safe backdrop-blur-md sm:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {NAV.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-[3.75rem] flex-col items-center justify-center gap-0.5 text-[0.75rem] font-bold transition-colors',
                  active ? 'text-brand-ink' : 'text-ink-3',
                )}
              >
                <span className={cn('grid h-8 w-14 place-items-center rounded-full transition-colors', active && 'bg-brand-soft')}>
                  <Icon className="size-[1.35rem]" strokeWidth={active ? 2.4 : 2} />
                </span>
                {item.label}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Rail({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Asosiy navigatsiya" className="fixed inset-y-0 left-0 z-40 hidden w-[5.5rem] flex-col items-center border-r border-line bg-surface pb-4 pt-safe sm:flex lg:hidden">
      <NavLink to="/" aria-label="Kundalik Ingliz — bosh sahifa" className="mt-4 mb-6 rounded-[14px]">
        <img src="/favicon.svg" alt="" width={44} height={44} className="rounded-[13px]" />
      </NavLink>
      <ul className="flex flex-1 flex-col gap-2">
        {NAV.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn('flex w-[4.5rem] flex-col items-center gap-1 rounded-[16px] py-2 text-[0.75rem] font-bold transition-colors', active ? 'text-brand-ink' : 'text-ink-3 hover:text-ink')}
              >
                <span className={cn('grid h-9 w-14 place-items-center rounded-full transition-colors', active ? 'bg-brand-soft' : 'group-hover:bg-surface-2')}>
                  <Icon className="size-[1.35rem]" strokeWidth={active ? 2.4 : 2} />
                </span>
                {item.label}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Sidebar({ pathname }: { pathname: string }) {
  const d = useDerived()
  return (
    <nav aria-label="Asosiy navigatsiya" className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
      <NavLink to="/" className="mb-8 flex items-center gap-3 rounded-[14px] px-2">
        <img src="/favicon.svg" alt="" width={44} height={44} className="rounded-[13px] shadow-sm" />
        <span className="leading-tight">
          <span className="block font-display text-lg font-extrabold">Kundalik Ingliz</span>
          <span className="block text-xs font-semibold text-ink-3">har kuni ozgina</span>
        </span>
      </NavLink>
      <ul className="flex flex-col gap-1">
        {NAV.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-12 items-center gap-3 rounded-[14px] px-3 font-bold transition-colors',
                  active ? 'bg-brand-soft text-brand-ink' : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
                )}
              >
                <Icon className="size-5" strokeWidth={active ? 2.4 : 2} />
                {item.label}
              </NavLink>
            </li>
          )
        })}
      </ul>
      <div className="mt-auto space-y-3 rounded-[18px] bg-surface-2 p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-extrabold">
            <Flame className="size-5 text-brand" aria-hidden />
            <span className="tabular">{d.streak.current}</span>
            <span className="text-sm font-semibold text-ink-3">kun</span>
          </span>
          <span className="text-sm font-bold text-ink-2">{d.level.level}-daraja</span>
        </div>
        <ProgressBar value={d.level.progress} label="Keyingi darajagacha" tone="sun" />
        <p className="truncate text-xs font-semibold text-ink-3">{d.level.title}</p>
      </div>
    </nav>
  )
}
