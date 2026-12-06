import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { personStructuredData, site, websiteStructuredData } from './src/data/site'

const htmlEscape = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

const jsonForHtml = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c')

const siteMetadataPlugin = {
  name: 'portfolio-site-metadata',
  transformIndexHtml(html: string) {
    const values: Record<string, string> = {
      __SITE_CANONICAL__: site.urls.canonical,
      __SITE_NAME__: site.name,
      __SITE_SITE_NAME__: site.siteName,
      __SITE_ROLE__: site.role,
      __SITE_PAGE_TITLE__: site.pageTitle,
      __SITE_SOCIAL_TITLE__: site.socialTitle,
      __SITE_DESCRIPTION__: site.description,
      __SITE_OG_IMAGE__: `${site.urls.canonical.replace(/\/$/, '')}${site.urls.openGraphImage}`,
      __SITE_GITHUB__: site.urls.github,
      __SITE_LINKEDIN__: site.urls.linkedin,
      __SITE_EMAIL_LINK__: site.urls.email,
    }

    const rendered = Object.entries(values).reduce(
      (result, [token, value]) => result.replaceAll(token, htmlEscape(value)),
      html,
    )

    return rendered
      .replace('__PERSON_JSON_LD__', jsonForHtml(personStructuredData))
      .replace('__WEBSITE_JSON_LD__', jsonForHtml(websiteStructuredData))
  },
}

export default defineConfig({
  plugins: [react(), siteMetadataPlugin],
})
