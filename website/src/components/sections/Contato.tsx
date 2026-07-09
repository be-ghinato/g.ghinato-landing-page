import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Kicker } from '@/components/ui/Kicker'
import { siteConfig } from '@/data/site'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { scrollToSection } from '@/utils/scroll'

type ContactChannel = {
  readonly href: string
  readonly label: string
  readonly type: string
  readonly note: string
  readonly variant: 'primary' | 'secondary'
}

export function Contato() {
  const reduced = usePrefersReducedMotion()

  const channels: readonly ContactChannel[] = [
    {
      href: siteConfig.contact.emailHref,
      label: 'E-mail',
      type: 'Contato direto',
      note: 'Para briefings e propostas institucionais.',
      variant: 'primary',
    },
    {
      href: siteConfig.contact.linkedinHref,
      label: 'LinkedIn',
      type: 'Networking e propostas',
      note: 'Mensagem ou solicitação de conexão.',
      variant: 'secondary',
    },
  ]

  const animation = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
      }

  return (
    <section
      id="contato"
      aria-label="Contato"
      className="bg-graphite text-canvas border-t border-line/50 py-20 md:py-28 lg:py-36"
    >
      <div className="container-editorial text-center max-w-3xl mx-auto">
        <motion.div {...animation}>
          <Kicker className="text-champagne mb-6">Contato</Kicker>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-balance text-canvas mb-8">
            Vamos tratar mídia como decisão.
          </h2>
          <p className="text-lg md:text-xl text-canvas/80 text-pretty leading-relaxed mb-12 max-w-xl mx-auto">
            Para planejamento de mídia, projetos de shopping ou propostas
            institucionais — converse diretamente.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {channels.map((channel) => (
            <Button
              key={channel.label}
              href={channel.href}
              variant={channel.variant}
              ariaLabel={`${channel.label} — ${channel.type}`}
              className="min-w-[12rem]"
            >
              {channel.label}
            </Button>
          ))}
        </div>

        <p className="text-xs text-canvas/50 mt-10">
          Atendimento a clientes públicos e privados em todo o Brasil. Base em
          Florianópolis, SC.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection('sobre')}
          className="mt-8 text-sm text-canvas/60 hover:text-canvas transition-colors duration-300 underline underline-offset-4"
        >
          Voltar ao início
        </button>
      </div>
    </section>
  )
}