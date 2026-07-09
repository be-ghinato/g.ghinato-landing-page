import { Section } from '@/components/ui/Section'
import { Stagger, StaggerItem } from '@/components/ui/Stagger'
import { achievements } from '@/data/achievements'

export function Resultados() {
  return (
    <Section
      id="resultados"
      ariaLabel="Resultados concretos"
      className="bg-graphite text-canvas border-t border-line/50"
    >
      <div className="container-editorial">
        <header className="mb-14 md:mb-20">
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-champagne mb-5">
            Resultados
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance text-canvas max-w-3xl">
            Números que apareceram em contratos, mix e receita.
          </h2>
        </header>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-px bg-canvas/10 border border-canvas/10">
          {achievements.map((item) => (
            <StaggerItem key={item.id} className="bg-graphite">
              <article className="p-8 md:p-10 h-full flex flex-col">
                <p className="font-serif text-4xl md:text-5xl lg:text-6xl text-champagne leading-none mb-4">
                  {item.metric}
                </p>
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-canvas/60 mb-5">
                  {item.context}
                </p>
                <p className="text-pretty text-canvas/80 leading-relaxed">
                  {item.detail}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}