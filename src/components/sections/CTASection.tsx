import { useState, type FormEvent } from 'react'
import { Container } from '../ui/Container'

export function CTASection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // TODO: integrar com serviço de formulário (Formspree/Web3Forms) — ver .claude/arch.md §1
    setSubmitted(true)
  }

  return (
    <section className="bg-brand-700 py-16 text-white sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold sm:text-4xl">Faça parte dessa mudança</h2>
          <p className="max-w-prose text-brand-50">
            Cadastre-se para receber novidades da campanha e saber como ajudar.
          </p>
        </div>

        {submitted ? (
          <p role="status" className="rounded-xl bg-white/10 p-6 text-lg font-medium">
            Obrigado pelo cadastro! Em breve entraremos em contato.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1">
              <label htmlFor="nome" className="text-sm font-medium">
                Nome
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                required
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="Seu nome completo"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="seuemail@exemplo.com"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="cidade" className="text-sm font-medium">
                Cidade
              </label>
              <input
                id="cidade"
                name="cidade"
                type="text"
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-4 text-white placeholder:text-brand-100 focus-visible:outline-white"
                placeholder="Sua cidade"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-white px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Quero apoiar
            </button>
          </form>
        )}
      </Container>
    </section>
  )
}
