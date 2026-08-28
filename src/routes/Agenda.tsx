import { useState } from 'react'
import { Calendar, MapPin } from 'lucide-react'
import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { ImageLightbox } from '../components/ui/ImageLightbox'
import { events } from '../content/timeline'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

export default function Agenda() {
  useSeo({
    title: 'Agenda',
    description: 'Próximos eventos e compromissos da campanha.',
  })

  const [expandedEvent, setExpandedEvent] = useState<{ src: string; alt: string } | null>(null)

  return (
    <>
      <PageHero title="Agenda" description="Onde encontrar a campanha nas próximas semanas." />
      <section className="py-16 sm:py-24">
        <Container>
          {events.length === 0 ? (
            <p className="text-ink-600">Nenhum evento no momento. Volte em breve.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {events.map((event, i) => (
                <Reveal key={event.id} delay={i * 0.03}>
                  <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {event.image && (
                      <button
                        type="button"
                        onClick={() => setExpandedEvent({ src: event.image!, alt: event.title })}
                        aria-label={`Ver foto completa de ${event.title}`}
                        className="h-48 w-full shrink-0 cursor-zoom-in overflow-hidden rounded-lg bg-brand-100 sm:h-40 sm:w-32"
                      >
                        <img
                          src={event.image}
                          alt={event.title}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    )}
                    <div className="flex flex-1 flex-col gap-1">
                      <h2 className="text-lg font-semibold text-ink-900">{event.title}</h2>
                      <p className="text-sm text-ink-600">{event.description}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-ink-400 sm:items-end">
                      <span className="flex items-center gap-2">
                        <Calendar size={16} aria-hidden="true" />
                        {dateFormatter.format(new Date(`${event.date}T00:00:00`))}
                        {event.time && ` · ${event.time}`}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin size={16} aria-hidden="true" />
                        {event.location}
                      </span>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      {expandedEvent && (
        <ImageLightbox
          src={expandedEvent.src}
          alt={expandedEvent.alt}
          onClose={() => setExpandedEvent(null)}
        />
      )}
    </>
  )
}
