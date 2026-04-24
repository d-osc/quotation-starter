import { body, div, head, html, link, meta, script, title } from 'elit/el'

export const client = html(
  head(
    title('QuotationApp — Quotation & Invoice Generator'),
    link({ rel: 'icon', type: 'image/svg+xml', href: 'public/favicon.svg' }),
    meta({ charset: 'UTF-8' }),
    meta({ name: 'viewport', content: 'width=device-width, initial-scale=1.0' }),
    meta({ name: 'description', content: 'Production-ready Quotation & Invoice Generator built with Elit framework.' })
  ),
  body(
    div({ id: 'app' }),
    div({ id: 'toast-root' }),
    script({ type: 'module', src: '/src/main.js' })
  )
)
