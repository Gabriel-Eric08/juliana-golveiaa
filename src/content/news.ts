// Notícias/imprensa — conteúdo placeholder. Substituir por matérias reais.

import protegeMulher1 from '../assets/protege_mulher/protege_1.jpg'
import protegeMulher2 from '../assets/protege_mulher/protege_2.png'
import protegeMulher3 from '../assets/protege_mulher/protege_3.jpg'
import palmaresArcoLargada from '../assets/1-circuito/palmares/palmares-arco-largada.webp'
import palmaresArcoBaloes from '../assets/1-circuito/palmares/palmares-arco-baloes.webp'
import nazareComemoracao from '../assets/1-circuito/nazare-da-mata/nazare-comemoracao.webp'
import nazarePainel from '../assets/1-circuito/nazare-da-mata/nazare-painel.webp'
import convenioAssinaturaGrupo from '../assets/maes_na_creche/assinatura-convenio/convenio-assinatura-grupo.webp'
import convenioDiscurso from '../assets/maes_na_creche/assinatura-convenio/convenio-discurso.webp'
import convenioAssinaturaDetalhe from '../assets/maes_na_creche/assinatura-convenio/convenio-assinatura-detalhe.webp'
import convenioFotoExterna from '../assets/maes_na_creche/assinatura-convenio/convenio-foto-externa.webp'
import casaPassagemGrupo from '../assets/maes_na_creche/casa-passagem/casa-passagem-grupo.webp'
import casaPassagemAssinatura from '../assets/maes_na_creche/casa-passagem/casa-passagem-assinatura.webp'
import casaPassagemPlateia from '../assets/maes_na_creche/casa-passagem/casa-passagem-plateia.webp'
import casaPassagemEquipe from '../assets/maes_na_creche/casa-passagem/casa-passagem-equipe.webp'
import veiculosFrotaPalacio from '../assets/entrega-veiculos/veiculos-frota-palacio.webp'
import veiculosJulianaDiscurso from '../assets/entrega-veiculos/veiculos-juliana-discurso.webp'
import veiculosDetalheAdesivo from '../assets/entrega-veiculos/veiculos-detalhe-adesivo.webp'
import veiculosEntrevistaImprensa from '../assets/entrega-veiculos/veiculos-entrevista-imprensa.webp'
import veiculosCelebracaoBandeira from '../assets/entrega-veiculos/veiculos-celebracao-bandeira.webp'

export interface NewsGallery {
  label: string
  images: string[]
}

export interface NewsItem {
  id: string
  date: string // ISO 8601
  title: string
  excerpt: string
  source: string
  images?: string[]
  galleries?: NewsGallery[]
  url?: string
}

export const news: NewsItem[] = [
  {
    id: 'entrega-184-veiculos-organismos-mulher',
    date: '2025-12-10',
    title: '184 veículos entregues aos Organismos de Política para Mulheres',
    excerpt:
      'Juliana Gouveia participou da entrega de 184 veículos aos Organismos Municipais de Políticas para as Mulheres em 183 municípios pernambucanos e no Distrito de Fernando de Noronha, fortalecendo a rede de proteção às mulheres em todo o estado.',
    source: '[SUBSTITUIR — veículo]',
    images: [
      veiculosFrotaPalacio,
      veiculosJulianaDiscurso,
      veiculosDetalheAdesivo,
      veiculosEntrevistaImprensa,
      veiculosCelebracaoBandeira,
    ],
  },
  {
    id: 'maes-na-creche-70-municipios',
    date: '2025-11-24',
    title: 'Programa Mães na Creche chega a 70 municípios de Pernambuco',
    excerpt:
      'Juliana Gouveia participou da assinatura do convênio com o CRM e do lançamento da Casa Passagem, marcos da expansão do Mães na Creche, que já garante vaga em creche para filhos de mães em 70 municípios pernambucanos.',
    source: '[SUBSTITUIR — veículo]',
    galleries: [
      {
        label: 'Assinatura do Convênio · 01/08',
        images: [convenioAssinaturaGrupo, convenioDiscurso, convenioAssinaturaDetalhe, convenioFotoExterna],
      },
      {
        label: 'Lançamento Casa Passagem · 24/11',
        images: [casaPassagemGrupo, casaPassagemAssinatura, casaPassagemPlateia, casaPassagemEquipe],
      },
    ],
  },
  {
    id: '1-circuito-corrida-caminhada',
    date: '2025-12-21',
    title: '1º Circuito Pernambucano de Corrida e Caminhada para Mulheres',
    excerpt:
      'Juliana Gouveia participou das duas edições do circuito, realizadas em Nazaré da Mata (07/12) e em Palmares (21/12), incentivando a prática esportiva e o protagonismo das mulheres pernambucanas.',
    source: '[SUBSTITUIR — veículo]',
    galleries: [
      { label: 'Nazaré da Mata · 07/12', images: [nazareComemoracao, nazarePainel] },
      { label: 'Palmares · 21/12', images: [palmaresArcoLargada, palmaresArcoBaloes] },
    ],
  },
  {
    id: 'protege-mulher',
    date: '2026-07-20',
    title: 'Lançamento do Web Aplicativo Protege Mulher',
    excerpt:
      'Juliana Gouveia participou do lançamento do Protege Mulher, plataforma do Governo de Pernambuco voltada à proteção e ao acolhimento das mulheres.',
    source: 'Governo de Pernambuco',
    images: [protegeMulher1, protegeMulher2, protegeMulher3],
    url: 'https://protegemulher.pe.gov.br/',
  },
]
