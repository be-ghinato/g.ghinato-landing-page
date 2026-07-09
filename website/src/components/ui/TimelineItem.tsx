import type { TimelineEntry } from '@/types'

type TimelineItemProps = {
  entry: TimelineEntry
  isLast: boolean
}

export function TimelineItem({ entry, isLast }: TimelineItemProps) {
  return (
    <li className="relative pl-8 md:pl-12 pb-12 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-[calc(100%-2rem)] w-px bg-line"
        style={isLast ? { display: 'none' } : undefined}
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 h-3 w-3 rounded-full border border-champagne-deep bg-canvas group-hover:bg-champagne transition-colors duration-500"
      />
      <p className="font-sans text-xs uppercase tracking-[0.2em] text-champagne-deep mb-2">
        {entry.period}
      </p>
      <h3 className="text-xl md:text-2xl text-ink mb-1">{entry.role}</h3>
      <p className="text-sm md:text-base text-ink-soft font-medium mb-3">
        {entry.organization} · <span className="text-ink-mute">{entry.location}</span>
      </p>
      <p className="text-pretty text-ink-mute leading-relaxed max-w-prose">
        {entry.summary}
      </p>
    </li>
  )
}