import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Plugin Vite que indexa automáticamente todos los archivos reales presentes en /public/assets/
 * sin importar su extensión (.png, .jpg, .jpeg, .webp, .mp4, .zip), evitando 404 en consola
 * y recargando al instante si se añaden o reemplazan archivos.
 */
function paititiPublicAssetsPlugin() {
  const virtualModuleId = 'virtual:paititi-assets'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  const scanAssets = (rootDir) => {
    const assetsDir = path.resolve(rootDir, 'public', 'assets')
    const filesMap = {}

    try {
      if (fs.existsSync(assetsDir)) {
        const entries = fs.readdirSync(assetsDir)
        for (const name of entries) {
          const full = path.join(assetsDir, name)
          const stat = fs.statSync(full)
          if (stat.isFile() && stat.size > 0) {
            filesMap[`/assets/${name}`] = true
          }
        }
      }
    } catch {
      // Ignorar si la carpeta aún no existe
    }

    const firstExisting = (candidates) => candidates.find((p) => filesMap[p]) || null

    return {
      files: filesMap,
      logoSrc: firstExisting(['/assets/logo.png', '/assets/logo.jpeg', '/assets/logo.jpg', '/assets/logo.webp']),
      trailerSrc: firstExisting(['/assets/trailer.mp4', '/assets/trailer.webm']),
      pressKitSrc: firstExisting(['/assets/PaititiGO_PressKit.zip']),
    }
  }

  let projectRoot = process.cwd()

  return {
    name: 'paititi-public-assets',
    configResolved(config) {
      projectRoot = config.root
    },
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const manifest = scanAssets(projectRoot)
        return `export const AVAILABLE_PUBLIC_ASSETS = ${JSON.stringify(manifest)};`
      }
    },
    configureServer(server) {
      const assetsDir = path.resolve(projectRoot, 'public', 'assets')
      server.watcher.add(assetsDir)
      const reloadVirtual = (filePath) => {
        if (filePath && filePath.includes(path.join('public', 'assets'))) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
          if (mod) server.moduleGraph.invalidateModule(mod)
          server.ws.send({ type: 'full-reload' })
        }
      }
      server.watcher.on('add', reloadVirtual)
      server.watcher.on('unlink', reloadVirtual)
      server.watcher.on('change', reloadVirtual)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), paititiPublicAssetsPlugin()],
  build: {
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('node_modules\\three')) {
            return 'three-engine'
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules\\gsap') ||
            id.includes('node_modules/lenis') ||
            id.includes('node_modules\\lenis')
          ) {
            return 'motion-engine'
          }
        },
      },
    },
  },
})
