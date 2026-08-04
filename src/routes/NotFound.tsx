import { useSeo } from '../lib/seo'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  useSeo({
    title: 'Página não encontrada',
    description: 'A página que você procura não existe.',
  })

  return (
    <section className="py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-semibold text-ink-900">Página não encontrada</h1>
        <p className="text-ink-600">O endereço acessado não existe ou foi movido.</p>
        <Button to="/" variant="primary">
          Voltar ao início
        </Button>
      </Container>
    </section>
  )
}
