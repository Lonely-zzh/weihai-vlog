import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 的项目地址是 https://<user>.github.io/<repo>/，
// 资源必须用相对路径，否则上线后 index.html 里的 /assets/... 会 404 白屏。
export default defineConfig({
  plugins: [react()],
  base: './',
})
