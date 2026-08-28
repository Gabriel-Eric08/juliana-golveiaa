import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { NewsCard } from '../components/sections/NewsCard'
import { news } from '../content/news'
import { site } from '../content/site'

export default function Noticias() {
  useSeo({
    title: 'Entregas',
    description: `Entregas e conquistas da atuação de ${site.candidateName} para Pernambuco.`,
  })

  return (
    <>
      <PageHero title="Entregas" description="O que já foi entregue para o povo pernambucano." />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.03}>
                <NewsCard item={item} titleAs="h2" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
