import { Container } from '../ui/Container'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { proposals } from '../../content/proposals'

export function ProposalsPreview() {
  const highlighted = proposals.slice(0, 4)

  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionTitle
          eyebrow="Propostas"
          title="O que está em jogo"
          description="Principais bandeiras da campanha, organizadas por eixo temático."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlighted.map((proposal, i) => (
            <Reveal key={proposal.id} delay={i * 0.05}>
              <Card className="flex h-full flex-col gap-3">
                <Icon name={proposal.icon} className="text-brand-700" size={28} aria-hidden="true" />
                <Badge>{proposal.axis}</Badge>
                <h3 className="text-lg font-semibold text-ink-900">{proposal.title}</h3>
                <p className="text-sm text-ink-600">{proposal.summary}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div>
          <Button to="/propostas" variant="secondary">
            Ver todas as propostas
          </Button>
        </div>
      </Container>
    </section>
  )
}
