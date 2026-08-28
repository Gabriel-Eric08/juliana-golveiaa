import { useSeo } from '../lib/seo'
import { site } from '../content/site'
import { Hero } from '../components/sections/Hero'
import { AboutPreview } from '../components/sections/AboutPreview'
import { StatsBlock } from '../components/sections/StatsBlock'
import { AgendaPreview } from '../components/sections/AgendaPreview'
import { NewsPreview } from '../components/sections/NewsPreview'
import { VideosPreview } from '../components/sections/VideosPreview'
import { CTASection } from '../components/sections/CTASection'

export default function Home() {
  useSeo({
    title: 'Início',
    description: `Portfólio de campanha de ${site.candidateName}.`,
  })

  return (
    <>
      <Hero />
      <AboutPreview />
      <StatsBlock />
      <AgendaPreview />
      <NewsPreview />
      <VideosPreview />
      <CTASection />
    </>
  )
}
