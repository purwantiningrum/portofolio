import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'

// Bagian halaman yang berlatar putih/terang. Selain ini (hero & contact) dianggap gelap.
const LIGHT_SECTIONS = ['about', 'education', 'skills', 'work']

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="hidden text-right text-[11px] leading-tight lg:block">
      <div className="font-semibold">
        {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
      </div>
      <div className="opacity-80">{now.toLocaleDateString('en-US')}</div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [light, setLight] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24)

      // Cek bagian halaman mana yang sedang berada tepat di bawah navbar
      const probe = 32
      const onLight = LIGHT_SECTIONS.some((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= probe && r.bottom > probe
      })
      setLight(onLight)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const close = () => setOpen(false)
  const solid = scrolled || open

  const bar = !solid
    ? 'bg-transparent text-white'
    : light
      ? 'bg-white text-brand-ink'
      : 'bg-brand-navy text-white'

  const link = light && solid
    ? 'text-slate-700 hover:bg-brand-blue/10 hover:text-brand-blue'
    : 'text-white/90 hover:bg-white/15 hover:text-white'

  const dot = light && solid ? 'text-brand-blue' : 'text-brand-sky'
  const logoDot = light && solid ? 'fill-brand-blue' : 'fill-brand-sky'
  const burger = light && solid ? 'hover:bg-slate-100' : 'hover:bg-white/15'
  const mobileBorder = light && solid ? 'border-slate-200' : 'border-white/10'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${bar}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Home"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[0.2em]"
          onClick={close}
        >
          {/* Logo: huruf A berbentuk puncak gunung + titik lokasi */}
          <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" aria-hidden="true">
            <polyline
              points="14,50 32,14 50,50"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="37" r="5.5" className={logoDot} />
          </svg>
          <span>
            arum
            <span className={dot}>.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${link}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Clock />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`rounded-lg p-2 md:hidden ${burger}`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className={`border-t px-5 pb-4 md:hidden ${mobileBorder}`}>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={close}
                className={`block rounded-lg px-3 py-3 text-base font-medium transition ${link}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
