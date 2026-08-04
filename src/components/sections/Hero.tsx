import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { site } from '../../content/site'
import heroImage from '../../assets/images/hero-juliana-bandeira-pe.webp'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-200/60 blur-3xl"
      />
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-32">
        <Reveal className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-brand-100 px-4 py-1 text-sm font-semibold text-brand-800">
            {site.role}
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {site.candidateName}
          </h1>
          <p className="max-w-prose text-lg text-ink-600">{site.slogan}</p>
          <div className="flex flex-wrap gap-4">
            <Button to="/contato" variant="primary">
              Seja voluntário
            </Button>
            <Button to="/propostas" variant="secondary">
              Conheça as propostas
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-brand-200/50">
            <img
              src={heroImage}
              alt={`${site.candidateName} com a bandeira de Pernambuco`}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
