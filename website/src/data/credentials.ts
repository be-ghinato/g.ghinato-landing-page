import type { Credential } from '@/types'

export const credentials: readonly Credential[] = [
  {
    id: 'administracao',
    category: 'formacao',
    title: 'Administração de Empresas',
    institution: 'Faculdade Municipal de Palhoça',
    note: 'Em andamento',
  },
  {
    id: 'publicidade',
    category: 'formacao',
    title: 'Técnico em Publicidade',
    institution: 'Formação técnica',
    note: 'Base profissional em comunicação e mídia',
  },
  {
    id: 'arp-1996',
    category: 'reconhecimento',
    title: 'Profissional de Mídia do Ano',
    institution: 'ARP · Associação Riograndense de Propaganda',
    note: '1996',
  },
  {
    id: 'latam-retail',
    category: 'reconhecimento',
    title: 'Latam Retail Show',
    institution: 'Congresso de varejo',
    note: 'Atualização em varejo e shopping centers',
  },
  {
    id: 'rock-content',
    category: 'reconhecimento',
    title: 'Rock Content',
    institution: 'Programa de conteúdo',
    note: 'Conteúdo e comunicação digital',
  },
  {
    id: 'maxi-midia',
    category: 'reconhecimento',
    title: 'Maxi Mídia',
    institution: 'Congresso de mídia',
    note: 'Atualização em planejamento e negociacao',
  },
  {
    id: 'gramado',
    category: 'reconhecimento',
    title: 'Festival de Publicidade de Gramado',
    institution: 'Festival de criatividade',
    note: 'Referência de mercado em publicidade',
  },
] as const