import build from '@hono/vite-build'
import devServer from '@hono/vite-dev-server'
import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

function serveRootAssets() {
  return {
    name: 'serve-root-assets',
    configureServer(server: any) {
      server.middlewares.use('/assets', (req: any, res: any, next: any) => {
        const cleanUrl = (req.url || '/').split('?')[0]
        const filePath = path.join(process.cwd(), 'assets', decodeURIComponent(cleanUrl))
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          fs.createReadStream(filePath).pipe(res)
          return
        }
        next()
      })
    }
  }
}

export default defineConfig({
  plugins: [
    serveRootAssets(),
    build({
      entry: 'src/index.tsx'
    }),
    devServer({
      entry: 'src/index.tsx'
    })
  ]
})
