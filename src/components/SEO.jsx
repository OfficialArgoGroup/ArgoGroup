import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LangContext'
import { site, routes, markdownPathFor, urlFor, LANGS, X_DEFAULT_LANG, OG_LOCALE } from '../site.js'
import { buildJsonLd, serializeJsonLd } from '../seo/jsonld.js'
import { metaFor, resolvePath } from '../seo/meta.js'

export default function SEO() {
  const { lang, path: pathname } = useLang()
  const path = resolvePath(pathname)
  const meta = metaFor(path, lang)
  const canonical = urlFor(path, lang)
  const markdownUrl = `${site.origin}${markdownPathFor(path)}`
  // Pages that are not a search entry point (the thank-you page): noindex,
  // and no hreflang, which only links indexable versions.
  const noindex = Boolean(routes.find((route) => route.path === path)?.noindex)

  return (
    <Helmet>
      <html lang={lang} />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonical} />
      {!noindex && LANGS.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={urlFor(path, code)} />
      ))}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={urlFor(path, X_DEFAULT_LANG)} />}
      <link rel="alternate" type="text/markdown" href={markdownUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      {LANGS.filter((code) => code !== lang).map((code) => (
        <meta key={code} property="og:locale:alternate" content={OG_LOCALE[code]} />
      ))}
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={site.image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={site.image} />
      <script type="application/ld+json">
        {serializeJsonLd(buildJsonLd(path, meta, lang))}
      </script>
    </Helmet>
  )
}
