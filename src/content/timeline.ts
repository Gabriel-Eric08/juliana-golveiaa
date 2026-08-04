// Agenda de eventos — conteúdo placeholder. Substituir por eventos reais da campanha.

export interface EventItem {
  id: string
  date: string // ISO 8601
  title: string
  location: string
  description: string
}

export const events: EventItem[] = [
  {
    id: 'evento-1',
    date: '2026-08-10',
    title: 'Lorem ipsum dolor sit amet',
    location: '[SUBSTITUIR — local, cidade]',
    description: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  {
    id: 'evento-2',
    date: '2026-08-17',
    title: 'Ut enim ad minim veniam',
    location: '[SUBSTITUIR — local, cidade]',
    description: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
  },
  {
    id: 'evento-3',
    date: '2026-08-24',
    title: 'Duis aute irure dolor',
    location: '[SUBSTITUIR — local, cidade]',
    description: 'In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.',
  },
]
