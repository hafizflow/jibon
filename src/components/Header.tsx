import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { nav, site } from '../content/site'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center px-3 font-display text-lg font-bold underline-offset-8 decoration-[3px] transition-colors hover:text-pink ${isActive ? 'text-pink underline' : ''}`

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-18 items-center justify-between">
        <Link to="/" className="group relative -ml-2 px-2 font-display text-2xl leading-11 font-bold">
          {site.name}
          <span className="handles inset-0! opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="-mr-3 flex gap-2">
            {nav.map((n) => <li key={n.to}><NavLink to={n.to} className={linkClass}>{n.label}</NavLink></li>)}
          </ul>
        </nav>
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)} className="-mr-2 flex min-h-11 items-center gap-2 px-2 font-display text-lg font-bold md:hidden">
          {open ? 'Close' : 'Menu'}
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] bg-paper md:hidden">
        <ul className="wrap pt-4">
          {nav.map((n) => (
            <li key={n.to} className="border-b border-line">
              <NavLink to={n.to} className={({ isActive }) => `block py-4 font-display text-4xl font-bold ${isActive ? 'text-pink' : ''}`}>{n.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
