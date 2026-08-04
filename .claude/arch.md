# Arquitetura — Portfólio de Campanha (Juliana Golveia)

Documento de referência técnica. Define stack, estrutura de pastas e regras de
engenharia para o site. Complementa `front.md` (regras de UX/UI/design).

## 1. Natureza do projeto

- 100% front-end, estático. Sem backend próprio, sem banco de dados.
- Hospedável em qualquer CDN estática (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
- Formulário de contato/voluntariado usa serviço de terceiro (Formspree, Web3Forms
  ou similar) ou `mailto:` como fallback — decidir quando o conteúdo real chegar.
- Conteúdo de texto real (biografia, propostas, agenda) ainda não existe: todo texto
  é placeholder (lorem ipsum) até ser substituído. Ver `front.md` §Conteúdo.

## 2. Stack

| Camada       | Escolha                          | Motivo |
|--------------|-----------------------------------|--------|
| Build tool   | Vite                              | Dev server rápido, build otimizado, zero config extra |
| Linguagem    | TypeScript                        | Segurança de tipos, refactors seguros |
| UI lib       | React 18                          | Ecossistema maduro, componentização |
| Estilo       | Tailwind CSS                      | Consistência de design tokens, sem CSS solto |
| Roteamento   | React Router (modo `BrowserRouter`)| SPA com páginas (Home, Sobre, Propostas, Agenda, Notícias, Contato) |
| Ícones       | lucide-react                      | Leve, consistente, tree-shakeable |
| Animações    | Framer Motion (uso pontual)       | Transições de entrada, sem exagero |
| Formulários  | React Hook Form (se houver form)  | Validação leve sem boilerplate |
| Deploy       | Vercel ou Netlify (a definir)      | Deploy contínuo a partir do git |

Não usar: Redux/Zustand (estado é simples o bastante para `useState`/URL),
CSS-in-JS, jQuery, bibliotecas de UI pesadas (MUI, AntD) — conflitam com o
design system customizado exigido por uma marca de campanha.

## 3. Estrutura de pastas

```
src/
  main.tsx
  App.tsx
  routes/            # uma página por rota
    Home.tsx
    Sobre.tsx
    Propostas.tsx
    Agenda.tsx
    Noticias.tsx
    Contato.tsx
  components/
    layout/          # Header, Footer, Navbar, MobileMenu
    sections/        # blocos reutilizáveis de página (Hero, CTASection, StatBlock...)
    ui/              # átomos: Button, Badge, Card, Container, SectionTitle
  content/           # dados estruturados (JSON/TS) — bio, propostas, agenda, notícias
    proposals.ts
    timeline.ts
    news.ts
    site.ts          # metadados globais: nome, slogan, redes sociais, cores
  assets/
    images/
    logo/
  styles/
    globals.css      # camada Tailwind + tokens CSS custom (cores, fontes)
  lib/
    seo.ts           # helper de meta tags por página
  hooks/             # hooks compartilhados (ex: useScrollSpy, useMediaQuery)
public/
  favicon, og-image, robots.txt, sitemap.xml
```

Regra: nenhuma página em `routes/` deve ter lógica de negócio complexa —
página monta seções a partir de `components/sections`, que por sua vez
consomem dados de `content/`. Trocar um texto placeholder por texto real
deve significar editar só `content/*.ts`, nunca mexer em componente.

## 4. Separação de conteúdo e apresentação

Todo texto candidato-a-substituição (bio, propostas, frases de efeito, dados
de contato, links de redes sociais) vive em `src/content/*.ts` como
constantes tipadas. Isso permite:

- Trocar conteúdo real sem tocar em JSX/CSS.
- Adicionar validação de tipo (ex: `Proposal { title, description, icon }`).
- Gerar página de propostas/notícias a partir de array, sem duplicar markup.

Imagens reais fornecidas pelo usuário entram em `src/assets/images/` com
nomes descritivos (`hero-juliana.jpg`, `evento-praca-01.jpg`) e devem ser
otimizadas (WebP quando possível, dimensão máxima realista para uso, nunca
upload de imagem de câmera sem compressão).

## 5. Performance

- Lighthouse alvo: Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95 (mobile).
- Lazy-load de imagens abaixo da dobra (`loading="lazy"`).
- Lazy-load de rotas não-Home via `React.lazy` + `Suspense`.
- Fontes: no máximo 2 famílias, carregadas via `font-display: swap`,
  self-hosted ou Google Fonts com preconnect.
- Nunca carregar bibliotecas inteiras para usar uma função (ex: lodash inteiro
  por um `debounce`).
- Bundle: revisar `vite build --report` antes de cada release relevante.

## 6. Acessibilidade (não-negociável em site de campanha)

- HTML semântico (`<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`,
  hierarquia de `<h1>`–`<h3>` correta por página).
- Contraste mínimo AA (4.5:1 texto normal, 3:1 texto grande) — crítico com
  paleta roxa sobre fundo claro, validar cada combinação (ver `front.md`).
- Toda imagem com `alt` descritivo; imagens decorativas com `alt=""`.
- Navegação 100% por teclado; foco visível customizado (não remover outline
  sem substituir por indicador claro).
- Formulários com `<label>` associado, mensagens de erro anunciadas
  (`aria-live` ou `aria-describedby`).
- Testar com leitor de tela (NVDA/VoiceOver) antes de publicar.

## 7. SEO e compartilhamento

- Meta tags dinâmicas por rota (title, description, canonical).
- Open Graph + Twitter Card com imagem de compartilhamento (`og-image`).
- `sitemap.xml` e `robots.txt` estáticos em `public/`.
- Dados estruturados JSON-LD tipo `Person`/`GovernmentOrganization` quando
  houver conteúdo real (cargo pretendido, região).
- URLs de rota em português, sem acentuação (`/propostas`, `/agenda`,
  `/contato`).

## 8. Responsividade

- Mobile-first obrigatório (a maioria do eleitorado acessa via celular).
- Breakpoints Tailwind padrão: `sm 640 / md 768 / lg 1024 / xl 1280`.
- Testar em 360px de largura (Android comum) como piso mínimo.

## 9. Convenções de código

- Componentes em PascalCase, um componente por arquivo.
- Props tipadas com `interface`, nunca `any`.
- Sem lógica de fetch remoto nesta fase (site 100% estático) — se no futuro
  houver CMS headless, isolar em `lib/cms.ts` sem vazar para componentes.
- ESLint + Prettier configurados; commitar só código formatado.
- Nomes de commit em português, no imperativo (`adiciona seção de propostas`).

## 10. O que fica fora do escopo (por enquanto)

- Backend, autenticação, painel administrativo.
- Doações online (envolve compliance jurídico-eleitoral — não implementar
  sem instrução explícita e validação legal do usuário).
- Qualquer alegação factual sobre a candidata (histórico, cargos, resultados)
  não fornecida explicitamente pelo usuário.
