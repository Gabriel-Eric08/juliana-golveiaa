import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { news } from '../content/news'
import { site } from '../content/site'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

export default function Noticias() {
  useSeo({
    title: 'Notícias',
    description: `Cobertura de imprensa sobre a campanha de ${site.candidateName}.`,
  })

  return (
    <>
      <PageHero title="Notícias" description="O que a imprensa está dizendo." />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.03}>
                <Card className="flex h-full flex-col gap-3">
                  <div className="aspect-[3/2] w-full rounded-lg bg-brand-100" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                    {item.source} · {dateFormatter.format(new Date(item.date))}
                  </span>
                  <h2 className="text-lg font-semibold text-ink-900">{item.title}</h2>
                  <p className="text-sm text-ink-600">{item.excerpt}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
