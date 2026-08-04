import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { credentials } from '../../content/bio'

export function StatsBlock() {
  return (
    <section className="bg-surface-2 py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {credentials.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.05} className="text-center">
              <p className="font-display text-3xl font-semibold text-brand-800 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink-600">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
