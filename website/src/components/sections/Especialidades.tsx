import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Stagger'
import { Card } from '@/components/ui/Card'
import { specialties } from '@/data/specialties'

export function Especialidades() {
  return (
    <Section
      id="especialidades"
      ariaLabel="Especialidades de Giórgia Ghinato"
      className="bg-canvas-deep/30 border-t border-line/50"
    >
      <div className="container-editorial">
        <SectionHeading
          kicker="Especialidades"
          title="Onde a atuação se concentra."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line/50 border border-line/50">
          {specialties.map((item) => (
            <StaggerItem key={item.id} className="bg-canvas">
              <Card as="article" className="h-full">
                <h3 className="text-xl text-ink mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-pretty text-ink-mute leading-relaxed text-[0.95rem]">
                  {item.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}