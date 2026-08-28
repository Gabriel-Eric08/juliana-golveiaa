import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/ui/SocialIcons'
import { site } from '../content/site'

export default function Contato() {
  useSeo({
    title: 'Contato',
    description: `Fale com a campanha de ${site.candidateName}.`,
  })

  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nome = form.get('nome') as string
    const email = form.get('email') as string
    const mensagem = form.get('mensagem') as string

    const subject = `Contato pelo site — ${nome}`
    const body = `Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSubmitted(true)
  }

  return (
    <>
      <PageHero title="Contato" description="Fale com a campanha ou envie sua mensagem." />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Mail className="text-brand-700" size={20} aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="text-ink-900 hover:text-brand-700">
                {site.email}
              </a>
            </div>
            <div className="flex gap-4">
              <a
                href={site.socials.instagram}
                aria-label="Instagram"
                className="text-brand-700 hover:text-brand-800"
              >
                <InstagramIcon size={22} />
              </a>
              <a
                href={site.socials.facebook}
                aria-label="Facebook"
                className="text-brand-700 hover:text-brand-800"
              >
                <FacebookIcon size={22} />
              </a>
              <a
                href={site.socials.youtube}
                aria-label="YouTube"
                className="text-brand-700 hover:text-brand-800"
              >
                <YoutubeIcon size={22} />
              </a>
            </div>
          </div>

          {submitted ? (
            <p role="status" className="rounded-xl bg-brand-50 p-6 text-lg font-medium text-brand-800">
              Abrimos seu aplicativo de e-mail com a mensagem pronta — é só clicar em enviar!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex flex-col gap-1">
                <label htmlFor="nome" className="text-sm font-medium text-ink-900">
                  Nome
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  className="min-h-11 rounded-lg border border-brand-200 bg-surface-0 px-4 text-ink-900 placeholder:text-ink-400 focus-visible:outline-brand-600"
                  placeholder="Seu nome completo"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-medium text-ink-900">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="min-h-11 rounded-lg border border-brand-200 bg-surface-0 px-4 text-ink-900 placeholder:text-ink-400 focus-visible:outline-brand-600"
                  placeholder="seuemail@exemplo.com"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="mensagem" className="text-sm font-medium text-ink-900">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={5}
                  className="rounded-lg border border-brand-200 bg-surface-0 px-4 py-3 text-ink-900 placeholder:text-ink-400 focus-visible:outline-brand-600"
                  placeholder="Como podemos ajudar?"
                />
              </div>
              <Button type="submit" variant="primary" className="w-fit">
                Enviar mensagem
              </Button>
            </form>
          )}
        </Container>
      </section>
    </>
  )
}
