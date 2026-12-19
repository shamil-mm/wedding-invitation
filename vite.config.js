import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: [
        'iOS >= 15',
        'Safari >= 15',
        'Chrome >= 64',
        'Firefox >= 67',
        'Edge >= 79',
        'Android >= 8'
      ]
    })
  ],

  build: {
    target: 'es2015'
  }
})