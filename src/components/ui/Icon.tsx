import {
  GraduationCap,
  HeartPulse,
  TrendingUp,
  ShieldCheck,
  Leaf,
  Building2,
  type LucideProps,
} from 'lucide-react'

// Mapa explícito (em vez do barrel `icons`) para manter tree-shaking — ver
// .claude/arch.md §5. Adicionar aqui ao introduzir um novo ícone de proposta.
const iconMap = {
  GraduationCap,
  HeartPulse,
  TrendingUp,
  ShieldCheck,
  Leaf,
  Building2,
} as const

export type IconName = keyof typeof iconMap

interface IconProps extends LucideProps {
  name: IconName
}

export function Icon({ name, ...props }: IconProps) {
  const LucideIcon = iconMap[name]
  return <LucideIcon {...props} />
}
