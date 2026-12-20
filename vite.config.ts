import { resolve } from 'path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function cleanHtmlRoutesPlugin() {
  const rewrite = (req, _res, next) => {
    if (req.url) {
      const [pathname, search = ''] = req.url.split('?')
      const normalized = pathname.replace(/\/+$/, '') || '/'
      if (normalized === '/speakers' || normalized === '/sponsors') {
        req.url = `${normalized}.html${search ? '?' + search : ''}`
      }
    }
    next()
  }

  return {
    name: 'clean-html-routes',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), cleanHtmlRoutesPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        speakers: resolve(__dirname, 'speakers.html'),
        sponsors: resolve(__dirname, 'sponsors.html'),
      },
    },
  },
})
