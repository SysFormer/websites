import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const site = process.env.VITE_SITE || 'pl'

// Both domains open in Polish (English is a click away in the menu), so both carry Polish metadata
const POLISH_META = {
  lang: 'pl',
  title: 'SysFormers — Automatyzacja AI klasy enterprise | Agenci AI, platforma, szkolenia',
  description: 'Agenci AI na systemach Twojej firmy, z kontrolą dostępu i audytem. Wdrożenia AI z własnymi serwerami MCP, platforma i DevSecOps oraz szkolenia AI dla firm od 80 osób.',
  ogTitle: 'SysFormers — Automatyzacja AI klasy enterprise',
  ogDescription: 'Agenci AI na systemach Twojej firmy. Z kontrolą dostępu i audytem.',
}

const siteConfig = {
  pl: {
    ...POLISH_META,
    ogUrl: 'https://potega.ai',
    gaId: 'G-V6SYQC92S5',
    cname: 'potega.ai',
  },
  en: {
    ...POLISH_META,
    ogUrl: 'https://sysformer.com',
    gaId: 'G-3RWZCTSZ5Z',
    cname: 'sysformer.com',
  },
} as const

const cfg = siteConfig[site as keyof typeof siteConfig]

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'html-transform',
      transformIndexHtml(html) {
        return html
          .replace('lang="pl"', `lang="${cfg.lang}"`)
          .replace(/G-V6SYQC92S5/g, cfg.gaId)
          .replace(
            /<meta name="description"[^>]*\/?>/,
            `<meta name="description" content="${cfg.description}" />`
          )
          .replace(
            /<meta property="og:url"[^>]*\/?>/,
            `<meta property="og:url" content="${cfg.ogUrl}" />`
          )
          .replace(
            /<meta property="og:title"[^>]*\/?>/,
            `<meta property="og:title" content="${cfg.ogTitle}" />`
          )
          .replace(
            /<meta property="og:description"[^>]*\/?>/,
            `<meta property="og:description" content="${cfg.ogDescription}" />`
          )
          .replace(
            /<meta name="twitter:title"[^>]*\/?>/,
            `<meta name="twitter:title" content="${cfg.ogTitle}" />`
          )
          .replace(
            /<meta name="twitter:description"[^>]*\/?>/,
            `<meta name="twitter:description" content="${cfg.ogDescription}" />`
          )
          .replace(
            /<title>[^<]*<\/title>/,
            `<title>${cfg.title}</title>`
          )
      },
    },
    {
      name: 'cname-output',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'CNAME',
          source: cfg.cname,
        })
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@constants': path.resolve(__dirname, './src/constants'),
      '@pages': path.resolve(__dirname, './src/pages'),
    },
  },
})
