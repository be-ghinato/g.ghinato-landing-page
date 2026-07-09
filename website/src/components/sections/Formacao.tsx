import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Stagger'
import { credentials } from '@/data/credentials'

export function Formacao() {
  const formations = credentials.filter((c) => c.category === 'formacao')
  const recognitions = credentials.filter((c) => c.category === 'reconhecimento')

  return (
    <Section
      id="formacao"
      ariaLabel="Formação e reconhecimentos"
      className="bg-canvas-deep/30 border-t border-line/50"
    >
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <SectionHeading kicker="Formação" title="Base acadêmica e técnica." />
          <Stagger className="space-y-px">
            {formations.map((item) => (
              <StaggerItem key={item.id}>
                <article className="border-t border-line/60 py-6 last:border-b last:border-line/60">
                  <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                  <p className="text-sm text-ink-mute">{item.institution}</p>
                  <p className="text-xs text-champagne-deep mt-2 uppercase tracking-[0.18em]">
                    {item.note}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div>
          <SectionHeading kicker="Reconhecimentos" title="Congressos e referência de mercado." />
          <Stagger className="space-y-px">
            {recognitions.map((item) => (
              <StaggerItem key={item.id}>
                <article className="border-t border-line/60 py-6 last:border-b last:border-line/60">
                  <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                  <p className="text-sm text-ink-mute">{item.institution}</p>
                  <p className="text-xs text-champagne-deep mt-2 uppercase tracking-[0.18em]">
                    {item.note}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}