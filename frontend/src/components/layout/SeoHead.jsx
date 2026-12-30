import { useEffect } from 'react'

const SITE_URL = 'https://www.oceanpyramidproperties.com'
const DEFAULT_IMAGE = `${SITE_URL}/ocean-pyramid-logo.jpeg`

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function SeoHead({
  title = 'Ocean Pyramid Properties | Property for Sale, Rent & Investment in Nigeria',
  description = 'Explore properties for sale, rent and short let, land and commercial real estate in Nigeria with Ocean Pyramid Properties. Find your next property with clear guidance.',
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noIndex = false,
  structuredData,
}) {
  useEffect(() => {
    const canonicalUrl = new URL(path, SITE_URL).toString()
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1')
    upsertMeta('name', 'theme-color', '#123b50')
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', 'Ocean Pyramid Properties')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', image)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    let schema = document.getElementById('ocean-pyramid-page-schema')
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'ocean-pyramid-page-schema'
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }
    const graph = [
      {
        '@type': 'RealEstateAgent',
        '@id': `${SITE_URL}/#organization`,
        name: 'Ocean Pyramid Properties',
        url: SITE_URL,
        email: 'oceanpyramidsapartment@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Enugu',
          addressCountry: 'NG',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ]
    if (structuredData) graph.push(structuredData)
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })

    return () => {
      // Route changes replace metadata; keep the current page's canonical and schema.
    }
  }, [title, description, path, image, type, noIndex, structuredData])

  return null
}

export default SeoHead
