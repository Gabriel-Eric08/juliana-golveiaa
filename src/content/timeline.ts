// Agenda de eventos.

import sextouComMainha from '../assets/agenda/sextou-com-mainha-jardim-monte-verde.webp'

export interface EventItem {
  id: string
  date: string // ISO 8601
  time?: string
  title: string
  location: string
  description: string
  image?: string
}

export const events: EventItem[] = [
  {
    id: 'sextou-com-mainha-jardim-monte-verde',
    date: '2026-08-28',
    time: '16h',
    title: 'Sextou com Mainha — Porta a Porta',
    location: 'Jardim Monte Verde — Av. Chapada do Araripe (Suvaco), Jaboatão dos Guararapes',
    description: 'Ação porta a porta com Juliana Gouveia pelo Jardim Monte Verde.',
    image: sextouComMainha,
  },
]
