import { Mail } from 'lucide-react'
import { Container } from '../ui/Container'
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../ui/SocialIcons'
import { navigation, site } from '../../content/site'

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-display text-lg font-semibold">{site.candidateName}</span>
          <p className="text-sm text-brand-100">{site.role}</p>
          <p className="text-sm text-brand-100">{site.region}</p>
        </div>

        <nav aria-label="Navegação do rodapé" className="flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-200">Navegação</span>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-brand-100 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-200">Contato</span>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-sm text-brand-100 hover:text-white">
            <Mail size={16} aria-hidden="true" />
            {site.email}
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-200">Redes sociais</span>
          <div className="flex gap-3">
            <a href={site.socials.instagram} aria-label="Instagram" className="text-brand-100 hover:text-white">
              <InstagramIcon size={20} />
            </a>
            <a href={site.socials.facebook} aria-label="Facebook" className="text-brand-100 hover:text-white">
              <FacebookIcon size={20} />
            </a>
            <a href={site.socials.youtube} aria-label="YouTube" className="text-brand-100 hover:text-white">
              <YoutubeIcon size={20} />
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-brand-200">
          <p>
            Número: {site.candidateNumber} · {site.party}
          </p>
          <p>CNPJ Candidata: {site.coalitionCnpj}</p>
          <p>{site.legalDisclaimer}</p>
          <p>&copy; {new Date().getFullYear()} {site.candidateName}. Todos os direitos reservados.</p>
        </Container>
      </div>
    </footer>
  )
}
