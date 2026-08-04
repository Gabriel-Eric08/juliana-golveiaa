interface SectionTitleProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionTitle({ eyebrow, title, description, align = 'left' }: SectionTitleProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wide text-brand-700">{eyebrow}</span>
      )}
      <h2 className="text-2xl font-semibold text-ink-900 sm:text-4xl">{title}</h2>
      {description && <p className="text-base text-ink-600 sm:text-lg">{description}</p>}
    </div>
  )
}
