import { useState } from 'react'
import { navItems } from '@/data/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolledBeyond } from '@/hooks/useScrolledBeyond'
import { scrollToSection } from '@/utils/scroll'
import { siteConfig } from '@/data/site'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolledBeyond(24)
  const sectionIds = navItems.map((item) => item.id)
  const activeId = useActiveSection(sectionIds)

  const handleNav = (id: string): void => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-soft ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-line/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-editorial flex items-center justify-between h-16 md:h-20">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            handleNav('sobre')
          }}
          className="font-serif text-lg text-ink tracking-tight"
          aria-label={`Ir para o topo — ${siteConfig.name}`}
        >
          {siteConfig.name}
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                handleNav(item.id)
              }}
              aria-current={activeId === item.id ? 'true' : undefined}
              className={`text-sm tracking-wide transition-colors duration-300 ${
                activeId === item.id
                  ? 'text-ink'
                  : 'text-ink-mute hover:text-ink'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            aria-hidden="true"
            className={`block h-px bg-ink transition-all duration-300 ${menuOpen ? 'w-5 rotate-45 translate-y-[7px]' : 'w-6'}`}
          />
          <span
            aria-hidden="true"
            className={`block h-px bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : 'w-6'}`}
          />
          <span
            aria-hidden="true"
            className={`block h-px bg-ink transition-all duration-300 ${menuOpen ? 'w-5 -rotate-45 -translate-y-[7px]' : 'w-6'}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegação mobile"
          className="md:hidden bg-canvas border-t border-line/40"
        >
          <ul className="container-editorial flex flex-col py-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    handleNav(item.id)
                  }}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  className={`block py-3 text-sm border-b border-line/40 last:border-0 transition-colors ${
                    activeId === item.id ? 'text-ink' : 'text-ink-mute'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}