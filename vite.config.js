import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createApp } from './server/app.js'

export default defineConfig({
  plugins: [
    {
      name: 'api-server',
      enforce: 'pre',
      configureServer(server) {
        server.middlewares.use(createApp())
      },
    },
    react(),
  ],
})
