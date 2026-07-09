import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Kicker } from '@/components/ui/Kicker'
import { siteConfig } from '@/data/site'
import { scrollToSection } from '@/utils/scroll'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export function Hero() {
  const reduced = usePrefersReducedMotion()

  const imageAnimation = reduced
    ? {}
    : {
        initial: { opacity: 0, scale: 1.04 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
      }

  const textAnimation = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 },
      }

  return (
    <section
      id="top"
      aria-label="Apresentação"
      className="relative min-h-[100svh] flex items-end pt-24 md:pt-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-canvas">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-canvas-deep/30 via-canvas to-canvas"
        />
      </div>

      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-16 md:pb-24">
        <motion.div
          {...textAnimation}
          className="lg:col-span-7 order-2 lg:order-1"
        >
          <Kicker className="mb-6">{siteConfig.location}</Kicker>
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-balance leading-[1.02] text-ink mb-7">
            {siteConfig.name}
          </h1>
          <p className="text-lg md:text-xl text-ink-soft text-pretty leading-relaxed max-w-xl mb-10">
            Planejamento de mídia on e off-line, negociacao com veículos e estruturação
            comercial para varejo e shopping centers. Mais de duas décadas tratando mídia
            como ativo de marca e de receita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              href={siteConfig.contact.emailHref}
              ariaLabel="Enviar e-mail para Giórgia Ghinato"
            >
              Entrar em contato
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToSection('trajetoria')}
              ariaLabel="Ver a trajetória profissional de Giórgia Ghinato"
            >
              Ver trajetória
            </Button>
          </div>
        </motion.div>

        <motion.div
          {...imageAnimation}
          className="lg:col-span-5 order-1 lg:order-2"
        >
          <div className="relative aspect-[4/5] w-full max-w-md lg:max-w-none lg:ml-auto overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -inset-4 border border-line/50 -z-10 translate-x-6 translate-y-6"
            />
            <img
              src={siteConfig.photo.src}
              alt={siteConfig.photo.alt}
              width={640}
              height={800}
              sizes="(max-width: 1023px) 100vw, 40vw"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}