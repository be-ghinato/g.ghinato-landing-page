import type { NavItem } from '@/types'

export const navItems: readonly NavItem[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'clientes', label: 'Clientes' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
] as const