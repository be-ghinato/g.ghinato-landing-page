import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { TimelineItem } from '@/components/ui/TimelineItem'
import { trajectory } from '@/data/trajectory'

type TrajetoriaProps = {
  timeline?: typeof trajectory
}

export function Trajetoria({ timeline = trajectory }: TrajetoriaProps) {
  return (
    <Section id="trajetoria" ariaLabel="Trajetória profissional" className="border-t border-line/50">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <SectionHeading kicker="Trajetória" title="Mais de duas décadas em mídia, shopping e varejo." />
          <Reveal delay={0.1}>
            <p className="text-ink-mute leading-relaxed text-pretty mt-2">
              A linha do tempo resume passagens por agências de propaganda e shopping
              centers em Santa Catarina.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <ol aria-label="Linha do tempo profissional">
            {timeline.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.05}>
                <TimelineItem entry={entry} isLast={index === timeline.length - 1} />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}