# Front-end / UX / UI — Portfólio de Campanha (Juliana Golveia)

Regras de design e experiência. Complementa `arch.md` (stack e engenharia).
Tema: **claro**, paleta **roxa** (linha visual próxima à identidade de
campanhas do espectro "Nova/Renovação" tipo Raquel Lyra — roxo como cor de
força, mudança e union feminina em política). Paleta abaixo é o ponto de
partida; ajustar tom exato quando houver manual de marca oficial da
candidata.

## 1. Paleta de cores (tema claro)

Tokens em `src/styles/globals.css` como CSS custom properties + mapeadas no
`tailwind.config` (`colors.brand`).

```
--brand-50:  #FAF5FF   (fundos suaves, hover sutil)
--brand-100: #F3E8FF   (backgrounds de cards, tags)
--brand-200: #E9D5FF   (bordas suaves, divisores)
--brand-300: #D8B4FE   (elementos decorativos)
--brand-400: #C084FC   (ícones secundários, acentos)
--brand-500: #A855F7   (acento médio, links)
--brand-600: #9333EA   (hover de botão primário)
--brand-700: #7E22CE   (cor primária — botões, header, CTA principal)
--brand-800: #6B21A8   (texto sobre fundo claro em destaque, footer)
--brand-900: #581C87   (texto de alto contraste, títulos fortes)

--ink-900:   #1E1B24   (texto principal — quase preto, tom roxo-frio)
--ink-600:   #504A5C   (texto secundário)
--ink-400:   #8A8394   (texto terciário, placeholders)

--surface-0: #FFFFFF   (fundo base)
--surface-1: #FBF9FC   (fundo alternado de seção)
--surface-2: #F3E8FF   (fundo de destaque — igual brand-100)

--success:   #16A34A
--warning:   #D97706
--danger:    #DC2626
```

Regras de contraste (WCAG AA, obrigatório):
- Texto sobre `--brand-700`/`--brand-800`/`--brand-900`: usar branco
  (`#FFFFFF`) — contraste ≥ 4.5:1 validado.
- Texto sobre `--brand-50`/`--brand-100`/`--brand-200`: usar `--ink-900` ou
  `--brand-800`, nunca `--brand-400`/`--brand-500` (contraste insuficiente).
- Nunca texto pequeno em roxo claro sobre branco puro (`--brand-300` ou mais
  claro como cor de texto é proibido).
- Todo par cor-de-fundo/cor-de-texto novo deve ser checado num validador de
  contraste antes de entrar no código (ex.: WebAIM Contrast Checker).

Uso de roxo: cor de assinatura, não cor de saturação total da página. Regra
60/30/10 — 60% branco/superfícies claras, 30% roxo em blocos e componentes,
10% roxo saturado (700/800) para CTAs e elementos de destaque máximo. Evitar
"paredão roxo" que cansa a leitura em página de conteúdo político/institucional.

## 2. Tipografia

- **Display/títulos**: uma serifada ou slab moderna e confiável (ex.: "Fraunces",
  "Lora" ou "Playfair Display") — transmite solidez institucional.
- **Corpo/UI**: sans-serif humanista de alta legibilidade (ex.: "Inter",
  "Manrope", "Public Sans") — usada em parágrafos, nav, botões, formulários.
- Máximo 2 famílias carregadas. Pesos: 400/500 para corpo, 600/700 para
  títulos e ênfase, evitar mais de 4 pesos por família (custo de carregamento).
- Escala tipográfica (mobile → desktop, `rem`):
  - H1: 2rem → 3.25rem
  - H2: 1.5rem → 2.25rem
  - H3: 1.25rem → 1.5rem
  - Body: 1rem (nunca abaixo de 16px para texto de leitura)
  - Small/legal: 0.8125rem
- Line-height: 1.2–1.3 em títulos, 1.5–1.65 em parágrafos.
- Largura de linha de parágrafo: 60–75 caracteres (`max-w-prose` do Tailwind).

## 3. Layout e grid

- Container central com `max-width` ~1280px, padding lateral responsivo
  (`px-4` mobile, `px-6` tablet, `px-8` desktop).
- Espaçamento vertical entre seções consistente (escala 8px: 4/8/12/16/24/32/
  48/64/96px) — nunca valores soltos tipo `13px`.
- Grid mobile-first: 1 coluna no mobile, 2–3 no desktop para cards de
  propostas/notícias/estatísticas.

## 4. Estrutura de páginas / seções

