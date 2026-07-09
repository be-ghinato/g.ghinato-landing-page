import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { siteConfig } from '@/data/site'

export function Sobre() {
  return (
    <Section id="sobre" ariaLabel="Sobre Giórgia Ghinato" className="border-t border-line/50">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading kicker="Sobre" title="Mídia como decisão de negócio." />
        </div>

        <div className="lg:col-span-8 lg:pt-2">
          <Reveal>
            <div className="space-y-7 text-lg md:text-xl text-ink-soft leading-relaxed text-pretty">
              <p>
                Giórgia atua em mídia e comercialização há mais de duas décadas. Passou
                por agências de propaganda, shopping centers e atendimento a clientes
                públicos e privados, construindo um repertório que mistura planejamento,
                negociacao e operação comercial.
              </p>
              <p>
                Hoje é Executiva de Mídia na EZCUZÊ Agência de Propaganda, em Florianópolis,
                onde cuida de planejamento on e off-line, negociacao com veículos e
                relacionamento com clientes institucionais e marcas regionais.
              </p>
              <p>
                Sua leitura do varejo vem de shopping centers — Shopping Itaguaçu, Shopping
                Iguatemi, Balneário Shopping — onde tratou mall, mídia e merchandising como
                fontes concretas de receita, não apenas como comunicação. O mesmo critério
                aplica a planos de mídia: cada veículo precisa justificar o lugar que ocupa.
              </p>
              <p className="text-base text-ink-mute pt-4 border-t border-line/50">
                Atendimento a clientes como BRDE, Sesc/SC, Senac/SC, FIESC, Portobello,
                Bunge, Tractebel, Eletrosul e Intelbras.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink-mute mb-1.5">
                  Base
                </dt>
                <dd className="text-ink">{siteConfig.location}</dd>
              </div>
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink-mute mb-1.5">
                  Atuação atual
                </dt>
                <dd className="text-ink">EZCUZÊ</dd>
              </div>
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink-mute mb-1.5">
                  Área
                </dt>
                <dd className="text-ink">Mídia · Shopping · Varejo</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}