import type { Achievement } from '@/types'

export const achievements: readonly Achievement[] = [
  {
    id: 'contratos-itaguacu',
    metric: '13 contratos',
    context: 'Shopping Itaguaçu',
    detail:
      'Fechamento de 13 contratos comerciais, incluindo Petz, Giraffas, The Coffee, Barbearia Vip, Havanna e outras marcas.',
  },
  {
    id: 'crescimento-iguatemi',
    metric: '+50%',
    context: 'Shopping Iguatemi · 2010 — 2012',
    detail:
      'Aumento de mais de 50% na venda de quiosques e publicidade no período.',
  },
  {
    id: 'renovacao-mix',
    metric: '30+ marcas',
    context: 'Renovação de mix',
    detail:
      'Renovacao do mix comercial com mais de 30 marcas nacionais e locais.',
  },
  {
    id: 'clientes-institucionais',
    metric: 'Clientes institucionais',
    context: 'Público e privado',
    detail:
      'Atuacao com BRDE, Sesc/SC, Senac/SC, Secretaria da Educação SC, Prefeitura de Pomerode, FIESC, SESI, Governo do Estado de SC, Portobello, Bunge, Tractebel, Eletrosul e Intelbras.',
  },
] as const