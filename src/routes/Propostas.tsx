import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Icon } from '../components/ui/Icon'
import { Reveal } from '../components/ui/Reveal'
import { proposals } from '../content/proposals'
import { site } from '../content/site'

export default function Propostas() {
  useSeo({
    title: 'Propostas',
    description: `Conheça as propostas de campanha de ${site.candidateName}.`,
  })

  return (
    <>
      <PageHero title="Propostas" description="As bandeiras que guiam esta candidatura." />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {proposals.map((proposal, i) => (
              <Reveal key={proposal.id} delay={i * 0.03}>
                <Card className="flex h-full flex-col gap-3">
                  <Icon name={proposal.icon} className="text-brand-700" size={28} aria-hidden="true" />
                  <Badge>{proposal.axis}</Badge>
                  <h2 className="text-lg font-semibold text-ink-900">{proposal.title}</h2>
                  <p className="text-sm text-ink-600">{proposal.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
