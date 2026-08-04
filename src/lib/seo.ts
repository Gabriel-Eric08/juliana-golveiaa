import { useEffect } from 'react'
import { site } from '../content/site'

interface SeoOptions {
  title: string
  description: string
}

function setMetaTag(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function useSeo({ title, description }: SeoOptions) {
  useEffect(() => {
    const fullTitle = `${title} | ${site.candidateName}`
    document.title = fullTitle
    setMetaTag('description', description)
    setMetaTag('og:title', fullTitle, 'property')
    setMetaTag('og:description', description, 'property')
  }, [title, description])
}
