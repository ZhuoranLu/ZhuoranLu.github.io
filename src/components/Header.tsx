import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { navItems } from '@/data/nav'
import { profile } from '@/data/profile'
import { scrollToSection, type SectionState } from '@/lib/scroll'

const linkClass = (mobile: boolean, current = false) =>
  `text-sm font-medium transition-colors hover:text-brand-primary ${
    current ? 'text-brand-primary' : 'text-brand-muted'
  } ${mobile ? 'py-2.5 text-left' : ''}`

function NavLinks({ onSelect, onLab, labCurrent, mobile = false }: {
  onSelect: (id: string) => void
  onLab: () => void
  labCurrent: boolean
  mobile?: boolean
}) {
  return <>
    {navItems.map((item) => (
      <button key={item.id} type="button" onClick={() => onSelect(item.id)} className={linkClass(mobile)}>
        {item.label}
      </button>
    ))}
    <Link to="/lab" onClick={onLab} aria-current={labCurrent ? 'page' : undefined} className={linkClass(mobile, labCurrent)}>
      Lab
    </Link>
  </>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    // Other pages hand the section to Home, which scrolls once it has rendered.
    if (!onHome) {
      navigate('/', { state: { section: id } satisfies SectionState })
      return
    }
    // Measure after the mobile menu closes so the sticky header has its final height.
    scrollToSection(id)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <button
          type="button"
          onClick={() => {
            setOpen(false)
            if (!onHome) navigate('/')
            window.scrollTo({ top: 0 })
          }}
          className="text-base font-semibold tracking-tight text-brand-heading"
        >
          {profile.name}
        </button>

        <nav aria-label="Main navigation" className="hidden md:flex md:gap-7">
          <NavLinks onSelect={go} onLab={() => setOpen(false)} labCurrent={pathname === '/lab'} />
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="text-xl text-brand-heading md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls={menuId}
        >
          {open ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Mobile navigation"
        hidden={!open}
        className={`${open ? 'flex' : 'hidden'} flex-col border-t border-brand-border bg-brand-bg px-4 py-2 md:hidden`}
      >
        <NavLinks onSelect={go} onLab={() => setOpen(false)} labCurrent={pathname === '/lab'} mobile />
      </nav>
    </header>
  )
}
