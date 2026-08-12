// Metadados globais do site. Todo valor abaixo é placeholder — ver .claude/arch.md §10.
// Substituir quando o conteúdo real da campanha for fornecido.

export const site = {
  // Nome ajustado para "Gouveia" com base na grafia que aparece nas fotos
  // enviadas (banner de formatura da UNINASSAU). Confirmar com a candidata.
  candidateName: 'Juliana Gouveia',
  // Confirmado via Instagram/Linktree oficiais (@julianagouveia.mulher): "Pré-candidata a
  // Deputada Federal por Pernambuco". Ajustar para "Deputada Federal" sem "Pré-" quando a
  // candidatura for oficializada/registrada.
  role: 'Pré-candidata a Deputada Federal',
  party: '[SUBSTITUIR — partido/coligação]',
  candidateNumber: '[SUBSTITUIR — número do candidato]',
  region: 'Pernambuco',
  slogan: '[SUBSTITUIR — slogan de campanha]',
  email: 'contato@[substituir].com.br',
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
  { label: 'Propostas', href: '/propostas' },
  { label: 'Agenda', href: '/agenda' },
  { label: 'Notícias', href: '/noticias' },
  { label: 'Contato', href: '/contato' },
] as const
