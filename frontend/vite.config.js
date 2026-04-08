import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ Removed experimental babel-plugin-react-compiler to prevent build crash
export default defineConfig({
  plugins: [react()],
})
