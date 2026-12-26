import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/users/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})