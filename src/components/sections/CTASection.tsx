import { useState, type FormEvent } from 'react'
import { Container } from '../ui/Container'
import { site } from '../../content/site'

export function CTASection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nome = form.get('nome') as string
    const email = form.get('email') as string
    const veiculo = form.get('veiculo') as string
    const mensagem = form.get('mensagem') as string

    const body = `Nome: ${nome}\nE-mail: ${email}\nVeículo de imprensa: ${veiculo}\n\nMensagem:\n${mensagem}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('CONTATO IMPRENSA')}&body=${encodeURIComponent(body)}`

    setSubmitted(true)
  }

  return (
    <section className="bg-brand-700 py-16 text-white sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold sm:text-4xl">É imprensa?</h2>
          <p className="max-w-prose text-brand-50">
            Fale com a assessoria de imprensa da campanha para pautas, entrevistas e informações.
          </p>
        </div>

        {submitted ? (
          <p role="status" className="rounded-xl bg-white/10 p-6 text-lg font-medium">
            Abrimos seu aplicativo de e-mail com a mensagem pronta — é só clicar em enviar!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1">
              <label htmlFor="cta-nome" className="text-sm font-medium">
                Nome
              </label>
              <input
                id="cta-nome"
                name="nome"
                type="text"
                required
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="Seu nome completo"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="cta-email" className="text-sm font-medium">
                E-mail
              </label>
              <input
                id="cta-email"
                name="email"
                type="email"
                required
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="seuemail@exemplo.com"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="cta-veiculo" className="text-sm font-medium">
                Veículo de imprensa
              </label>
              <input
                id="cta-veiculo"
                name="veiculo"
                type="text"
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="Nome do veículo/redação"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="cta-mensagem" className="text-sm font-medium">
                Mensagem
              </label>
              <textarea
                id="cta-mensagem"
                name="mensagem"
                required
                rows={3}
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="Qual é a pauta?"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-white px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Enviar contato
            </button>
          </form>
        )}
      </Container>
    </section>
  )
}
