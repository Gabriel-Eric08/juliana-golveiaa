// Propostas — conteúdo placeholder (lorem ipsum). Substituir por bandeiras reais da campanha.
// icon: nome de ícone de lucide-react (ver src/components/ui/Icon.tsx)

import type { IconName } from '../components/ui/Icon'

export interface Proposal {
  id: string
  axis: string
  icon: IconName
  title: string
  summary: string
  description: string
}

export const proposals: Proposal[] = [
  {
    id: 'educacao',
    axis: 'Educação',
    icon: 'GraduationCap',
    title: 'Lorem ipsum dolor sit amet',
    summary: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
    description:
      'Ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    id: 'saude',
    axis: 'Saúde',
    icon: 'HeartPulse',
    title: 'Duis aute irure dolor',
    summary: 'In reprehenderit in voluptate velit esse cillum dolore.',
    description:
      'Eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    id: 'economia',
    axis: 'Economia',
    icon: 'TrendingUp',
    title: 'Sed ut perspiciatis unde',
    summary: 'Omnis iste natus error sit voluptatem accusantium.',
    description:
      'Doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    id: 'seguranca',
    axis: 'Segurança',
    icon: 'ShieldCheck',
    title: 'Nemo enim ipsam voluptatem',
    summary: 'Quia voluptas sit aspernatur aut odit aut fugit.',
    description:
      'Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
  },
  {
    id: 'meio-ambiente',
    axis: 'Meio Ambiente',
    icon: 'Leaf',
    title: 'Ut enim ad minima veniam',
    summary: 'Quis nostrum exercitationem ullam corporis suscipit.',
    description:
      'Laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
  },
  {
    id: 'infraestrutura',
    axis: 'Infraestrutura',
    icon: 'Building2',
    title: 'At vero eos et accusamus',
    summary: 'Et iusto odio dignissimos ducimus qui blanditiis.',
    description:
      'Praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
  },
]
