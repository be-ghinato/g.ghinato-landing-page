import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { clients } from '@/data/clients'

export function Clientes() {
  return (
    <Section id="clientes" ariaLabel="Clientes e segmentos atendidos" className="border-t border-line/50">
      <div className="container-editorial">
        <SectionHeading
          kicker="Clientes e segmentos"
          title="Atendimento a órgãos públicos, instituições e grandes marcas."
        />

        <Reveal>
          <p className="text-ink-mute leading-relaxed text-pretty max-w-2xl mb-14 md:mb-20">
            O trabalho em agências e shopping centers colocou Giórgia à frente de
            contas institucionais e comerciais, em campanhas públicas e em projetos de
            varejo e mall.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul
            aria-label="Lista de clientes e instituições atendidas"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-line/40 border border-line/40"
          >
            {clients.map((client) => (
              <li
                key={client}
                className="bg-canvas flex items-center justify-center px-4 py-7 md:py-10 text-center group transition-colors duration-300 hover:bg-canvas-deep/50"
              >
                <span className="text-sm md:text-base text-ink-soft group-hover:text-ink transition-colors duration-300">
                  {client}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-xs text-ink-mute italic mt-8">
            Lista não exaustiva. Atuação como executiva de mídia, atendimento e
            comercialização, em diferentes momentos da carreira.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}