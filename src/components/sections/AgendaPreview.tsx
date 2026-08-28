import { useState } from 'react'
import { Calendar, MapPin } from 'lucide-react'
import { Container } from '../ui/Container'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../ui/Reveal'
import { ImageLightbox } from '../ui/ImageLightbox'
import { events } from '../../content/timeline'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long' })

export function AgendaPreview() {
  const upcoming = events.slice(0, 3)
  const [expandedEvent, setExpandedEvent] = useState<{ src: string; alt: string } | null>(null)

  return (
    <section className="bg-surface-1 py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionTitle eyebrow="Agenda" title="Próximos eventos" />

        {upcoming.length === 0 ? (
          <p className="text-ink-600">Nenhum evento no momento. Volte em breve.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-3">
            {upcoming.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.05}>
                <Card className="flex h-full flex-col gap-3">
                  {event.image && (
                    <button
                      type="button"
                      onClick={() => setExpandedEvent({ src: event.image!, alt: event.title })}
                      aria-label={`Ver foto completa de ${event.title}`}
                      className="aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-lg bg-brand-100"
                    >
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  )}
                  <div className="flex items-center gap-2 text-sm font-semibold text-brand-700">
                    <Calendar size={16} aria-hidden="true" />
                    {dateFormatter.format(new Date(`${event.date}T00:00:00`))}
                    {event.time && ` · ${event.time}`}
                  </div>
                  <h3 className="text-lg font-semibold text-ink-900">{event.title}</h3>
                  <p className="text-sm text-ink-600">{event.description}</p>
                  <div className="mt-auto flex items-center gap-2 text-sm text-ink-400">
                    <MapPin size={16} aria-hidden="true" />
                    {event.location}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}

        <div>
          <Button to="/agenda" variant="secondary">
            Ver agenda completa
          </Button>
        </div>
      </Container>

      {expandedEvent && (
        <ImageLightbox
          src={expandedEvent.src}
          alt={expandedEvent.alt}
          onClose={() => setExpandedEvent(null)}
        />
      )}
    </section>
  )
}
