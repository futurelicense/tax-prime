import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

import { anchorHomepageRoute } from './scripts/anchor-homepage-route'

export default defineConfig({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({ srcDirectory: 'src' }),
    viteReact(),
    nitro({
      // The homepage is the same for every visitor: serve it from Vercel's cache
      // until the next deploy instead of running a function per view.
      routeRules: { '/': { isr: { expiration: false, allowQuery: [] } } },
      modules: [anchorHomepageRoute],
    }),
  ],
})