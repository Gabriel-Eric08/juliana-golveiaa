import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import type { NewsItem } from '../../content/news'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

interface NewsCardProps {
  item: NewsItem
  titleAs?: 'h2' | 'h3'
}

export function NewsCard({ item, titleAs = 'h3' }: NewsCardProps) {
  const galleries = item.galleries ?? (item.images ? [{ label: '', images: item.images }] : [])
  const hasTabs = (item.galleries?.length ?? 0) > 1

  const [galleryIndex, setGalleryIndex] = useState(0)
  const [imageIndex, setImageIndex] = useState(0)
  const Title = titleAs

  const images = galleries[galleryIndex]?.images ?? []
  const hasMultipleImages = images.length > 1

  const selectGallery = (i: number) => {
    setGalleryIndex(i)
    setImageIndex(0)
  }

  const goPrev = () => setImageIndex((i) => (i - 1 + images.length) % images.length)
  const goNext = () => setImageIndex((i) => (i + 1) % images.length)

  return (
    <Card className="flex h-full flex-col gap-3">
      {hasTabs && (
        <div className="flex flex-wrap gap-2">
          {galleries.map((gallery, i) => (
            <button
              key={gallery.label}
              type="button"
              onClick={() => selectGallery(i)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                i === galleryIndex
                  ? 'bg-brand-700 text-white'
                  : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
              }`}
            >
              {gallery.label}
            </button>
          ))}
        </div>
      )}

      {images.length > 0 ? (
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-brand-100">
          <img src={images[imageIndex]} alt={item.title} className="h-full w-full object-cover" />
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto anterior"
                className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow-sm transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Próxima foto"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow-sm transition-colors hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
                {images.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${i === imageIndex ? 'bg-white' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="aspect-[3/2] w-full rounded-lg bg-brand-100" aria-hidden="true" />
      )}
      <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        {item.source && `${item.source} · `}
        {dateFormatter.format(new Date(item.date))}
      </span>
      <Title className="text-lg font-semibold text-ink-900">{item.title}</Title>
      <p className="text-sm text-ink-600">{item.excerpt}</p>
      {item.url && (
        <div className="mt-auto pt-1">
          <Button href={item.url} variant="primary">
            Acessar
          </Button>
        </div>
      )}
    </Card>
  )
}
