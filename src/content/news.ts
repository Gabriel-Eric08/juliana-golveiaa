// Notícias/imprensa — conteúdo placeholder. Substituir por matérias reais.

export interface NewsItem {
  id: string
  date: string // ISO 8601
  title: string
  excerpt: string
  source: string
  image?: string
}

export const news: NewsItem[] = [
  {
    id: 'noticia-1',
    date: '2026-07-20',
    title: 'Lorem ipsum dolor sit amet consectetur',
    excerpt: 'Adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    source: '[SUBSTITUIR — veículo]',
  },
  {
    id: 'noticia-2',
    date: '2026-07-12',
    title: 'Ut enim ad minim veniam quis nostrud',
    excerpt: 'Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.',
    source: '[SUBSTITUIR — veículo]',
  },
  {
    id: 'noticia-3',
    date: '2026-06-30',
    title: 'Irure dolor in reprehenderit voluptate',
    excerpt: 'Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.',
    source: '[SUBSTITUIR — veículo]',
  },
]
