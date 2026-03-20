import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Todo/',  // GitHub Pages のリポジトリ名に合わせて変更してください
})
