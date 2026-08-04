import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../content/site'
import { bioParagraphs } from '../content/bio'
import sobreImage from '../assets/images/sobre-juliana-recife.webp'

export default function Sobre() {
  useSeo({
    title: 'Sobre',
    description: `Conheça a trajetória de ${site.candidateName}.`,
  })

  return (
    <>
      <PageHero title="Sobre" description="A história por trás da candidatura." />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <Reveal className="aspect-[4/5] overflow-hidden rounded-2xl bg-brand-100 lg:sticky lg:top-24">
            <img
              src={sobreImage}
              alt={`${site.candidateName} em visita ao Recife Antigo`}
              className="h-full w-full object-cover"
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4 text-ink-600">
            {bioParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  )
}