Home (`/`):
1. **Header fixo** — logo/nome da candidata, nav (Sobre, Propostas, Agenda,
   Notícias, Contato), CTA de destaque ("Seja voluntário" ou "Apoie a
   campanha") sempre visível.
2. **Hero** — foto de destaque (fornecida pelo usuário), nome, cargo
   pretendido `[SUBSTITUIR]`, slogan `[SUBSTITUIR]`, 1–2 CTAs (primário roxo
   sólido, secundário outline).
3. **Sobre resumido** — 2–3 frases de bio (placeholder) + link "Conheça a
   história" → página Sobre.
4. **Números/credenciais** — bloco de estatísticas (ex.: anos de atuação,
   projetos, municípios visitados) — todos `[SUBSTITUIR]`, layout tipo
   stat cards.
5. **Propostas em destaque** — 3–4 cards das principais bandeiras, cada uma
   com ícone, título curto, 1 frase — linka para `/propostas` completo.
6. **Agenda/Próximos eventos** — lista curta dos próximos 2–3 eventos,
   linka para `/agenda`.
7. **Notícias recentes** — 3 cards de imprensa/blog, linka para `/noticias`.
8. **CTA final** — bloco de fundo roxo forte (`brand-700`/`800`) convidando a
   apoiar/se cadastrar como voluntário, com formulário simples (nome, e-mail,
   cidade, opcional telefone).
9. **Footer** — redes sociais, contato, e o **rodapé de exigências legais
   eleitorais** (número do candidato, partido/coligação, texto de
   responsabilidade — conteúdo real a receber do usuário; nunca inventar
   esse texto, é matéria de compliance com a legislação eleitoral brasileira).

Páginas internas (`Sobre`, `Propostas`, `Agenda`, `Noticias`, `Contato`)
seguem o mesmo header/footer, com hero de página menor (título + breadcrumb)
e conteúdo específico:
- **Propostas**: lista completa, agrupável por eixo temático (ex.: Educação,
  Saúde, Economia) — cada eixo um card/accordion.
- **Agenda**: lista cronológica de eventos (data, local, descrição breve),
  ordenável, com estado "Nenhum evento no momento" tratado (não deixar
  página vazia sem mensagem).
- **Notícias**: grid de cards (imagem, data, título, resumo), paginação ou
  "carregar mais" se lista crescer.
- **Contato**: formulário (nome, e-mail, mensagem) + canais diretos (redes
  sociais, e-mail, WhatsApp se fornecido) + endereço do comitê se aplicável.

## 5. Componentes — regras

- **Button**: variantes `primary` (fundo `brand-700`, texto branco, hover
  `brand-600`), `secondary` (outline `brand-700`, texto `brand-800`),
  `ghost` (sem borda, para links terciários). Altura mínima de toque 44px.
- **Card**: fundo `surface-0`/`surface-1`, borda 1px `brand-100`, raio
  consistente (`rounded-xl` = 12px em todo o site, não misturar raios).
- **Badge/Tag**: usado para eixos temáticos de propostas, fundo `brand-100`,
  texto `brand-800`.
- **Navbar mobile**: menu hamburguer → drawer lateral ou overlay full-screen,
  nunca dropdown minúsculo difícil de tocar.
- Nenhum componente deve depender de mouse-only interaction (`:hover` sempre
  com equivalente de foco/toque).

## 6. Imagens

- Fotos reais da candidata fornecidas pelo usuário — nunca gerar rosto/pessoa
  sintética como se fosse ela.
- Proporções consistentes por contexto (ex.: hero 16:9 ou 4:5, cards de
  notícia 3:2) para grid não "pular".
- Otimizar (WebP, compressão) antes de commitar; nunca subir arquivo de
  câmera de vários MB direto.
- `alt` sempre descritivo do conteúdo real da imagem (ex.: "Juliana Golveia
  discursando em evento de campanha em [cidade]"), não genérico ("imagem1").

## 7. Tom de voz e conteúdo

- Tom: direto, próximo, propositivo — evitar jargão técnico-político vazio.
- Frases curtas em CTAs ("Seja voluntário", "Conheça as propostas", "Fale
  comigo") — imperativo, sem ponto final.
- Todo texto ainda não fornecido pelo usuário entra como lorem ipsum,
  claramente placeholder — não inventar biografia, histórico político,
  números ou promessas como se fossem reais. Ver `arch.md` §10.
- Textos de exigência legal eleitoral (número, partido, responsável técnico
  do material) são conteúdo jurídico e devem vir do usuário/comitê jurídico
  da campanha antes da publicação real do site.

## 8. Movimento / micro-interação

- Transições de entrada sutis (fade + slight translate-y, 200–350ms,
  easing padrão) em seções ao rolar — usar `prefers-reduced-motion` para
  desativar quando o usuário preferir.
- Sem autoplay de carrossel sem controle manual e pausa.
- Hover states com transição de 150–200ms, nunca instantâneo/brusco.

## 9. Checklist antes de considerar uma tela "pronta"

- [ ] Testado em 360px, 768px, 1280px e 1440px.
- [ ] Contraste de todo par texto/fundo validado.
- [ ] Navegável 100% por teclado, foco visível.
- [ ] Nenhum texto placeholder passando por informação real sem marcação.
- [ ] Imagens com `alt`, lazy-load abaixo da dobra.
- [ ] CTA principal visível sem rolar em telas ≥ 768px.
