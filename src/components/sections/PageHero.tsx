import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'

interface PageHeroProps {
  title: string
  description?: string
}

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="bg-surface-1 py-12 sm:py-16">
      <Container className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
          <Link to="/" className="hover:text-brand-700">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-brand-700">{title}</span>
        </nav>
        <h1 className="text-3xl font-semibold text-ink-900 sm:text-4xl">{title}</h1>
        {description && <p className="max-w-prose text-ink-600">{description}</p>}
      </Container>
    </section>
  )
}
