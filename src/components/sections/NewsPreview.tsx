import { Container } from '../ui/Container'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../ui/Reveal'
import { news } from '../../content/news'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

export function NewsPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionTitle eyebrow="Notícias" title="Na imprensa" />

        <div className="grid gap-6 sm:grid-cols-3">
          {news.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <Card className="flex h-full flex-col gap-3">
                <div className="aspect-[3/2] w-full rounded-lg bg-brand-100" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {item.source} · {dateFormatter.format(new Date(item.date))}
                </span>
                <h3 className="text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="text-sm text-ink-600">{item.excerpt}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div>
          <Button to="/noticias" variant="secondary">
            Ver todas as notícias
          </Button>
        </div>
      </Container>
    </section>
  )
}
