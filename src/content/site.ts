// Metadados globais do site. Todo valor abaixo é placeholder — ver .claude/arch.md §10.
// Substituir quando o conteúdo real da campanha for fornecido.

export const site = {
  // Nome ajustado para "Gouveia" com base na grafia que aparece nas fotos
  // enviadas (banner de formatura da UNINASSAU). Confirmar com a candidata.
  candidateName: 'Juliana Gouveia',
  role: 'Candidata a Deputada Federal',
  party: 'Coligação Pernambuco de Coração (PSD, PODE, AVANTE, FEDERAÇÃO PSDB CIDADANIA, FEDERAÇÃO UNIÃO PROGRESSISTA (UNIÃO-PP))',
  candidateNumber: '5508',
  coalitionCnpj: '68.455.003/0001-53',
  region: 'Pernambuco',
  slogan: 'Fortalecendo os direitos das Mulheres e do povo Pernambucano.',
  email: 'julianagouveiamidia@gmail.com',
  whatsapp: '[SUBSTITUIR — link wa.me]',
  socials: {
    instagram: 'https://www.instagram.com/julianagouveia.mulher/',
    facebook: '[SUBSTITUIR]',
    tiktok: '[SUBSTITUIR]',
    x: '[SUBSTITUIR]',
    youtube: 'https://www.youtube.com/@julianagouveia.mulher',
  },
  legalDisclaimer:
    '[SUBSTITUIR — texto de responsabilidade eleitoral exigido por lei, fornecido pelo comitê jurídico da campanha]',
} as const

export const navigation = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  // Propostas removida da navegação a pedido — página segue existindo em /propostas.
  { label: 'Agenda', href: '/agenda' },
  { label: 'Entregas', href: '/noticias' },
  { label: 'Contato', href: '/contato' },
] as const
