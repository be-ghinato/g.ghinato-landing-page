import { siteConfig } from '@/data/site'
import { navItems } from '@/data/navigation'
import { scrollToSection } from '@/utils/scroll'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line/60 bg-canvas-deep/40">
      <div className="container-editorial py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-serif text-xl text-ink mb-2">{siteConfig.name}</p>
            <p className="text-sm text-ink-mute leading-relaxed">
              {siteConfig.role}. Atuação em Florianópolis e Santa Catarina.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className="text-sm text-ink-mute hover:text-ink transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2">
            <a
              href={siteConfig.contact.emailHref}
              className="text-sm text-ink-mute hover:text-ink transition-colors duration-300"
            >
              E-mail
            </a>
            <a
              href={siteConfig.contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-mute hover:text-ink transition-colors duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line/40 flex flex-col md:flex-row md:justify-between gap-2">
          <p className="text-xs text-ink-mute">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="text-xs text-ink-mute">
            Florianópolis, Santa Catarina — Brasil
          </p>
        </div>
      </div>
    </footer>
  )
}