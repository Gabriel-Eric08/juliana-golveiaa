// Vídeos reais do canal do YouTube @julianagouveia.mulher (verificado em 2026-08-11).
// IDs extraídos diretamente da página de vídeos do canal.

export interface VideoItem {
  id: string
  youtubeId: string
  title: string
}

export const videos: VideoItem[] = [
  {
    id: 'video-1',
    youtubeId: 'vwe8dNQkwD8',
    title: 'Protege Mulher: aplicativo web de apoio rápido, seguro e anônimo',
  },
  {
    id: 'video-2',
    youtubeId: 'WEt4v-COZcA',
    title: 'Filhos de vítimas de feminicídio têm direito à pensão especial',
  },
  {
    id: 'video-3',
    youtubeId: 'hqEVp8Z4Bjg',
    title: 'Debate: combate à violência contra a mulher e a rede de proteção em Pernambuco',
  },
]
