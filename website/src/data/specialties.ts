import type { Specialty } from '@/types'

export const specialties: readonly Specialty[] = [
  {
    id: 'planejamento-midia',
    title: 'Planejamento de mídia on e off-line',
    description:
      'Estruturação de planos de mídia integrados entre canais digitais e meios tradicionais, com critérios claros de território, temporada e retorno.',
  },
  {
    id: 'negociacao-veiculos',
    title: 'Negociação com veículos de comunicação',
    description:
      'Relacionamento direto com veículos, agências e representantes para condições, contrapartidas e posicions de mídia que sustentam o plano.',
  },
  {
    id: 'marketing-shopping',
    title: 'Marketing para shopping centers',
    description:
      'Planejamento comercial e de comunicação para shoppings, com foco em fluxo, mix, ativação de lojistas e posicionamento de marca.',
  },
  {
    id: 'mall-midia-merchandising',
    title: 'Mall, mídia e merchandising',
    description:
      'Comercialização de espaços de mall e mídia interna, com tratamento de merchandising como ativo de marca e fonte de receita.',
  },
  {
    id: 'comercializacao-espacos',
    title: 'Comercialização de espaços comerciais',
    description:
      'Gestão de lojas, quiosques e espaços publicitários, do prospect à contratação, passando por proposta, contraproposta e fechamento.',
  },
  {
    id: 'mix-captacao',
    title: 'Estratégia de mix e captação de marcas',
    description:
      'Leitura de varejo e público para definição de mix comercial, com captação de marcas nacionais e locais alinhada ao posicionamento do empreendimento.',
  },
] as const