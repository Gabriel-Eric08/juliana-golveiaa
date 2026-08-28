import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { navigation, site } from '../../content/site'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-surface-0/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link to="/" className="font-display text-lg font-semibold text-brand-900 sm:text-xl">
          {site.candidateName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-brand-700' : 'text-ink-600 hover:text-brand-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contato" variant="primary">
            Entrar em contato
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-900 lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-brand-100 bg-surface-0 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-brand-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/contato" variant="primary" className="mt-3" onClick={() => setOpen(false)}>
              Entrar em contato
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
