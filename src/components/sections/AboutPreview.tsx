import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { site } from '../../content/site'
import { bioSummary } from '../../content/bio'
import aboutImage from '../../assets/images/campanha-juliana-microfone.webp'

export function AboutPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Reveal className="aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100">
          <img
            src={aboutImage}
            alt={`${site.candidateName} discursando em evento de campanha`}
            className="h-full w-full object-cover"
          />
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Sobre
          </span>
          <h2 className="text-2xl font-semibold text-ink-900 sm:text-4xl">
            Uma trajetória dedicada às mulheres pernambucanas
          </h2>
          <p className="max-w-prose text-base text-ink-600 sm:text-lg">{bioSummary}</p>
          <div>
            <Button to="/sobre" variant="secondary">
              Conheça a história
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
