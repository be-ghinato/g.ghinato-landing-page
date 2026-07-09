import { Helmet } from 'react-helmet-async'
import type { SiteConfig } from '@/types'

type SeoProps = {
  config: SiteConfig
}

export function Seo({ config }: SeoProps) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: config.name,
    jobTitle: config.role,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Florianópolis',
      addressRegion: 'SC',
      addressCountry: 'BR',
    },
    url: config.siteUrl,
    image: config.photo.src,
    knowsAbout: [
      'Planejamento de mídia',
      'Mídia on e off-line',
      'Marketing para shopping centers',
      'Mall e merchandising',
      'Comercialização de espaços comerciais',
      'Negociação com veículos',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'EZCUZÊ Agência de Propaganda',
    },
  }

  return (
    <Helmet prioritizeSeoTags>
      <html lang="pt-BR" />
      <title>{`${config.name} — ${config.role}`}</title>
      <meta
        name="description"
        content={`${config.name}, ${config.role} na EZCUZÊ Agência de Propaganda em Florianópolis. Planejamento de mídia on e off-line, negociacao com veículos, marketing para shopping centers e comercialização de espaços.`}
      />
      <link rel="canonical" href={config.siteUrl} />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#1c1a17" />

      <meta property="og:type" content="profile" />
      <meta property="og:title" content={`${config.name} — ${config.role}`} />
      <meta
        property="og:description"
        content={`${config.name}, executiva de mídia em Florianópolis. Planejamento on e off-line, shopping centers e comercialização.`}
      />
      <meta property="og:url" content={config.siteUrl} />
      <meta property="og:image" content={config.photo.src} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={config.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${config.name} — ${config.role}`} />
      <meta
        name="twitter:description"
        content={`${config.name}, executiva de mídia em Florianópolis. Planejamento on e off-line, shopping centers e comercialização.`}
      />
      <meta name="twitter:image" content={config.photo.src} />

      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
    </Helmet>
  )
}