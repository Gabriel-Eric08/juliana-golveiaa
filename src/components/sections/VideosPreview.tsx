import { useState } from 'react'
import { Play } from 'lucide-react'
import { Container } from '../ui/Container'
import { Card } from '../ui/Card'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../ui/Reveal'
import { videos } from '../../content/videos'
import { site } from '../../content/site'

export function VideosPreview() {
  const [playingId, setPlayingId] = useState<string | null>(null)

  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionTitle eyebrow="Vídeos" title="Assista no site" />

        <div className="grid gap-6 sm:grid-cols-3">
          {videos.map((video, i) => {
            const isPlaying = playingId === video.id
            return (
              <Reveal key={video.id} delay={i * 0.05}>
                <Card className="flex h-full flex-col gap-3">
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-brand-100">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(video.id)}
                        className="group block h-full w-full"
                        aria-label={`Assistir: ${video.title}`}
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-brand-800">
                            <Play size={20} fill="currentColor" aria-hidden="true" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-ink-900">{video.title}</h3>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <div>
          <a
            href={site.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-700 px-6 text-sm font-semibold text-brand-800 transition-colors duration-200 hover:bg-brand-50 focus-visible:bg-brand-50"
          >
            Ver todos os vídeos
          </a>
        </div>
      </Container>
    </section>
  )
}
