import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../ui/Reveal'
import { NewsCard } from './NewsCard'
import { news } from '../../content/news'

export function NewsPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionTitle eyebrow="Entregas" title="O que já foi entregue" />

        <div className="grid gap-6 sm:grid-cols-3">
          {news.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <NewsCard item={item} titleAs="h3" />
            </Reveal>
          ))}
        </div>

        <div>
          <Button to="/noticias" variant="secondary">
            Ver todas as entregas
          </Button>
        </div>
      </Container>
    </section>
  )
}
