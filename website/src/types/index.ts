export type NavItem = {
  readonly id: string
  readonly label: string
}

export type ContactLink = {
  readonly href: string
  readonly label: string
  readonly ariaLabel: string
}

export type Specialty = {
  readonly id: string
  readonly title: string
  readonly description: string
}

export type TimelineEntry = {
  readonly id: string
  readonly period: string
  readonly role: string
  readonly organization: string
  readonly location: string
  readonly summary: string
}

export type Achievement = {
  readonly id: string
  readonly metric: string
  readonly context: string
  readonly detail: string
}

export type Credential = {
  readonly id: string
  readonly category: 'formacao' | 'reconhecimento'
  readonly title: string
  readonly institution: string
  readonly note: string
}

export type SiteConfig = {
  readonly name: string
  readonly role: string
  readonly location: string
  readonly siteUrl: string
  readonly photo: {
    readonly src: string
    readonly alt: string
  }
  readonly   contact: {
    readonly email: string
    readonly emailHref: string
    readonly linkedinHref: string
    readonly linkedinDisplay: string
  }
}

export type SectionId =
  | 'sobre'
  | 'especialidades'
  | 'trajetoria'
  | 'resultados'
  | 'clientes'
  | 'formacao'
  | 'contato'