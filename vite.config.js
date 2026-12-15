import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/',
  build: {
    // scripts/prerender.js uses the manifest to preload each page's chunk
    manifest: !isSsrBuild,
    copyPublicDir: !isSsrBuild,
  },
  // Bundle dependencies into the prerender build so CommonJS/ESM mixes resolve
  ssr: { noExternal: true },
}))
